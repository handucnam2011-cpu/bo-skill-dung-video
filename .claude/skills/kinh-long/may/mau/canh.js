// CẢNH KHỞI ĐẦU: mặt tràn khung → nền mờ, ba widget → mặt → nền mờ, điện thoại đổi màn → mặt.
// Chạy được ngay với mọi clip vì mốc tính theo độ dài. Khi làm thật, đổi từng mốc sang moc('từ được nói') để hình rơi đúng lời.
import {doan,tron,E,DAI,moc,nhom,widget,nenClip,doMo,hien,dienThoai,widgetTrongMay} from '/may/thu-vien.js';

// ===== QUÃNG MỜ: [giây bắt đầu mờ, giây bắt đầu nét lại]. Ví dụ thật: [moc('thiết kế')-.4, moc('khách')]. Câu mở và 1 giây cuối để trống
const Q1=[DAI*.14,DAI*.42],Q2=[DAI*.54,DAI*.82],MO=[Q1,Q2];
const SANG=[.24,.30,.36].map(p=>DAI*p);        // lúc từng widget được nói tới
const VAT=[[0,310,620],[5,770,505],[8,770,735]]; // [widget số mấy trong bảng kê, x, y]

export function ve(t,anh){
  nenClip(t,anh,{mo:doMo(t,MO)});              // luôn gọi đầu tiên: cảnh quay làm nền, mờ và tối trong các quãng trên
  const a=hien(t,Q1),b=hien(t,Q2);             // độ hiện của từng bộ hình, đã trễ hơn nền nên không đè lên mặt còn nét
  if(a>0){const n=nhom();VAT.forEach(([i,x,y],k)=>widget(n,t,i,{x,y:y+70*(1-a)+5*Math.sin(t*1.4+k),s:1.25*tron(.92,1,a),a,
      vao:Q1[0]+.4+k*.05,bat:SANG[k],xong:k<2?SANG[k]+DAI*.06:undefined,k:u=>E.io(doan(u,SANG[k],SANG[k]+.6))}));n.ve({t})}
  if(b>0){const s=.80*tron(.90,1,b);dienThoai(t,540,626+60*(1-b),s,s,.07*Math.sin((t-Q2[0])*1.2),b,{man:{tu:widgetTrongMay(t),den:'template',moc:DAI*.64}})}
}
// Tuỳ chọn: export const NHANH=[[1.2,1.9]]; ép chụp 16 mẫu ở quãng này (máy đã tự đo phần lớn chuyển động nhanh)
// Tuỳ chọn: export function veTren(c,t){} vẽ thêm lên trên cùng bằng canvas 2D
