import Foundation

enum LiltAPIError: LocalizedError {
    case message(String)
    case status(Int, String)

    var errorDescription: String? {
        switch self {
        case .message(let text): return text
        case .status(_, let text): return text
        }
    }
}

final class LiltAPI {
    static let shared = LiltAPI()
    static let origin = "https://lilt.junelu31.workers.dev"

    private let session: URLSession
    private let cookieStore = HTTPCookieStorage.shared

    private init() {
        let config = URLSessionConfiguration.default
        config.httpCookieStorage = cookieStore
        config.httpCookieAcceptPolicy = .always
        config.httpShouldSetCookies = true
        config.timeoutIntervalForRequest = 20
        session = URLSession(configuration: config)
        restoreCookies()
    }

    func login(email: String, password: String) async throws -> [String: Any] {
        try await json(path: "/api/auth/login", method: "POST", body: ["email": email, "password": password])
    }

    func me() async throws -> [String: Any] {
        try await json(path: "/api/auth/me", method: "GET")
    }

    func logout() async throws {
        _ = try await json(path: "/api/auth/logout", method: "POST", body: [:])
        clearCookies()
    }

    func loadState() async throws -> (state: [String: Any]?, version: Int) {
        let result = try await json(path: "/api/state", method: "GET")
        let version = result["version"] as? Int ?? 0
        return (result["state"] as? [String: Any], version)
    }

    func saveState(_ state: [String: Any], version: Int) async throws -> Int {
        do {
            let result = try await json(path: "/api/state", method: "PUT", body: ["state": state, "version": version])
            return result["version"] as? Int ?? version
        } catch LiltAPIError.status(409, _) {
            throw LiltAPIError.status(409, "Progress changed in another tab or device.")
        }
    }

    func driveTurn(audioBase64: String, say: String = "") async throws -> [String: Any] {
        try await json(
            path: "/api/drive/turn",
            method: "POST",
            body: ["audioBase64": audioBase64, "say": say],
            timeout: 6
        )
    }

    func cloudSpeech(_ text: String) async throws -> Data? {
        let result = try await driveTurn(audioBase64: "", say: text)
        guard let speech = result["speech"] as? [String: Any],
              let encoded = speech["audioBase64"] as? String,
              let data = Data(base64Encoded: encoded) else { return nil }
        return data
    }

    func downloadClip(path: String) async throws -> URL {
        let cache = clipCacheURL(path)
        if FileManager.default.fileExists(atPath: cache.path) { return cache }
        guard let url = URL(string: "\(Self.origin)/\(path)") else {
            throw LiltAPIError.message("Missing clip path.")
        }
        let (temp, response) = try await session.download(from: url)
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw LiltAPIError.status(status, "Clip download failed.") }
        try FileManager.default.createDirectory(at: cache.deletingLastPathComponent(), withIntermediateDirectories: true)
        if FileManager.default.fileExists(atPath: cache.path) {
            try FileManager.default.removeItem(at: cache)
        }
        try FileManager.default.moveItem(at: temp, to: cache)
        return cache
    }

    private func clipCacheURL(_ path: String) -> URL {
        let root = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask)[0]
        return root.appendingPathComponent("lilt-voice").appendingPathComponent(path)
    }

    private func json(path: String, method: String, body: [String: Any]? = nil, timeout: TimeInterval = 20) async throws -> [String: Any] {
        guard let url = URL(string: Self.origin + path) else { throw LiltAPIError.message("Bad URL.") }
        var request = URLRequest(url: url, timeoutInterval: timeout)
        request.httpMethod = method
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.setValue(Self.origin, forHTTPHeaderField: "Origin")
        if let body {
            request.httpBody = try JSONSerialization.data(withJSONObject: body)
        }
        let (data, response) = try await session.data(for: request)
        persistCookies()
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        let object = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] ?? [:]
        if status >= 400 {
            throw LiltAPIError.status(status, object["error"] as? String ?? "Request failed.")
        }
        return object
    }

    private func persistCookies() {
        let cookies = cookieStore.cookies(for: URL(string: Self.origin)!) ?? []
        let stored = cookies.compactMap { cookie -> [HTTPCookiePropertyKey: Any]? in
            cookie.properties
        }
        UserDefaults.standard.set(stored, forKey: "lilt.cookies")
    }

    private func restoreCookies() {
        guard let stored = UserDefaults.standard.array(forKey: "lilt.cookies") as? [[HTTPCookiePropertyKey: Any]] else { return }
        for props in stored {
            if let cookie = HTTPCookie(properties: props) {
                cookieStore.setCookie(cookie)
            }
        }
    }

    private func clearCookies() {
        let url = URL(string: Self.origin)!
        for cookie in cookieStore.cookies(for: url) ?? [] {
            cookieStore.deleteCookie(cookie)
        }
        UserDefaults.standard.removeObject(forKey: "lilt.cookies")
    }
}

enum WAVEncoder {
    static func base64(samples: [Float], sampleRate: Int) -> String {
        var data = Data()
        func append(_ string: String) { data.append(contentsOf: string.utf8) }
        func append32(_ value: UInt32) {
            var next = value.littleEndian
            data.append(Data(bytes: &next, count: 4))
        }
        func append16(_ value: UInt16) {
            var next = value.littleEndian
            data.append(Data(bytes: &next, count: 2))
        }
        let payload = samples.count * 2
        append("RIFF")
        append32(UInt32(36 + payload))
        append("WAVE")
        append("fmt ")
        append32(16)
        append16(1)
        append16(1)
        append32(UInt32(sampleRate))
        append32(UInt32(sampleRate * 2))
        append16(2)
        append16(16)
        append("data")
        append32(UInt32(payload))
        for sample in samples {
            let clamped = max(-1, min(1, sample))
            var value = Int16(clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff).littleEndian
            data.append(Data(bytes: &value, count: 2))
        }
        return data.base64EncodedString()
    }
}
