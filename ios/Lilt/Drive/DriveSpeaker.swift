import Foundation

enum ClipResult: Equatable {
    case played
    case interrupted
    case stopped
    case failed
}

enum ReadyWait: Equatable {
    case ready
    case stopped
    case timedOut
}

enum SpeechHold: Equatable {
    /// A call or Siri pause. Wait until interruption-end, however long that takes.
    case interruption
    /// A route or engine restart. Bound the wait so a failed restart cannot hang.
    case routeRestart
}

/// Replays a whole spoken line after recover() or an interruption.
/// An explicit stop cancels without replay. Route-restart waits are bounded.
@MainActor
final class DriveSpeaker {
    var playLine: (String, Bool) async -> ClipResult = { _, _ in .failed }
    var playStandIn: () async -> ClipResult = { .failed }
    var onSpeechError: (String) -> Void = { _ in }
    var recoveryTimeout: TimeInterval = 2
    var maxInterruptedRetries = 2
    var sleep: (TimeInterval) async -> Void = { seconds in
        let nanos = UInt64(max(seconds, 0) * 1_000_000_000)
        try? await Task.sleep(nanoseconds: nanos)
    }

    private var generation = 0
    private var ready = true
    private var stopped = false
    private var recoveryFailed = false
    private var hold: SpeechHold = .interruption
    private var waiters: [WaitResume] = []
    private(set) var completedLines: [String] = []

    func beginSession() {
        generation += 1
        stopped = false
        ready = true
        recoveryFailed = false
        hold = .interruption
        completedLines = []
        resumeWaiters()
    }

    func speak(_ text: String, coach: Bool) async {
        generation += 1
        let mine = generation
        stopped = false
        var interruptedTries = 0
        while mine == generation && !stopped {
            switch await waitUntilReady(mine) {
            case .stopped:
                return
            case .timedOut:
                await finishAfterRecoveryFailure(text, coach: coach, mine: mine)
                return
            case .ready:
                break
            }
            guard mine == generation, !stopped else { return }
            let result = await playLine(text, coach)
            guard mine == generation, !stopped else { return }
            switch result {
            case .played:
                completedLines.append(text)
                return
            case .failed, .stopped:
                return
            case .interrupted:
                interruptedTries += 1
                if interruptedTries > maxInterruptedRetries {
                    await finishAfterRecoveryFailure(text, coach: coach, mine: mine)
                    return
                }
            }
        }
    }

    func markInterrupted(_ hold: SpeechHold = .interruption) {
        ready = false
        recoveryFailed = false
        self.hold = hold
    }

    /// Marks the speaker ready only when the caller has confirmed the engine is running.
    func markReady(engineRunning: Bool) {
        guard engineRunning else {
            markRecoveryFailed()
            return
        }
        ready = true
        recoveryFailed = false
        resumeWaiters()
    }

    func markRecoveryFailed() {
        ready = false
        recoveryFailed = true
        resumeWaiters()
    }

    func stop() {
        generation += 1
        stopped = true
        ready = false
        recoveryFailed = false
        resumeWaiters()
    }

    private func waitUntilReady(_ mine: Int) async -> ReadyWait {
        if stopped || mine != generation { return .stopped }
        if recoveryFailed { return .timedOut }
        if ready { return .ready }

        if hold == .interruption {
            let box = WaitResume()
            await withCheckedContinuation { continuation in
                box.continuation = continuation
                waiters.append(box)
            }
        } else {
            await waitForRouteRestart()
        }

        if stopped || mine != generation { return .stopped }
        if ready { return .ready }
        if recoveryFailed { return .timedOut }
        return hold == .routeRestart ? .timedOut : .stopped
    }

    private func waitForRouteRestart() async {
        let box = WaitResume()
        let timeout = recoveryTimeout
        let sleeper = sleep
        await withCheckedContinuation { continuation in
            box.continuation = continuation
            waiters.append(box)
            Task { @MainActor in
                await sleeper(timeout)
                guard !self.ready, !self.stopped, !self.recoveryFailed else { return }
                self.resumeWaiters()
            }
        }
    }

    private func finishAfterRecoveryFailure(_ text: String, coach: Bool, mine: Int) async {
        guard mine == generation, !stopped else { return }
        if coach {
            let standIn = await playStandIn()
            if standIn == .played {
                completedLines.append(text)
                return
            }
        }
        onSpeechError("Audio did not resume. Open Lilt to continue.")
    }

    private func resumeWaiters() {
        let pending = waiters
        waiters = []
        pending.forEach { $0.resume() }
    }
}

/// Resumes a wait continuation once, whether the ready signal or the timeout wins.
@MainActor
private final class WaitResume {
    var continuation: CheckedContinuation<Void, Never>?

    func resume() {
        continuation?.resume()
        continuation = nil
    }
}
