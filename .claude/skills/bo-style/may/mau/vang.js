// VANG, cảnh khởi đầu: mỗi dòng phụ đề một vòng, dòng dài tự chia; cứ ba vòng thì một màu tràn khung rồi đếm lại.
// Sửa: đổi bảng màu B theo thương hiệu, viết tay VONG ở chỗ cần nhấn: VONG.push({t:moc('cụm từ'),day:200,mau:B.chanh,mauChu:B.dam,chu:tu('cụm từ'),co:120}).
import {vang,B} from '/bai/_tam/style/vang.js';import {CHU,chia,dungCanh,tron,doan,E} from '/bai/_tam/style/bo.js';
const MAU=[[B.xanh2,'#fff'],[B.chanh,B.dam],[B.nhat,B.xanh2]],VONG=[];
const manh=CHU.flatMap(L=>chia(L.w,20));
manh.forEach((w,i)=>{const k=i%3,t=w[0].t,dai=w.map(v=>v.c).join(' ').length;if(k===0)VONG.push({t:Math.max(.1,t-.12),day:'tran',mau:i%6?B.xanh:B.dam});VONG.push({t,day:200,mau:MAU[k][0],mauChu:MAU[k][1],chu:w,co:dai>14?92:dai>9?112:134})});
const dat=t=>({z:1,x:0,y:tron(0,700,E.io(doan(t,.05,.5)))});
export const ve=dungCanh((t,t0)=>vang(t,t0,VONG,{dat,tam:[575,520]})); // tam: tâm đầu người nói trong khung gốc, đo lại cho từng clip
