// Vật dựng sẵn: widget, thông báo nhận tiền, thẻ người. Mỗi hàm thêm khối kính + hình phẳng vào một nhom() (san.js).
import {kep,tron,doan,E,rung,ngau} from './khoi.js';import {M,lc,L1,tai} from './san.js';import {GIO,nhanTien,tick} from './hinh.js';import {datCtx,G} from './ve.js';import {nguoi,bieuTuong,DS} from './nguoi.js';
// ===== chín dáng widget trên lưới 4×4 (ô 160, khe 24); x,y tính từ tâm nhóm. Thứ tự khớp GIO[0..8]
const w=(x,y,a,b,r,mau)=>({x,y,w:a,h:b,r,mau});
export const WG=[w(-184,-184,344,344,86,'cam'),w(92,-184,160,344,80,'vang'),w(276,-276,160,160,80,'lam'),w(276,-92,160,160,46,'la'),w(-184,92,344,160,80,'sanho'),w(184,92,344,160,46,'trang'),w(-276,276,160,160,80,'la'),w(-92,276,160,160,46,'cam'),w(184,276,344,160,80,'lam')];
// widget i. x,y tâm · s cỡ · vao giây chạm chỗ (bay từ dưới lên trong 0,58 giây) · bat giây được nói tới (sáng, nảy, chi tiết đỏ) · xong giây mờ xám
// k vòng quay 0..1 (số hoặc hàm của t) · mau, dang {w,h,r} để đổi màu, dáng · hinh hàm vẽ riêng thay GIO[i]
export function widget(n,t,i,{x,y,s=1,vao=-9,bat,xong,k=0,a=1,mau,dang,hinh,rot=0}){const g={...WG[i%9],...dang},p0=doan(t,vao-.58,vao);if(p0<=0)return;const v=E.nay(p0),b=bat===undefined?0:E.ra(doan(t,bat-.05,bat+.08)),z=xong===undefined?0:E.io(doan(t,xong,xong+.26)),
  S=s*(1+.055*(bat===undefined?0:rung(t,bat,1,3.2,8))+.05*b*(1-z)),Y=y+(1-v)*(v>1?260:1050),R=rot+(1-v)*.22*ngau(i,6),sang=tron(bat===undefined?.95:tron(.80,1.45,b),.36,z);
  n.them({x,y:Y,w:g.w/2*S,h:g.h/2*S,r:g.r*S,rot:R,mau:lc(M[mau||g.mau],M.xam,.92*z),a,sang},()=>tai(x,Y,S,S,R,a*tron(bat===undefined?.95:tron(.86,1,b),.36,z),()=>(hinh||GIO[i%9])({k:typeof k==='function'?k(t):k,on:b*(1-z),t})))}
// thông báo nhận tiền: trượt từ mép phải tới (x,y) đúng giây toi, co thành dấu đã nhận ở giây co (bỏ trống = không co)
export function thongBao(n,t,{x,y,toi,co,x2=x,y2=y,a=1}){if(t<toi-.34)return;const u=E.nay(doan(t,toi-.34,toi)),c=co===undefined?0:E.io(doan(t,co,co+.26)),X=tron(1330,tron(x,x2,c),kep(u,0,1.1)),Y=tron(y,y2,c);
  n.them({x:X,y:Y,w:tron(158,27,c),h:tron(46,27,c),r:tron(46,27,c),mau:lc(M.trang,M.la,c),a,sang:tron(.85,1.2,c)},()=>{tai(X,Y,1,1,0,a*(1-kep(c*2.6)),nhanTien);tai(X,Y,1,1,0,a*kep(c*2.6-1.6),()=>tick(27))})}
// ===== người. DS[0..25] trong nguoi.js; mỗi người có dáng cầm riêng d.tu
const SK=2.4;export const anhNguoi=(d,khong,mo)=>{const c=document.createElement('canvas');c.width=Math.round(176*SK);c.height=Math.round(170*SK);const x=c.getContext('2d');x.save();x.beginPath();x.roundRect(4,4,c.width-8,c.height-8,44*SK);x.clip();datCtx(x,SK*.70,c.width/2,c.height/2+9*SK);G(0,0,d.lat?[-1,1]:1,0,()=>nguoi(d,khong));x.restore();if(!mo)return c;const e=document.createElement('canvas');e.width=c.width;e.height=c.height;const y=e.getContext('2d');y.filter='saturate(.38) brightness(.86)';y.drawImage(c,0,0);return e};
const kho={};const anh3=i=>kho[i]??={mo:anhNguoi(DS[i],true,true),nghi:anhNguoi(DS[i],true),cam:anhNguoi(DS[i],false)};
// chỗ bàn tay cầm của từng dáng, tính từ tâm thẻ (đơn vị của nguoi.js, nhân 0,70 khi đặt lên thẻ cỡ 1; d.lat thì đổi dấu x; cộng thêm 9 theo y)
export const CHO={truoc:[0,68],cao:[66,-66],om:[-2,66],nach:[52,66],xoe:[-58,14],dau2:[0,-68],chi:[-34,64],don:[0,40]};
export const choTay=i=>{const d=DS[i],q=CHO[d.tu];return[(d.lat?-1:1)*q[0]*.7,9+q[1]*.7]};
// thẻ người i cỡ 176×170. sang giây sáng lên (được nói tới) · nhan giây sản phẩm nằm trong tay; từ đó trở đi vật Ở LẠI với người
export function theNguoi(n,t,i,{x,y,s=1,a=1,sang,nhan,mau='cam'}){const h=anh3(i),b=sang===undefined?0:E.ra(doan(t,sang-.02,sang+.16)),c=nhan===undefined?0:E.ra(doan(t,nhan-.02,nhan+.14)),S=s*(1+(sang===undefined?0:.06*rung(t,sang,1,3.4,8)));
  n.them({x,y,w:88*S,h:85*S,r:42*S,mau:lc(lc(M[mau],M.xam,.62),M[mau],b),a,sang:tron(.62,1.12,b)},()=>{const im=(q,al)=>tai(x,y,S,S,0,al*a,()=>L1.drawImage(q,-88,-85,176,170));if(b<1)im(h.mo,1);if(b>0&&c<1)im(h.nghi,b);if(c>0)im(h.cam,c)})}
// biểu tượng sản phẩm (ô đỏ, mái hiên) để bay đi: L1.drawImage(spAnh,-40,-40,80,80)
export const spAnh=(()=>{const c=document.createElement('canvas');c.width=c.height=240;datCtx(c.getContext('2d'),3,120,120);bieuTuong();return c})();
// chín widget thu nhỏ nằm trong điện thoại, dùng làm man.tu hoặc man.den. kF(i) trả vòng quay
export const widgetTrongMay=(t,kF=()=>0,c=.70)=>WG.map((g,i)=>({x:g.x*c,y:g.y*c-10,w:g.w*c,h:g.h*c,r:g.r*c,mau:g.mau,sang:1,ve(){L1.scale(c,c);GIO[i]({k:kF(i),on:0,t})}}));
