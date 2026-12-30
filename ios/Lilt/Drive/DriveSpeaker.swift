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

/// Replays a whole spoken line after recover() or an interruption.
/// An explicit stop cancels without replay. Waits and retries are bounded.
@MainActor
final class DriveSpeaker {
    var playLine: (String, Bool) async -> ClipResult = { _, _ in .failed }
    var playStandIn: () async -> ClipResult = { .failed }
    var onSpeechError: (String) -> Void = { _ in }
    var recoveryTimeout: TimeInterval = 2
    var maxInterruptedRetries = 2

    private var generation = 0
    private var ready = true
    private var stopped = false
    private var recoveryFailed = false
    private var waiters: [CheckedContinuation<Void, Never>] = []
    private(set) var completedLines: [String] = []

    func beginSession() {
        generation += 1
        stopped = false
        ready = true
        recoveryFailed = false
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

    func markInterrupted() {
        ready = false
        recoveryFailed = false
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

        let timeout = recoveryTimeout
        let timedOut = await withTaskGroup(of: Bool.self) { group in
            group.addTask { @MainActor in
                await withCheckedContinuation { continuation in
                    self.waiters.append(continuation)
                }
                return false
            }
            group.addTask {
                let nanos = UInt64(max(timeout, 0.05) * 1_000_000_000)
                try? await Task.sleep(nanoseconds: nanos)
                return true
            }
            let first = await group.next() ?? true
            group.cancelAll()
            return first
        }
        resumeWaiters()
        if stopped || mine != generation { return .stopped }
        if recoveryFailed || timedOut || !ready { return .timedOut }
        return .ready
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
