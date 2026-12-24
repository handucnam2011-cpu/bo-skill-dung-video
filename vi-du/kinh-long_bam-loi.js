// VÍ DỤ KÍNH LỎNG BÁM LỜI, viết cho clip của vi-du/tao_clip_thu.py. Lời: "Mỗi ngày mình trả lời cùng một câu hỏi. Mười người hỏi, mười lần gõ lại.
// Bây giờ mình viết một bài hướng dẫn. Ai hỏi thì gửi bài đó. Thời gian còn lại, mình làm việc khác."
// Lập luận: từ mười lần trả lời rời rạc → thành một bài gửi cho mọi người. Bộ vật: chín người hỏi và một cuốn sách.
// Dùng: tạo bài kinh-long từ clip thử, rồi chép file này đè lên bai/<TÊN>/canh.js. moc() báo không có trong lời nghĩa là máy nghe khác chữ: sửa moc-tu.json hoặc đổi cụm từ.
import {doan,tron,E,moc,nhom,nenClip,doMo,hien,theNguoi,theNghe,sach} from '/may/thu-vien.js';
const HOI=moc('người hỏi'),GO=moc('gõ lại'),VIET=moc('viết một'),GUI=moc('gửi'),HET=moc('thời gian');
const Q1=[HOI-.55,VIET-.75],Q2=[VIET-.25,HET-.10],MO=[Q1,Q2]; // hai quãng mờ; câu mở và câu kết để mặt nét
const NGUOI=[0,3,6,8,12,15,18,21,24],MAU=['cam','lam','la','sanho','vang','lam','cam','la','sanho']; // chín người khác nhau, mỗi người một vai
export function ve(t,anh){
  nenClip(t,anh,{mo:doMo(t,MO)});const a=hien(t,Q1),b=hien(t,Q2);
  if(a>0){const n=nhom();NGUOI.forEach((i,k)=>{const p=E.nay(doan(t,HOI-.42+k*.04,HOI+k*.04));if(p>0)theNguoi(n,t,i,{x:270+(k%3)*270,y:tron(520,250,Math.min(1,p))+Math.floor(k/3)*225,s:1.12*tron(.7,1,p),a:a*Math.min(1,p*2),sang:HOI+k*.05,mau:MAU[k]})}); // cả nhóm bật ra đúng chữ "người hỏi"
    theNghe(n,t,1,{x:540,y:950,s:1.15,a,vao:GO,bat:GO,tu:[0,200]});n.ve({t})}                                              // tin trả lời chạm chỗ đúng chữ "gõ"
  if(b>0){const p=E.io(doan(t,GUI-.45,GUI)),n=nhom();                                                                     // "gửi": sách thu nhỏ, người nhận hiện ra
    if(p>0){NGUOI.slice(0,6).forEach((i,k)=>theNguoi(n,t,i,{x:270+(k%3)*270,y:760+Math.floor(k/3)*225,s:1.12,a:b*p,nhan:GUI+k*.05,mau:MAU[k]}));n.ve({t})}
    sach(t,{x:540,y:tron(560,330,p),s:tron(1.25,.72,p),vao:VIET+.1,mo:.25+.3*E.io(doan(t,VIET+.2,VIET+1)),a:b})}
}
