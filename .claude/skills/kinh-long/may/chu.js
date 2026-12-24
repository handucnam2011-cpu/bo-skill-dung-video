// Phụ đề. Dữ liệu do may/chu.py viết ra _tam/chu.json, không sửa tay ở đây.
import {kep,tron,doan,E} from './khoi.js';import {Y_CHU} from './nen-clip.js';
const RONG=960; // bề rộng tối đa một hàng chữ, px
const co=w=>w.do?78:w.dam?66:52,nang=w=>w.do||w.dam?800:600;
// Bài không có hàm the: chữ đứng yên ở Y_CHU, luôn có bóng đỡ. Bố cục thẻ có the:
// the(t) → [x,y,rộng,...] của thẻ mặt hoặc null; dòng nào không ghi y thì tự đứng dưới cằm / dưới thẻ / dưới hình
const yTuDong=(the,t)=>{if(!the)return Y_CHU;const q=the(t);if(!q)return 1452;const p=kep((1000-q[2])/440);return tron(1452,q[1]+q[2]*.55+tron(-80,108,p),kep(q[4]??1))};
export function veChu(c,CHU,t,the){for(const L of CHU){if(t<L.a||t>=L.b)continue;const ra=L.cat?1:1-E.vao(doan(t,L.b-.06,L.b)),dongs=[];
  for(const w of L.w){if(w.moi||!dongs.length)dongs.push([]);dongs[dongs.length-1].push(w)}
  // hàng rộng quá khung (chữ đỏ, chữ đậm to hơn) thì tự tách đôi ở chỗ hai nửa cân nhất, không tách giữa cụm đỏ; bề rộng tính đủ cả hàng nên hàng không đổi khi từ đang bật
  const rong=d=>d.reduce((q,w)=>{c.font=`${nang(w)} ${co(w)}px Montserrat`;return q+c.measureText(w.c).width+17},-17);
  for(let k=0;k<dongs.length;k++){const d=dongs[k];if(d.length<2||rong(d)<=RONG)continue;let cat=1,tot=1e9;for(let i=1;i<d.length;i++){const m=Math.max(rong(d.slice(0,i)),rong(d.slice(i)))+(d[i].do&&d[i-1].do||d[i].dinh?600:0);if(m<tot){tot=m;cat=i}}dongs.splice(k,1,d.slice(0,cat),d.slice(cat));k--}
  let y=L.y??yTuDong(the,t);if(L.y2)y=tron(L.y,L.y2[0],E.io(doan(t,L.y2[1],L.y2[2])));const q=the?.(t),mat=L.mat??(!the||L.y===undefined&&q&&(q[4]??1)>.5&&q[2]>780);if(the&&L.y===undefined&&dongs.length>1&&mat)y-=24;
  const to=d=>!!d&&d.some(w=>w.do||w.dam);
  for(let k=0;k<dongs.length;k++){const d=dongs[k],lon=to(d),kc=lon?17:14;let tong=0;for(const w of d){c.font=`${nang(w)} ${co(w)}px Montserrat`;w.r=c.measureText(w.c).width;tong+=w.r}tong+=kc*(d.length-1);
    if(L.giua==='cu'){tong=-kc;for(const w of d)tong+=(w.r+kc)*E.io(doan(t,w.t-.22,w.t+.08))}
    else if(L.giua){tong=-kc;for(const w of d){const p=w.t<=d[0].t?1:doan(t,w.t-.34,w.t+.14);tong+=(w.r+kc)*p*p*(3-2*p)}} // tâm dòng trượt dần theo từ sắp hiện, chậm và chồng nhau nên không giật
   let x=540-tong/2;
    for(const w of d){const p=E.ra(doan(t,w.t-.05,w.t+(w.do?.05:.13)));if(p>0){c.save();c.globalAlpha=p*ra;c.font=`${nang(w)} ${co(w)}px Montserrat`;c.textBaseline='alphabetic';c.fillStyle=w.do?'#E30613':'#fff';c.shadowColor=w.do?'rgba(0,0,0,.55)':'rgba(0,0,0,.6)';c.shadowBlur=16;c.shadowOffsetY=3;if(p<1)c.filter=`blur(${(1-p)*5}px)`;
      if(mat){c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=26;c.fillText(w.c,x,y+(1-p)*12);c.shadowBlur=12}
      // chữ đỏ trên áo đen: viền sáng mảnh quanh chữ, ruột vẫn đúng #E30613
      if(w.do&&mat){c.save();c.shadowColor='transparent';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='rgba(255,255,255,.46)';c.strokeText(w.c,x,y+(1-p)*12);c.restore();c.shadowColor='transparent'}
      c.fillText(w.c,x,y+(1-p)*12);c.restore()}x+=w.r+kc}
    // hàng kế to (đỏ, đậm) thì dấu của nó cần chỗ: mọi cặp hàng có một bên to đều cách 88, kể cả hàng máy tự tách
    y+=lon||to(dongs[k+1])?88:66}}}
