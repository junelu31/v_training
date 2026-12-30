import Foundation

/// Owns the call/Siri interrupted flag. While it is set, nothing restarts the
/// engine or marks the speaker ready. Configuration and route changes only
/// record that a rebuild is needed. Interruption-end, End practice, and Stop
/// Lilt are the only ways to clear it.
@MainActor
final class DriveRecoveryController {
    let speaker: DriveSpeaker
    var activateSession: () throws -> Void = {}
    var startEngine: () throws -> Void = {}
    var recoverEngine: () throws -> Void = {}
    var pauseEngine: () -> Void = {}
    var engineIsRunning: () -> Bool = { false }
    var pauseJS: () -> Void = {}
    var resumeJS: () -> Void = {}
    var onStatus: (String) -> Void = { _ in }

    private(set) var interrupted = false
    private(set) var rebuildNeeded = false
    private var sessionActive = false

    init(speaker: DriveSpeaker) {
        self.speaker = speaker
    }

    var allowsEngineRestart: Bool { !interrupted }
    var allowsMarkReady: Bool { !interrupted }

    func sessionStarted() {
        sessionActive = true
        interrupted = false
        rebuildNeeded = false
    }

    func interruptionBegan(sessionRunning: Bool) {
        guard sessionRunning else { return }
        interrupted = true
        rebuildNeeded = false
        speaker.markInterrupted(.interruption)
        pauseJS()
        pauseEngine()
        onStatus("Paused for a call or Siri.")
    }

    /// Records a configuration or route change. Returns true only when a restart
    /// may happen now. During a call this only notes that a rebuild is needed.
    @discardableResult
    func noteExternalChange(sessionRunning: Bool) -> Bool {
        guard sessionRunning || sessionActive else { return false }
        if interrupted {
            rebuildNeeded = true
            return false
        }
        return sessionRunning
    }

    func handleRouteOrConfigurationChange(sessionRunning: Bool) async {
        guard noteExternalChange(sessionRunning: sessionRunning) else { return }
        speaker.markInterrupted(.routeRestart)
        _ = await recover()
    }

    func interruptionEnded() async {
        guard sessionActive else { return }
        interrupted = false
        rebuildNeeded = false
        let recovered = await recover()
        if recovered {
            resumeJS()
            onStatus("Listening again.")
        }
    }

    func clearForStop() {
        interrupted = false
        rebuildNeeded = false
        sessionActive = false
    }

    @discardableResult
    func recover() async -> Bool {
        guard allowsEngineRestart else { return false }
        do {
            try activateSession()
            try recoverEngine()
            if engineIsRunning() {
                markReadyIfAllowed()
                return true
            }
        } catch { /* try one fresh start below */ }
        return await retryEngineOnce(reason: "Audio did not resume. Open Lilt to continue.")
    }

    @discardableResult
    func retryEngineOnce(reason: String) async -> Bool {
        guard allowsEngineRestart else { return false }
        do {
            try activateSession()
            try startEngine()
            if engineIsRunning() {
                markReadyIfAllowed()
                onStatus("Listening again.")
                return true
            }
        } catch { /* surface the failure below */ }
        guard allowsEngineRestart else { return false }
        speaker.markRecoveryFailed()
        onStatus(reason)
        return false
    }

    func markReadyIfAllowed() {
        guard allowsMarkReady, engineIsRunning() else { return }
        speaker.markReady(engineRunning: true)
    }
}
