// Tách người khỏi nền cho cả đoạn. tach <danh-sach.txt> <thư mục ra> <siết thấp> <siết cao> [ngưỡng đứng yên] [thô: thư mục]
// Mỗi dòng danh sách: "<đường dẫn ảnh>" hoặc "#" (chỗ nối cảnh: không trộn qua đó).
// 1) Một yêu cầu Vision dùng cho cả chuỗi khung liền nhau (có nhớ khung trước). 2) Lọc 5 khung, điểm nào hình không đổi mới được trộn, nên không kéo bóng.
import Vision;import CoreImage;import Foundation;import ImageIO;import UniformTypeIdentifiers
let A=CommandLine.arguments,W=1080,H=1920,N=W*H
let ds=try! String(contentsOfFile:A[1],encoding:.utf8).split(separator:"\n").map(String.init),ra=A[2],lo=Float(A[3])!,hi=Float(A[4])!,ng=A.count>5 ? Float(A[5])! : 7
let tho:String?=A.count>6 ? A[6]:nil
let ctx=CIContext(options:[.workingColorSpace:NSNull(),.outputColorSpace:NSNull()]),gray=CGColorSpaceCreateDeviceGray(),srgb=CGColorSpace(name:CGColorSpace.sRGB)!
struct K{var ten:String;var m:[UInt8];var y:[UInt8]}
func ghi(_ m:[UInt8],_ ten:String,_ dir:String){ // đen, độ trong = mặt nạ: trang web dùng thẳng, khỏi đọc lại điểm ảnh
  var b=[UInt8](repeating:0,count:N*4);m.withUnsafeBufferPointer{p in b.withUnsafeMutableBufferPointer{q in for i in 0..<N{q[i*4+3]=p[i]}}}
  let d=CGDataProvider(data:Data(b) as CFData)!,im=CGImage(width:W,height:H,bitsPerComponent:8,bitsPerPixel:32,bytesPerRow:W*4,space:srgb,bitmapInfo:CGBitmapInfo(rawValue:CGImageAlphaInfo.premultipliedLast.rawValue),provider:d,decode:nil,shouldInterpolate:false,intent:.defaultIntent)!
  let f=CGImageDestinationCreateWithURL(URL(fileURLWithPath:dir+"/"+ten+".png") as CFURL,UTType.png.identifier as CFString,1,nil)!;CGImageDestinationAddImage(f,im,nil);CGImageDestinationFinalize(f)}
func lay(_ c:CIImage)->[UInt8]{var b=[UInt8](repeating:0,count:N);ctx.render(c,toBitmap:&b,rowBytes:W,bounds:CGRect(x:0,y:0,width:W,height:H),format:.L8,colorSpace:nil);return b}
var bang=[UInt8](repeating:0,count:256);for i in 0..<256{let x=min(1,max(0,(Float(i)/255-lo)/(hi-lo)));bang[i]=UInt8(255*x*x*(3-2*x)+0.5)}
var mu=[Float](repeating:0,count:256);for i in 0..<256{let d=Float(i)/ng;mu[i]=exp(-d*d)}
var tV=0.0,tL=0.0,tG=0.0,dem=0,rungTruoc=0.0,rungSau=0.0,diem=0.0
var cu:[UInt8]=[]
func loc(_ D:[K],_ i:Int){ // lọc khung i trong chuỗi liền nhau D
    let t0=Date();var o=[UInt8](repeating:0,count:N);let hs:[(Int,Float)]=[(-2,0.6),(-1,0.9),(1,0.9),(2,0.6)].filter{i+$0.0>=0&&i+$0.0<D.count}
    o.withUnsafeMutableBufferPointer{q in let Q=UnsafeMutableBufferPointer(rebasing:q[0..<N])
      DispatchQueue.concurrentPerform(iterations:8){k in for p in (N/8*k)..<(k==7 ? N:N/8*(k+1)){let y=Int(D[i].y[p]);var s=Float(D[i].m[p]),w:Float=1
        for(h,g)in hs{let e=D[i+h],c=g*mu[abs(Int(e.y[p])-y)];s+=c*Float(e.m[p]);w+=c}
        Q[p]=bang[Int(s/w+0.5)]}}}
    tL+=Date().timeIntervalSince(t0);let t1=Date();ghi(o,D[i].ten,ra);tG+=Date().timeIntervalSince(t1)
    if let t=tho{ghi(D[i].m.map{bang[Int($0)]},D[i].ten,t)}
    if !cu.isEmpty{var a=0,b=0;for p in stride(from:0,to:N,by:7){if abs(Int(D[i].y[p])-Int(D[i-1].y[p]))<3{let u=Int(bang[Int(D[i].m[p])]),v=Int(bang[Int(D[i-1].m[p])]);a+=abs(u-v);b+=abs(Int(o[p])-Int(cu[p]))}};rungTruoc+=Double(a);rungSau+=Double(b);diem+=1}
    cu=o}
var yc=VNGeneratePersonSegmentationRequest(),tay=VNSequenceRequestHandler()
func moi(){yc=VNGeneratePersonSegmentationRequest();yc.qualityLevel = .accurate;yc.outputPixelFormat=kCVPixelFormatType_OneComponent8;tay=VNSequenceRequestHandler()}
moi()
// lọc cuốn chiếu: xong khung nào ghi khung đó, chỉ giữ 5 khung trong bộ nhớ
var lo5:[K]=[],xong=0
func day(_ het:Bool){while xong<lo5.count&&(het||xong+2<lo5.count){loc(lo5,xong);xong+=1};while xong>2{lo5.removeFirst();xong-=1};if het{lo5=[];xong=0;cu=[]}}
for d in ds+["#"]{
  if d=="#"{day(true);moi();continue}
  autoreleasepool{let t0=Date(),im=CIImage(contentsOf:URL(fileURLWithPath:d))!;try! tay.perform([yc],on:im)
    var m=CIImage(cvPixelBuffer:yc.results![0].pixelBuffer);m=m.transformed(by:CGAffineTransform(scaleX:CGFloat(W)/m.extent.width,y:CGFloat(H)/m.extent.height))
    let v=CIVector(x:0.3,y:0.59,z:0.11,w:0),g=im.applyingFilter("CIColorMatrix",parameters:["inputRVector":v,"inputGVector":v,"inputBVector":v]).applyingGaussianBlur(sigma:1.5).cropped(to:im.extent)
    lo5.append(K(ten:URL(fileURLWithPath:d).deletingPathExtension().lastPathComponent,m:lay(m),y:lay(g)));tV+=Date().timeIntervalSince(t0);dem+=1}
  day(false)
}
print(String(format:"{\"khung\":%d,\"vision\":%.3f,\"loc\":%.3f,\"ghi\":%.3f,\"rung_tho_px\":%.0f,\"rung_loc_px\":%.0f}",dem,tV/Double(max(1,dem)),tL/Double(max(1,dem)),tG/Double(max(1,dem)),rungTruoc*7/255/max(1,diem),rungSau*7/255/max(1,diem)))
