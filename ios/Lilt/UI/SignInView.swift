import SwiftUI

struct SignInView: View {
    @EnvironmentObject private var runtime: DriveRuntime
    @State private var email = ""
    @State private var password = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("LILT · DRIVE")
                .font(.caption)
                .tracking(2)
                .foregroundStyle(.secondary)
            Text("Sign in to start Drive.")
                .font(.largeTitle.bold())
            Text("Use the same email and password as the Lilt website. After you sign in, Drive starts without a tap.")
                .foregroundStyle(.secondary)
            TextField("Email", text: $email)
                .textContentType(.username)
                .keyboardType(.emailAddress)
                .textInputAutocapitalization(.never)
                .padding()
                .background(Color.white.opacity(0.08))
                .clipShape(RoundedRectangle(cornerRadius: 12))
            SecureField("Password", text: $password)
                .textContentType(.password)
                .padding()
                .background(Color.white.opacity(0.08))
                .clipShape(RoundedRectangle(cornerRadius: 12))
            if !runtime.authMessage.isEmpty {
                Text(runtime.authMessage)
                    .foregroundStyle(.orange)
            }
            Button(runtime.authBusy ? "Signing in…" : "Sign in") {
                Task { await runtime.signIn(email: email, password: password) }
            }
            .buttonStyle(.borderedProminent)
            .disabled(runtime.authBusy || email.isEmpty || password.isEmpty)
            Spacer()
        }
        .padding(24)
        .background(Color(red: 0.08, green: 0.07, blue: 0.06).ignoresSafeArea())
    }
}
