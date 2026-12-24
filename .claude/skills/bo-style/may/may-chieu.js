// MÁY CHIẾU: phòng tối, ảnh đời thật chiếu lên tường sau lưng, bóng người đổ lên ảnh.
import {G,cv,W,H,kep,tron,doan,E,canhPhu,do_,nen,nguoi,nguoiLop,dang,phong,dongChu,ngau,nho,css} from './bo.js';
await phong('FR','Fraunces-Italic.ttf','100 900');
export const O={x:60,y:70,w:940,h:760,xoay:-2.2}; // ô sáng trên tường
const lop=cv(),lop2=cv();
// ánh đèn chập chờn: hai nhịp chậm, biên ±2%, không ngẫu nhiên theo khung
const chop=t=>1+.012*Math.sin(t*23.1)+.009*Math.sin(t*37.7+1.3);
// đổi phim: tối 2–3 khung, phim mới trượt vào nhịp ngắn. PHIM=[[giây, {canh,x,y,w}|'trang'|'tat'],...]
const DOI=.13;
function phim(t,PHIM){let i=-1;while(i<PHIM.length-1&&t>=PHIM[i+1][0])i++;if(i<0)return{s:0};const u=t-PHIM[i][0],v=i<PHIM.length-1?PHIM[i+1][0]-t:9,p=PHIM[i][1];
 return{p,sang:p==='tat'?0:Math.min(E.ra(kep(u/DOI)),E.ra(kep(v/.07+.0))),lech:(1-E.ra(kep((u-.03)/.16)))*46,s:1}}
const vePhim=(g,t,p,w,h,dy)=>{if(p==='trang'){const s=g.createRadialGradient(w*.5,h*.45,40,w*.5,h*.5,w*.75);s.addColorStop(0,'#FBE3B4');s.addColorStop(1,'#D9A868');g.fillStyle=s;g.fillRect(0,0,w,h);return}
 const im=canhPhu(p.canh,t,p);if(!im)return;const iw=(p.w||w)*(1+.012*Math.max(0,t-(p.tu||0))),ih=iw*im.height/im.width;g.drawImage(im,kep((p.x||0)-(iw-(p.w||w))/2,w-iw,0),kep((p.y||0)+dy,h-ih,0),iw,ih);
 const s=g.createRadialGradient(w*.52,h*.46,30,w*.52,h*.5,w*.72);s.addColorStop(0,'rgba(255,236,200,.16)');s.addColorStop(.5,'rgba(255,236,200,0)');s.addColorStop(1,'rgba(20,8,0,.5)');g.fillStyle=s;g.fillRect(0,0,w,h)};
const mepMem=(g,w,h,r=26,m=13)=>{g.save();g.globalCompositeOperation='destination-in';g.filter=`blur(${m*.45}px)`;g.beginPath();g.roundRect(m*.6,m*.6,w-m*1.2,h-m*1.2,r);g.fill();g.restore()};
// toi: 0 = cảnh quay thật, 1 = phòng đã tối hẳn. PHIM như trên. cam: khung nhìn người
export function phongToi(t,PHIM,{toi=1,cam={z:1.04,y:0},bong=[150,6,1.2]}={}){const q=phim(t,PHIM),s=(q.sang||0)*chop(t)*toi;
 if(do_(s*0,(q.lech||0)*(s>.05?1:0)))return nen(t,cam);
 nen(t,cam);if(toi<=0)return;
 G.save();G.globalAlpha=toi;nen(t,{...cam,loc:'brightness(.20) saturate(.8) contrast(1.05) blur(1.5px)'});G.restore();
 if(s>.01){const{x,y,w,h,xoay}=O;lop.setTransform(1,0,0,1,0,0);lop.globalCompositeOperation='source-over';lop.clearRect(0,0,W,H);
  lop.save();lop.beginPath();lop.rect(0,0,w,h);lop.clip();vePhim(lop,t,q.p,w,h,q.lech);
  // bóng người: to hơn, lệch sang bên vì đèn chiếu từ phía trước bên trái
  const b=dang(t,'#120803',cam);lop.globalAlpha=.86;lop.filter='blur(9px)';lop.drawImage(b,-x+bong[0]-(bong[2]-1)*W*.5,-y+bong[1]-(bong[2]-1)*300,W*bong[2],H*bong[2]);lop.restore();mepMem(lop,w,h);
  G.save();const l=G.createRadialGradient(x+w/2,y+h/2,100,x+w/2,y+h/2,w*.78);l.addColorStop(0,'rgba(255,206,140,.30)');l.addColorStop(1,'rgba(255,206,140,0)');G.globalCompositeOperation='screen';G.globalAlpha=kep(s);G.fillStyle=l;G.fillRect(0,0,W,H);
  G.translate(x+w/2,y+h/2);G.rotate(xoay*Math.PI/180);G.transform(1,-.012,0,1,0,0);G.filter=`blur(1.1px) brightness(${s>1?s:1})`;G.drawImage(lop.canvas,-w/2,-h/2);G.restore()}
 // người giữ màu gốc ở mặt, thân tối dần
 const P=nguoiLop(t,cam);lop2.globalCompositeOperation='source-over';lop2.clearRect(0,0,W,H);lop2.drawImage(P,0,0);lop2.globalCompositeOperation='source-atop';const d=lop2.createLinearGradient(0,H*.48,0,H*.80);d.addColorStop(0,'rgba(9,4,2,0)');d.addColorStop(1,`rgba(9,4,2,${.70*toi})`);lop2.fillStyle=d;lop2.fillRect(0,0,W,H);lop2.fillStyle=`rgba(20,9,3,${.10*toi})`;lop2.fillRect(0,0,W,H);G.drawImage(lop2.canvas,0,0)}
// ảnh chiếu kín khung, người chỉ còn bóng ở góc phải dưới. p: 0..1 độ mở
export function chieuKin(t,PHIM,{a=1,o=[36,190,1008,1240],bong=[330,560,.76]}={}){if(a<=0)return;const q=phim(t,PHIM),s=(q.sang||0)*chop(t);if(do_((q.lech||0)*(s>.05?1:0)))return;G.save();G.globalAlpha=a;G.fillStyle='#0b0604';G.fillRect(0,0,W,H);
 if(s>.01){const[x,y,w,h]=o;lop.setTransform(1,0,0,1,0,0);lop.globalCompositeOperation='source-over';lop.clearRect(0,0,W,H);lop.save();lop.beginPath();lop.rect(0,0,w,h);lop.clip();vePhim(lop,t,q.p,w,h,q.lech);lop.restore();mepMem(lop,w,h,34,20);
  const l=G.createRadialGradient(W/2,y+h/2,200,W/2,y+h/2,900);l.addColorStop(0,'rgba(255,196,120,.42)');l.addColorStop(1,'rgba(255,196,120,0)');G.globalAlpha=a*kep(s);G.fillStyle=l;G.fillRect(0,0,W,H);G.save();G.translate(x+w/2,y+h/2);G.rotate(-.021);G.filter=`blur(.7px) brightness(${s>1?s:1})`;G.drawImage(lop.canvas,-w/2,-h/2);G.restore();
  G.globalAlpha=a;G.filter='blur(4px)';G.drawImage(dang(t,'#0b0604',{}),bong[0],bong[1],W*bong[2],H*bong[2]);G.fillStyle='#0b0604';G.fillRect(bong[0]+60,bong[1]+H*bong[2]-90,W,H)}
 G.restore()}
// lời kể: Fraunces nghiêng, canh giữa. nhan: từ khoá đậm
export const loiKe=(t,ds,y,{co=73,het=1e9,x=W/2}={})=>{const a=1-E.io(doan(t,het-.16,het));if(a>0)dongChu(t,ds,x,y,w=>({co:w.nhan?co*1.06:co,mau:'#FFF1D8',ten:'FR',nang:w.nhan?800:500,gian:-.008,bong:['rgba(0,0,0,.85)',14,2,1]}),{canh:'center',a,troi:7,khe:.24})};
