// Sân khấu dùng chung: máy vẽ kính, lớp canvas, bảng màu, hàm đặt vật. canh.js của từng bài gọi qua thu-vien.js.
import {kep,tron} from './khoi.js';import {May} from './kinh.js';import {dat} from './hinh.js';
export const W=1080,H=1920;
// màu mảng kính (0..1). Đỏ chỉ cho thứ đang được nói tới.
export const M={cam:[.98,.44,.10],vang:[.98,.68,.10],la:[.10,.64,.34],lam:[.04,.58,.66],sanho:[1,.38,.32],hong:[.93,.42,.44],chanh:[.52,.70,.18],do:[.89,.024,.075],trang:[.74,.79,.82],xam:[.26,.28,.30],toi:[.10,.115,.13]};
export const lc=(a,b,p)=>a.map((q,i)=>tron(q,b[i],kep(p)));
export const may=new May(document.getElementById('gl'));
const cv=document.createElement('canvas');cv.width=W;cv.height=H;
export const L1=cv.getContext('2d'); // lớp phẳng: hinh.js, nguoi.js và canh.js đều vẽ vào đây
// chế độ đo: mọi nét vẽ chỉ ghi lại toạ độ thật
for(const[k,i]of Object.entries({moveTo:0,lineTo:0,arc:0,roundRect:0,rect:0,fillRect:0,strokeRect:0,drawImage:1})){const goc=L1[k].bind(L1);L1[k]=(...a)=>{if(!may.ghi)return goc(...a);const m=L1.getTransform(),x=a[i]||0,y=a[i+1]||0;may.ghi.push(m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f);if(k==='roundRect'||k==='fillRect'||k==='drawImage'){const u=x+(a[i+2]||0),v=y+(a[i+3]||0);may.ghi.push(m.a*u+m.c*v+m.e,m.b*u+m.d*v+m.f)}}}
// vẽ một lớp phẳng lên trên những gì đã có; lat = [tâm x, tâm y, góc xoay quanh trục đứng, 3200]
export const ve2=(fn,lat)=>{L1.setTransform(1,0,0,1,0,0);if(!may.ghi)L1.clearRect(0,0,W,H);L1.globalAlpha=1;L1.filter='none';dat(L1);fn(L1);may.anhVe(L1.canvas,lat)};
// đặt một hình phẳng: tâm, co giãn, xoay, độ mờ
export const tai=(x,y,sx,sy,rot,a,fn)=>{if(a<=.003||sx<=.001)return;L1.save();L1.translate(x,y);if(rot)L1.rotate(rot);L1.scale(sx,sy);L1.globalAlpha=a;fn();L1.restore()};
// gom nhiều khối kính vào một lượt để chúng dính nhau được, hình phẳng vẽ ngay sau đó
export const nhom=()=>{const k=[],v=[];return{them(khoi,ve){k.push(khoi);if(ve)v.push(ve)},khoi:k,ve(o={}){may.kinh(k,{k:.01,be:30,am:46,mo:9,bong:.42,...o});ve2(()=>v.forEach(f=>f()),o.lat)}}};
