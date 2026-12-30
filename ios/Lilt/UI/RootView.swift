import SwiftUI

struct RootView: View {
    @EnvironmentObject private var runtime: DriveRuntime

    var body: some View {
        Group {
            if runtime.signedIn {
                DriveView()
            } else {
                SignInView()
            }
        }
        .preferredColorScheme(.dark)
    }
}
