import Foundation

/// Owns one playback continuation. Resume happens once, and stale completions
/// from an earlier play generation are ignored.
final class PlaybackGate: @unchecked Sendable {
    private let lock = NSLock()
    private var generation = 0
    private var continuation: CheckedContinuation<ClipResult, Never>?
    private var cancelResult: ClipResult = .stopped

    @discardableResult
    func begin(_ continuation: CheckedContinuation<ClipResult, Never>) -> Int {
        lock.lock()
        let previous = self.continuation
        self.continuation = continuation
        generation += 1
        let token = generation
        lock.unlock()
        previous?.resume(returning: .interrupted)
        return token
    }

    func finish(token: Int, result: ClipResult) {
        lock.lock()
        guard token == generation, let continuation else {
            lock.unlock()
            return
        }
        self.continuation = nil
        lock.unlock()
        continuation.resume(returning: result)
    }

    func cancel(_ result: ClipResult = .stopped) {
        lock.lock()
        generation += 1
        cancelResult = result
        let continuation = self.continuation
        self.continuation = nil
        lock.unlock()
        continuation?.resume(returning: result)
    }

    func isCurrent(_ token: Int) -> Bool {
        lock.lock()
        defer { lock.unlock() }
        return token == generation && continuation != nil
    }

    var hasPendingPlayback: Bool {
        lock.lock()
        defer { lock.unlock() }
        return continuation != nil
    }

    var currentGeneration: Int {
        lock.lock()
        defer { lock.unlock() }
        return generation
    }
}
