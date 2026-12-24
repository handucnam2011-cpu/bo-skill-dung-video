// Bảy quầng màu trôi chậm phía sau kính. Mọi giá trị phải nối liền theo t (dùng duong/doan), nhảy bậc là thấy chớp.
import {may,M} from './san.js';
const MAU=[['cam',.62],['lam',.66],['do',.50],['vang',.50],['la',.56],['sanho',.52],['lam',.36]];
const I=[-.8,.95,-.25,.85,-.95,.15,.35],J=[-.78,-.42,.02,.42,.74,-.12,.98],R=[250,280,190,210,260,200,230];
// sang 0..1 · tam [tâm y, nửa rộng, nửa cao] · che 0..1 làm tối dần từ y 1130 xuống để chữ dưới hình dễ đọc
export function quang(t,{sang=1,tam=[770,240,430],che=0,mau=MAU}={}){const[cy,rx,ry]=tam;
  const r=mau.map(([ten,a],i)=>{const g=i*2.4+t*(.16+.03*(i%3))*(i%2?1:-1);return[540+I[i]*(1+.2*Math.sin(g))*rx+60*Math.sin(g*1.3),cy+J[i]*ry*1.05+50*Math.cos(g),R[i],.80,M[ten],a*sang*1.05]});
  r.push([0,0,1,0,[0,0,0],0]);r.che=che;may.veNen(r,t)}
