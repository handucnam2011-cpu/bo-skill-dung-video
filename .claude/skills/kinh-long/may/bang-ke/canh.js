// Bảng kê mọi vật trong thư viện, mỗi giây một trang. Thêm trang: thêm một hàm vào TRANG, máy tự đếm. Vẽ lại: dung.py bang-ke
import {nhom,widget,thongBao,theNguoi,quang,dienThoai,widgetTrongMay,WG,DS,M,L1,spAnh,theMat,tai,ve2,NGHE,theNghe,XEP7,quay,cuaCuon,khoiGop,sanPham,sach} from '/may/thu-vien.js';
const TEN=['đồng hồ','đồng hồ cát','vòng','tiến độ','thanh phát','lịch','bấm giờ','hẹn giờ','sóng'];let N=[];
const nut=(n,mau,x,y,r=60)=>n.them({x,y,w:r,h:r,r:34,mau:M[mau],a:1,sang:1});
const y0=r=>290+r*560+140;
// mỗi trang nhận (nhóm, giây, số trang, ảnh mặt); trả 1 nếu đã tự vẽ nhóm
const TRANG=[
  (n,t,p,anh)=>{N.push(['widget(n, t, i, {...})  hàng trên: chờ, hàng dưới: đang nói tới',540,70,30]);
    TEN.forEach((s,i)=>{const c=i%3,r=(i-c)/3;for(const b of[0,1]){const x=(c+.5)*360-82+b*164,y=290+r*560;widget(n,t,i,{x,y,s:.44,bat:b?p-.5:undefined,k:.62})}N.push([`${i}  ${s} · ${WG[i].mau}`,(c+.5)*360,y0(r),28])})},
  (n,t,p,anh)=>{N.push(['thongBao(...)  trước và sau khi co',540,90,30]);thongBao(n,t,{x:330,y:220,toi:0});thongBao(n,t,{x:800,y:220,toi:-1,co:-.5});
    N.push(['màu M.*   (đỏ "do" chỉ cho thứ đang nói tới)',540,400,30]);Object.keys(M).forEach((k,i)=>{const x=130+(i%6)*164,y=520+Math.floor(i/6)*220;nut(n,k,x,y);N.push([k,x,y+104,26])});
    N.push(['spAnh',250,1010,30]);N.push(['theMat(...)  viền ngoài mép',740,1010,30]);
    n.ve({t});theMat(t,740,1330,480,528,0,1,anh);ve2(()=>tai(250,1130,1.6,1.6,0,1,()=>L1.drawImage(spAnh,-40,-40,80,80)));return 1},
  (n,t,p,anh)=>{[['widgetTrongMay(t)',280,470],['template',800,470],['congcu',280,1330],['nentang',800,1330]].forEach(([k,x,y],i)=>{dienThoai(t,x,y,.62,.62,0,1,{man:{tu:'template',den:i?k:widgetTrongMay(t,()=>.6),moc:p-3}});N.push([i?`'${k}'`:k,x,y+412,30])});return 1},
  (n,t,p,anh)=>{N.push(['theNguoi(n, t, i, {...})  DS[i], dáng cầm',540,60,30]);DS.slice(0,30).forEach((d,i)=>{const x=122+(i%5)*209,y=190+Math.floor(i/5)*290;theNguoi(n,t,i,{x,y,sang:0,nhan:0,mau:['cam','lam','la','sanho','vang'][(i*2+Math.floor(i/5))%5]});N.push([`${i} · ${d.tu}`,x,y+122,25])})},
  (n,t,p,anh)=>{N.push(['theNghe(n, t, i, {...})  NGHE[i], mỗi thẻ một cỡ thật',540,60,30]);
    NGHE.forEach((g,i)=>{const x=[190,540,880,170,520,880,150,640,210,880,560][i],y=[230,230,250,560,560,570,880,880,1230,1330,1230][i];theNghe(n,t,i,{x,y});N.push([`${i}  ${g.ten} · ${g.mau}`,x,y+g.h/2+44,25])})},
  (n,t,p,anh)=>{N.push(['quay(...) → theNghe(XEP7) → cuaCuon(k, ngay)',540,50,30]);[[300,.12,.3],[780,1,1]].forEach(([x,k,ngay],j)=>{const h=300,y=300;quay(t,{x,y,w:440,h});const m=nhom();XEP7.forEach((q,i)=>theNghe(m,t,i,{x:x+q[0]*.49,y:y+q[1]*.6,s:.47,toi:j*.7}));m.ve({t});cuaCuon(t,{x,y,w:440,h,k,ngay})});
    khoiGop(n,t,{x:200,y:690,s:.8});N.push(['khoiGop(...)',200,880,28]);n.ve({t});sanPham(t,'web',{x:710,y:700,s:.72,vao:p-1.6});N.push(["sanPham(t, 'web', {...})",710,975,28]);sach(t,{x:270,y:1330,s:1,vao:p-2,mo:.55});N.push(['sach(t, {mo})',270,1690,28]);sanPham(t,'khoahoc',{x:780,y:1370,s:.95,vao:p-1.8,nguoi:24});N.push(["sanPham(t, 'khoahoc', {...})",780,1735,28]);return 1},
];
export const SO_TRANG=TRANG.length;
export function ve(t,anh){N=[];const p=Math.floor(t),n=nhom();quang(1,{sang:.8,tam:[960,380,800]});if(!TRANG[p](n,t,p,anh))n.ve({t})}
export function veTren(c,t){for(const[s,x,y,co]of N){c.font=`600 ${co}px Montserrat`;c.textAlign='center';c.fillStyle='#fff';c.fillText(s,x,y)}c.textAlign='left'}
