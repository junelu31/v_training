import AVFoundation
import XCTest
@testable import Lilt

final class AudioPlaybackFormatTests: XCTestCase {
    func testAuroraClipConvertsFrom24kHzToPlayerFormat() throws {
        try assertClipConverts(named: "aurora-8e9617b3", ext: "mp3")
    }

    func testBellaClipConvertsFrom24kHzToPlayerFormat() throws {
        try assertClipConverts(named: "bella-924d5fb0", ext: "mp3")
    }

    func testPCMAtOtherRatesConvertsToPlayerFormat() throws {
        let format = try XCTUnwrap(AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: 24_000, channels: 2, interleaved: false))
        let buffer = try XCTUnwrap(AVAudioPCMBuffer(pcmFormat: format, frameCapacity: 2400))
        buffer.frameLength = 2400
        if let channels = buffer.floatChannelData {
            for frame in 0..<2400 {
                channels[0][frame] = 0.1
                channels[1][frame] = -0.1
            }
        }
        let playable = try XCTUnwrap(AudioPlaybackFormat.convert(buffer))
        XCTAssertTrue(AudioPlaybackFormat.matches(playable.format, AudioPlaybackFormat.player))
        XCTAssertGreaterThan(playable.frameLength, 0)
    }

    private func assertClipConverts(named name: String, ext: String) throws {
        let url = try fixture(named: name, ext: ext)
        let decoded = try XCTUnwrap(AudioPlaybackFormat.read(url), "Could not decode \(name).\(ext)")
        XCTAssertEqual(decoded.format.sampleRate, 24_000, accuracy: 0.1)
        XCTAssertEqual(decoded.format.channelCount, 1)
        XCTAssertGreaterThan(decoded.frameLength, 0)
        let playable = try XCTUnwrap(AudioPlaybackFormat.convert(decoded))
        XCTAssertTrue(AudioPlaybackFormat.matches(playable.format, AudioPlaybackFormat.player))
        XCTAssertEqual(playable.format.sampleRate, 48_000, accuracy: 0.1)
        XCTAssertEqual(playable.format.channelCount, 1)
        XCTAssertGreaterThan(playable.frameLength, decoded.frameLength)
    }

    private func fixture(named name: String, ext: String) throws -> URL {
        let bundle = Bundle(for: AudioPlaybackFormatTests.self)
        if let url = bundle.url(forResource: name, withExtension: ext) {
            return url
        }
        if let url = bundle.url(forResource: name, withExtension: ext, subdirectory: "Fixtures") {
            return url
        }
        throw XCTSkip("Missing fixture \(name).\(ext)")
    }
}
