// Vẽ một khung: gom nhiều thời điểm trong nửa màn trập để vật nhanh nhoè thật. Tự đo xem khung nào có vật chạy nhanh.
import {may,W,H} from './san.js';import {veChu} from './chu.js';
const ra=document.getElementById('ra').getContext('2d'),trong=document.createElement('canvas');trong.width=W;trong.height=H;
const dem={};async function mat(f){if(dem.f===f)return dem.b;const r=await fetch(`/bai/_tam/mat/${String(f).padStart(4,'0')}.jpg`);const b=r.ok?await createImageBitmap(await r.blob()):trong;dem.b?.close?.();dem.b=b;dem.f=f;return b}
// số điểm ảnh vật nhanh nhất đi được trong lúc màn trập mở; Infinity khi có vật vừa hiện hoặc vừa mất
export function doNhanh(C,t0,anh){const g=t=>{may.ghi=[];try{C.ve(t,anh,t0);return may.ghi}finally{may.ghi=null}};const a=g(t0-.25/30),b=g(t0+.25/30);if(a.length!==b.length)return Infinity;let m=0;for(let i=0;i<a.length;i++)m=Math.max(m,Math.abs(a[i]-b[i]));return m}
const NGUONG=3; // px
export const tuDo=(C,n)=>{const r=[];for(let f=0;f<n;f++)r.push(Math.min(999,Math.round(doNhanh(C,(f+.5)/30,trong)*10)/10));return r}; // xem khung nào bị coi là nhanh
export async function khung(C,f,N=16){const anh=await mat(f),t0=(f+.5)/30,tay=(C.NHANH||[]).some(q=>t0>q[0]&&t0<q[1]);const nhanh=C.NHANH_CHI_TAY?tay:tay||doNhanh(C,t0,anh)>NGUONG,n=nhanh?N:Math.min(N,3);
  may.batDau();for(let i=0;i<n;i++){C.ve(t0+((i+.5)/n-.5)*.5/30,anh,t0);may.congDon(1/n)}may.xuat(f%97);ra.clearRect(0,0,W,H);ra.drawImage(document.getElementById('gl'),0,0);veChu(ra,window.CHU||[],t0,C.the);C.veTren?.(ra,t0);return n}
