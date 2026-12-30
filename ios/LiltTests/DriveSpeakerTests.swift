import XCTest
@testable import Lilt

@MainActor
final class DriveSpeakerTests: XCTestCase {
    func testRouteChangeDuringOpeningReplaysOnce() async {
        await assertReplaysOnce(line: "Who is arriving?", coach: false, interrupt: .routeChange)
    }

    func testRouteChangeMidFeedbackReplaysOnce() async {
        await assertReplaysOnce(line: "Lift the end of the word the way I do.", coach: true, interrupt: .routeChange)
    }

    func testInterruptionBeginAndEndMidClipReplaysOnce() async {
        await assertReplaysOnce(line: "Who is arriving?", coach: false, interrupt: .call)
    }

    func testStopNeverReplays() async {
        let speaker = DriveSpeaker()
        let player = FakeLinePlayer()
        speaker.playLine = { text, _ in await player.play(text) }

        let speak = Task { await speaker.speak("Who is arriving?", coach: false) }
        await player.waitUntilStarted()
        speaker.stop()
        player.finish(.stopped)
        await speak.value

        XCTAssertEqual(player.starts, ["Who is arriving?"])
        XCTAssertEqual(speaker.completedLines, [])
    }

    func testEndPracticeThenSecondStartSpeaksOpening() async {
        await assertSecondStartSpeaksOpening()
    }

    func testStopLiltThenStartSpeaksOpening() async {
        await assertSecondStartSpeaksOpening()
    }

    func testFailedCallRecoveryDoesNotHangOrLoop() async {
        let speaker = DriveSpeaker()
        speaker.recoveryTimeout = 0.15
        let player = FakeLinePlayer()
        var standIns = 0
        var errors: [String] = []
        speaker.playLine = { text, _ in await player.play(text) }
        speaker.playStandIn = {
            standIns += 1
            return .failed
        }
        speaker.onSpeechError = { errors.append($0) }

        let speak = Task { await speaker.speak("Lift the end of the word the way I do.", coach: true) }
        await player.waitUntilStarted()
        speaker.markInterrupted(.interruption)
        player.finish(.interrupted)
        speaker.markRecoveryFailed()
        await speak.value

        XCTAssertEqual(player.starts.count, 1)
        XCTAssertEqual(standIns, 1)
        XCTAssertEqual(errors, ["Audio did not resume. Open Lilt to continue."])
        XCTAssertEqual(speaker.completedLines, [])
    }

    func testFailedRouteRecoveryDoesNotLoop() async {
        let speaker = DriveSpeaker()
        speaker.recoveryTimeout = 0.15
        speaker.maxInterruptedRetries = 2
        var starts = 0
        speaker.playLine = { _, _ in
            starts += 1
            return .interrupted
        }
        speaker.onSpeechError = { _ in }

        speaker.markReady(engineRunning: false)
        await speaker.speak("Who is arriving?", coach: false)

        XCTAssertLessThanOrEqual(starts, 1)
        XCTAssertEqual(speaker.completedLines, [])
    }

    func testLongCallStillReplaysOnceAfterReady() async {
        let speaker = DriveSpeaker()
        speaker.recoveryTimeout = 0.05
        let player = FakeLinePlayer()
        speaker.playLine = { text, _ in await player.play(text) }

        let speak = Task { await speaker.speak("Who is arriving?", coach: false) }
        await player.waitUntilStarted()
        speaker.markInterrupted(.interruption)
        player.finish(.interrupted)
        // Longer than the old 2 s recovery timeout. A call must still replay.
        try? await Task.sleep(nanoseconds: 2_100_000_000)
        XCTAssertEqual(speaker.completedLines, [])
        player.allowImmediatePlayback()
        speaker.markReady(engineRunning: true)
        await speak.value

        XCTAssertEqual(player.starts, ["Who is arriving?", "Who is arriving?"])
        XCTAssertEqual(speaker.completedLines, ["Who is arriving?"])
    }

    func testStopDuringLongInterruptionWaitCancelsCleanly() async {
        let speaker = DriveSpeaker()
        let player = FakeLinePlayer()
        speaker.playLine = { text, _ in await player.play(text) }

        let speak = Task { await speaker.speak("Who is arriving?", coach: false) }
        await player.waitUntilStarted()
        speaker.markInterrupted(.interruption)
        player.finish(.interrupted)
        try? await Task.sleep(nanoseconds: 50_000_000)
        speaker.stop()
        await speak.value

        XCTAssertEqual(player.starts, ["Who is arriving?"])
        XCTAssertEqual(speaker.completedLines, [])
    }

    func testRouteRestartTimeoutFiresWithoutHanging() async {
        let speaker = DriveSpeaker()
        speaker.recoveryTimeout = 0.05
        speaker.sleep = { _ in }
        let player = FakeLinePlayer()
        var errors: [String] = []
        speaker.playLine = { text, _ in await player.play(text) }
        speaker.onSpeechError = { errors.append($0) }

        let speak = Task { await speaker.speak("Who is arriving?", coach: false) }
        await player.waitUntilStarted()
        speaker.markInterrupted(.routeRestart)
        player.finish(.interrupted)
        await speak.value

        XCTAssertEqual(player.starts, ["Who is arriving?"])
        XCTAssertEqual(speaker.completedLines, [])
        XCTAssertEqual(errors, ["Audio did not resume. Open Lilt to continue."])
    }

    func testLateReadyAfterRouteTimeoutDoesNotHang() async {
        let speaker = DriveSpeaker()
        speaker.recoveryTimeout = 0.05
        let player = FakeLinePlayer()
        speaker.playLine = { text, _ in await player.play(text) }
        speaker.onSpeechError = { _ in }

        let speak = Task { await speaker.speak("Who is arriving?", coach: false) }
        await player.waitUntilStarted()
        speaker.markInterrupted(.routeRestart)
        player.finish(.interrupted)
        try? await Task.sleep(nanoseconds: 120_000_000)
        speaker.markReady(engineRunning: true)
        await speak.value

        XCTAssertEqual(speaker.completedLines, [])
    }

    private func assertSecondStartSpeaksOpening() async {
        let speaker = DriveSpeaker()
        let player = FakeLinePlayer()
        player.allowImmediatePlayback()
        speaker.playLine = { text, _ in await player.play(text) }

        speaker.beginSession()
        await speaker.speak("Who is arriving?", coach: false)
        speaker.stop()
        speaker.beginSession()
        await speaker.speak("Who is arriving?", coach: false)

        XCTAssertEqual(player.starts, ["Who is arriving?", "Who is arriving?"])
        XCTAssertEqual(speaker.completedLines, ["Who is arriving?"])
    }

    private enum InterruptKind {
        case routeChange
        case call
    }

    private func assertReplaysOnce(line: String, coach: Bool, interrupt: InterruptKind) async {
        let speaker = DriveSpeaker()
        let player = FakeLinePlayer()
        speaker.playLine = { text, _ in await player.play(text) }

        let speak = Task { await speaker.speak(line, coach: coach) }
        await player.waitUntilStarted()

        speaker.markInterrupted(interrupt == .call ? .interruption : .routeRestart)
        player.finish(.interrupted)
        if interrupt == .call {
            // Interruption end is what makes the speaker ready again.
            try? await Task.sleep(nanoseconds: 20_000_000)
            XCTAssertEqual(speaker.completedLines, [])
        }
        player.allowImmediatePlayback()
        speaker.markReady(engineRunning: true)
        await speak.value

        XCTAssertEqual(player.starts, [line, line])
        XCTAssertEqual(speaker.completedLines, [line])
    }
}

@MainActor
private final class FakeLinePlayer {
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
