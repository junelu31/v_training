import AVFoundation
import Foundation

enum AudioPlaybackFormat {
    /// Player node output. The mixer can take this even when hardware is 24 or 48 kHz.
    static let player = AVAudioFormat(standardFormatWithSampleRate: 48_000, channels: 1)!

    static func matches(_ left: AVAudioFormat, _ right: AVAudioFormat) -> Bool {
        left.sampleRate == right.sampleRate
            && left.channelCount == right.channelCount
            && left.commonFormat == right.commonFormat
            && left.isInterleaved == right.isInterleaved
    }

    /// Converts any decoded clip or PCM buffer to the player format.
    static func convert(_ buffer: AVAudioPCMBuffer, to format: AVAudioFormat = player) -> AVAudioPCMBuffer? {
        if matches(buffer.format, format) { return buffer }
        guard buffer.frameLength > 0 else { return nil }
        guard let converter = AVAudioConverter(from: buffer.format, to: format) else { return nil }
        let ratio = format.sampleRate / max(buffer.format.sampleRate, 1)
        let capacity = AVAudioFrameCount((Double(buffer.frameLength) * ratio).rounded(.up)) + 1024
        guard let output = AVAudioPCMBuffer(pcmFormat: format, frameCapacity: max(capacity, 1)) else { return nil }

        var consumed = false
        var error: NSError?
        let status = converter.convert(to: output, error: &error) { _, outStatus in
            if consumed {
                outStatus.pointee = .endOfStream
                return nil
            }
            consumed = true
            outStatus.pointee = .haveData
            return buffer
        }
        guard error == nil, status != .error, output.frameLength > 0 else { return nil }
        return output
    }

    static func read(_ url: URL) -> AVAudioPCMBuffer? {
        guard let file = try? AVAudioFile(forReading: url) else { return nil }
        let frames = AVAudioFrameCount(file.length)
        guard frames > 0,
              let buffer = AVAudioPCMBuffer(pcmFormat: file.processingFormat, frameCapacity: frames) else { return nil }
        do { try file.read(into: buffer) } catch { return nil }
        return buffer
    }
}
