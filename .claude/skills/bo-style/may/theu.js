// THÊU: từng mũi chỉ là một nét có sáng tối riêng. Vật được ghi thành danh sách mũi, hiện dần theo nhịp nói rồi đứng yên.
import {G,cv,cvDoc,W,H,kep,tron,muot,rgb,pha,css,gieo,R,rr,doan,E,do_,nen,nguoi,phong,nho,dongChu} from './bo.js';
await phong('PF','PlayfairDisplay.ttf','400 900');
export const CHI={trong:'#C77F78',ngoai:'#FFF3E0',trong2:'#9C3F4C',ngoai2:'#E9A79B',la:'#6F8A63',la2:'#93A47B',vang:'#E3B65C',do:'#A23B45'}; // bảng chỉ, đổi theo thương hiệu
const SANG=-.6; // hướng sáng (rad) để chỉ óng khác nhau theo chiều mũi
const veChi=(g,x0,y0,x1,y1,w,mau)=>{const a=Math.atan2(y1-y0,x1-x0),o=Math.pow(Math.abs(Math.sin(a-SANG)),1.6),L=g.createLinearGradient(x0,y0,x1,y1);
 const to=typeof mau==='string'?rgb(mau):mau,am=[to[0]*.66,to[1]*.52,to[2]*.47],m=pha(to,am,.5-.38*o),s=pha(to,[255,252,244],.08+.4*o);L.addColorStop(0,css(pha(m,am,.35)));L.addColorStop(.45,css(s));L.addColorStop(1,css(m));
 g.lineCap='round';g.strokeStyle=css(am,.5);g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();g.strokeStyle=L;g.lineWidth=w*.74;g.stroke()};
// cánh hoa thêu mũi dài ngắn, từ mép vào nhuỵ
function canhHoa(g,x,y,goc,dai,rong,trong,ngoai,w=3.1){const c=Math.cos(goc),s=Math.sin(goc),be=rr(-.12,.12),hong=rr(.02,.07);
 const f=t=>.16+.84*Math.sin(Math.PI/2*Math.pow(kep(t/.74),.95))*(1-.16*muot(.74,1,t)),mep=u=>1-.36*Math.pow(Math.abs(u),2.7)-hong*Math.exp(-u*u*26)-.012*Math.sin(u*9+be*40);
 const p=(u,t)=>{const l=t*dai*mep(u),r=u*rong*f(t)+be*dai*t*t;return[x+c*l-s*r,y+s*l+c*r]};
 const nenC=[];for(let i=0;i<=40;i++){const u=-1+i/20;nenC.push(p(u*.96,.7+.29*(1-Math.pow(Math.abs(u),3))))}nenC.push([x,y]);g.dem(nenC,css(pha(pha(trong,ngoai,.22),[60,20,20],.10)),dai*.07);
 const n=Math.round(rong*2.15/w);for(const[a,b]of[[.68,1],[.44,.8],[.2,.56],[.0,.34]])for(let i=0;i<n;i++){const u=-1+2*(i+rr(.1,.9))/n;const t0=kep(a+rr(-.07,.07)),t1=b>=1?1:kep(b+rr(-.09,.09)),A=p(u,t0),B=p(u,t1),tm=(t0+t1)/2;
  g.chi(A[0],A[1],B[0],B[1],w,pha(trong,ngoai,muot(.08,.8,tm+rr(-.06,.06))).map(v=>v+rr(-4,4)))}}
function hoa(g,x,y,r,{n=6,trong='#C98A86',ngoai='#FBF1E6',nhuy='#2E2430',vang='#D9A94A',xoay=0}={}){
 for(const[k,he,d]of[[0,1,0],[1,.86,.5]])for(let i=0;i<n;i++){const a=xoay+(i+d)*2*Math.PI/n+rr(-.07,.07);canhHoa(g,x,y,a,r*he*rr(.94,1.04),r*.40*he,k?pha(trong,[90,40,40],.12):trong,ngoai,kep(r/72,1.9,3))}
 const q=r*.17;g.dem(Array.from({length:49},(_,i)=>[x+q*Math.cos(i/48*6.2832),y+q*Math.sin(i/48*6.2832)]),nhuy,r*.08);
 for(let i=0;i<70;i++){const a=rr(0,6.3),b=rr(0,6.3);g.chi(x+q*Math.cos(a),y+q*Math.sin(a),x+q*Math.cos(b)*.6,y+q*Math.sin(b)*.6,2.4,nhuy)}
 const nut=(X,Y,k,m)=>g.nut(X,Y,k,m);
 for(let i=0;i<34;i++){const a=i/34*6.283+rr(-.06,.06),d=q*rr(1.35,2.05);g.chi(x+q*Math.cos(a),y+q*Math.sin(a),x+d*Math.cos(a),y+d*Math.sin(a),1.9,vang);nut(x+d*Math.cos(a),y+d*Math.sin(a),r*rr(.026,.036),vang)}
 for(let i=0;i<16;i++){const a=rr(0,6.3),d=q*.7*Math.sqrt(R());nut(x+d*Math.cos(a),y+d*Math.sin(a),r*.03,'#5A4660')}}
function la(g,x,y,goc,dai,rong,mau){const c=Math.cos(goc),s=Math.sin(goc),k=rr(-.16,.16),f=t=>Math.pow(Math.sin(Math.PI*Math.pow(t,.8)),.9),p=(u,t)=>{const l=t*dai,r=u*rong*f(kep(t))+k*dai*Math.sin(t*Math.PI)*.6;return[x+c*l-s*r,y+s*l+c*r]};
 const n=Math.round(dai/2.7),w=3.2;for(const d of[-1,1])for(let i=0;i<n;i++){const t=i/n,A=p(0,t),B=p(d,Math.min(1,t+.17+.05*R()));g.chi(A[0],A[1],B[0],B[1],w,pha(mau,d>0?[255,255,235]:[0,20,10],d>0?.13:.16).map(v=>v+rr(-6,6)))}
 for(let i=0;i<14;i++){const A=p(0,i/15),B=p(0,(i+1.4)/15);g.chi(...A,...B,3,pha(mau,[255,250,210],.35))}}
const bz=(P,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*P[0][i]+3*u*u*t*P[1][i]+3*u*t*t*P[2][i]+t*t*t*P[3][i])};
function cuong(g,P,w,mau){let L=0,q=P[0];for(let i=1;i<=60;i++){const p=bz(P,i/60);L+=Math.hypot(p[0]-q[0],p[1]-q[1]);q=p}const n=Math.round(L/5);for(let i=0;i<n;i++){const a=bz(P,i/n),b=bz(P,Math.min(1,(i+4.2)/n)),k=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/k*w/2,ny=(b[0]-a[0])/k*w/2;g.chi(a[0]-nx,a[1]-ny,b[0]+nx,b[1]+ny,w*.62,rgb(mau).map(v=>v+rr(-6,6)))}}
function nu(g,x,y,goc,r,trong,ngoai,xanh){for(const d of[-.32,.32,0])canhHoa(g,x,y,goc+d,r,r*.36,trong,ngoai,2.4);for(const d of[-.55,.55,0])la(g,x-Math.cos(goc)*r*.12,y-Math.sin(goc)*r*.12,goc+d,r*.5,r*.13,xanh)}
const veNut=(g,X,Y,k,m)=>{const q=g.createRadialGradient(X-k*.35,Y-k*.4,k*.05,X,Y,k);q.addColorStop(0,css(pha(m,[255,255,255],.65)));q.addColorStop(.6,css(rgb(m)));q.addColorStop(1,css(pha(m,[0,0,0],.55)));g.fillStyle=q;g.beginPath();g.arc(X,Y,k,0,7);g.fill()};
const veDem=(g,P,mau,mo,a)=>{g.save();g.globalAlpha=a;g.shadowColor='rgba(40,14,10,.55)';g.shadowBlur=mo;g.fillStyle=mau;g.beginPath();P.forEach(p=>g.lineTo(...p));g.fill();g.restore()};
// ghi lại các mũi thay vì vẽ ngay. Lớp đệm của cánh hoa rải thành 8 lần nhạt xen giữa các mũi, nên cánh đậm dần chứ không bật ra
const ghi=f=>{const O=[],g={chi:(...a)=>O.push(['c',a]),nut:(...a)=>O.push(['n',a]),dem:(P,m,mo)=>{for(let i=0;i<8;i++)cho.push([O.length+i*13,['d',[P,m,mo,.32]]])}},cho=[];f(g);const K=[];let j=0;cho.sort((a,b)=>a[0]-b[0]);O.forEach((o,i)=>{while(j<cho.length&&cho[j][0]<=i)K.push(cho[j++][1]);K.push(o)});while(j<cho.length)K.push(cho[j++][1]);return K};
const veMui=(g,o)=>{const[k,a]=o;if(k==='c')veChi(g,...a);else if(k==='n')veNut(g,...a);else veDem(g,...a)};
export {canhHoa,hoa,la,cuong,nu,bz}; // hàm vẽ nhận g của vat(): vat('nhanh1',11,g=>{cuong(g,[[..],[..],[..],[..]],11,CHI.la);la(g,x,y,góc,dài,rộng,màu);hoa(g,x,y,r,{trong,ngoai,xoay});nu(g,x,y,góc,r,trong,ngoai,xanh)})
export const vat=(khoa,hat,f)=>nho('vat'+khoa,()=>{gieo(hat);return ghi(f)});
// Tấm thêu: nhớ canvas đã thêu tới mũi thứ mấy nên khung sau chỉ thêm mũi mới. Khung nào chụp trước hay sau cũng ra cùng một hình.
const TAM=new Map();function tam(khoa,V){let q=TAM.get(khoa);if(!q)TAM.set(khoa,q={g:cv(),n:V.map(()=>0)});let lui=V.some((v,i)=>v.n<q.n[i]),xen=V.some((v,i)=>v.n>q.n[i]&&V.slice(i+1).some((_,k)=>q.n[i+1+k]>0));if(lui||xen){q.g.clearRect(0,0,W,H);q.n=V.map(()=>0)}V.forEach((v,i)=>{for(let k=q.n[i];k<v.n;k++)veMui(q.g,v.o[k]);q.n[i]=v.n});return q.g.canvas}
// theu(t,'khoa',[{o: vat(...), tu, den, tan}], {bong}): hiện từ giây `tu` xong lúc `den`
export function theu(t,khoa,ds,{bong=[5,14,18,.6],a=1,g=G}={}){if(do_()||a<=.003)return;const V=ds.map(d=>({o:d.o,n:Math.floor(d.o.length*nhip(doan(t,d.tu,d.den)))}));if(!V.some(v=>v.n))return;const c=tam(khoa,V);g.save();g.globalAlpha=a;g.shadowColor=`rgba(20,8,4,${bong[3]})`;g.shadowBlur=bong[2];g.shadowOffsetX=bong[0];g.shadowOffsetY=bong[1];g.drawImage(c,0,0);g.restore()}
const nhip=p=>p<=0?0:p>=1?1:tron(p,E.io(p),.35); // tay kim đều, chỉ dịu ở hai đầu
// chữ thêu sa-tanh: ds từ tu('...'), từ nào nói tới thì mũi chỉ chạy qua từ đó
export function chuTheu(t,ds,x,y,co,{mau=CHI.vang,canh='left',nang=560,a=1,g=G}={}){if(do_()||a<=.003)return;const cau=ds.map(w=>w.c).join(' '),h=Math.ceil(co*1.6),by=co*1.15,kh='ct'+[cau,x,co,mau,canh,nang].join('_');
 const M=nho(kh,()=>{gieo(97);const m=cvDoc(W,h);m.font=`${nang} ${co}px PF`;m.letterSpacing='1px';m.textAlign='left';m.textBaseline='alphabetic';const r=m.measureText(cau).width,X0=canh==='center'?x-r/2:x;m.lineWidth=co*.022;m.lineJoin='round';m.strokeText(cau,X0,by);m.fillText(cau,X0,by);const px=m.getImageData(0,0,W,h).data,al=(X,Y)=>X<0||Y<0||X>=W||Y>=h?0:px[((Y|0)*W+(X|0))*4+3],O=[],go=-.42,k=Math.tan(go);
  for(let c=-W*.1;c<h+W*.5;c+=2.1){let bd=null;for(let X=0;X<W;X++){const tr=al(X,c+X*k)>120;if(tr&&bd===null)bd=X;if((!tr||X===W-1)&&bd!==null){const a0=bd-.3-R()*.7,a1=X+.3+R()*.7;O.push([bd,['c',[a0,c+a0*k,a1,c+a1*k,2.5,rgb(mau).map(v=>v+rr(-8,8))]]]);bd=null}}}
  O.sort((p,q)=>p[0]-q[0]);let dau='';const het=ds.map(w=>{dau+=(dau?' ':'')+w.c;return X0+m.measureText(dau).width+co*.06});return{X:O.map(o=>o[0]),o:O.map(o=>o[1]),het,X0}});
 let xx=M.X0-5;ds.forEach((w,i)=>{const p=doan(t,w.t-.10,w.t+.20);if(p>0)xx=tron(i?M.het[i-1]:M.X0-5,M.het[i],E.io(p)*.4+p*.6)});let n=0;while(n<M.X.length&&M.X[n]<xx)n++;if(!n)return;
 const c=tam(kh,[{o:M.o,n}]);g.save();g.globalAlpha=a;g.shadowColor='rgba(12,5,3,.8)';g.shadowBlur=46;g.drawImage(c,0,y-by);g.shadowColor='rgba(15,5,3,.75)';g.shadowBlur=10;g.shadowOffsetY=5;g.shadowOffsetX=2;g.drawImage(c,0,y-by);g.restore()}
export const chuNho=(t,ds,x,y,co=66,{mau='#FFF6E8',canh='left',a=1,bong=1}={})=>dongChu(t,ds,x,y,()=>({co,mau,ten:'PF',nang:400,bong:bong?['rgba(0,0,0,.7)',16,2]:null}),{canh,a,troi:0,khe:.24});
export const toiDuoi=(a=.35)=>{if(do_()||a<=0)return;const s=G.createLinearGradient(0,980,0,1920);s.addColorStop(0,'rgba(10,4,2,0)');s.addColorStop(.5,`rgba(10,4,2,${a})`);s.addColorStop(1,`rgba(10,4,2,${a+.15})`);G.fillStyle=s;G.fillRect(0,980,W,940)};
// nền vải lanh cho cảnh giải thích, tính một lần
export const vai=(a=1)=>{if(do_()||a<=0)return;const c=nho('vai',()=>{gieo(37);const g=cvDoc(),n=g.createLinearGradient(0,0,700,1920);n.addColorStop(0,'#F3ECDF');n.addColorStop(1,'#DDD1BD');g.fillStyle=n;g.fillRect(0,0,W,H);const d=g.getImageData(0,0,W,H),p=d.data,nx=[],ny=[];for(let i=0;i<W;i++)nx[i]=rr(-5,5);for(let i=0;i<H;i++)ny[i]=rr(-5,5);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const ov=((x>>2)+(y>>2))&1,q=ov?Math.sin((x&3)/3*Math.PI):Math.sin((y&3)/3*Math.PI),v=(q-.62)*17+(ov?nx[x&~3]:ny[y&~3])*1.2+rr(-3,3),i=(y*W+x)*4;p[i]+=v;p[i+1]+=v;p[i+2]+=v*.95}g.putImageData(d,0,0);return g.canvas});G.save();G.globalAlpha=a;G.drawImage(c,0,0);G.restore()};
// nhiều sợi chỉ rời gom về một điểm: mỗi sợi chạy từ mép trên xuống tâm. Dùng cho ý "gom lại thành một"
const SOI=cv();export function soiGom(t,{tam:[cx,cy]=[540,1010],n=34,tu,den,a=1}={}){if(do_()||a<=0)return;const mau=[CHI.do,CHI.trong,CHI.ngoai2,CHI.la,CHI.la2,CHI.vang,'#F9EBDD','#B8574F','#4F6B58','#D9A26A'],S=nho('soi'+[cx,cy,n],()=>{gieo(41);return Array.from({length:n},(_,i)=>{const x=-60+1200*(i+rr(.1,.9))/n;return{m:mau[Math.floor(rr(0,mau.length))],tre:R()*.45,P:[[x,-20],[x+rr(-260,260),rr(180,420)],[tron(x,cx,.45)+rr(-240,240),rr(430,640)],[cx+rr(-120,120),cy-rr(20,170)]]}})});
 const s=SOI;s.clearRect(0,0,W,H);for(const q of S){const p=E.io(kep((doan(t,tu,den)-q.tre*.6)/(1-.6*.45)));if(p<=0)continue;const N=70,Q=[];for(let i=0;i<=N*p;i++)Q.push(bz(q.P,i/N));Q.push(bz(q.P,p));const net=(w,c)=>{s.strokeStyle=c;s.lineWidth=w;s.lineCap='round';s.beginPath();Q.forEach(v=>s.lineTo(...v));s.stroke()};
  s.save();s.shadowColor='rgba(70,40,20,.45)';s.shadowBlur=7;s.shadowOffsetX=4;s.shadowOffsetY=9;net(6.4,css(pha(q.m,[0,0,0],.42)));s.restore();net(4.8,q.m);s.strokeStyle=css(pha(q.m,[255,255,255],.45),.75);s.lineWidth=1.6;s.beginPath();for(let k=0;k<150*p;k++){const a_=bz(q.P,k/150),b=bz(q.P,Math.min(p,(k+.6)/150));s.moveTo(a_[0]-1.6,a_[1]);s.lineTo(b[0]+1.8,b[1])}s.stroke()}
 G.save();G.globalAlpha=a;G.drawImage(s.canvas,0,0);G.restore()}
