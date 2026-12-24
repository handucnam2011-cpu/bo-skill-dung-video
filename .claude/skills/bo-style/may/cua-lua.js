// CỬA LÙA: màn hình là bộ cửa lùa. Mỗi cánh là một cảnh hàng quay sát hoặc một mảng màu đặc. Người đứng giữa hai lớp cánh.
import {G,W,H,kep,tron,doan,E,canhPhu,do_,truot,rung,nen,nguoi,phong,dongChu,chu,css} from './bo.js';
await phong('AR','Archivo-ExpBlack.ttf');
export const MAU={dac:'#E8502A',toi:'#3A1410',chu:'#FFF3E2'}; // đổi theo màu món hàng: Object.assign(MAU,{...})
// Thế đứng của bộ cửa. Mỗi cánh [x,y,rộng,cao,lớp]: lớp 0 sau người, 1 trước người. Thiếu tên cánh nào trong một thế thì cánh đó nằm ngoài khung.
// h1..h5: cánh hàng trên · d1..d4: cánh hàng dưới · m1,m2: mảng màu đặc · m3: mảng tối · bang: băng chữ
const N=1920;
export const THE={
 dong:{h1:[0,0,250,N,1],m1:[250,0,60,N,1],h2:[310,0,330,N,1],m3:[640,0,50,N,1],h4:[690,0,390,N,1]},
 mo:{h1:[0,0,220,1140,0],m1:[220,0,70,1140,0],m3:[836,0,44,1140,0],h4:[880,0,200,1140,0],d3:[0,1130,1080,790,1]},
 nep:{h1:[0,0,112,N,1],m1:[112,0,30,N,1],m2:[948,0,30,N,1],h4:[978,0,102,N,1]},
 nepChu:{h1:[0,0,112,N,1],m1:[112,0,30,N,1],m2:[948,0,30,N,1],h4:[978,0,102,N,1],bang:[142,1218,806,150,1]},
 nam:{h1:[0,0,190,1000,1],h2:[190,0,340,1000,1],h3:[530,0,160,1000,1],h4:[690,0,230,1000,1],h5:[920,0,160,1000,1],bang:[0,1000,1080,330,1],d1:[0,1330,190,590,1],d2:[190,1330,340,590,1],d3:[530,1330,390,590,1],d4:[920,1330,160,590,1]},
 ket:{h1:[0,0,150,1140,0],m1:[150,0,56,1140,0],m3:[860,0,44,1140,0],h4:[904,0,176,1140,0],bang:[0,1130,1080,400,1],d3:[0,1530,1080,390,1]},
 trong:{}};
const TT=['h1','m1','h2','m3','h3','m2','h4','h5','d1','d2','d3','d4','bang'];
// ngoài khung: cánh trượt ra cạnh gần nhất theo ray của nó
const ngoai={h1:[-260,0],m1:[-120,0],h2:[0,-1],m3:[W+60,0],h3:[0,1],m2:[W+60,0],h4:[W+20,0],h5:[W+20,0],d1:[0,1],d2:[0,1],d3:[0,1],d4:[0,1],bang:[-W,0]};
const ra_=(k,q)=>{const n=ngoai[k];if(k==='bang')return[-W,q[1],q[2],q[3],q[4]];if(n[1]===0)return[n[0]<0?-q[2]-70:W+70,q[1],q[2],q[3],q[4]];return n[1]<0?[q[0],-q[3]-60,q[2],q[3],q[4]]:[q[0],N+60,q[2],q[3],q[4]]};
// LICH = [[giây, 'tên thế'],...]. dai: giây một lần trượt. Cánh lệch nhau 35 ms, dừng khựng rồi dội 5 px
export function viTri(t,LICH,k,dai=.36){let i=0;while(i<LICH.length-1&&t>=LICH[i+1][0])i++;const lay=j=>{const q=THE[LICH[j]?.[1]]?.[k];return q||null};
 const den=lay(i),tu=i?lay(i-1):null,tre=TT.indexOf(k)%5*.035,a=LICH[i][0]+tre;if(!den&&!tu)return null;if(!i)return den&&[...den];
 const D=den||ra_(k,tu),T=tu||ra_(k,den),p=truot(t,a,dai);if(!den&&p>=1)return null;const doi=rung(t,a+dai*.82,5,7,16),ng=Math.abs(D[0]-T[0])>Math.abs(D[1]-T[1]);
 const r=[0,1,2,3].map(j=>tron(T[j],D[j],p));if(den&&tu||den){r[ng?0:1]+=doi*Math.sign((ng?D[0]-T[0]:D[1]-T[1])||0)}r[4]=p<.5?T[4]:D[4];return r}
// HANG: {h1:{canh:'len-gap', x,y,w (khung nhìn: góc trái trên và bề rộng ảnh trong hệ khung hình), troi:[px/giây ngang,dọc], tu, toc}, ...}; m1,m2,m3,bang tô màu
function canh(t,k,q,o){if(!q||q[2]<1)return;const[x,y,w,h]=q;if(do_(x,y,x+w,y+h))return;G.save();G.shadowColor='rgba(0,0,0,.42)';G.shadowBlur=40;G.shadowOffsetX=x<W/2&&w<W*.8?14:w>=W*.8?0:-14;G.shadowOffsetY=w>=W*.8?-14:0;G.fillStyle=o.mau||'#222';G.fillRect(x,y,w,h);G.restore();
 if(o.canh){const im=canhPhu(o.canh,t,o);if(im){G.save();G.beginPath();G.rect(x,y,w,h);G.clip();const vx=o.troi?.[0]||0,vy=o.troi?.[1]??-9,iw=Math.max(o.w||W,w+Math.abs(vx)*8),ih=iw*im.height/im.width;let X=x+(o.x||0)+vx*t,Y=y+(o.y||0)+vy*t;X=kep(X,x+w-iw,x);Y=kep(Y,y+h-Math.max(ih,h),y);const s=ih<h?h/ih:1;G.drawImage(im,X,Y,iw*s,ih*s);G.restore()}}
 // mép cánh: một vệt sáng mảnh và một vệt tối để có bề dày
 G.fillStyle='rgba(255,255,255,.16)';if(w<W*.8){G.fillRect(x,y,2,h);G.fillStyle='rgba(0,0,0,.28)';G.fillRect(x+w-2,y,2,h)}else G.fillRect(x,y,W,2)}
// cả bộ cửa quanh người. chuBang(q): hàm vẽ chữ trong băng, q là ô hiện tại của băng
export function cuaLua(t,LICH,HANG,{cam={},chuBang,dai=.36,chuTruoc}={}){const Q={};for(const k of TT)Q[k]=viTri(t,LICH,k,dai);const mau=k=>k==='m3'?MAU.toi:MAU.dac;
 // khung kín cửa thì khỏi vẽ người
 nen(t,cam);for(const k of TT)if(Q[k]&&!Q[k][4])canh(t,k,Q[k],HANG[k]||{mau:mau(k)});if(TT.some(k=>Q[k]&&!Q[k][4]))nguoi(t,cam);
 for(const k of TT)if(Q[k]&&Q[k][4]&&k!=='bang')canh(t,k,Q[k],HANG[k]||{mau:mau(k)});
 if(Q.bang){canh(t,'bang',Q.bang,{mau:MAU.dac});chuBang&&(G.save(),G.beginPath(),G.rect(...Q.bang.slice(0,4)),G.clip(),chuBang(Q.bang),G.restore())}return Q}
// chữ rất đậm trồi lên từ dưới dòng, đúng từ. ds từ tu('...')
export const chuLon=(t,ds,x,y,co=125,{mau=MAU.chu,bong=1,het=1e9}={})=>{const a=1-E.io(doan(t,het-.1,het));if(a<=0)return;return dongChu(t,ds,x,y,()=>({co,mau,ten:'AR',nang:400,gian:-.035,bong:bong?['rgba(60,12,0,.5)',18,3]:null}),{a,troi:co*.28,khe:.2})};
