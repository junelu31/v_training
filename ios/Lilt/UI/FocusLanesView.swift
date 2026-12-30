import SwiftUI

struct FocusLanesView: View {
    let lane: [String: Any]

    var body: some View {
        Canvas { context, size in
            let target = lane["target"] as? [String: Any]
            let live = lane["live"] as? [[String: Any]] ?? []
            let floor = lane["floorHz"] as? Double ?? 160
            drawLane(
                context: context,
                rect: CGRect(x: 0, y: 18, width: size.width, height: size.height * 0.38),
                title: "Pitch",
                target: points(target?["pitch"], key: "hz"),
                live: live.compactMap { row in
                    guard let t = row["t"] as? Double, let hz = row["hz"] as? Double else { return nil }
                    return (t, hz)
                },
                floor: floor,
                pitch: true
            )
            drawLane(
                context: context,
                rect: CGRect(x: 0, y: size.height * 0.55, width: size.width, height: size.height * 0.38),
                title: "Resonance",
                target: points(target?["resonance"], key: "f2"),
                live: live.compactMap { row in
                    guard let t = row["t"] as? Double, let f2 = row["f2"] as? Double else { return nil }
                    return (t, f2)
                },
                floor: 650,
                pitch: false
            )
        }
        .background(Color(red: 0.08, green: 0.07, blue: 0.06))
    }

    private func points(_ raw: Any?, key: String) -> [(Double, Double)] {
        let rows = raw as? [[String: Any]] ?? []
        return rows.compactMap { row in
            guard let t = number(row["t"]), let value = number(row[key]) else { return nil }
            return (t, value)
        }
    }

    private func number(_ value: Any?) -> Double? {
        if let value = value as? Double { return value }
        if let value = value as? Int { return Double(value) }
        if let value = value as? NSNumber { return value.doubleValue }
        return nil
    }

    private func drawLane(
        context: GraphicsContext,
        rect: CGRect,
        title: String,
        target: [(Double, Double)],
        live: [(Double, Double)],
        floor: Double,
        pitch: Bool
    ) {
        context.fill(Path(rect), with: .color(Color(red: 0.11, green: 0.10, blue: 0.09)))
        context.draw(Text(title).font(.caption).foregroundColor(.white), at: CGPoint(x: 12, y: rect.minY - 10), anchor: .leading)
        let values = (target + live).map(\.1) + [floor]
        let lo = (values.min() ?? (pitch ? 120 : 650)) - 10
        let hi = (values.max() ?? (pitch ? 240 : 2700)) + 10
        func y(_ value: Double) -> CGFloat {
            let span = max(hi - lo, 1)
            return rect.maxY - CGFloat((value - lo) / span) * rect.height
        }
        func x(_ t: Double, duration: Double) -> CGFloat {
            rect.minX + CGFloat(t / max(duration, 0.4)) * rect.width
        }
        let duration = max(target.last?.0 ?? 0, live.last?.0 ?? 0, 0.4)
        stroke(context, points: target, duration: duration, rect: rect, x: x, y: y, color: .white.opacity(0.7))
        stroke(context, points: live, duration: duration, rect: rect, x: x, y: y, color: .green)
    }

    private func stroke(
        _ context: GraphicsContext,
        points: [(Double, Double)],
        duration: Double,
        rect: CGRect,
        x: (Double, Double) -> CGFloat,
        y: (Double) -> CGFloat,
        color: Color
    ) {
        guard points.count > 1 else { return }
        var path = Path()
        path.move(to: CGPoint(x: x(points[0].0, duration), y: y(points[0].1)))
        for point in points.dropFirst() {
            path.addLine(to: CGPoint(x: x(point.0, duration), y: y(point.1)))
        }
        context.stroke(path, with: .color(color), lineWidth: 2)
    }
}
