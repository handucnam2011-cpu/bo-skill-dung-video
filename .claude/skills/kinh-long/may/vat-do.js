// Vật cho các ý "bán hàng, công cụ, rào cản, vấn đề, lời mời": món đồ treo sào, màn quản lý kho, biểu đồ, toà nhà, tấm kính chắn, búi dây rối, ô bình luận, ô nhắn tin.
import {kep,tron,doan,E,rung,ngau} from './khoi.js';import {M,lc,L1,tai} from './san.js';import {x,o,r,n as net,v as cung,p,W,m9,mauHex as h,tick} from './hinh.js';
const TAU=Math.PI*2;
const duongVe=(d,w,m)=>{x.lineWidth=w;x.lineCap=x.lineJoin='round';x.strokeStyle=m;x.stroke(new Path2D(d))};
// khối kính + hình phẳng chung: (x,y) tâm · w,h cỡ thật ở s=1 · vao giây chạm chỗ · tu [dx,dy] chỗ bay tới · ve(q) q.t = giây, q.k = 0..1 nét chạy
export function theVe(n,t,{x:X,y:Y,w,h:H,r:R=44,mau='trang',s=1,vao=-9,a=1,rot=0,sang=1,toi=0,tu=[0,520],ve}){const p0=doan(t,vao-.42,vao);if(p0<=0)return;const e=E.nay(p0),S=s*tron(.75,1,kep(e)),x1=X+(1-e)*tu[0]*(e>1?.3:1),y1=Y+(1-e)*tu[1]*(e>1?.3:1),al=a*kep(p0*4);
  n.them({x:x1,y:y1,w:w/2*S,h:H/2*S,r:R*S,rot,mau:lc(M[mau],M.xam,.8*toi),a:al,sang:sang*tron(1,.4,toi)},ve?()=>tai(x1,y1,S,S,rot,al*tron(1,.45,toi),()=>ve({t,k:doan(t,vao-.1,vao+.7)})):null)}
// ===== món đồ: mỗi món một dáng, một màu, một cỡ
const moc_=()=>{duongVe('M0 -96 q0 -16 14 -14 q12 3 6 14 q-5 7 -20 12 v10',6,W(.95))};
export const DO=[
 {ten:'áo thun',w:230,h:240,mau:'cam',ve(){moc_();p('M-34 -72 L-78 -52 L-96 -8 L-64 6 L-54 -14 L-54 84 L54 84 L54 -14 L64 6 L96 -8 L78 -52 L34 -72 Q18 -52 0 -52 Q-18 -52 -34 -72 Z',W(.96));r(-26,-8,52,40,10,h.cam)}},
 {ten:'quần jean',w:190,h:280,mau:'lam',ve(){moc_();p('M-50 -72 H50 L62 108 H16 L0 -6 L-16 108 H-62 Z','#BFE3EE');r(-50,-72,100,18,4,'#8FC6D8');net(0,-54,0,-8,4,'rgba(20,70,90,.55)');r(-40,-44,26,22,[4],'rgba(20,70,90,.25)');r(14,-44,26,22,[4],'rgba(20,70,90,.25)')}},
 {ten:'áo khoác',w:250,h:280,mau:'la',ve(){moc_();p('M-40 -74 L-90 -48 L-106 74 L-76 80 L-62 -2 L-62 104 H62 L62 -2 L76 80 L106 74 L90 -48 L40 -74 L0 -40 Z','#E9F7EE');p('M-40 -74 L0 -40 L-22 -8 Z','#9DD9B8');p('M40 -74 L0 -40 L22 -8 Z','#9DD9B8');net(0,-40,0,102,5,'rgba(10,70,40,.6)');for(const y of[6,40,74])o(-13,y,5,'rgba(10,70,40,.7)')}},
 {ten:'váy',w:200,h:270,mau:'sanho',ve(){moc_();p('M-30 -74 L-18 -74 Q0 -52 18 -74 L30 -74 L24 -14 L70 100 Q0 118 -70 100 L-24 -14 Z',W(.96));r(-27,-18,54,13,6,h.sanho);for(const[a,b]of[[-22,30],[16,54],[-8,80],[30,86]])o(a,b,7,'rgba(255,125,107,.75)')}},
 {ten:'túi',w:230,h:200,mau:'vang',ve(){duongVe('M-42 -14 C-42 -84 42 -84 42 -14',11,W(.95));r(-78,-18,156,94,[20],W(.96));r(-78,-18,156,28,[14],'#F4BC3E');r(-13,0,26,30,8,'#B57E12')}},
 {ten:'giày',w:270,h:170,mau:'hong',ve(){p('M-108 -16 L-64 -34 Q-44 6 4 6 L70 14 Q112 22 110 46 L108 52 H-108 Z',W(.96));r(-110,46,222,18,9,h.do);for(let i=0;i<4;i++)net(-34+i*22,-4+i*5,-20+i*22,-24+i*5,5,'rgba(120,40,40,.7)')}},
 {ten:'mũ',w:220,h:180,mau:'chanh',ve(){p('M-66 22 Q-70 -58 0 -58 Q70 -58 66 22 Z',W(.96));p('M-20 20 Q50 6 104 34 Q70 52 20 36 Z','#DCE9B0');net(0,-58,0,18,4,'rgba(80,100,30,.5)');o(0,-58,9,'#6E8A22')}}
];
// món đồ i, lắc nhẹ quanh móc
export function theDo(n,t,i,o_){const d=DO[i%DO.length];theVe(n,t,{w:d.w,h:d.h,r:52,mau:d.mau,...o_,ve:d.ve})}
// ===== màn quản lý kho cho dienThoai({man:{tu,den:manKho(moc),moc}}): thanh trên, năm dòng món đồ, mỗi dòng đổi từ chờ sang xong
const bt=(c,i)=>{x.save();x.scale(.34,.34);DO[i].ve();x.restore()};
export const manKho=(sau=.5)=>[
 m9(0,-488,500,88,44,'toi',.9,()=>{o(-196,0,24,h.do);r(-150,-15,170,14,7,W(.95));r(-150,9,110,10,5,W(.55));r(146,-20,76,40,20,W(.18));for(let i=0;i<3;i++)o(166+i*18,0,4.5,W(.9))}),
 ...[[0,'cam'],[4,'vang'],[2,'la'],[1,'lam'],[5,'hong']].map(([mon,mau],k)=>m9(0,-348+k*170,500,152,42,mau,.85,t=>{x.save();x.translate(-174,6);r(-58,-64,116,116,28,'rgba(0,0,0,.28)');x.translate(0,-2);bt(x,mon);x.restore();
   r(-92,-32,[164,128,176,140,152][k],18,9,W(.96));r(-92,2,[116,150,96,130,108][k],12,6,W(.6));r(-92,26,74,10,5,W(.4));
   const q=E.nay(kep((t-sau-k*.2)/.3));x.save();x.translate(188,0);if(q<=0){o(0,0,26,W(.22));for(let i=0;i<3;i++)o(-11+i*11,0,4,W(.9))}else{x.scale(q,q);o(0,0,30,h.la);tick(26)}x.restore()})),
 m9(0,488,440,96,48,'trang',.9,()=>{o(-150,0,34,h.do);r(-166,-14,13,13,3,W());r(-147,-14,13,13,3,W());r(-166,5,13,13,3,W());r(-147,5,13,13,3,W());for(let i=0;i<4;i++)net(-60+i*17,16,-60+i*17,16-[14,24,18,32][i],9,W(.9));o(50,-6,13,W(.95));r(30,10,40,14,7,W(.95));v0(150,0)})];
const v0=(a,b)=>{cung(a,b,15,0,TAU,6,W(.95));o(a,b,5,W(.95))};
// ===== vật phẳng cho theVe
// biểu đồ: cột và vòng chia, không số
export const veBieuDo=q=>{for(let i=0;i<5;i++){const H=[46,74,58,100,126][i]*E.io(kep(q.k*2-i*.18));r(-128+i*38,66-H,26,H,9,i===4?h.cam:W(.95))}net(-134,70,56,70,4,W(.7));const e=E.io(kep(q.k*1.4-.2));x.save();x.translate(112,-14);cung(0,0,36,-1.57,-1.57+TAU*e,22,W(.95));cung(0,0,36,-1.57,-1.57+TAU*.28*e,22,h.vang);x.restore();r(-128,-78,120,14,7,W(.9));r(-128,-52,80,10,5,W(.55))};
// sổ thu chi
export const veSoCai=q=>{r(-104,-84,208,30,12,W(.95));for(let i=0;i<4;i++){const y=-36+i*34,e=kep(q.k*3-i*.5);r(-100,y,86*e,14,7,W(.8));r(14,y,34,14,7,'rgba(255,255,255,.45)');r(62,y,36*e,14,7,i%2?h.la:h.vang)}net(2,-44,2,92,3,W(.45))};
// toà nhà doanh nghiệp
export const veNha=q=>{const e=E.nay(kep(q.k*1.6));x.save();x.translate(0,86);x.scale(1,Math.max(.01,e));r(-66,-168,96,168,[12],W(.96));r(36,-108,62,108,[10],'rgba(255,255,255,.72)');for(let i=0;i<5;i++)for(let j=0;j<3;j++)r(-52+j*26,-154+i*28,16,16,4,h.lam);for(let i=0;i<3;i++)for(let j=0;j<2;j++)r(46+j*24,-94+i*28,15,15,4,h.lam);r(-30,-24,24,24,[6],h.muc);x.restore();net(-104,90,110,90,6,W(.8))};
// búi dây rối (go 0) gỡ thẳng ra rồi thành dấu đã xong (go 1)
export const veRoi=go=>()=>{const g=E.io(kep(go*1.5)),xong=E.nay(kep(go*3-2)),N=90;x.save();x.globalAlpha*=1-kep(xong*1.5);x.beginPath();for(let i=0;i<=N;i++){const u=i/N,a=u*TAU*4.3,R=58+26*Math.sin(u*23);const X=tron(Math.cos(a)*R+28*Math.sin(u*11),-105+210*u,g),Y=tron(Math.sin(a*1.13)*R*.82+20*Math.cos(u*17),0,g);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.lineWidth=9;x.lineCap=x.lineJoin='round';x.strokeStyle=W(.96);x.stroke();x.restore();if(xong>0){x.save();x.scale(xong,xong);o(0,0,66,h.la);tick(56);x.restore()}};
export const veBinhLuan=q=>{p('M-54 -38 Q-54 -52 -40 -52 H40 Q54 -52 54 -38 V14 Q54 28 40 28 H-6 L-34 52 L-30 28 H-40 Q-54 28 -54 14 Z',W(.97));for(let i=0;i<3;i++){const e=1+.35*Math.max(0,Math.sin(q.t*6-i*.9));o(-22+i*22,-12,6.5*e,h.lam)}};
export const veMayBay=()=>{p('M-54 -6 L54 -48 L20 50 L-2 14 Z',W(.97));p('M-2 14 L54 -48 L-6 40 Z','rgba(255,255,255,.6)');net(-2,14,54,-48,3,'rgba(20,60,70,.45)')};
// tấm kính chắn dựng đứng; cham: các giây có vật va vào
export function kinhChan(n,t,{x:X,y:Y,h:H=920,w:W_=19,a=1,cham=[]}){const r0=cham.reduce((m,c)=>m+rung(t,c,1,6,8),0),sang=cham.reduce((m,c)=>Math.max(m,t<c?0:Math.exp(-7*(t-c))),0);n.them({x:X+8*r0,y:Y,w:W_,h:H/2,r:Math.min(W_,56),mau:lc(M.trang,M.do,sang),a,sang:1+.6*sang})}
