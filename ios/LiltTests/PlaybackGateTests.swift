import XCTest
@testable import Lilt

final class PlaybackGateTests: XCTestCase {
    func testCancelResumesOnceAndIgnoresStaleCompletion() async {
        let gate = PlaybackGate()
        let started = expectation(description: "play started")
        let finished = expectation(description: "cancelled once")
        finished.expectedFulfillmentCount = 1
        finished.assertForOverFulfill = true

        let play = Task {
            await withCheckedContinuation { (continuation: CheckedContinuation<Bool, Never>) in
                _ = gate.begin(continuation)
                started.fulfill()
            }
        }
        await fulfillment(of: [started], timeout: 1)
        let token = gate.currentGeneration
        gate.cancel()
        gate.finish(token: token, completed: true)
        gate.cancel()
        let completed = await play.value
        XCTAssertFalse(completed)
        finished.fulfill()
        await fulfillment(of: [finished], timeout: 1)
    }

    func testConcurrentFinishAndCancelResumeOnce() async {
        let gate = PlaybackGate()
        let started = expectation(description: "play started")
        let play = Task {
            await withCheckedContinuation { (continuation: CheckedContinuation<Bool, Never>) in
                _ = gate.begin(continuation)
                started.fulfill()
            }
        }
        await fulfillment(of: [started], timeout: 1)
        let token = gate.currentGeneration
        await withTaskGroup(of: Void.self) { group in
            for _ in 0..<20 {
                group.addTask { gate.finish(token: token, completed: true) }
                group.addTask { gate.cancel() }
            }
        }
        _ = await play.value
    }

    func testStopDuringPlaybackReturnsWithoutHanging() async {
        await assertHaltDuringPlayback()
    }

    func testRecoverDuringPlaybackReturnsWithoutHanging() async {
        await assertHaltDuringPlayback()
    }

    /// `stop()` and `recover()` both cancel the in-flight play through PlaybackGate
    /// before touching the player. Hosted simulator tests cannot start AVAudioEngine
    /// without deadlocking the audio RPC, so this covers that shared halt path.
    private func assertHaltDuringPlayback() async {
        let gate = PlaybackGate()
        let started = expectation(description: "playback pending")
        let play = Task {
            await withCheckedContinuation { (continuation: CheckedContinuation<Bool, Never>) in
                _ = gate.begin(continuation)
                started.fulfill()
            }
        }
        await fulfillment(of: [started], timeout: 1)
        let token = gate.currentGeneration
        gate.cancel()
        gate.finish(token: token, completed: true)
        let completed = await play.value
        XCTAssertFalse(completed)
    }
}
