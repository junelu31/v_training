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

        speaker.markInterrupted()
        player.finish(.interrupted)
        if interrupt == .call {
            // Interruption end is what makes the speaker ready again.
            try? await Task.sleep(nanoseconds: 20_000_000)
            XCTAssertEqual(speaker.completedLines, [])
        }
        player.allowImmediatePlayback()
        speaker.markReady()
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
