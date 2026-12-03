import Foundation
import Vision
import AppKit
let args = CommandLine.arguments.dropFirst()
for path in args {
  guard let img = NSImage(contentsOfFile: path),
        let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("### \(path)\n[unreadable]"); continue }
  let req = VNRecognizeTextRequest()
  req.recognitionLevel = .accurate
  req.usesLanguageCorrection = true
  req.recognitionLanguages = ["en-US","th-TH"]
  try? VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
  let obs = (req.results ?? []).sorted { a, b in
    let ay = a.boundingBox.midY, by = b.boundingBox.midY
    if abs(ay-by) > 0.012 { return ay > by }
    return a.boundingBox.minX < b.boundingBox.minX }
  print("### \((path as NSString).lastPathComponent)")
  for o in obs { if let t = o.topCandidates(1).first?.string { print(t) } }
}
