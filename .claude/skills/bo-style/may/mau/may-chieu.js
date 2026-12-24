// MÁY CHIẾU, cảnh khởi đầu: phòng tối dần, tường sáng, lời kể hiện từng từ. Chưa khai cảnh phụ thì chiếu ô sáng trắng để thấy bố cục.
// Sửa: khai 6–10 ảnh, clip bạn có quyền dùng ở video.json "canh_phu", rồi viết PHIM theo lời: [moc('cụm từ'), {canh:'ten',x,y,w}]. Ý chính của ảnh nằm mép trái vì đầu che giữa.
import {phongToi,loiKe} from '/bai/_tam/style/may-chieu.js';import {CHU,dungCanh,doan,E} from '/bai/_tam/style/bo.js';
const PHIM=[[.45,'trang'],...CHU.slice(2).filter((_,i)=>i%2===0).map(L=>[L.a,'trang'])];
export const ve=dungCanh(t=>{phongToi(t,PHIM,{toi:E.io(doan(t,0,.5))});
 for(const L of CHU){if(t<L.a-.05||t>=L.b)continue;const D=[[]];for(const w of L.w){if(w.moi&&D[D.length-1].length)D.push([]);D[D.length-1].push({c:w.c,t:w.t,nhan:w.do||w.dam})}D.forEach((d,i)=>loiKe(t,d,1096+i*88,{het:L.b-.02}))}});
