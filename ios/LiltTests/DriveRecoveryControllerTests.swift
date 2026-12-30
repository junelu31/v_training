import XCTest
@testable import Lilt

@MainActor
final class DriveRecoveryControllerTests: XCTestCase {
    func testConfigurationAndRouteChangesDuringCallDoNotReplayUntilCallEnds() async {
        let harness = CallHarness()
        let speak = Task { await harness.speaker.speak("Who is arriving?", coach: false) }
        await harness.player.waitUntilStarted()

        harness.controller.interruptionBegan(sessionRunning: true)
        harness.player.finish(.interrupted)
        await harness.controller.handleRouteOrConfigurationChange(sessionRunning: true)
        await harness.controller.handleRouteOrConfigurationChange(sessionRunning: true)
        harness.controller.markReadyIfAllowed()
        try? await Task.sleep(nanoseconds: 40_000_000)

        XCTAssertTrue(harness.controller.interrupted)
        XCTAssertTrue(harness.controller.rebuildNeeded)
        XCTAssertEqual(harness.engine.restarts, 0)
        XCTAssertEqual(harness.player.starts, ["Who is arriving?"])
        XCTAssertEqual(harness.speaker.completedLines, [])

        harness.player.allowImmediatePlayback()
        await harness.controller.interruptionEnded()
        await speak.value

        XCTAssertFalse(harness.controller.interrupted)
        XCTAssertEqual(harness.engine.restarts, 1)
        XCTAssertEqual(harness.player.starts, ["Who is arriving?", "Who is arriving?"])
        XCTAssertEqual(harness.speaker.completedLines, ["Who is arriving?"])
    }

    func testStopDuringCallAfterRouteAndConfigurationChangesCancelsCleanly() async {
        let harness = CallHarness()
        let speak = Task { await harness.speaker.speak("Who is arriving?", coach: false) }
        await harness.player.waitUntilStarted()

        harness.controller.interruptionBegan(sessionRunning: true)
        harness.player.finish(.interrupted)
        await harness.controller.handleRouteOrConfigurationChange(sessionRunning: true)
        await harness.controller.handleRouteOrConfigurationChange(sessionRunning: true)
        harness.controller.clearForStop()
        harness.speaker.stop()
        await speak.value

        XCTAssertFalse(harness.controller.interrupted)
        XCTAssertEqual(harness.engine.restarts, 0)
        XCTAssertEqual(harness.player.starts, ["Who is arriving?"])
        XCTAssertEqual(harness.speaker.completedLines, [])
    }
}

@MainActor
private final class CallHarness {
    let speaker = DriveSpeaker()
    let player = FakeCallPlayer()
    let engine = FakeCallEngine()
    let controller: DriveRecoveryController

    init() {
        controller = DriveRecoveryController(speaker: speaker)
        controller.sessionStarted()
        controller.recoverEngine = { [engine] in engine.restart() }
        controller.startEngine = { [engine] in engine.restart() }
        controller.engineIsRunning = { [engine] in engine.running }
        controller.pauseEngine = { [engine] in engine.pause() }
        speaker.playLine = { [player] text, _ in await player.play(text) }
        engine.running = true
    }
}

@MainActor
private final class FakeCallEngine {
    var running = false
    private(set) var restarts = 0

    func pause() {
        running = false
    }

    func restart() {
        restarts += 1
        running = true
    }
}

@MainActor
private final class FakeCallPlayer {
    private(set) var starts: [String] = []
    private var pending: CheckedContinuation<ClipResult, Never>?
    private var started: CheckedContinuation<Void, Never>?
    private var immediate = false

    func play(_ text: String) async -> ClipResult {
        starts.append(text)
        started?.resume()
        started = nil
        if immediate { return .played }
        return await withCheckedContinuation { continuation in
            pending = continuation
        }
    }

    func waitUntilStarted() async {
        if !starts.isEmpty { return }
        await withCheckedContinuation { continuation in
            started = continuation
        }
    }

    func finish(_ result: ClipResult) {
        pending?.resume(returning: result)
        pending = nil
    }

    func allowImmediatePlayback() {
        immediate = true
    }
}
