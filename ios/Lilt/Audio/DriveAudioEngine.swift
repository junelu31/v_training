import AVFoundation
import Foundation

final class DriveAudioEngine {
    var onSamples: (([Float], Double) -> Void)?

    private let engine = AVAudioEngine()
    private let player = AVAudioPlayerNode()
    private let playback = PlaybackGate()
    private let converterLock = NSLock()
    private var converter: AVAudioConverter?
    private var running = false
    private var playerAttached = false
    private var recovering = false
    private var configurationObserver: NSObjectProtocol?
    private let targetRate: Double = 16000
    private(set) var captureFormat: AVAudioFormat?
    var isRunning: Bool { running && engine.isRunning }
    var hasPendingPlayback: Bool { playback.hasPendingPlayback }
    var onConfigurationChanged: (() -> Void)?
    var restartAllowed: () -> Bool = { true }

    func start() throws {
        guard restartAllowed() else {
            throw NSError(domain: "Lilt", code: 2, userInfo: [NSLocalizedDescriptionKey: "Audio is paused for a call or Siri."])
        }
        if running {
            try recover()
            return
        }
        try connectPlayer()
        try installCapture()
        observeConfigurationChanges()
        engine.prepare()
        try engine.start()
        running = true
    }

    func stop() {
        haltPlayback(.stopped)
        // A play that has not started yet must not touch the engine after this.
        running = false
        recovering = false
        captureWanted = false
        if playerAttached || engine.isRunning {
            removeCapture()
            if engine.isRunning { engine.stop() }
            if playerAttached {
                engine.disconnectNodeOutput(player)
                engine.detach(player)
                playerAttached = false
            }
        }
        if let configurationObserver {
            NotificationCenter.default.removeObserver(configurationObserver)
            self.configurationObserver = nil
        }
        setConverter(nil)
        captureFormat = nil
    }

    func pause() {
        haltPlayback(.interrupted)
        player.pause()
        if engine.isRunning { engine.pause() }
    }

    func resume() throws {
        try recover()
    }

    /// Rebuilds the microphone tap and converter from the current input format
    /// and restarts the engine. The audio session stays active.
    func recover() throws {
        guard restartAllowed() else {
            throw NSError(domain: "Lilt", code: 2, userInfo: [NSLocalizedDescriptionKey: "Audio is paused for a call or Siri."])
        }
        if recovering { return }
        recovering = true
        defer { recovering = false }
        let shouldRestart = running || playerAttached
        haltPlayback(.interrupted)
        removeCapture()
        if engine.isRunning { engine.stop() }
        running = false
        guard shouldRestart else { return }
        do {
            try connectPlayer()
            if captureWanted {
                try installCapture()
            }
            observeConfigurationChanges()
            engine.prepare()
            try engine.start()
            running = true
        } catch {
            running = false
            throw error
        }
    }

    func playFile(_ url: URL, gain: Float) async -> ClipResult {
        guard let buffer = AudioPlaybackFormat.read(url) else { return .failed }
        applyGain(buffer, gain: gain)
        guard let playable = AudioPlaybackFormat.convert(buffer) else { return .failed }
        return await play(buffer: playable)
    }

    func playPCM(_ samples: [Float], sampleRate: Double, gain: Float = 1) async -> ClipResult {
        guard let format = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: sampleRate, channels: 1, interleaved: false),
              let buffer = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: AVAudioFrameCount(samples.count)) else { return .failed }
        buffer.frameLength = AVAudioFrameCount(samples.count)
        if let channel = buffer.floatChannelData?[0] {
            for index in 0..<samples.count { channel[index] = samples[index] * gain }
        }
        guard let playable = AudioPlaybackFormat.convert(buffer) else { return .failed }
        return await play(buffer: playable)
    }

    func decodeMono(_ url: URL) -> (samples: [Float], sampleRate: Double)? {
        guard let buffer = AudioPlaybackFormat.read(url) else { return nil }
        let format = buffer.format
        let frames = Int(buffer.frameLength)
        var samples = [Float](repeating: 0, count: frames)
        if let channels = buffer.floatChannelData {
            let count = Int(format.channelCount)
            for frame in 0..<frames {
                var sum: Float = 0
                for channel in 0..<count { sum += channels[channel][frame] }
                samples[frame] = sum / Float(max(count, 1))
            }
        }
        return (samples, format.sampleRate)
    }

    private var captureWanted = false

    private func connectPlayer() throws {
        if !playerAttached {
            engine.attach(player)
            playerAttached = true
        }
        engine.connect(player, to: engine.mainMixerNode, format: AudioPlaybackFormat.player)
        engine.mainMixerNode.outputVolume = 1
    }

    private func installCapture() throws {
        captureWanted = true
        let input = engine.inputNode
        var inputFormat = input.inputFormat(forBus: 0)
        if inputFormat.sampleRate <= 0 || inputFormat.channelCount == 0 {
            inputFormat = input.outputFormat(forBus: 0)
        }
        guard inputFormat.sampleRate > 0, inputFormat.channelCount > 0 else {
            throw NSError(domain: "Lilt", code: 1, userInfo: [NSLocalizedDescriptionKey: "The microphone is not available."])
        }
        let outputFormat = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: targetRate, channels: 1, interleaved: false)!
        setConverter(AVAudioConverter(from: inputFormat, to: outputFormat))
        captureFormat = inputFormat
        input.removeTap(onBus: 0)
        input.installTap(onBus: 0, bufferSize: 1024, format: inputFormat) { [weak self] buffer, _ in
            self?.handle(buffer: buffer, outputFormat: outputFormat)
        }
    }

    private func removeCapture() {
        engine.inputNode.removeTap(onBus: 0)
        setConverter(nil)
    }

    private func setConverter(_ next: AVAudioConverter?) {
        converterLock.lock()
        converter = next
        converterLock.unlock()
    }

    private func currentConverter() -> AVAudioConverter? {
        converterLock.lock()
        defer { converterLock.unlock() }
        return converter
    }

    private func observeConfigurationChanges() {
        guard configurationObserver == nil else { return }
        configurationObserver = NotificationCenter.default.addObserver(
            forName: .AVAudioEngineConfigurationChange,
            object: engine,
            queue: .main
        ) { [weak self] _ in
            guard let self, !self.recovering else { return }
            guard self.running || self.playerAttached else { return }
            // The recovery controller decides whether a restart is allowed.
            // During a call this only records that a rebuild is needed.
            self.onConfigurationChanged?()
        }
    }

    private func haltPlayback(_ result: ClipResult) {
        playback.cancel(result)
        if playerAttached {
            player.stop()
        }
    }

    private func play(buffer: AVAudioPCMBuffer) async -> ClipResult {
        guard AudioPlaybackFormat.matches(buffer.format, AudioPlaybackFormat.player) else { return .failed }
        return await withCheckedContinuation { continuation in
            // Claim the generation before the main-queue hop so stop/recover can
            // cancel a play that has been requested but not started.
            let token = playback.begin(continuation)
            DispatchQueue.main.async {
                self.startClaimedPlay(token: token, buffer: buffer)
            }
        }
    }

    private func startClaimedPlay(token: Int, buffer: AVAudioPCMBuffer) {
        guard playback.isCurrent(token) else { return }
        // A stopped or detached engine must not be restarted by a late block.
        guard running, playerAttached, engine.isRunning else {
            playback.finish(token: token, result: running ? .interrupted : .stopped)
            return
        }
        player.play()
        player.scheduleBuffer(buffer, completionCallbackType: .dataPlayedBack) { [weak self] _ in
            self?.playback.finish(token: token, result: .played)
        }
    }

    private func applyGain(_ buffer: AVAudioPCMBuffer, gain: Float) {
        guard abs(gain - 1) > 0.0001, let channels = buffer.floatChannelData else { return }
        let frames = Int(buffer.frameLength)
        for channel in 0..<Int(buffer.format.channelCount) {
            for frame in 0..<frames {
                channels[channel][frame] *= gain
            }
        }
    }

    private func handle(buffer: AVAudioPCMBuffer, outputFormat: AVAudioFormat) {
        guard let converter = currentConverter() else { return }
        let ratio = outputFormat.sampleRate / buffer.format.sampleRate
        let capacity = AVAudioFrameCount(Double(buffer.frameLength) * ratio) + 32
        guard let converted = AVAudioPCMBuffer(pcmFormat: outputFormat, frameCapacity: capacity) else { return }
        var consumed = false
        var error: NSError?
        converter.convert(to: converted, error: &error) { _, status in
            if consumed {
                status.pointee = .noDataNow
                return nil
            }
            consumed = true
            status.pointee = .haveData
            return buffer
        }
        guard error == nil, converted.frameLength > 0, let channel = converted.floatChannelData?[0] else { return }
        let count = Int(converted.frameLength)
        var samples = [Float](repeating: 0, count: count)
        for index in 0..<count { samples[index] = channel[index] }
        onSamples?(samples, outputFormat.sampleRate)
    }
}
