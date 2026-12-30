import SwiftUI

struct DriveView: View {
    @EnvironmentObject private var runtime: DriveRuntime

    var body: some View {
        VStack(spacing: 16) {
            HStack {
                Text("DRIVE COACH")
                    .font(.caption)
                    .tracking(2)
                    .foregroundStyle(.secondary)
                Spacer()
                Button("Sign out") {
                    Task { await runtime.signOut() }
                }
                .font(.footnote)
            }
            if runtime.focus {
                FocusLanesView(lane: runtime.lane)
                    .frame(height: 180)
                    .clipShape(RoundedRectangle(cornerRadius: 16))
            }
            Text(runtime.line)
                .font(.title.bold())
                .multilineTextAlignment(.center)
                .frame(maxWidth: .infinity)
            if !runtime.sub.isEmpty {
                Text(runtime.sub)
                    .multilineTextAlignment(.center)
                    .foregroundStyle(.secondary)
            }
            GeometryReader { geo in
                Capsule()
                    .fill(Color.white.opacity(0.12))
                    .overlay(alignment: .leading) {
                        Capsule()
                            .fill(Color.green)
                            .frame(width: geo.size.width * CGFloat(runtime.level))
                    }
            }
            .frame(height: 8)
            if !runtime.heard.isEmpty {
                Text(runtime.heard)
                    .font(.footnote)
                    .foregroundStyle(.secondary)
            }
            if !runtime.progress.isEmpty {
                Text(runtime.progress)
                    .font(.footnote)
            }
            Text(runtime.status)
                .font(.footnote)
                .foregroundStyle(.secondary)
            if !runtime.wrapNotes.isEmpty {
                ScrollView {
                    Text(runtime.wrapNotes)
                        .frame(maxWidth: .infinity, alignment: .leading)
                }
                .frame(maxHeight: 140)
            }
            Spacer()
            Text(runtime.commands)
                .font(.footnote)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
            HStack {
                Button(runtime.focus ? "Focus on" : "Focus") { runtime.toggleFocus() }
                Button(runtime.breath ? "Breath on" : "Breath off") { runtime.toggleBreath() }
            }
            .buttonStyle(.bordered)
            Button(runtime.voiceButton) {
                Task { await runtime.toggleVoice() }
            }
            .buttonStyle(.borderedProminent)
            if runtime.conversation && runtime.running {
                Button("Done talking") { runtime.doneTalking() }
                    .buttonStyle(.bordered)
            }
            Toggle("Conversation", isOn: Binding(
                get: { runtime.conversation },
                set: { runtime.setConversation($0) }
            ))
            .disabled(runtime.running)
            if runtime.finished || !runtime.running {
                Button("Start Drive") { runtime.requestStart() }
                    .buttonStyle(.borderedProminent)
            }
            Button(runtime.finished ? "Done" : "End practice") {
                Task { await runtime.stopPractice(release: true) }
            }
            .buttonStyle(.bordered)
        }
        .padding(20)
        .background(Color(red: 0.08, green: 0.07, blue: 0.06).ignoresSafeArea())
    }
}
