import AppIntents
import Foundation

struct StartLiltIntent: AppIntent {
    static var title: LocalizedStringResource = "Start Lilt"
    static var description = IntentDescription("Open Lilt and start Drive practice.")
    static var openAppWhenRun = true

    func perform() async throws -> some IntentResult {
        await MainActor.run {
            DriveRuntime.shared.requestStart()
        }
        return .result()
    }
}

struct StopLiltIntent: AudioPlaybackIntent {
    static var title: LocalizedStringResource = "Stop Lilt"
    static var description = IntentDescription("End Drive practice and release the microphone so music can resume.")
    static var openAppWhenRun = false

    func perform() async throws -> some IntentResult {
        await DriveRuntime.shared.endFromIntent()
        return .result()
    }
}

struct LiltShortcuts: AppShortcutsProvider {
    static var appShortcuts: [AppShortcut] {
        AppShortcut(
            intent: StartLiltIntent(),
            phrases: [
                "Start \(.applicationName)",
                "Start \(.applicationName) Drive",
                "Open \(.applicationName)"
            ],
            shortTitle: "Start Lilt",
            systemImageName: "car.fill"
        )
        AppShortcut(
            intent: StopLiltIntent(),
            phrases: [
                "Stop \(.applicationName)",
                "End \(.applicationName) practice",
                "Stop \(.applicationName) Drive"
            ],
            shortTitle: "Stop Lilt",
            systemImageName: "stop.fill"
        )
    }
}
