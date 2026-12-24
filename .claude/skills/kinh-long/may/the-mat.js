// Thẻ mặt: bố cục phụ, mặt nằm trong thẻ. Bố cục chính là nen-clip.js.
// Viền kính nằm NGOÀI mép mặt, không phủ gì lên mặt, không đổi màu mặt.
import {kep} from './khoi.js';import {may,M,ve2} from './san.js';
export const lech=t=>{const L=window.VIDEO?.lech||{};let r=[0,0];for(const k in L){const u=t-k/30;if(u>=-1e-6&&u<.9){const p=Math.pow(1-u/.9,3)*(1+3*u/.9);r=[L[k][0]*p,L[k][1]*p]}}return r};
// x,y tâm thẻ · w,h cỡ · goc xoay · toi độ hiện 0..1 · thu độ phóng khung mặt (1 = khung gốc trong video.json mat.khung)
export function theMat(t,x,y,w,h,goc,toi,anh,thu=1){if(toi<=.004)return;
  const g=Math.max(5,w*.0105),lat=[x,y,goc,3200],r=w*.072,[kx,ky,kw,kh]=window.VIDEO?.mat?.khung||[61,212,1019,1121],[px,py]=window.VIDEO?.mat?.tam||[600,700];
  may.kinh([{x,y,w:w/2+g,h:h/2+g,r:r+g,mau:M.trang,a:toi,sang:.75}],{be:g*1.9,am:26,mo:3,bong:.35*toi,lat,t});
  ve2(c=>{c.save();c.globalAlpha=toi;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.clip();const cw=kw/thu,ch=kh/thu;let x0=px-(px-kx)/thu,y0=py-(py-ky)/thu;const L=lech(t);x0=kep(x0+L[0],0,1080-cw);y0+=L[1];const s=Math.max(w/cw,h/ch);c.drawImage(anh,x-(x0+cw/2)*s,y-(y0+ch/2)*s,1080*s,1920*s);c.restore()},lat)}
