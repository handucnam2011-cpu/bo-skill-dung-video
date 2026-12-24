// Sân khấu chung của bộ style: một canvas 2D, cảnh quay, lớp người đã tách, cảnh phụ, chữ theo từ.
// Chạy trên máy chụp của kinh-long (khung.js, san.js, chu.py) qua ba móc: nạp qua _tam/style, tắt phụ đề Montserrat, chờ nạp mặt nạ trước khi vẽ.
import {may,W,H} from '/may/san.js';import {lech} from '/may/the-mat.js';import {kep,tron,doan,E,duong,rung,ngau} from '/may/khoi.js';import {moc as mocGoc,DAI} from '/may/thu-vien.js';
export {may,W,H,kep,tron,doan,E,duong,rung,ngau,DAI};
const GOC=new URL('.',import.meta.url).href;
export const CHU=window.CHU||[];window.CHU=[]; // dòng phụ đề của chu.py; mỗi style tự vẽ bằng chữ riêng
export const cv=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')};
export const cvDoc=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})};
export const G=cv();
// ---- màu, số ngẫu nhiên cố định
export const muot=(a,b,x)=>{x=kep((x-a)/(b-a));return x*x*(3-2*x)};
export const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
export const pha=(a,b,t)=>{a=typeof a==='string'?rgb(a):a;b=typeof b==='string'?rgb(b):b;return a.map((v,i)=>tron(v,b[i],t))};
export const css=(c,a=1)=>`rgba(${(typeof c==='string'?rgb(c):c).map(v=>Math.round(kep(v,0,255))).join()},${a})`;
let hat=1;export const gieo=s=>{hat=s},R=()=>{hat=(hat*16807)%2147483647;return hat/2147483647},rr=(a,b)=>a+(b-a)*R();
const KHO=new Map();export const nho=(khoa,f)=>{if(!KHO.has(khoa))KHO.set(khoa,f());return KHO.get(khoa)}; // vật tính một lần, dùng cả bài. Khoá phải nêu đủ tham số
// ---- phông
export const phong=async(ten,tep,nang='400')=>{const f=new FontFace(ten,`url(${GOC}phong/${tep})`,{weight:nang});await f.load();document.fonts.add(f);await document.fonts.load(`${nang.split(' ').pop()} 40px ${ten}`,'ăộ')};
// ---- mốc theo lời
export const moc=mocGoc; // moc('cụm từ', lần) = giây từ đó bật ra
export const cuoi=(cum,lan=0)=>{const t=moc(cum,lan),i=window.MOC.findIndex(w=>w[0]===t);return window.MOC[i+cum.trim().split(/\s+/).length-1][1]}; // giây cụm từ nói xong
// tu('mất vài năm') → [{c:'mất',t:..},...] để hiện từng từ đúng lúc nói. tuChu: chữ hiện khác lời (bỏ từ đệm) thì đưa mốc bằng tay
export const tu=(cum,lan=0)=>{const t=moc(cum,lan),i=window.MOC.findIndex(w=>w[0]===t);return cum.trim().split(/\s+/).map((c,k)=>({c,t:window.MOC[i+k][0],e:window.MOC[i+k][1]}))};
// ---- ảnh nạp trước mỗi khung: mặt nạ người, cảnh phụ, khung 3D
const CANH=await (await fetch('/bai/_tam/canh/canh.json')).json().catch(()=>({})); // style.py viết: cảnh phụ, chỗ nối, độ lớn giọng
const V=window.VIDEO||{},NOI=CANH._noi||[0];
export const thuNoi=f=>{let i=0;while(i<NOI.length-1&&NOI[i+1]<=f)i++;return i}; // đoạn cắt thứ mấy
export const doanNoi=f=>{let a=0,b=V.n||1e9;for(const k of NOI){if(k<=f)a=k;else{b=k;break}}return[a,b]}; // [khung đầu, khung cuối) của đoạn cắt chứa f
const anhKho=new Map();async function nap(url){if(anhKho.has(url)){const v=anhKho.get(url);anhKho.delete(url);anhKho.set(url,v);return v}const r=await fetch(url),b=r.ok?await createImageBitmap(await r.blob()):null;anhKho.set(url,b);if(anhKho.size>90){const k=anhKho.keys().next().value;anhKho.get(k)?.close?.();anhKho.delete(k)}return b}
const nam=(f,n=4)=>String(f).padStart(n,'0');
export const matNa=f=>anhKho.get(`/bai/_tam/tach/${nam(f)}.png`)||null;
let khungNay=0,anhNay=null;export const f_=()=>khungNay;
export const to=t=>{const L=CANH._to||[],i=kep(t*30,0,L.length-1.01),a=i|0;return L.length<2?.5:tron(L[a],L[a+1],i-a)}; // độ lớn giọng 0..1, đã làm mượt
// canhPhu('len', t, {tu, toc}): khung của cảnh phụ khai trong video.json "canh_phu". Hết cảnh thì chạy ngược lại, không khựng.
const soKhung=(ten,t,{tu=0,toc=1}={})=>{const n=CANH[ten]?.n;if(!n)throw Error(`cảnh phụ "${ten}" chưa có trong video.json canh_phu`);if(n===1)return 0;let i=Math.max(0,Math.floor((t-tu)*30*toc+1e-6));i%=2*n-2;return i<n?i:2*n-2-i};
const urlPhu=(ten,i)=>`/bai/_tam/canh/${ten}/${nam(i)}.jpg`;
const PHU=[];export const dungPhu=(ten,a=-1,b=1e9,o={})=>PHU.push({ten,a,b,o}); // khai trước quãng dùng để máy chỉ nạp cảnh đang cần
export const canhPhu=(ten,t,o)=>anhKho.get(urlPhu(ten,soKhung(ten,khungNay/30+.5/30,o)));
const RIENG=[];export const napThem=f=>RIENG.push(f); // f(khung) → danh sách url
export const anhRieng=url=>anhKho.get(url)||null;
const CAN_TACH=t=>(CANH._tach||[]).some(([a,b])=>t>=a&&t<=b),TRUONG=CANH._quanh||0; // quãng cần lớp người, khai ở "tach" trong video.json; Vang nạp thêm vài khung hai bên
async function chuanBi(f){khungNay=f;const t=(f+.5)/30,ds=[];if(CAN_TACH(t)){const[a,b]=doanNoi(f);for(let k=Math.max(a,f-TRUONG);k<=Math.min(b-1,f+TRUONG);k++)ds.push(`/bai/_tam/tach/${nam(k)}.png`)}
  for(const p of PHU)if(t>=p.a-.1&&t<=p.b+.1)ds.push(urlPhu(p.ten,soKhung(p.ten,t,p.o)));for(const r of RIENG)ds.push(...r(f));await Promise.all(ds.map(nap));lopF=-1}
{let goc;Object.defineProperty(window,'khung',{configurable:true,get:()=>goc&&(async(f,N)=>{await chuanBi(f);return goc(f,N)}),set:v=>{goc=v}})}
// ---- cảnh quay. o = {z phóng, x, y dời px, tam điểm giữ yên}; cảnh, người và mặt nạ luôn dùng cùng một o
export const khungNguon=(t,{z=1,x=0,y=0}={})=>{const[px,py]=V.mat?.tam||[600,700],L=lech(t),w=W/z,h=H/z;return[kep(px-px/z+L[0],0,W-w),kep(py-py/z+L[1],0,H-h),w,h,x,y,z]};
const veNguon=(g,im,K)=>{if(im)g.drawImage(im,(-K[0])*K[6]+K[4],(-K[1])*K[6]+K[5],W*K[6],H*K[6])};
export const nen=(t,o={},g=G)=>{const K=khungNguon(t,o);if(do_(K[0]*K[6]-K[4],K[1]*K[6]-K[5],W*K[6]))return;g.save();if(o.loc)g.filter=o.loc;veNguon(g,anhNay,K);g.restore()};
const lopG=cv(),demG=cv();let lopF=-1,lopK='';
// lớp người (canvas trong suốt). Mép được đậm nhẹ để giấu viền sáng của nền cũ bám quanh tóc
export function nguoiLop(t,o={}){const K=khungNguon(t,o),khoa=K.map(v=>v.toFixed(3)).join();if(lopF===khungNay&&lopK===khoa)return lopG.canvas;lopF=khungNay;lopK=khoa;const m=matNa(khungNay);lopG.globalCompositeOperation='source-over';lopG.clearRect(0,0,W,H);if(!m)return lopG.canvas;
  veNguon(lopG,m,K);lopG.globalCompositeOperation='source-in';veNguon(lopG,anhNay,K);lopG.globalCompositeOperation='source-over';return lopG.canvas}
export const nguoi=(t,o={},g=G)=>{if(!do_())g.drawImage(nguoiLop(t,o),0,0)};
// bóng người: dáng người tô một màu, để đổ bóng
export function dang(t,mau,o={}){if(may.ghi)return demG.canvas;const K=khungNguon(t,o);demG.globalCompositeOperation='source-over';demG.clearRect(0,0,W,H);veNguon(demG,matNa(khungNay),K);demG.globalCompositeOperation='source-in';demG.fillStyle=mau;demG.fillRect(0,0,W,H);demG.globalCompositeOperation='source-over';return demG.canvas}
// ---- đo chuyển động: vật nào vẽ cũng gọi do_(toạ độ px...). Trả về true khi máy chỉ đang đo, vật khỏi vẽ
export const do_=(...a)=>{if(!may.ghi)return false;for(const v of a)may.ghi.push(+v||0);return true};
// ---- chữ
export const chu=(t,x,y,{co=60,mau='#fff',ten='BV',nang=500,canh='left',gian=0,bong,a=1}={},g=G)=>{if(a<=.003)return 0;g.save();g.globalAlpha*=a;g.font=`${nang} ${co}px ${ten}`;g.letterSpacing=gian*co+'px';g.textAlign=canh;g.textBaseline='alphabetic';g.fillStyle=mau;if(bong){g.shadowColor=bong[0];g.shadowBlur=bong[1];g.shadowOffsetY=bong[2]||0}g.fillText(t,x,y);if(bong?.[3])g.fillText(t,x,y);g.restore()};
export const rongChu=(t,{co=60,ten='BV',nang=500,gian=0}={})=>{G.save();G.font=`${nang} ${co}px ${ten}`;G.letterSpacing=gian*co+'px';const w=G.measureText(t).width;G.restore();return w};
// dòng chữ hiện theo từ. ds: [{c,t,nhan}], vào bằng cách trồi lên 0,13 giây. kieu(w) → kiểu chữ. Trả về bề rộng.
export function dongChu(t,ds,x,y,kieu,{canh='left',a=1,troi=14,khe=.26}={}){const K=ds.map(w=>kieu(w)),r=ds.map((w,i)=>rongChu(w.c,K[i])),kc=ds.map((w,i)=>K[i].co*khe);let tong=r.reduce((p,v)=>p+v,0)+kc.slice(0,-1).reduce((p,v)=>p+v,0),X=canh==='center'?x-tong/2:x;
  ds.forEach((w,i)=>{const p=E.ra(doan(t,w.t-.05,w.t+.11));if(p>0&&!may.ghi)chu(w.c,X,y+(1-p)*troi,{...K[i],a:a*p});X+=r[i]+kc[i]});return tong}
export const tre=(ds,t0)=>ds.map(w=>({...w,t:Math.max(w.t,t0)})); // dòng sau phải đợi dòng trước tắt
export const nhan=ds=>ds.map(w=>({...w,nhan:1})); // đánh dấu cả cụm là từ khoá
// phụ đề thường cho phần lời không nằm trong hình của style: lấy dòng từ video.json "dong" (từ có * là từ khoá). bo: [[từ giây, tới giây],...] quãng style đã tự hiện chữ
export const phuDe=(t,{y=1225,co=58,x=540,canh='center',bo=[],kieu}={})=>{if(may.ghi)return;for(const L of CHU){if(t<L.a||t>=L.b||bo.some(([a,b])=>L.a<b&&L.b>a&&t>=a&&t<b))continue;const D=[[]];for(const w of L.w){if(w.moi&&D[D.length-1].length)D.push([]);D[D.length-1].push({c:w.c,t:w.t,nhan:w.do||w.dam})}D.forEach((d,i)=>dongChu(t,d,x,y+i*co*1.25,kieu||(w=>({co,mau:'#fff',ten:'BV',nang:w.nhan?800:500,bong:['rgba(0,0,0,.75)',14,2,1]})),{canh,a:1-E.io(doan(t,L.b-.07,L.b)),troi:8}))}};
// cụm từ khoá của cả bài (từ có * trong "dong", đứng liền nhau) → [{a,b: giây dòng hiện, tắt; w: các từ; truoc: các từ đứng trước trong dòng}]. Cảnh khởi đầu của style nào cũng chạy từ đây
export const cumNhan=()=>{const D=[];for(const L of CHU){let c=null;L.w.forEach((w,i)=>{if(w.do||w.dam){if(!c)D.push(c={a:L.a,b:L.b,w:[],truoc:L.w.slice(0,i).map(v=>({c:v.c,t:v.t}))});c.w.push({c:w.c,t:w.t})}else c=null})}return D};
// chia dòng thành các mảnh dài gần bằng nhau, mỗi mảnh cỡ n chữ cái trở xuống, không cắt giữa từ
export const chia=(ds,n)=>{const dai=a=>a.reduce((p,w)=>p+w.c.length+1,-1),m=Math.ceil(dai(ds)/n),D=[[]];if(m<=1)return[ds];const dich=dai(ds)/m;for(const w of ds){const c=D[D.length-1];if(c.length&&D.length<m&&Math.abs(dai([...c,w])-dich)>Math.abs(dai(c)-dich))D.push([w]);else c.push(w)}return D};
export const ra=(t,a,b,vao=.12,tat=.12)=>E.ra(doan(t,a,a+vao))*(1-E.io(doan(t,b-tat,b))); // độ hiện 0..1 của một dòng trong [a,b]
// ---- cách trượt: nhanh rồi khựng như cửa thật, nảy lại vài px
export const khung_=p=>p>=1?1:1-Math.pow(1-p,3.2);
export const truot=(t,a,dai=.34)=>{const p=khung_(doan(t,a,a+dai));return p};
// ---- một bài: export const ve=dungCanh((t,t0)=>{...vẽ vào G...}). Khung không có vật chạy nhanh chỉ vẽ một lần
export const dungCanh=f=>{let xong=-1,truoc=null,nhanh=true;return(t,anh,t0)=>{anhNay=anh;if(may.ghi){const g=may.ghi;f(t,t0);if(t<t0)truoc=g.slice();else{nhanh=!truoc||truoc.length!==g.length||g.some((v,i)=>Math.abs(v-truoc[i])>3);xong=-1}return}
  if(!nhanh&&xong===t0)return;const tt=nhanh?t:t0;xong=t0;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.filter='none';G.globalCompositeOperation='source-over';G.shadowColor='transparent';G.clearRect(0,0,W,H);G.fillStyle='#000';G.fillRect(0,0,W,H);f(tt,t0);may.anhVe(G.canvas)}};
