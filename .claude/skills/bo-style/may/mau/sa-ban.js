// SA BÀN, cảnh khởi đầu: mô hình "mo" trong mo-hinh.py trồi lên trước ngực, chữ canh trái phía trên bàn.
// Sửa: mỗi ý một hàm trong mo-hinh.py + một dòng ở video.json "ban_3d"; chạy style.py <TÊN> ban3d --nhap để xem, rồi ban3d để vẽ thật.
import {saBan,dungBan,chuBan} from '/bai/_tam/style/sa-ban.js';import {CHU,dungCanh} from '/bai/_tam/style/bo.js';
dungBan('mo',0,9);
export const ve=dungCanh(t=>{saBan(t,'mo',{vao:.1,ra:2.55});for(const L of CHU){if(t<L.a-.05||t>=L.b)continue;const D=[[]];for(const w of L.w){if(w.moi&&D[D.length-1].length)D.push([]);D[D.length-1].push({c:w.c,t:w.t,nhan:w.do||w.dam,lon:1.15})}D.forEach((d,i)=>chuBan(t,d,70,1000+i*84,{co:58,het:L.b-.02}))}});
