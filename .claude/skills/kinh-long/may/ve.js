// Bộ vẽ dùng chung cho hai phong cách: B = gouache + nét mực, C = giấy cắt nhiều lớp. Mọi hình vẽ bằng mã.
export let c,W,H,K,kieu; let M=[[1,0,0,1,0,0]];
let hat=1;export const rnd=()=>{hat=(hat*16807)%2147483647;return hat/2147483647};export const datHat=h=>{hat=h};
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)},mm=t=>t*t*(3-2*t);
export const vn=(x,y=0)=>{const i=Math.floor(x),j=Math.floor(y),u=mm(x-i),v=mm(y-j);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const tr=(a,b,p)=>{const x=rgb(a),y=rgb(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*p).toString(16).padStart(2,'0')).join('')};
export const MUC='#1b1412';
let vai,kho,gach;// vân màu và mặt nạ chổi khô
function tao(n,f){const v=document.createElement('canvas');v.width=v.height=n;const x=v.getContext('2d'),d=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const [l,a]=f(i,j);d.data.set([l,l,l,a],(j*n+i)*4)}x.putImageData(d,0,0);return v}
export function mo(k,w=1080,h=1920,ks=2){kieu=k;W=w;H=h;K=ks;const v=document.getElementById('ra');v.width=w*ks;v.height=h*ks;c=v.getContext('2d');M=[[ks,0,0,ks,0,0]];c.fillStyle='#000';c.fillRect(0,0,v.width,v.height);
  if(k==='B'){vai=tao(1024,(i,j)=>{const v=.30*vn(i/120,j/7)+.42*vn(i/60,j/60+9)+.28*h2(i,j);return[58+v*150,255]});kho=tao(1024,(i,j)=>{const v=.42*vn(i/80,j/3.2)+.28*vn(i/26,j/26+50)+.30*vn(i/2.3,j/2.3);return[0,Math.max(0,Math.min(255,(v-.34)*620))]});
    gach=document.createElement('canvas');gach.width=gach.height=1024;const x=gach.getContext('2d');x.strokeStyle='#000';x.lineCap='round';for(let j=-90;j<92;j++){let px=null;for(let i=0;i<=1024;i+=12){const y=j*11.5+i*.62+(vn(i/70,j*3.1)-.5)*7;const w=vn(i/55,j*7.7);if(px&&w>.27){x.lineWidth=.8+w*2.6;x.beginPath();x.moveTo(px[0],px[1]);x.lineTo(i,y);x.stroke()}px=[i,y]}}}
  else{vai=tao(1024,(i,j)=>{const v=.35*vn(i/3,j/3)+.3*vn(i/14,j/5)+.35*h2(i,j);return[92+v*72,255]});const x=vai.getContext('2d');for(let i=0;i<2600;i++){x.strokeStyle=h2(i,1)>.5?'rgba(255,255,255,.10)':'rgba(0,0,0,.09)';x.lineWidth=1.2;x.beginPath();const a=h2(i,2)*1024,b=h2(i,3)*1024,t=h2(i,4)*6.3,L=8+h2(i,5)*22;x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(t)*L*.6+4,b+Math.sin(t)*L*.6-4,a+Math.cos(t)*L,b+Math.sin(t)*L);x.stroke()}}}
// ---- biến đổi
export function G(x,y,s,rot,fn){const m=M[M.length-1],sx=Array.isArray(s)?s[0]:s,sy=Array.isArray(s)?s[1]:s,a=Math.cos(rot),b=Math.sin(rot),n=[a*sx,b*sx,-b*sy,a*sy,x,y];
  M.push([m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]]);fn();M.pop()}
const T=p=>{const m=M[M.length-1];return p.map(([x,y])=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]])};const tl=()=>{const m=M[M.length-1];return Math.hypot(m[0],m[1])};
// ---- hình
export const ell=(x,y,rx,ry=rx,rot=0)=>{const n=Math.max(18,Math.round((rx+ry)*1.1)),r=[];for(let i=0;i<n;i++){const a=i/n*6.28318,u=Math.cos(a)*rx,v=Math.sin(a)*ry;r.push([x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot)])}return r};
export const rr=(x,y,w,h,r=4)=>{const q=(Array.isArray(r)?r:[r,r,r,r]).map(v=>Math.min(v,w/2,h/2)),o=[],a=(cx,cy,R,s)=>{const n=Math.max(2,Math.round(R/2)+2);for(let i=0;i<=n;i++){const t=s+i/n*Math.PI/2;o.push([cx+Math.cos(t)*R,cy+Math.sin(t)*R])}};a(x+w-q[1],y+q[1],q[1],-Math.PI/2);a(x+w-q[2],y+h-q[2],q[2],0);a(x+q[3],y+h-q[3],q[3],Math.PI/2);a(x+q[0],y+q[0],q[0],Math.PI);return chia(o,true)};
const chia=(p,kin,b=7)=>{const o=[];const n=kin?p.length:p.length-1;for(let i=0;i<n;i++){const a=p[i],d=p[(i+1)%p.length],L=Math.hypot(d[0]-a[0],d[1]-a[1]),k=Math.max(1,Math.round(L/b));for(let j=0;j<k;j++)o.push([a[0]+(d[0]-a[0])*j/k,a[1]+(d[1]-a[1])*j/k])}if(!kin)o.push(p[p.length-1]);return o};
export const dg=(...p)=>chia(p,true);
export const mem=(p,kin=true,b=8)=>{const o=[],n=p.length,g=i=>kin?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];for(let i=0;i<(kin?n:n-1);i++){const[a,d,e,f]=[g(i-1),g(i),g(i+1),g(i+2)];for(let j=0;j<b;j++){const t=j/b,t2=t*t,t3=t2*t;o.push([0,1].map(k=>.5*(2*d[k]+(e[k]-a[k])*t+(2*a[k]-5*d[k]+4*e[k]-f[k])*t2+(3*d[k]-a[k]-3*e[k]+f[k])*t3)))}}if(!kin)o.push(p[n-1]);return o};
export const cung=(x,y,r,a,b,ry=r)=>{const n=Math.max(6,Math.round(Math.abs(b-a)*r/5)),o=[];for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;o.push([x+Math.cos(t)*r,y+Math.sin(t)*ry])}return o};
export const quat=(x,y,r,a,b)=>[[x,y],...cung(x,y,r,a,b)];
const phap=(p,i,kin)=>{const n=p.length,a=kin?p[(i-1+n)%n]:p[Math.max(0,i-1)],b=kin?p[(i+1)%n]:p[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return[dy/L,-dx/L]};
// ống mềm qua các điểm, rộng dần từ w0 tới w1, đầu tròn
export const ong=(p,w0,w1=w0)=>{const q=mem(p,false,7),n=q.length,L=[],R=[];for(let i=0;i<n;i++){const u=phap(q,i,false),w=(w0+(w1-w0)*i/(n-1))/2;L.push([q[i][0]+u[0]*w,q[i][1]+u[1]*w]);R.unshift([q[i][0]-u[0]*w,q[i][1]-u[1]*w])}const cap=(o,w,u)=>{const a=Math.atan2(u[1],u[0]);return[1,2,3,4].map(k=>{const t=a+k*Math.PI/5;return[o[0]+Math.cos(t)*w/2,o[1]+Math.sin(t)*w/2]})};
  return[...L,...cap(q[n-1],w1,phap(q,n-1,false)),...R,...cap(q[0],w0,phap(q,0,false).map(v=>-v))]};
// ---- bút
const di=(x,p,dx=0,dy=0)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a+dx,b+dy):x.moveTo(a+dx,b+dy));x.closePath()};
const hop=p=>{let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);d=Math.max(d,x);e=Math.max(e,y)}return[a,b,d,e]};
const run=(p,bien,ty=26)=>p.map(([x,y])=>[x+(vn(x/ty/K,y/ty/K+7)-.5)*2*bien,y+(vn(x/ty/K+31,y/ty/K)-.5)*2*bien]);
const lay=(v,bb,x=c,xoay=0)=>{const o=h2(bb[0],bb[1])*500|0,u=h2(bb[1],bb[0])*500|0;x.save();x.beginPath();x.rect(bb[0],bb[1],bb[2]-bb[0],bb[3]-bb[1]);x.clip();x.translate(bb[0],bb[1]);x.rotate(xoay);x.translate(-o,-u);x.fillStyle=x.createPattern(v,'repeat');const L=(bb[2]-bb[0]+bb[3]-bb[1])*1.5;x.fillRect(o-L,u-L,2*L,2*L);x.restore()};
const tam=document.createElement('canvas'),tx=tam.getContext('2d');
function net(p,kin,mau,w,a=1,deu=false){const q=kin?[...p,p[0]]:p,n=q.length,L=[],R=[];let s=0;const s0=h2(p[0][0],p[0][1])*99,B=kieu==='B';for(let i=0;i<n;i++){if(i)s+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);const u=kin?phap(p,i%p.length,true):phap(q,i,false);let v=w*(B?.28+1.15*vn(s/(30*K)+s0)+.55*Math.max(0,u[0]*.5+u[1]*.8):deu?.95:.7+.4*vn(s/(38*K)+s0));if(!kin&&!deu){const t=i/(n-1);v*=Math.min(1,.35+4*Math.min(t,1-t))}L.push([q[i][0]+u[0]*v/2,q[i][1]+u[1]*v/2]);R.unshift([q[i][0]-u[0]*v/2,q[i][1]-u[1]*v/2])}
  c.save();c.globalAlpha=a;c.fillStyle=mau;c.beginPath();[...L,...R].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();c.lineJoin='round';c.restore()}
// f: một mảng hình. o: sh độ khối, net bề nét (B), h chiều cao giấy (C), a độ mờ, mem: không khối
export function datCtx(x,ks,cx=0,cy=0){c=x;kieu='D';K=1;M=[[ks,0,0,ks,cx,cy]]}
export function f(s,mau,o={}){let p=T(s);const a=o.a??1;if(kieu==='D'){const z=tl(),bb=hop(p),h=(o.h??4)*z;c.save();c.globalAlpha=a;di(c,p);const g=c.createLinearGradient(0,bb[1],0,bb[3]);const dam=o.sh===0?0:1;g.addColorStop(0,tr(mau,'#ffffff',.10*dam));g.addColorStop(1,tr(mau,'#0c1018',.16*dam));c.fillStyle=g;if(h>0){c.shadowColor='rgba(4,8,14,.34)';c.shadowBlur=h*1.6;c.shadowOffsetY=h*.5}c.fill();c.restore();return}
  const z=Math.min(1.25,Math.max(.35,tl()/K));
  if(kieu==='B'){p=run(p,(o.on?0.7:1.7)*K*z,38);p=run(p,.5*K*z,9);const xo=(h2(p[0][0],p[0][1]+3)-.5)*1.5;const bb=hop(p).map((v,i)=>i<2?Math.floor(v)-2:Math.ceil(v)+2),w=bb[2]-bb[0],h=bb[3]-bb[1];
    c.save();c.globalAlpha=a;di(c,p);c.fillStyle=mau;c.fill();c.clip();c.globalCompositeOperation='soft-light';c.globalAlpha=.72*a;lay(vai,bb,c,xo);c.globalAlpha=a;
    const sh=o.sh??.17;if(sh>0&&Math.min(w,h)>9*K){const d=Math.min(sh*Math.min(w,h),26*K*z);for(const [dx,dy,op,m,al] of [[-d*.75,-d,'multiply',tr(mau,'#3a1f3f',.55),.62],[d*.5,d*.62,'source-over',tr(mau,'#fff1cf',.62),.38]]){
        tam.width=w;tam.height=h;tx.save();tx.translate(-bb[0],-bb[1]);di(tx,p);tx.fillStyle=m;tx.fill();tx.globalCompositeOperation='destination-out';tx.filter=`blur(${1.2*K}px)`;di(tx,p,dx,dy);tx.fill();tx.filter='none';tx.restore();tx.globalCompositeOperation='destination-in';tx.save();tx.translate(-bb[0],-bb[1]);lay(kho,bb,tx,xo);tx.restore();tx.globalCompositeOperation='source-over';
        c.globalCompositeOperation=op;c.globalAlpha=al*a;c.drawImage(tam,bb[0],bb[1])}
      if(Math.min(w,h)>34*K&&!o.khonggach){const D=d*1.9;tam.width=w;tam.height=h;tx.save();tx.translate(-bb[0],-bb[1]);di(tx,p);tx.fillStyle='#000';tx.fill();tx.globalCompositeOperation='destination-out';tx.filter=`blur(${3*K}px)`;di(tx,p,-D*.75,-D);tx.fill();tx.filter='none';tx.globalCompositeOperation='source-in';tx.fillStyle=tx.createPattern(gach,'repeat');tx.fillRect(bb[0],bb[1],w,h);tx.restore();c.globalCompositeOperation='multiply';c.globalAlpha=.62*a;c.drawImage(tam,bb[0],bb[1])}}
    c.restore();const nw=o.net??3.1;if(nw>0)net(p.map(([x,y])=>[x+.8*K*z,y+.6*K*z]),true,o.muc??MUC,nw*K*Math.max(.55,z),a)}
  else{p=run(p,.55*K,9);const h=(o.h??5)*K*Math.max(.45,z),bb=hop(p).map((v,i)=>i<2?Math.floor(v)-2:Math.ceil(v)+2);
    c.save();c.globalAlpha=a;di(c,p);c.fillStyle=mau;if(h>0){c.shadowColor='rgba(0,0,0,.50)';c.shadowBlur=h*2.1;c.shadowOffsetX=h*.55;c.shadowOffsetY=h*1.05;c.fill();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=h*.45;c.shadowOffsetX=h*.16;c.shadowOffsetY=h*.3;c.fill();c.shadowColor='transparent'}else c.fill();
    c.clip();c.globalCompositeOperation='soft-light';c.globalAlpha=.8*a;lay(vai,bb);const g=c.createLinearGradient(bb[0],bb[1],bb[2],bb[3]);g.addColorStop(0,'rgba(255,248,230,.34)');g.addColorStop(.45,'rgba(128,128,128,0)');g.addColorStop(1,'rgba(20,8,30,.40)');c.fillStyle=g;c.globalAlpha=a;c.fillRect(bb[0],bb[1],bb[2]-bb[0],bb[3]-bb[1]);c.globalCompositeOperation='source-over';
    if(h>0){c.lineWidth=2.4*K*Math.max(.6,z);c.strokeStyle='rgba(255,250,238,.55)';di(c,p,.7*K,.9*K);c.save();c.beginPath();c.rect(bb[0],bb[1],bb[2]-bb[0],bb[3]-bb[1]);di2(p,.9*K*z,1.2*K*z);c.clip('evenodd');di(c,p);c.fillStyle='rgba(255,250,238,.42)';c.fill();c.restore();c.save();di2b(bb,p,-.7*K*z,-1*K*z);c.clip('evenodd');di(c,p);c.fillStyle='rgba(30,12,20,.30)';c.fill();c.restore()}
    c.restore()}}
function di2(p,dx,dy){p.forEach(([a,b],i)=>i?c.lineTo(a+dx,b+dy):c.moveTo(a+dx,b+dy));c.closePath()}
function di2b(bb,p,dx,dy){c.beginPath();c.rect(bb[0],bb[1],bb[2]-bb[0],bb[3]-bb[1]);di2(p,dx,dy)}
// l: nét mở
export function l(s,mau,w=3,o={}){if(kieu==='D'){const p=T(s);c.save();c.globalAlpha=o.a??1;c.strokeStyle=mau??MUC;c.lineWidth=w*tl();c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke();c.restore();return}
  const p=T(o.thang?chia(s,false):s);const z=tl()/K;if(kieu==='C'&&!o.phang&&w*z>2.2){c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=2.5*K;c.shadowOffsetX=.8*K;c.shadowOffsetY=1.5*K;net(run(p,.3*K),false,mau,w*tl()*1.05,o.a??1,o.thang);c.restore()}else net(run(p,.6*K*z),false,mau??MUC,w*tl()*(kieu==='B'?1.15:1),o.a??1,o.thang&&kieu==='C')}
export const ln=(x,y,u,v,m,w,o)=>l([[x,y],[u,v]],m,w,{thang:1,...o});
// bóng đổ mềm dưới vật
export function bong(x,y,rx,ry,a=.5){const p=T(ell(x,y,rx,ry));c.save();c.filter=`blur(${7*K*tl()/K}px)`;c.globalAlpha=a;di(c,p);c.fillStyle='#050304';c.fill();c.restore()}
// mảng màu quét chổi (B): nền sau vật
export function quet(x,y,w,h,mau,rot=0){G(x,y,1,rot,()=>{const bb=hop(T(rr(-w/2-40,-h/2-26,w+80,h+52,4))).map(Math.round);const bw=bb[2]-bb[0],bh=bb[3]-bb[1];const v=document.createElement('canvas');v.width=bw;v.height=bh;const q=v.getContext('2d');q.translate(-bb[0],-bb[1]);
  const n=Math.max(3,Math.round(h/62));for(let i=0;i<n;i++){const yy=-h/2+(i+.5)*h/n,co=h/n*1.42,x0=-w/2+(rnd()-.4)*w*.10,x1=w/2+(rnd()-.6)*w*.12,cg=(rnd()-.5)*16,mi=tr(mau,rnd()>.5?'#000000':'#f3e0bd',rnd()*.10);
    const sn=Math.round(co/3.1);for(let k=0;k<sn;k++){const u=(k+.5)/sn-.5,a0=x0+rnd()*rnd()*34+Math.abs(u)*18,a1=x1-rnd()*rnd()*52-Math.abs(u)*18,y1=yy+u*co;q.globalAlpha=.9;q.fillStyle=tr(mi,rnd()>.5?'#000000':'#fff0d0',rnd()*.10);di(q,run(T(ong([[a0,y1+cg*.3],[(a0+a1)/2,y1-cg*.4],[a1,y1+cg*.3]],4.6,2.6)),1.2*K,20));q.fill()}}
  q.setTransform(1,0,0,1,0,0);const t=document.createElement('canvas');t.width=bw;t.height=bh;const tt=t.getContext('2d');lay(vai,[0,0,bw,bh],tt,.1);tt.globalCompositeOperation='destination-in';tt.drawImage(v,0,0);q.globalCompositeOperation='soft-light';q.globalAlpha=.75;q.drawImage(t,0,0);c.drawImage(v,bb[0],bb[1])})}
export const P={do:'#E30613',cam:'#D9813A',vang:'#E5AE36',la:'#2F6E4C',lam:'#1F7480',hong:'#D6938A',kem:'#F3E7CF',ngo:'#E2CFA8',nau:'#7A4B32',xanhdem:'#22304A',muc:'#241b18',go:'#A9683C',xam:'#9FA39A'};
// vẽ bị giới hạn trong một hình (ảnh trong khung)
export function trong(s,fn){c.save();di(c,T(s));c.clip();fn();c.restore()}
