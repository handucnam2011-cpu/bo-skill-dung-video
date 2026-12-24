// Điện thoại 600×1200 (tự vẽ, không theo máy hãng nào) và cú lật hai mặt: mặt trước là thẻ mặt, mặt sau là điện thoại.
import {kep,tron,doan,E,rung,ngau} from './khoi.js';import {may,M,lc,ve2,tai} from './san.js';import {DANG} from './hinh.js';import {theMat} from './the-mat.js';
const THU_TU=[4,1,3,5,7,0,2,6,8];
// man: {tu, den, moc}. tu và den là tên màn trong DANG ('template','congcu','nentang') hoặc mảng mảnh {x,y,w,h,r,mau,sang,a?,ve(giây từ lúc thành hình)}.
// Hai màn cùng số mảnh thì mảnh i biến thành mảnh i. Màn thành hình đúng lúc moc.
export function dienThoai(t,x,y,sx,sy,goc,a,{than=1,man,thuTu=THU_TU}={}){if(a<=.003)return;const lat=[x,y,goc,3200],s=Math.min(sx,sy),L=(px,py)=>[x+px*sx,y+py*sy];
  const at=a*than;if(at>.003){const a=at,nut=[[-303,-250,5,38],[-303,-150,5,38],[303,-200,5,62]].map(([a1,b,c,d])=>({x:x+a1*sx,y:y+b*sy,w:c*sx+2,h:d*sy,r:5,mau:M.trang,a,sang:.7}));
    may.kinh([{x,y,w:300*sx,h:600*sy,r:92*s,mau:M.toi,a,sang:.7},...nut],{k:8*s,be:30*s+4,am:58*s+6,mo:15,bong:.55*a,lat,t});
    ve2(c=>{c.globalAlpha=a;c.beginPath();c.roundRect(x-284*sx,y-584*sy,568*sx,1168*sy,78*s);const g=c.createLinearGradient(0,y-600*sy,0,y+600*sy);g.addColorStop(0,'rgba(6,9,12,.20)');g.addColorStop(1,'rgba(6,9,12,.42)');c.fillStyle=g;c.fill();c.lineWidth=1.6;c.strokeStyle='rgba(255,255,255,.10)';c.stroke();c.beginPath();c.roundRect(x-52*sx,y-568*sy,104*sx,20*sy,10*s);c.fillStyle='rgba(0,0,0,.85)';c.fill()},lat)}
  if(!man)return;const lay=q=>typeof q==='string'?DANG[q]:q,TA=lay(man.tu),TB=lay(man.den),moc=man.moc,n=Math.max(TA.length,TB.length),D=[];let dong=0;const teo=q=>({...q,w:q.w*.2,h:q.h*.2,r:q.r*.2,a:0,ve:null});
  for(let i=0;i<n;i++){const B=TB[i]||teo(TA[i]),A=TA[i]||teo(TB[i]),v=n===9?thuTu.indexOf(i):i,tre=v*.012,p=doan(t,moc-.30+tre,moc+.02+tre),e=E.io(p);
    dong=Math.max(dong,Math.sin(Math.PI*p));const qua=1+.035*rung(t,moc+tre,1,3.4,9),vong=Math.sin(Math.PI*e)*26*ngau(i,11);
    D.push({A,B,e,x:tron(A.x,B.x,e)+vong,y:tron(A.y,B.y,e)+Math.sin(Math.PI*e)*20*ngau(i,12),w:tron(A.w,B.w,e)*qua,h:tron(A.h,B.h,e)*qua,r:tron(A.r,B.r,e),mau:lc(M[A.mau],M[B.mau],e),sang:tron(A.sang??1,B.sang??1,e),a:tron(A.a??1,B.a??1,e)})}
  may.kinh(D.map(d=>{const[X,Y]=L(d.x,d.y);return{x:X,y:Y,w:d.w/2*sx,h:d.h/2*sy,r:d.r*s,mau:d.mau,a:a*d.a,sang:d.sang}}),{k:.01+42*s*dong,be:26*s,am:34*s,mo:9*s+1,bong:.34*a,lat,t});
  ve2(()=>{for(const d of D){const[X,Y]=L(d.x,d.y);const ve=(q,al,cu)=>{if(al<=.01||!q.ve)return;const u=Math.min(d.w/q.w*sx,d.h/q.h*sy);tai(X,Y,u,u,0,al*a,()=>q.ve(t-moc+(cu?.9:0)))};ve(d.A,1-kep(d.e*2.4),true);ve(d.B,kep(d.e*2.4-1.4))}},lat)}
// Một tấm hai mặt đang ở góc `goc`: cos > 0 thấy thẻ mặt, cos < 0 thấy điện thoại.
// x,y,w tâm và bề rộng thẻ mặt (cao = 1,1 rộng) · may độ to của điện thoại (1 = 600×1200) · phong nhịp phập phồng · lac đung đưa thêm
// sau: hàm vẽ mặt sau tuỳ ý thay điện thoại, nhận {x,y,w,h,goc,lat}; vẽ mọi lớp với đúng lat đó. Cú lật thuộc bố cục thẻ cũ, bài mới không dùng
export function haiMat(t,anh,{x,y,w,goc,may:ps=.93,phong=1,lac=0,man,thu=1,sau}){const c=Math.cos(goc),m=.5+.5*c,bw=sau?w:tron(600*ps,w,m),bh=sau?w*1.1:tron(1200*ps,w*1.1,m),g=goc-Math.PI*Math.sign(goc)+lac;
  if(c>0)theMat(t,x,y,bw,bh,goc,1,anh,thu);else if(sau)sau({x,y,w:bw,h:bh,goc:g,lat:[x,y,g,3200]});else dienThoai(t,x,y,bw/600*phong,bh/1200*phong,g,1,{man})}
// Lịch lật [[giây đầu, giây cuối, góc đầu, góc cuối], ...]; ngoài lịch giữ góc của lần lật gần nhất.
export const gocLat=(t,LICH)=>{let g=0;for(const[a,b,u,v]of LICH){if(t<a)return g;if(t<=b)return tron(u,v,E.io(doan(t,a,b)));g=v}return g};
