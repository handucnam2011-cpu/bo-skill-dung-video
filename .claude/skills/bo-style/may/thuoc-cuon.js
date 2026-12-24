// THƯỚC CUỘN: dải thép 3D vẽ bằng canvas, cắt lát mỏng rồi chiếu phối cảnh. Đầu móc chạy tới đâu thì chữ in ở đó lộ ra.
import {G,cv,cvDoc,W,H,kep,tron,doan,E,duong,do_,rung,nen,nguoi,phong,nho,muot,phuDe} from './bo.js';
await phong('IT','InterTight.ttf','100 900');
export const TH={mat:'#FFC91F',den:'#17150F',do:'#D5210F'}; // đổi màu thước theo thương hiệu trước khi vẽ: Object.assign(TH,{...})
const F=1900;export const HT=190;const D2=Math.PI/180;
const chieu=([x,y,z])=>{const s=F/(F-z);return[540+(x-540)*s,960+(y-960)*s]};
const lungBac=()=>nho('lung',()=>bac(lung()));
const dai_=(c)=>({canvas:c,w:c.width,h:c.height,bac:bac(c)});
// Mặt thước: vạch chia, chữ in, ánh thép
function mat(L,in_,h=HT){L=Math.ceil(L);const g=cv(L,h);g.fillStyle=TH.mat;g.fillRect(0,0,L,h);g.fillStyle=TH.den;for(let i=0,x=9;x<L;x+=13,i++){const d=i%10==0?.27:i%5==0?.2:.12;g.fillRect(x,0,i%10==0?4:2.6,h*d);g.fillRect(x,h-h*d*.62,i%10==0?4:2.6,h*d*.62)}
 in_&&in_(g,L,h);anh_(g,L,h);return dai_(g.canvas)}
const anh_=(g,L,h)=>{const s=g.createLinearGradient(0,0,0,h);[[0,'rgba(60,30,0,.3)'],[.03,'rgba(255,255,255,.35)'],[.07,'rgba(80,40,0,.05)'],[.3,'rgba(255,255,255,.2)'],[.5,'rgba(255,255,255,.02)'],[.93,'rgba(110,60,0,.1)'],[.97,'rgba(80,40,0,.2)'],[1,'rgba(40,20,0,.5)']].forEach(a=>s.addColorStop(a[0],a[1]));g.fillStyle=s;g.fillRect(0,0,L,h)};
const mocThep=(h=HT)=>nho('moc'+h,()=>{const w=74,g=cv(w+7,h),m=g.createLinearGradient(0,0,0,h);[[0,'#8d9095'],[.22,'#f4f5f6'],[.5,'#b7babf'],[.8,'#dcdee1'],[1,'#6b6e73']].forEach(a=>m.addColorStop(a[0],a[1]));g.fillStyle=TH.mat;g.fillRect(0,0,7,h);g.fillStyle='rgba(30,20,0,.45)';g.fillRect(0,0,7,h);g.translate(7,0);g.fillStyle=m;g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(w-19,0,3,h);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(w-16,0,16,h);
 for(const y of[.27,.73]){const r=g.createRadialGradient(26,h*y-4,1,28,h*y,14);r.addColorStop(0,'#fff');r.addColorStop(.7,'#9a9da2');r.addColorStop(1,'#4c4e52');g.fillStyle=r;g.beginPath();g.arc(28,h*y,13,0,7);g.fill()}anh_(g,w,h);return dai_(g.canvas)});
const vuong=(g,t,x,y,co,mau,nang)=>{g.font=`${nang} ${co}px IT`;g.letterSpacing=(-co*.025)+'px';g.fillStyle=mau;g.textAlign='left';g.textBaseline='alphabetic';g.fillText(t,x,y)};
const doR=(t,co,nang)=>{const g=nho('do',()=>cv(8,8));g.font=`${nang} ${co}px IT`;g.letterSpacing=(-co*.025)+'px';return g.measureText(t).width};
const lung=()=>{const g=cvDoc(64,HT);const s=g.createLinearGradient(0,0,0,HT);[[0,'#8a6a12'],[.06,'#d9ae2c'],[.5,'#c29a22'],[.94,'#d2a828'],[1,'#7a5d10']].forEach(a=>s.addColorStop(a[0],a[1]));g.fillStyle=s;g.fillRect(0,0,64,HT);return g.canvas};
// duong(t)->[x,y,z], ngang(t)->vectơ bề rộng (đơn vị); trả về bảng lát
function dai(duong,ngang,n=2600){const P=[];let s=0;for(let i=0;i<=n;i++){const t=i/n,p=duong(t);if(i){const q=P[i-1].p;s+=Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])}P.push({t,p,s,w:ngang(t)})}P.L=s;P.s=t=>P[Math.round(kep(t)*n)].s;return P}
// 120 bậc sáng tối, dùng tới bậc nào mới vẽ bậc đó: lát vẽ đặc nên chồng mép không sinh vân
export const bac=(im)=>{const K=[];return i=>K[i]||(K[i]=(()=>{const l=i/120,t=1-l,g=cv(im.width,im.height);g.drawImage(im,0,0);g.fillStyle=`rgba(45,22,0,${.5*t*t+.1*t})`;g.fillRect(0,0,im.width,im.height);if(l>.9){g.fillStyle=`rgba(255,250,225,${(l-.9)*2.2})`;g.fillRect(0,0,im.width,im.height)}return g.canvas})())};
function veDai(g,P,tex,{loc=()=>true,h=HT,L=P.L,moc=null,rung:lac=0}={}){const lg=lungBac(),tx0=tex.bac,mc=moc&&moc.bac,dau=moc?L-moc.w:1e9,O=[];
 for(let i=0;i<P.length-1;i++)if(P[i].s<L&&loc(P[i]))O.push(i);O.sort((a,b)=>P[a].p[2]-P[b].p[2]);
 for(const i of O){const a=P[i],b=P[i+1],c=(o,k)=>{const q=chieu(o.p.map((v,j)=>v+o.w[j]*h/2*k));q[1]+=lac*Math.sin((L-o.s)/210)*Math.exp(-(L-o.s)/900);return q},a0=c(a,-1),a1=c(a,1),b0=c(b,-1),b1=c(b,1);
  const ds=b.s-a.s;if(ds<=0)continue;const e0=Math.hypot(b0[0]-a0[0],b0[1]-a0[1]),e1=Math.hypot(b1[0]-a1[0],b1[1]-a1[1]),[p0,p1]=e1>e0?[a1,b1]:[a0,b0],tx=(p1[0]-p0[0])/ds,ty=(p1[1]-p0[1])/ds;const wx=(a1[0]-a0[0])/h,wy=(a1[1]-a0[1])/h,truoc=tx*wy-ty*wx>0;
  const T=b.p.map((v,j)=>(v-a.p[j])/ds),N=[T[1]*a.w[2]-T[2]*a.w[1],T[2]*a.w[0]-T[0]*a.w[2],T[0]*a.w[1]-T[1]*a.w[0]],k=truoc?1:-1;
  const l=kep(k*(N[0]*-.38+N[1]*-.42+N[2]*.83)+.06);
  g.setTransform(tx,ty,wx,wy,a0[0],a0[1]);const r=ds+.9/Math.max(.25,Math.hypot(tx,ty));
  const b_=Math.round(l*120);if(truoc&&a.s>=dau){const u=a.s-dau;g.drawImage(mc(b_),u,0,Math.min(r,moc.w-u),h,0,0,Math.min(r,moc.w-u),h)}else if(truoc)g.drawImage(tx0(b_),a.s,0,Math.min(r,tex.w-a.s),h,0,0,Math.min(r,tex.w-a.s),h);else g.drawImage(lg(b_),0,0,2,HT,0,0,r,h);}
 g.setTransform(1,0,0,1,0,0)}
const S1=cv(),S2=cv();const sach=g=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);return g};
function dat(lop,x,y,mo,a){G.save();G.shadowColor=`rgba(12,6,0,${a})`;G.shadowBlur=mo;G.shadowOffsetX=x;G.shadowOffsetY=y;G.drawImage(lop,0,0);G.restore()}
const rong=phi=>()=>[0,Math.cos(phi),-Math.sin(phi)];
// ---- đường chạy có sẵn: DUONG.ten() → {P, s(a)}
const DUONG={
 // từ sau đầu bên phải, vòng qua trái rồi ra trước ngực
 vong:()=>{const a0=-262*D2,a1=.98,v=(a,r,dy=0)=>a>0?[515+440*a,1225-26*a*a,300]:[515+r*Math.sin(a),665+560*Math.cos(a)+dy,300*Math.cos(a)],P=dai(t=>{const a=tron(a0,a1,t),k=kep((-95*D2-a)/(167*D2));return v(a,440+620*Math.pow(k,2.1),-30*k)},rong(38*D2),1900);return{P,giua:P.s((.06-a0)/(a1-a0)),cuoi:P.L,moc:1}},
 // hai vòng quấn trước ngực; mỗi vòng một dòng chữ. Phần sau lưng khuất sau người
 hai:()=>{const phi=17*D2,k=360*D2,a0=-60*D2,a1=k+20*D2,P=dai(t=>{const a=tron(a0,a1,t);return[540+760*Math.sin(a),1010+760*Math.cos(a)*Math.sin(phi)-32+206*(a/k),760*Math.cos(a)*Math.cos(phi)]},rong(phi),3600),s=a=>P.s((a-a0)/(a1-a0));return{P,giua:s(0),giua2:s(k)-95,cuoi:P.L,moc:1}},
 // thẳng ngang trên bàn, từ mép trái. x: chỗ móc dừng, y
 thang:(x=330,y=330)=>{const P=dai(t=>[tron(-60,x,t),y,6*Math.sin(t*3)],()=>[0,1,0],700);return{P,giua:P.L/2,cuoi:P.L,moc:1}},
 // chạy qua lại bốn hàng, kín màn hình
 ran:()=>{const ys=[760,1010,1260,1510],R0=125,x0=-80,xa=250,xb=850,D=[],nn=260;for(let i=0;i<4;i++){const ph=i%2==0,s=i==0?x0:(ph?xa:xb),e=i==3?-90:(ph?xb:xa);for(let j=0;j<nn;j++)D.push([tron(s,e,j/nn),ys[i],0]);if(i<3){const cy=(ys[i]+ys[i+1])/2,d=ph?1:-1;for(let j=0;j<nn;j++){const b=-Math.PI/2+Math.PI*j/nn;D.push([e+d*R0*Math.cos(b),cy+R0*Math.sin(b),0])}}}
  const n=D.length-1,pt=t=>{const f=kep(t)*n,i=Math.min(n-1,Math.floor(f)),u=f-i;return D[i].map((v,j)=>tron(v,D[i+1][j],u))},P=dai(pt,t=>{const a=pt(t-.002),b=pt(t+.002),x=b[0]-a[0],y=b[1]-a[1],k=Math.hypot(x,y)||1;return[-y/k,x/k,0]},3600);return{P,hang:[0,2,4,6].map(k=>[P.s(k*nn/n),P.s(Math.min(1,(k+1)*nn/n))]),cuoi:P.L,moc:0}}};
export const duongThuoc=(ten,...a)=>nho('dt'+ten+a.join(),()=>DUONG[ten](...a));
// Chữ in trên thước. dong: [{chu:[{c,t}], tam: 'giua'|'giua2'|số px dọc thước, co, mau, nang}]. Trả về {tex, moc: [[giây, px đã lộ],...]}
const xepChu=(D,dong)=>{const v=[],k=[];for(const d of dong){const co=d.co||118,nang=d.nang||850,kc=co*.23,r=d.chu.map(w=>doR(w.c,co,nang)),tong=r.reduce((a,b)=>a+b,0)+kc*(r.length-1);let x=(typeof d.tam==='number'?d.tam:D[d.tam||'giua'])-tong/2;d.chu.forEach((w,i)=>{v.push([w.c,x,co,d.mau||TH.do,nang]);x+=r[i];k.push([w.t+.09,x+(D.moc?92:20)]);x+=kc})}return{v,k}};
// Độ dài thước đã kéo ra theo giây: vào → qua từng từ → hết đường → giật về ở `rut`
export const keo=(D,k,{vao,het,rut=1e9,daiRut=.3})=>t=>{const K=[[vao,0]];k.forEach(([a,s])=>K.push([Math.max(a,K[K.length-1][0]+.04),s]));const c=K[K.length-1];if(het!==0)K.push([Math.max(het||0,c[0]+.16),D.cuoi]);
 if(t>=rut)return tron(K[K.length-1][1],0,Math.pow(doan(t,rut,rut+daiRut),1.7));let i=1;if(t<=vao)return 0;while(i<K.length&&t>K[i][0])i++;if(i>=K.length)return K[K.length-1][1];const p=doan(t,K[i-1][0],K[i][0]),q=i===1?E.io(p)*.4+p*.6:i===K.length-1?1-Math.pow(1-p,2.6):p;return tron(K[i-1][1],K[i][1],q)};
/* Thước quấn quanh người, chữ lộ ra đúng từ. ten: 'vong' hoặc 'hai'.
   o = {dong:[...], vao: giây đầu thước ló ra, het: giây dừng hẳn, rut: giây giật về, cam, toi: tối phần dưới 0..1} */
export function thuocQuan(t,ten,{dong,vao,het,rut=1e9,cam={},toi=.35,daiRut=.3}){const D=duongThuoc(ten),X=xepChu(D,dong),kh='tq'+ten+JSON.stringify(X.v)+TH.mat,L=keo(D,X.k,{vao,het,rut,daiRut})(t),dung=Math.max(het||0,X.k[X.k.length-1][0]+.16),lac=rung(t,dung-.03,9,6.5,8);
 const i=D.P.findIndex(p=>p.s>=L),q=D.P[i<0?D.P.length-1:i].p,c=chieu(q);if(do_(L>0?c[0]:0,L>0?c[1]:0,lac*1.5))return nen(t,cam);
 nen(t,cam);if(toi){const s=G.createLinearGradient(0,900,0,1920),k=toi*muot(vao,vao+.3,t)*(1-muot(rut+.05,rut+.4,t));s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,`rgba(0,0,0,${k})`);G.fillStyle=s;G.fillRect(0,900,W,1020)}
 if(L<3)return;const tex=nho(kh,()=>mat(D.P.L,g=>X.v.forEach(([c,x,co,m,n])=>vuong(g,c,x,HT*(co<90?.67:.705),co,m,n)))),o={L,moc:L>85?mocThep():null,rung:lac};
 veDai(sach(S1),D.P,tex,{...o,loc:p=>p.p[2]<0});veDai(sach(S2),D.P,tex,{...o,loc:p=>p.p[2]>=0});dat(S1.canvas,-14,34,40,.45);nguoi(t,cam);dat(S2.canvas,0,26,34,.6)}
// một cây thước nằm trên mặt bàn (cảnh so sánh). in_: 'nguoi' (hình người) hoặc hàm(g,L,h,D)
export const nguoiIn=(g,x,h,m=TH.den)=>{g.save();g.fillStyle=m;if(x===0)g.translate(0,-h/2);g.beginPath();g.arc(x,h*.40,h*.095,0,7);g.fill();g.beginPath();g.moveTo(x-h*.17,h*.735);g.bezierCurveTo(x-h*.17,h*.44,x+h*.17,h*.44,x+h*.17,h*.735);g.fill();g.restore()};
export function thuocBan(t,ten,ds,{khoa,in_,vao,toi,rut=1e9}){const D=duongThuoc(ten,...ds),L=t>=rut?tron(D.cuoi,0,Math.pow(doan(t,rut,rut+.3),1.7)):D.cuoi*(D.moc?1-Math.pow(1-doan(t,vao,toi),2.6):E.io(doan(t,vao,toi))),i=D.P.findIndex(p=>p.s>=L),q=chieu(D.P[i<0?D.P.length-1:i].p);if(do_(L?q[0]:0,L?q[1]:0)||L<3)return;
 const tex=nho('tb'+ten+ds.join()+khoa+TH.mat,()=>mat(D.P.L,(g,LL,h)=>in_(g,LL,h,D)));veDai(sach(S1),D.P,tex,{L,moc:L>85?mocThep():null,rung:D.moc?rung(t,toi,6,6.5,9):0});dat(S1.canvas,10,34,26,.32)}
// hàng người trên thước chạy kín màn: chỉ nói "nhiều", không phải số đếm
export const hangNguoi=(g,L,h,D)=>D.hang.forEach(([sa,sb],r)=>{const m=Math.floor((sb-sa-50)/116),d=(sb-sa-(m-1)*116)/2;for(let i=0;i<m;i++){const x=sa+d+i*116;g.save();if(r%2){g.translate(x,h/2+h*.035);g.rotate(Math.PI);nguoiIn(g,0,h)}else nguoiIn(g,x,h);g.restore()}});
export const matBan=(a=1)=>{if(do_()||a<=0)return;G.save();G.globalAlpha=a;const s=G.createLinearGradient(0,0,500,1920);s.addColorStop(0,'#F1EFEA');s.addColorStop(1,'#D3D0C9');G.fillStyle=s;G.fillRect(0,0,W,H);G.restore()};
// kết: thước chạy ngang, gập góc rồi thả đầu móc xuống phía bình luận
export function thuocGap(t,{chu:ds,co=112,vao,rut=1e9,cam={},y=1180}){const X=nho('tg'+ds.map(w=>w.c).join('_')+co,()=>{const r=ds.map(w=>doR(w.c,co,850)),kc=co*.23,tong=r.reduce((a,b)=>a+b,0)+kc*(r.length-1);let x=432-tong/2;return ds.map((w,i)=>{const q=[w.c,x,r[i]];x+=r[i]+kc;return q})}),x1=762,h=HT,K=[[vao,0],...ds.map((w,i)=>[w.t+.09,X[i][1]+X[i][2]-60+20]),[ds[ds.length-1].t+.26,x1+h]];
 let L=duong(t,K.map((k,i)=>[k[0],k[1],i===1?'io':'thang'])),x2=E.nay(doan(t,K[K.length-1][0],K[K.length-1][0]+.26))*330;if(t>=rut){const p=Math.pow(doan(t,rut,rut+.3),1.7);x2*=1-kep(p*3);L*=1-kep((p-.33)/.67)}
 if(do_(L,x2))return nen(t,cam);nen(t,cam);const s0=G.createLinearGradient(0,900,0,1920);s0.addColorStop(0,'rgba(0,0,0,0)');s0.addColorStop(1,`rgba(0,0,0,${.35*muot(vao,vao+.3,t)})`);G.fillStyle=s0;G.fillRect(0,900,W,1020);if(L<3)return;
 const tex=nho('tgt'+X.map(q=>q[0]).join('_')+TH.mat,()=>mat(1100,g=>X.forEach(q=>vuong(g,q[0],q[1],h*.7,co,TH.do,850)))),doc=nho('tgd'+TH.mat,()=>mat(520,null)),mt=mocThep(),a=sach(S1),b=sach(S2);
 a.save();a.beginPath();a.moveTo(0,y);a.lineTo(Math.min(L,x1),y);if(L>x1)a.lineTo(Math.min(L,x1+h),y+Math.min(L-x1,h));a.lineTo(Math.min(L,x1+h),y+h);a.lineTo(0,y+h);a.closePath();a.clip();a.drawImage(tex.canvas,-60,y);if(L<x1)a.drawImage(mt.canvas,L-mt.w,y);a.restore();dat(S1.canvas,0,24,34,.6);
 if(x2>2){const d=y+h+x2;b.save();b.beginPath();b.moveTo(x1,y);b.lineTo(x1+h,y+h);b.lineTo(x1+h,d);b.lineTo(x1,d);b.closePath();b.clip();b.translate(x1+h,y);b.rotate(Math.PI/2);b.drawImage(doc.canvas,0,0);b.drawImage(mt.canvas,h+x2-mt.w,0);b.restore();
  b.globalCompositeOperation='source-atop';const s=b.createLinearGradient(x1+h/2,y+h/2,x1+h/2-46,y+h/2+46);s.addColorStop(0,'rgba(60,30,0,.5)');s.addColorStop(.12,'rgba(255,255,255,.4)');s.addColorStop(.5,'rgba(60,30,0,.16)');s.addColorStop(1,'rgba(60,30,0,0)');b.fillStyle=s;b.fillRect(0,0,W,H);b.globalCompositeOperation='source-over';dat(S2.canvas,-8,18,22,.5)}}
export const chuBan=(t,x,y,co,{mau=TH.den,nang=800,a=1}={})=>{if(!do_())vuongA(t,x,y,co,mau,nang,a)};const vuongA=(t,x,y,co,mau,nang,a)=>{G.save();G.globalAlpha=a;vuong(G,t,x,y,co,mau,nang);G.restore()};
// phụ đề thường, cùng phông với chữ trên thước. bo: quãng thước đang giữ chữ
export const phuDeThuoc=(t,o={})=>phuDe(t,{y:1240,co:62,kieu:w=>({co:62,mau:w.nhan?TH.mat:'#fff',ten:'IT',nang:w.nhan?850:700,gian:-.02,bong:['rgba(0,0,0,.8)',16,2,1]}),...o});
