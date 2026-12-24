// SA BÀN: mô hình 3D (Blender, nền trong) ghép trước ngực người nói. Khung 3D dựng trước bằng sa-ban/dung3d.py, ở đây chỉ ghép.
import {G,W,H,kep,tron,doan,E,duong,do_,nen,phong,dongChu,napThem,anhRieng,f_} from './bo.js';
await phong('BV','BeVietnamPro-Medium.ttf','500');await phong('BV','BeVietnamPro-ExtraBold.ttf','800');
const K3=await (await fetch('/bai/_tam/3d/3d.json')).json().catch(()=>({})); // {ten:{tu, khung:[số ảnh của từng khung]}}
const url=(ten,f)=>{const q=K3[ten];if(!q)return null;const i=kep(f-q.tu,0,q.khung.length-1);return`/bai/_tam/3d/${ten}/${String(q.khung[i]).padStart(4,'0')}.png`};
const DUNG=[];export const dungBan=(ten,a,b)=>DUNG.push([ten,a,b]);napThem(f=>DUNG.filter(d=>(f+.5)/30>=d[1]-.05&&(f+.5)/30<=d[2]+.05).map(d=>url(d[0],f)).filter(Boolean));
export const VANG='#FFCB57';
// bàn trồi lên từ mép dưới ở `vao`, hạ xuống ở `ra`; cảnh quay nhích lên theo để như máy cúi nhìn bàn
export function saBan(t,ten,{vao,ra=1e9,y=1090,cam={}}={}){const p=E.io(doan(t,vao,vao+.55))*(1-E.io(doan(t,ra,ra+.45))),Y=tron(H+30,y,p),z=1.037+.02*p;if(do_(Y))return nen(t,{z,...cam});nen(t,{z,y:-46*p,...cam});
 let s=G.createLinearGradient(0,900,0,1380);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,`rgba(0,0,0,${.62*p})`);G.fillStyle=s;G.fillRect(0,900,W,H-900);const im=anhRieng(url(ten,f_()));if(im&&p>0)G.drawImage(im,0,Y,W,W*im.height/im.width);
 s=G.createLinearGradient(0,1500,0,H);s.addColorStop(0,'rgba(4,20,15,0)');s.addColorStop(1,`rgba(4,20,15,${.55*p})`);G.fillStyle=s;G.fillRect(0,1500,W,H-1500)}
// cảnh toàn bàn nhìn từ trên: kéo từ dưới lên phủ kín
export function toanBan(t,ten,{vao,ra=1e9}={}){const p=E.io(doan(t,vao,vao+.5))*(1-E.io(doan(t,ra,ra+.4)));if(do_((1-p)*H)||p<=0)return;const im=anhRieng(url(ten,f_()));if(im)G.drawImage(im,0,(1-p)*H,W,H)}
export const chuBan=(t,ds,x,y,{co=58,het=1e9}={})=>{const a=1-E.io(doan(t,het-.14,het));if(a>0)dongChu(t,ds,x,y,w=>({co:w.nhan?co*(w.lon||1.4):co,mau:w.nhan?VANG:'#fff',ten:'BV',nang:w.nhan?800:500,gian:w.nhan?-.025:-.01,bong:['rgba(0,0,0,.75)',12,2,1]}),{a,troi:9})};
