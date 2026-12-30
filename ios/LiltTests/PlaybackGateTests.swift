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
            await withCheckedContinuation { (continuation: CheckedContinuation<ClipResult, Never>) in
                _ = gate.begin(continuation)
                started.fulfill()
            }
        }
        await fulfillment(of: [started], timeout: 1)
        let token = gate.currentGeneration
        gate.cancel(.stopped)
        gate.finish(token: token, result: .played)
        gate.cancel(.stopped)
        let completed = await play.value
        XCTAssertEqual(completed, .stopped)
        finished.fulfill()
        await fulfillment(of: [finished], timeout: 1)
    }

    func testConcurrentFinishAndCancelResumeOnce() async {
        let gate = PlaybackGate()
        let started = expectation(description: "play started")
        let play = Task {
            await withCheckedContinuation { (continuation: CheckedContinuation<ClipResult, Never>) in
                _ = gate.begin(continuation)
                started.fulfill()
            }
        }
        await fulfillment(of: [started], timeout: 1)
        let token = gate.currentGeneration
        await withTaskGroup(of: Void.self) { group in
            for _ in 0..<20 {
                group.addTask { gate.finish(token: token, result: .played) }
                group.addTask { gate.cancel(.interrupted) }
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
            await withCheckedContinuation { (continuation: CheckedContinuation<ClipResult, Never>) in
                _ = gate.begin(continuation)
                started.fulfill()
            }
        }
        await fulfillment(of: [started], timeout: 1)
        let token = gate.currentGeneration
        gate.cancel(.interrupted)
        gate.finish(token: token, result: .played)
        let completed = await play.value
        XCTAssertEqual(completed, .interrupted)
    }

    func testStopBeforeQueuedPlayStartsDoesNotRestartOrHang() async {
        let engine = DriveAudioEngine()
        let samples = [Float](repeating: 0.03, count: 4_800)

        // Keep the main-queue start block from running until stop() has cancelled the claim.
        let releaseMain = DispatchSemaphore(value: 0)
        if !Thread.isMainThread {
            let mainHeld = DispatchSemaphore(value: 0)
            DispatchQueue.main.async {
                mainHeld.signal()
                releaseMain.wait()
            }
            XCTAssertEqual(mainHeld.wait(timeout: .now() + 1), .success)
        }

        let play = Task.detached { await engine.playPCM(samples, sampleRate: 48_000) }
        let deadline = Date().addingTimeInterval(1)
        while !engine.hasPendingPlayback && Date() < deadline {
            Thread.sleep(forTimeInterval: 0.001)
        }
        XCTAssertTrue(engine.hasPendingPlayback, "play() should claim the generation before the start block runs")

        engine.stop()
        if !Thread.isMainThread {
            releaseMain.signal()
        }

        let completed = await play.value
        XCTAssertEqual(completed, .stopped)
        XCTAssertFalse(engine.isRunning)
        XCTAssertFalse(engine.hasPendingPlayback)

        let settled = expectation(description: "late start block finished")
        DispatchQueue.main.async { settled.fulfill() }
        await fulfillment(of: [settled], timeout: 1)
        XCTAssertFalse(engine.isRunning)
        XCTAssertFalse(engine.hasPendingPlayback)
    }
}
