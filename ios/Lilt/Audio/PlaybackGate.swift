import Foundation

/// Owns one playback continuation. Resume happens once, and stale completions
/// from an earlier play generation are ignored.
final class PlaybackGate: @unchecked Sendable {
    private let lock = NSLock()
    private var generation = 0
    private var continuation: CheckedContinuation<Bool, Never>?

    @discardableResult
    func begin(_ continuation: CheckedContinuation<Bool, Never>) -> Int {
        lock.lock()
        let previous = self.continuation
        self.continuation = continuation
        generation += 1
        let token = generation
        lock.unlock()
        previous?.resume(returning: false)
        return token
    }

    func finish(token: Int, completed: Bool) {
        lock.lock()
        guard token == generation, let continuation else {
            lock.unlock()
            return
        }
        self.continuation = nil
        lock.unlock()
        continuation.resume(returning: completed)
    }

    func cancel() {
        lock.lock()
        generation += 1
        let continuation = self.continuation
        self.continuation = nil
        lock.unlock()
        continuation?.resume(returning: false)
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
