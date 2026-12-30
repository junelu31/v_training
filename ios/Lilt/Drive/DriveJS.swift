import Foundation
import JavaScriptCore

final class DriveJS {
    private let context: JSContext
    private let queue = DispatchQueue(label: "lilt.drive.js")

    init() {
        context = JSContext()!
        context.exceptionHandler = { _, exception in
            NSLog("Lilt JS error: %@", exception?.toString() ?? "unknown")
        }
        guard let url = Bundle.main.url(forResource: "drive-engine", withExtension: "js"),
              let source = try? String(contentsOf: url, encoding: .utf8) else {
            fatalError("drive-engine.js is missing from the app bundle.")
        }
        context.evaluateScript(source)
    }

    func setTurnHandler(_ handler: @escaping () -> Void) {
        queue.sync {
            let block: @convention(block) () -> Void = handler
            context.setObject(block, forKeyedSubscript: "LiltNativeTurn" as NSString)
        }
    }

    func configure(state: [String: Any], voice: String, practiceMode: String, focus: Bool, breath: Bool) -> [String: Any] {
        callDict("configure", [["state": state, "voice": voice, "practiceMode": practiceMode, "focus": focus, "breath": breath]])
    }

    func start() -> [String: Any] {
        callDict("start", [])
    }

    func pushSamples(_ samples: [Float], sampleRate: Double) -> Float {
        queue.sync {
            guard let drive = context.objectForKeyedSubscript("LiltDrive") else { return 0 }
            let array = jsFloat32(samples)
            let result = drive.invokeMethod("pushSamples", withArguments: [array, sampleRate])
            return Float(result?.objectForKeyedSubscript("rms")?.toDouble() ?? 0)
        }
    }

    func setSpeaking(_ active: Bool) {
        _ = call("setSpeaking", [active])
    }

    func takeTurn() -> (samples: [Float], sampleRate: Int)? {
        queue.sync {
            guard let drive = context.objectForKeyedSubscript("LiltDrive"),
                  let turn = drive.invokeMethod("takeTurn", withArguments: []),
                  !turn.isNull, !turn.isUndefined else { return nil }
            let rate = Int(turn.objectForKeyedSubscript("sampleRate")?.toInt32() ?? 16000)
            let samples = floats(from: turn.objectForKeyedSubscript("samples"))
            return (samples, rate)
        }
    }

    func plan(cloud: [String: Any]) -> [String: Any] {
        callDict("plan", [cloud])
    }

    func speechPlan(_ text: String, coach: Bool) -> [[String: Any]] {
        queue.sync {
            guard let drive = context.objectForKeyedSubscript("LiltDrive"),
                  let value = drive.invokeMethod("speechPlan", withArguments: [text, coach]),
                  let array = value.toArray() as? [[String: Any]] else { return [] }
            return array
        }
    }

    func wantsBreath(_ text: String) -> Bool {
        call("wantsBreath", [text])?.toBool() ?? false
    }

    func breathClip(sampleRate: Double) -> [Float] {
        queue.sync {
            guard let drive = context.objectForKeyedSubscript("LiltDrive") else { return [] }
            return floats(from: drive.invokeMethod("breathClip", withArguments: [sampleRate]))
        }
    }

    func auroraStandIns() -> [String] {
        queue.sync {
            guard let drive = context.objectForKeyedSubscript("LiltDrive"),
                  let value = drive.invokeMethod("auroraStandIns", withArguments: []) else { return [] }
            return value.toArray() as? [String] ?? []
        }
    }

    func contour(samples: [Float], sampleRate: Double, url: String) {
        queue.sync {
            guard let drive = context.objectForKeyedSubscript("LiltDrive") else { return }
            _ = drive.invokeMethod("contourForClip", withArguments: [jsFloat32(samples), sampleRate, url])
        }
    }

    func lane() -> [String: Any] {
        callDict("lane", [])
    }

    func setFocus(_ on: Bool) -> Bool {
        call("setFocus", [on])?.toBool() ?? on
    }

    func setBreath(_ on: Bool) -> Bool {
        call("setBreath", [on])?.toBool() ?? on
    }

    func toggleVoice() -> [String: Any] {
        callDict("toggleVoice", [])
    }

    func setPracticeMode(_ mode: String) {
        _ = call("setPracticeMode", [mode])
    }

    func finishAnswer() {
        _ = call("finishAnswer", [])
    }

    func pauseFromInterrupt() {
        _ = call("pauseFromInterrupt", [])
    }

    func resumeFromInterrupt() {
        _ = call("resumeFromInterrupt", [])
    }

    func endPractice() -> [String: Any] {
        callDict("endPractice", [])
    }

    func checkpoint() -> [String: Any] {
        callDict("checkpoint", [])
    }

    func rememberDrive(_ entry: [String: Any]) -> [String: Any] {
        callDict("rememberDrive", [entry])
    }

    func mergeAccount(server: [String: Any]?, local: [String: Any]?) -> [String: Any] {
        callDict("mergeAccount", [server ?? [:], local ?? [:]])
    }

    func prepareSave(_ state: [String: Any]) -> [String: Any] {
        callDict("prepareSave", [state])
    }

    func account() -> [String: Any] {
        callDict("account", [])
    }

    func ui() -> [String: Any] {
        callDict("ui", [])
    }

    private func call(_ method: String, _ args: [Any]) -> JSValue? {
        queue.sync {
            context.objectForKeyedSubscript("LiltDrive")?.invokeMethod(method, withArguments: args)
        }
    }

    private func callDict(_ method: String, _ args: [Any]) -> [String: Any] {
        queue.sync {
            guard let value = context.objectForKeyedSubscript("LiltDrive")?.invokeMethod(method, withArguments: args),
                  let dict = value.toDictionary() as? [String: Any] else { return [:] }
            return dict
        }
    }

    private func jsFloat32(_ samples: [Float]) -> JSValue {
        let array = JSValue(newArrayIn: context)!
        for (index, sample) in samples.enumerated() {
            array.setValue(sample, at: index)
        }
        return context.objectForKeyedSubscript("Float32Array")!.construct(withArguments: [array])
    }

    private func floats(from value: JSValue?) -> [Float] {
        guard let value, !value.isUndefined, !value.isNull else { return [] }
        let length = Int(value.objectForKeyedSubscript("length")?.toInt32() ?? 0)
        var out = [Float](repeating: 0, count: length)
        for index in 0..<length {
            out[index] = Float(value.objectAtIndexedSubscript(index)?.toDouble() ?? 0)
        }
        return out
    }
}
