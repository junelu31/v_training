import SwiftUI

@main
struct LiltApp: App {
    @StateObject private var runtime = DriveRuntime.shared

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(runtime)
                .onAppear {
                    runtime.prepare()
                }
        }
    }
}
