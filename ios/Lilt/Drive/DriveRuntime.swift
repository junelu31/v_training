import AVFoundation
import Combine
import Foundation
import UIKit

@MainActor
final class DriveRuntime: ObservableObject {
    static let shared = DriveRuntime()

    @Published var signedIn = false
    @Published var email = ""
    @Published var authMessage = "Checking your session…"
    @Published var authBusy = false
    @Published var line = "Lilt"
    @Published var sub = ""
    @Published var heard = ""
    @Published var progress = ""
    @Published var commands = ""
    @Published var level: Float = 0
    @Published var running = false
    @Published var paused = false
    @Published var finished = false
    @Published var focus = false
    @Published var breath = true
    @Published var conversation = false
    @Published var voiceButton = "Switch to practice voice"
    @Published var status = ""
    @Published var wrapNotes = ""
    @Published var lane: [String: Any] = [:]
    @Published var micDenied = false

    private let js = DriveJS()
    private let audio = DriveAudioEngine()
    private let speaker = DriveSpeaker()
    private var stateVersion = 0
    private var account: [String: Any] = [:]
    private var started = false
    private var judging = false
    private var speechToken = 0
    private var interrupted = false
    private var laneTimer: Timer?

    private init() {
        js.setTurnHandler { [weak self] in
            Task { @MainActor in
                await self?.handleTurn()
            }
        }
        audio.onSamples = { [weak self] samples, rate in
            Task { @MainActor in
                self?.ingest(samples, rate: rate)
            }
        }
        AudioSessionController.shared.onInterruptionBegan = { [weak self] in
            self?.handleInterruptionBegan()
        }
        AudioSessionController.shared.onInterruptionEnded = { [weak self] in
            Task { await self?.handleInterruptionEnded() }
        }
        AudioSessionController.shared.onRouteChanged = { [weak self] in
            Task { await self?.handleRouteChange() }
        }
        speaker.playLine = { [weak self] text, coach in
            await self?.playSpeechLine(text, coach: coach) ?? .stopped
        }
        speaker.playStandIn = { [weak self] in
            await self?.playAuroraStandIn() ?? .failed
        }
        speaker.onSpeechError = { [weak self] message in
            self?.status = message
        }
        audio.onConfigurationRecovered = { [weak self] in
            self?.speaker.markReady(engineRunning: self?.audio.isRunning == true)
        }
        audio.onConfigurationRecoverFailed = { [weak self] in
            Task { await self?.retryEngineOnce(reason: "Audio did not resume. Open Lilt to continue.") }
        }
    }

    func prepare() {
        Task { await restoreSession() }
    }

    func restoreSession() async {
        do {
            let me = try await LiltAPI.shared.me()
            if let user = me["user"] as? [String: Any] {
                try await enter(user)
            } else {
                authMessage = ""
            }
        } catch {
            authMessage = ""
        }
    }

    func signIn(email: String, password: String) async {
        authBusy = true
        defer { authBusy = false }
        do {
            let result = try await LiltAPI.shared.login(email: email, password: password)
            guard let user = result["user"] as? [String: Any] else {
                authMessage = "Sign in failed."
                return
            }
            try await enter(user)
        } catch {
            authMessage = error.localizedDescription
        }
    }

    func signOut() async {
        await stopPractice(release: true)
        try? await LiltAPI.shared.logout()
        signedIn = false
        email = ""
        authMessage = ""
    }

    func requestStart() {
        Task { await startPractice() }
    }

    func startPractice() async {
        guard signedIn else { return }
        micDenied = false
        let allowed = await requestMic()
        guard allowed else {
            micDenied = true
            line = "The microphone is blocked."
            sub = "Allow the microphone for Lilt in Settings, then open the app again."
            return
        }
        do {
            try AudioSessionController.shared.activateForDrive()
            try audio.start()
        } catch {
            status = error.localizedDescription
            return
        }
        speaker.beginSession()
        UIApplication.shared.isIdleTimerDisabled = true
        let startedSession = js.start()
        apply(ui: startedSession["ui"] as? [String: Any] ?? js.ui())
        running = true
        finished = false
        paused = false
        started = true
        status = "Screen can lock. Aurora keeps going."
        startLaneTimer()
        if let opening = startedSession["opening"] as? String {
            await speak(opening, coach: false)
        }
    }

    func stopPractice(release: Bool) async {
        speechToken += 1
        judging = false
        js.setSpeaking(false)
        speaker.stop()
        defer {
            started = false
            running = false
            stopLaneTimer()
            audio.stop()
            if release {
                AudioSessionController.shared.releaseForMusic()
                UIApplication.shared.isIdleTimerDisabled = false
                status = "Practice ended. Music can play again."
            }
        }
        if started {
            let ended = js.endPractice()
            apply(ui: ended["ui"] as? [String: Any] ?? [:])
            if let say = ended["say"] as? String, release == false {
                await speak(say, coach: true)
            }
            if let entry = ended["entry"] as? [String: Any] {
                await save(entry)
            }
            wrapNotes = wrapText(ended["wrap"] as? [String: Any])
            finished = true
        }
    }

    func endFromIntent() async {
        await stopPractice(release: true)
        line = "Practice ended."
        sub = "The microphone is off."
    }

    func toggleFocus() {
        focus = js.setFocus(!focus)
        lane = js.lane()
    }

    func toggleBreath() {
        breath = js.setBreath(!breath)
    }

    func toggleVoice() async {
        let result = js.toggleVoice()
        apply(ui: result["ui"] as? [String: Any] ?? js.ui())
        voiceButton = (result["ui"] as? [String: Any])?["voiceButton"] as? String ?? voiceButton
        for item in result["speak"] as? [[String: Any]] ?? [] {
            if let text = item["text"] as? String {
                await speak(text, coach: item["coach"] as? Bool ?? false)
            }
        }
    }

    func setConversation(_ on: Bool) {
        conversation = on
        js.setPracticeMode(on ? "conversation" : "phrases")
    }

    func doneTalking() {
        js.finishAnswer()
    }

    private func enter(_ user: [String: Any]) async throws {
        email = user["email"] as? String ?? ""
        let loaded = try await LiltAPI.shared.loadState()
        account = js.mergeAccount(server: loaded.state, local: nil)
        stateVersion = loaded.version
        let ui = js.configure(
            state: account,
            voice: UserDefaults.standard.string(forKey: "lilt-drive-voice") ?? "aurora",
            practiceMode: UserDefaults.standard.string(forKey: "lilt-drive-mode") ?? "phrases",
            focus: UserDefaults.standard.bool(forKey: "lilt-pitch-lane"),
            breath: UserDefaults.standard.object(forKey: "lilt-breath-cue") as? Bool ?? true
        )
        apply(ui: ui)
        signedIn = true
        authMessage = ""
        await startPractice()
    }

    private func ingest(_ samples: [Float], rate: Double) {
        guard running, !paused, !interrupted else { return }
        let rms = js.pushSamples(samples, sampleRate: rate)
        let db = 20 * log10(rms + 1e-9)
        level = max(0, min(1, (db + 50) / 40))
    }

    private func handleTurn() async {
        guard running, !judging else { return }
        judging = true
        js.setSpeaking(true)
        defer {
            judging = false
            if running { js.setSpeaking(false) }
        }
        guard let turn = js.takeTurn() else { return }
        heard = "Heard you."
        var cloud: [String: Any] = [:]
        if !turn.samples.isEmpty {
            let wav = WAVEncoder.base64(samples: turn.samples, sampleRate: turn.sampleRate)
            cloud = (try? await LiltAPI.shared.driveTurn(audioBase64: wav)) ?? [:]
        }
        let plan = js.plan(cloud: cloud)
        apply(ui: plan["ui"] as? [String: Any] ?? js.ui())
        if let entry = plan["save"] as? [String: Any] ?? plan["entry"] as? [String: Any] {
            await save(entry)
        }
        for item in plan["speak"] as? [[String: Any]] ?? [] {
            guard running || (plan["stopped"] as? Bool ?? false) else { break }
            if let text = item["text"] as? String, !text.isEmpty {
                await speak(text, coach: item["coach"] as? Bool ?? false)
            }
        }
        if plan["stopped"] as? Bool ?? false {
            wrapNotes = wrapText(plan["wrap"] as? [String: Any])
            finished = true
            running = false
            started = false
            stopLaneTimer()
            audio.stop()
            AudioSessionController.shared.releaseForMusic()
            UIApplication.shared.isIdleTimerDisabled = false
        } else if plan["checkpoint"] as? Bool ?? false {
            let checkpoint = js.checkpoint()
            if let entry = checkpoint["entry"] as? [String: Any] {
                await save(entry)
            }
        }
    }

    private func speak(_ text: String, coach: Bool) async {
        speechToken += 1
        let token = speechToken
        js.setSpeaking(true)
        defer {
            if token == speechToken { js.setSpeaking(false) }
        }
        await speaker.speak(text, coach: coach)
        if token == speechToken {
            try? await Task.sleep(nanoseconds: 250_000_000)
        }
    }

    private func playSpeechLine(_ text: String, coach: Bool) async -> ClipResult {
        if js.wantsBreath(text) {
            let breath = js.breathClip(sampleRate: 48000)
            let breathResult = await audio.playPCM(breath, sampleRate: 48000, gain: 0.7)
            if breathResult == .interrupted || breathResult == .stopped { return breathResult }
        }
        let parts = js.speechPlan(text, coach: coach)
        var playedAny = false
        for part in parts {
            if let path = part["path"] as? String, !path.isEmpty {
                do {
                    let url = try await LiltAPI.shared.downloadClip(path: path)
                    if focus, let decoded = audio.decodeMono(url) {
                        js.contour(samples: decoded.samples, sampleRate: decoded.sampleRate, url: path)
                        lane = js.lane()
                    }
                    let gain = Float(part["gain"] as? Double ?? 1)
                    let played = await audio.playFile(url, gain: gain)
                    if played == .interrupted || played == .stopped { return played }
                    playedAny = playedAny || played == .played
                    continue
                } catch {
                    if coach {
                        return await playAuroraStandIn()
                    }
                }
            }
            if let fallback = part["text"] as? String ?? part["clip"] as? String {
                if coach {
                    return await playAuroraStandIn()
                } else if let data = try? await LiltAPI.shared.cloudSpeech(fallback) {
                    let temp = FileManager.default.temporaryDirectory.appendingPathComponent("lilt-say.mp3")
                    try? data.write(to: temp)
                    let played = await audio.playFile(temp, gain: 1)
                    if played == .interrupted || played == .stopped { return played }
                    playedAny = playedAny || played == .played
                } else {
                    await speakDevice(fallback.replacingOccurrences(of: "~", with: ""))
                    playedAny = true
                }
            }
        }
        if !playedAny && coach {
            return await playAuroraStandIn()
        }
        return playedAny ? .played : .failed
    }

    private func playAuroraStandIn() async -> ClipResult {
        for path in js.auroraStandIns() {
            guard let url = try? await LiltAPI.shared.downloadClip(path: path) else { continue }
            let played = await audio.playFile(url, gain: 1)
            if played == .played || played == .interrupted || played == .stopped { return played }
        }
        return .failed
    }

    private func speakDevice(_ text: String) async {
        await withCheckedContinuation { (continuation: CheckedContinuation<Void, Never>) in
            let utterance = AVSpeechUtterance(string: text)
            utterance.voice = AVSpeechSynthesisVoice(language: "en-US")
            let synth = SpeechBox.shared
            synth.speak(utterance) {
                continuation.resume()
            }
        }
    }

    private func save(_ entry: [String: Any]) async {
        account = js.rememberDrive(entry)
        let snapshot = js.prepareSave(account)
        do {
            stateVersion = try await LiltAPI.shared.saveState(snapshot, version: stateVersion)
            status = "Saved to your account"
        } catch LiltAPIError.status(409, _) {
            if let latest = try? await LiltAPI.shared.loadState() {
                account = js.mergeAccount(server: latest.state, local: snapshot)
                stateVersion = latest.version
                let retry = js.prepareSave(account)
                stateVersion = (try? await LiltAPI.shared.saveState(retry, version: stateVersion)) ?? stateVersion
            }
        } catch {
            status = "Save pending. Progress stays on this iPhone until the network returns."
            UserDefaults.standard.set(try? JSONSerialization.data(withJSONObject: snapshot), forKey: "lilt.pending")
        }
    }

    private func apply(ui: [String: Any]) {
        if let value = ui["line"] as? String, !value.isEmpty { line = value }
        if let value = ui["sub"] as? String { sub = value }
        if let value = ui["heard"] as? String, !value.isEmpty { heard = value }
        if let value = ui["progress"] as? String { progress = value }
        if let value = ui["commands"] as? String { commands = value }
        if let value = ui["voiceButton"] as? String { voiceButton = value }
        if let value = ui["focus"] as? Bool { focus = value }
        if let value = ui["breath"] as? Bool { breath = value }
        if let value = ui["conversation"] as? Bool { conversation = value }
        if let value = ui["paused"] as? Bool { paused = value }
        lane = js.lane()
    }

    private func wrapText(_ wrap: [String: Any]?) -> String {
        guard let wrap else { return "" }
        var lines: [String] = []
        let problems = wrap["problems"] as? [[String: Any]] ?? []
        lines.append(problems.isEmpty ? "No word was flagged as hard." : "Words that were hard")
        for row in problems {
            let word = row["word"] as? String ?? ""
            let phonetics = row["phonetics"] as? String ?? ""
            lines.append("\(word) — \(phonetics)")
        }
        return lines.joined(separator: "\n")
    }

    private func requestMic() async -> Bool {
        await withCheckedContinuation { continuation in
            AVAudioApplication.requestRecordPermission { allowed in
                continuation.resume(returning: allowed)
            }
        }
    }

    private func handleInterruptionBegan() {
        guard running else { return }
        interrupted = true
        speaker.markInterrupted(.interruption)
        js.pauseFromInterrupt()
        audio.pause()
        status = "Paused for a call or Siri."
    }

    private func handleInterruptionEnded() async {
        guard started else { return }
        interrupted = false
        let recovered = await recoverEngine()
        if recovered {
            js.resumeFromInterrupt()
            status = "Listening again."
        }
    }

    private func handleRouteChange() async {
        guard running, !interrupted else { return }
        speaker.markInterrupted(.routeRestart)
        _ = await recoverEngine()
    }

    @discardableResult
    private func recoverEngine() async -> Bool {
        do {
            try AudioSessionController.shared.activateForDrive()
            try audio.recover()
            if audio.isRunning {
                speaker.markReady(engineRunning: true)
                return true
            }
        } catch { /* try one fresh start below */ }
        return await retryEngineOnce(reason: "Audio did not resume. Open Lilt to continue.")
    }

    @discardableResult
    private func retryEngineOnce(reason: String) async -> Bool {
        do {
            try AudioSessionController.shared.activateForDrive()
            try audio.start()
            if audio.isRunning {
                speaker.markReady(engineRunning: true)
                status = "Listening again."
                return true
            }
        } catch { /* surface the failure below */ }
        speaker.markRecoveryFailed()
        status = reason
        return false
    }

    private func startLaneTimer() {
        stopLaneTimer()
        laneTimer = Timer.scheduledTimer(withTimeInterval: 0.12, repeats: true) { [weak self] _ in
            Task { @MainActor in
                guard let self, self.focus else { return }
                self.lane = self.js.lane()
            }
        }
    }

    private func stopLaneTimer() {
        laneTimer?.invalidate()
        laneTimer = nil
    }
}

final class SpeechBox: NSObject, AVSpeechSynthesizerDelegate {
    static let shared = SpeechBox()
    private let synth = AVSpeechSynthesizer()
    private var done: (() -> Void)?

    override init() {
        super.init()
        synth.delegate = self
    }

    func speak(_ utterance: AVSpeechUtterance, completion: @escaping () -> Void) {
        done = completion
        synth.speak(utterance)
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        done?()
        done = nil
    }
}
