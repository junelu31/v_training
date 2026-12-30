import Foundation

enum ClipResult: Equatable {
    case played
    case interrupted
    case stopped
    case failed
}

/// Replays a whole spoken line after recover() or an interruption.
/// An explicit stop cancels without replay. A line that finishes is not spoken again.
@MainActor
final class DriveSpeaker {
    var playLine: (String, Bool) async -> ClipResult = { _, _ in .failed }

    private var generation = 0
    private var ready = true
    private var stopped = false
    private var waiters: [CheckedContinuation<Void, Never>] = []
    private(set) var completedLines: [String] = []

    func speak(_ text: String, coach: Bool) async {
        generation += 1
        let mine = generation
        stopped = false
        while mine == generation && !stopped {
            await waitUntilReady(mine)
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
                continue
            }
        }
    }

    func markInterrupted() {
        ready = false
    }

    func markReady() {
        ready = true
        resumeWaiters()
    }

    func stop() {
        generation += 1
        stopped = true
        ready = false
        resumeWaiters()
    }

    private func waitUntilReady(_ mine: Int) async {
        while mine == generation && !stopped && !ready {
            await withCheckedContinuation { continuation in
                waiters.append(continuation)
            }
        }
    }

    private func resumeWaiters() {
        let pending = waiters
        waiters = []
        pending.forEach { $0.resume() }
    }
}
