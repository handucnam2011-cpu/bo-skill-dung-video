// Dò mặt + môi + mũi bằng Apple Vision. Dùng: mat <ảnh1> <ảnh2> ...  → mỗi dòng JSON: {"f":..., "mat":[{"x","y","w","h","moi":[x0,y0,x1,y1],"mui":[...]}]} (toạ độ 0..1, gốc trên-trái)
import Vision
import Foundation
import CoreImage

func box(_ pts: [CGPoint], _ fb: CGRect) -> [Double] {
    var x0 = 9.0, y0 = 9.0, x1 = -9.0, y1 = -9.0
    for p in pts {
        let x = Double(fb.minX + p.x * fb.width), y = 1.0 - Double(fb.minY + p.y * fb.height)
        x0 = min(x0, x); x1 = max(x1, x); y0 = min(y0, y); y1 = max(y1, y)
    }
    return [x0, y0, x1, y1]
}
for path in CommandLine.arguments.dropFirst() {
    var out: [String: Any] = ["f": path, "mat": []]
    guard let img = CIImage(contentsOf: URL(fileURLWithPath: path)) else { out["loi"] = "khong-doc-duoc"; print(String(data: try! JSONSerialization.data(withJSONObject: out), encoding: .utf8)!); continue }
    let req = VNDetectFaceLandmarksRequest()
    let h = VNImageRequestHandler(ciImage: img, options: [:])
    try? h.perform([req])
    var arr: [[String: Any]] = []
    for r in (req.results ?? []) {
        let fb = r.boundingBox
        var d: [String: Any] = ["x": Double(fb.minX), "y": 1.0 - Double(fb.maxY), "w": Double(fb.width), "h": Double(fb.height)]
        if let lm = r.landmarks {
            if let l = lm.outerLips { d["moi"] = box(l.normalizedPoints, fb) }
            if let n = lm.nose { d["mui"] = box(n.normalizedPoints, fb) }
        }
        arr.append(d)
    }
    out["mat"] = arr
    print(String(data: try! JSONSerialization.data(withJSONObject: out), encoding: .utf8)!)
}
