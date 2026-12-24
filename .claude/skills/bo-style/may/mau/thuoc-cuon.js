// THƯỚC CUỘN, cảnh khởi đầu: cụm từ khoá nào không quá 14 chữ cái thì thước luồn sau đầu, chạy ra tới từ đó; còn lại là phụ đề.
// Sửa: bớt cụm (3–5 lần thước cho 60 giây là vừa), thêm cảnh so sánh bằng thuocBan, kết bằng thuocGap.
import {thuocQuan,phuDeThuoc} from '/bai/_tam/style/thuoc-cuon.js';import {cumNhan,nen,dungCanh} from '/bai/_tam/style/bo.js';
const T=[];for(const c of cumNhan()){const d=c.w.map(w=>w.c).join(' ').length,a=c.w[0].t,z=c.w[c.w.length-1].t;if(d<=14&&(!T.length||a-T[T.length-1].rut>1))T.push({vao:Math.max(.05,a-.78),het:z+.3,rut:z+1.2,dong:[{chu:c.w,co:d>11?104:118}]})}
export const ve=dungCanh(t=>{const c=T.find(c=>t>=c.vao&&t<c.rut+.35);if(c)thuocQuan(t,'vong',c);else nen(t);phuDeThuoc(t,{bo:T.map(c=>[c.dong[0].chu[0].t-.15,c.rut+.25])})});
