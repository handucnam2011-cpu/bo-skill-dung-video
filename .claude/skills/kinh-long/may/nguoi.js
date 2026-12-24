// Người mua: mỗi người một dáng, một nghề, một cách cầm sản phẩm. Không theo khuôn mặt người thật nào.
import {f,l,ln,G,ell,rr,dg,mem,cung,ong,tr,kieu,P} from './ve.js';
const HAI=Math.PI*2,D={a:'#F2D0B0',b:'#E3B48C',c:'#C98F65',d:'#9A6240',e:'#6E4329',f:'#F0C6A6'};
const den='#1E1614',naut='#4A2C1D',hat='#8A5430',bac='#C9C6BE',trang='#EFEBE2',vangt='#D9A650';
// sản phẩm nhỏ trên tay: cửa sổ web có mái hiên đỏ
export function sanPham(){if(kieu==='D'){bieuTuong();return}f(rr(-41,-33,82,68,7),P.kem,{h:6,sh:.06,net:3});f(rr(-41,-33,82,13,[7,7,0,0]),P.xanhdem,{h:0,sh:0,net:1.6});
  for(let i=0;i<5;i++)f(mem([[-35+i*14,-17],[-21+i*14,-17],[-21+i*14,-3],[-28+i*14,3],[-35+i*14,-3]],true,3),i%2?P.kem:P.do,{h:i%2?1:2,sh:0,net:1.5});
  f(rr(-34,8,30,20,3),P.lam,{h:1.5,sh:0,net:1.6});f(rr(2,8,32,20,3),P.vang,{h:1.5,sh:0,net:1.6})}
// biểu tượng app: ô bo góc đỏ, mái hiên trắng
export function bieuTuong(){f(rr(-34,-34,68,68,19),P.do,{h:5});f(rr(-22,-2,44,24,4),'#FFFFFF',{h:0,sh:0});f(rr(-5,6,10,16,2),P.do,{h:0,sh:0});for(let i=0;i<4;i++)f([[-24+i*12,-18],[-12+i*12,-18],[-12+i*12,-6],...cung(-18+i*12,-6,6,0,Math.PI)],i%2?'#FFD9D6':'#FFFFFF',{h:0,sh:0})}
// ---- tóc: sau và trước đầu (tâm đầu 0,0; mặt rx 29, ry 34)
const TOC={
 tron:{t:m=>f(mem([[-32,2],[-34,-20],[-18,-41],[8,-43],[30,-28],[33,0],[27,-8],[20,-20],[-4,-18],[-22,-12],[-27,-2]],true,5),m,{h:3})},
 undercut:{t:m=>{f(mem([[-30,2],[-31,-20],[-24,-28],[24,-28],[31,-18],[30,2],[26,-10],[-26,-10]],true,4),tr(m,'#000000',.45),{h:1,net:1.6});for(const[p,w]of[[[[24,-18],[40,-26],[42,-40]],15],[[[-24,-20],[-34,-38],[-14,-52]],19],[[[-14,-22],[-14,-46],[12,-58]],21],[[[0,-22],[6,-46],[34,-52]],21],[[[12,-20],[22,-36],[44,-38]],17]])f(ong(p,w,w*.62),m,{h:3,net:2.4});l([[-20,-24],[-22,-38],[-10,-46]],tr(m,'#ffffff',.35),2.6,{phang:1});l([[4,-28],[10,-44],[26,-49]],tr(m,'#ffffff',.35),2.6,{phang:1})}},
 bob:{s:m=>f(mem([[-38,30],[-41,-10],[-26,-42],[0,-48],[26,-42],[41,-10],[38,30],[20,36],[-20,36]],true,5),m,{h:3}),t:m=>f(mem([[-32,6],[-34,-22],[-16,-42],[14,-42],[34,-22],[32,6],[25,-12],[-2,-14],[-25,-12]],true,5),m,{h:3})},
 dai:{s:m=>f(mem([[-44,76],[-46,20],[-38,-24],[-18,-46],[18,-46],[38,-24],[46,20],[44,76],[20,82],[-20,82]],true,5),m,{h:3}),t:m=>f(mem([[-32,14],[-35,-18],[-14,-42],[16,-42],[35,-18],[32,14],[24,-12],[6,-28],[-16,-16]],true,5),m,{h:3})},
 bui:{s:m=>{f(ell(0,-52,19),m,{h:3})},t:m=>{f(mem([[-31,2],[-33,-20],[-16,-41],[16,-41],[33,-20],[31,2],[23,-18],[0,-27],[-23,-18]],true,5),m,{h:3});l([[-14,-38],[-4,-30],[0,-27]],tr(m,'#000000',.4),2,{phang:1})}},
 xoan:{s:m=>{for(const[x,y,r]of[[-34,-8,17],[34,-8,17],[-36,14,14],[36,14,14],[-24,-34,18],[24,-34,18],[0,-44,20]])f(ell(x,y,r),m,{h:2,net:2})},t:m=>{for(const[x,y,r]of[[-24,-24,13],[-8,-31,13],[10,-31,13],[25,-22,12]])f(ell(x,y,r),m,{h:2,net:1.8})}},
 afro:{s:m=>{const o=[];for(let i=0;i<60;i++){const a=i/60*HAI,q=52+3.4*Math.cos(a*13);o.push([Math.cos(a)*q,-14+Math.sin(a)*q*.94])}f(o,m,{h:4})},t:m=>f(mem([[-30,0],[-32,-22],[0,-38],[32,-22],[30,0],[21,-19],[0,-24],[-21,-19]],true,5),m,{h:1,net:1.6})},
 duoi:{s:m=>{f(mem([[20,-36],[48,-44],[58,-14],[50,22],[42,30],[42,-4],[28,-20]],true,6),m,{h:3})},t:m=>{f(mem([[-31,2],[-33,-20],[-16,-41],[16,-41],[33,-20],[31,2],[24,-16],[-6,-22],[-24,-8]],true,5),m,{h:3})}},
 bim:{s:m=>{},t:m=>{f(mem([[-31,4],[-34,-20],[-16,-41],[16,-41],[34,-20],[31,4],[24,-14],[2,-28],[-22,-14]],true,5),m,{h:3})},n:m=>{for(let i=0;i<5;i++)f(ell(35+i*2.5,22+i*13,10-i*.7,9,.3*(i%2?1:-1)),m,{h:2,net:2});f(rr(40,82,12,6,2),P.vang,{h:1,net:1.4})}},
 hoi:{t:m=>{for(const s of[-1,1])f(mem([[s*31,6],[s*35,-8],[s*29,-22],[s*25,-8]],true,4),m,{h:2,net:2})}},
 ngangtai:{s:m=>f(mem([[-36,14],[-39,-12],[-24,-42],[2,-46],[27,-40],[39,-12],[36,14]],true,5),m,{h:3}),t:m=>{f(mem([[-31,0],[-34,-20],[-22,-38],[6,-44],[32,-28],[32,4],[24,-10],[12,-24],[-14,-22]],true,5),m,{h:3});l([[12,-40],[14,-30],[26,-14]],tr(m,'#ffffff',.25),2.4,{phang:1})}},
 dungngan:{t:m=>f(mem([[-30,0],[-33,-18],[-28,-38],[-18,-34],[-12,-48],[-2,-38],[8,-50],[14,-38],[26,-42],[28,-28],[34,-16],[30,0],[22,-16],[-20,-16]],true,3),m,{h:3})}
};
const MU={
 bep:(m)=>{f(mem([[-28,-30],[-44,-54],[-36,-76],[-14,-78],[0,-88],[16,-78],[38,-76],[44,-54],[28,-30]],true,5),m,{h:4});f(rr(-31,-38,62,20,4),m,{h:3});for(const x of[-14,2,16])l([[x,-42],[x*1.15,-60]],P.xam,2,{phang:1})},
 non:(m)=>{f(mem([[-64,-14],[0,-72],[64,-14],[30,-7],[0,-5],[-30,-7]],true,5).map(([x,y])=>[x,y]),m,{h:5});for(let i=1;i<4;i++)l(cung(0,-64+i*4,16*i,.35,Math.PI-.35,13*i),tr(m,P.nau,.4),2,{phang:1})},
 beret:(m)=>{f(mem([[-38,-20],[-40,-38],[-10,-56],[28,-50],[44,-30],[34,-18],[0,-24]],true,6),m,{h:4});l([[4,-54],[8,-62]],m,5)},
 luoi:(m)=>{f(mem([[-33,-14],[-33,-34],[-10,-48],[16,-46],[33,-32],[33,-14]],true,5),m,{h:3});f(mem([[-4,-18],[30,-22],[54,-10],[50,-4],[24,-10],[-2,-10]],true,5),tr(m,'#000000',.25),{h:4})},
 len:(m)=>{f(mem([[-33,-10],[-34,-32],[-14,-52],[14,-52],[34,-32],[33,-10]],true,5),m,{h:3});f(rr(-35,-24,70,17,7),tr(m,P.kem,.35),{h:3});for(let i=-3;i<4;i++)ln(i*9,-22,i*9,-10,tr(m,'#000000',.25),2,{phang:1});f(ell(0,-55,9),P.kem,{h:3})},
 khan:(m)=>{f(mem([[-33,-8],[-35,-30],[-12,-47],[14,-46],[35,-28],[33,-10],[0,-22]],true,5),m,{h:3});f(mem([[28,-18],[50,-26],[46,-10],[52,2],[30,-8]],true,4),m,{h:3});for(const[x,y]of[[-16,-32],[4,-37],[20,-28],[-24,-19]])f(ell(x,y,3),P.kem,{h:0,sh:0,net:0})},
 bang:(m)=>f(mem([[-33,-12],[-32,-24],[0,-31],[32,-24],[33,-12],[0,-20]],true,5),m,{h:2}),
 tai:(m)=>{l(cung(0,-10,37,Math.PI*1.03,Math.PI*1.97,36),P.xanhdem,8);for(const s of[-1,1])f(rr(s*35-9,-14,18,30,8),m,{h:4})},
 trum:(m)=>{},
 baoho:(m)=>{f(mem([[-35,-12],[-36,-32],[-14,-52],[14,-52],[36,-32],[35,-12]],true,5),m,{h:4});f(rr(-42,-19,84,10,5),m,{h:3});f(rr(-7,-54,14,34,5),tr(m,P.kem,.35),{h:2})}
};
const than=(m,w=60,b=20)=>f(mem([[-w-3,108],[-w,50],[-w+14,b+6],[-17,b-8],[17,b-8],[w-14,b+6],[w,50],[w+3,108],[0,112]],true,5),m,{h:4});
const AO={
 thun:(m,n)=>{than(m);l(cung(0,8,20,.25,Math.PI-.25,14),n,6,{phang:1})},
 somi:(m,n)=>{than(m);f(dg([-20,6],[0,26],[-14,40],[-30,14]),n,{h:3});f(dg([20,6],[0,26],[14,40],[30,14]),n,{h:3});ln(0,30,0,106,tr(m,'#000000',.35),2.4,{phang:1})},
 caro:(m,n)=>{than(m);for(const x of[-42,-22,22,42])ln(x,32,x*1.04,106,n,4,{phang:1,a:.8});for(const y of[48,70,92])ln(-58,y,58,y+1,n,4,{phang:1,a:.8});f(dg([-20,6],[0,26],[-14,38],[-30,14]),m,{h:3});f(dg([20,6],[0,26],[14,38],[30,14]),m,{h:3})},
 bep:(m,n)=>{than(m);f(mem([[-22,6],[0,22],[22,6],[20,20],[0,32],[-20,20]],true,4),n,{h:3});ln(6,34,8,106,P.xam,2.4,{phang:1});for(const y of[48,68,88])for(const x of[-10,22])f(ell(x,y,4),P.xanhdem,{h:1,sh:0,net:0})},
 tapde:(m,n)=>{than(m);f(mem([[-30,40],[0,37],[30,40],[38,108],[-38,108]],true,3),n,{h:4});ln(-28,42,-20,10,n,6);ln(28,42,20,10,n,6)},
 yem:(m,n)=>{than(m);f(rr(-32,46,64,66,6),n,{h:4});ln(-27,50,-32,18,n,9);ln(27,50,32,18,n,9);for(const s of[-1,1])f(ell(s*26,52,4.5),P.vang,{h:2,net:1.4})},
 blouse:(m,n)=>{than(m);f(dg([-14,10],[14,10],[0,54]),n,{h:0,sh:0});f(mem([[-22,6],[-34,24],[-20,44],[0,60],[-12,28]],true,3),m,{h:4});f(mem([[22,6],[34,24],[20,44],[0,60],[12,28]],true,3),m,{h:4})},
 vest:(m,n)=>{than(m);f(dg([-17,8],[17,8],[0,64]),trang,{h:0,sh:0});f(dg([-6,16],[6,16],[8,52],[0,62],[-8,52]),n,{h:2,net:2});f(mem([[-22,5],[-38,28],[-26,42],[0,70],[-12,30]],true,3),m,{h:4});f(mem([[22,5],[38,28],[26,42],[0,70],[12,30]],true,3),m,{h:4})},
 colo:(m,n)=>{than(m);f(rr(-18,-2,36,22,7),n,{h:3});for(const x of[-9,0,9])ln(x,3,x,17,tr(n,'#000000',.3),2,{phang:1})},
 len:(m,n)=>{than(m);f(mem([[-20,4],[0,14],[20,4],[21,14],[0,25],[-21,14]],true,4),n,{h:2});for(const y of[44,62])for(let i=-5;i<5;i++)f(dg([i*11+5,y-6],[i*11+11,y],[i*11+5,y+6],[i*11-1,y]),y>50?n:P.kem,{h:0,sh:0,net:0})},
 ba:(m,n,da)=>{than(da,56,20);f(mem([[-34,14],[-24,12],[-18,38],[0,44],[18,38],[24,12],[34,14],[42,58],[48,108],[-48,108],[-42,58]],true,3),m,{h:3})},
 trum:(m,n)=>{than(m);f(mem([[-34,2],[-26,24],[0,34],[26,24],[34,2],[22,12],[0,18],[-22,12]],true,4),tr(m,'#000000',.2),{h:4});for(const s of[-1,1])ln(s*9,28,s*11,54,n,3.6)},
 choang:(m,n)=>{than(n);f(mem([[-64,108],[-62,44],[-24,6],[0,30],[24,6],[62,44],[64,108],[15,108],[0,46],[-15,108]],true,4),m,{h:5});for(let i=0;i<6;i++){ln(-60+i*5,100,-62+i*5,112,n,2.4,{phang:1});ln(60-i*5,100,62-i*5,112,n,2.4,{phang:1})}}
};
const PHU={ // đồ nghề
 thuoc:()=>{f(ong([[-22,8],[-30,42],[-24,92]],11),P.vang,{h:3});f(ong([[22,8],[30,40],[25,74]],11),P.vang,{h:3});for(let i=0;i<5;i++){ln(-32,30+i*12,-25,30+i*12,P.muc,1.8,{phang:1});if(i<4)ln(31,26+i*12,25,26+i*12,P.muc,1.8,{phang:1})}},
 mayanh:()=>{l([[-22,8],[-26,40],[-20,66]],P.nau,5);l([[22,8],[26,40],[20,66]],P.nau,5)},
 ongnghe:()=>{l([[-18,8],[-20,34],[0,56],[20,34],[18,8]],P.lam,5);l([[0,56],[4,72]],P.lam,5);f(ell(5,78,7),P.xam,{h:2})},
 keo:()=>{G(-40,40,.8,.2,()=>{f(rr(-12,0,26,34,4),P.nau,{h:3});f(rr(-9,-20,9,26,2),P.vang,{h:2});for(let i=0;i<4;i++)ln(-9,-17+i*5,-4,-17+i*5,P.muc,1.4,{phang:1});l([[8,4],[4,-16]],P.xam,4);l([[4,4],[12,-14]],P.xam,4)})},
 co:()=>{f(mem([[-20,6],[0,18],[20,6],[22,16],[8,28],[0,24],[-8,28],[-22,16]],true,4),P.vang,{h:3})},
 balo:()=>{for(const s of[-1,1])f(ong([[s*30,16],[s*38,48],[s*36,104]],12),P.nau,{h:3})},
 butchi:()=>{},khan:()=>f(mem([[-26,2],[0,14],[26,2],[28,16],[14,26],[22,62],[6,64],[2,30],[-28,18]],true,4),P.cam,{h:4}),
 day:()=>{l([[-19,8],[0,40],[19,8]],P.vang,3.4);f(ell(0,42,6),P.la,{h:2})}
};
function dau(d){const da=D[d.da],m=d.mat||{},den2=tr(da,'#5a1f1f',.45);
  const [kt,mt]=d.toc||[];if(kt&&TOC[kt].s)TOC[kt].s(mt);
  if(d.mu?.[0]==='trum')f(mem([[-38,34],[-42,-8],[-26,-46],[0,-54],[26,-46],[42,-8],[38,34],[0,42]],true,5),d.mu[1],{h:4});
  f(rr(-12,18,24,34,8),tr(da,'#5a1f1f',.22),{h:0,sh:0,net:2.2});for(const s of[-1,1])f(ell(s*30,2,6,8.5),da,{h:1,sh:0,net:2.2});
  const g=m.day?1.08:1;f(mem([[-29*g,-8],[-22,-32],[0,-37],[22,-32],[29*g,-8],[26*g,14],[13,31],[0,35+(m.cam||0)],[-13,31],[-26*g,14]],true,5),da,{h:3,sh:.10,net:2.8,khonggach:1});
  for(const s of[-1,1])f(ell(s*17,11,6.5,4.5),tr(da,'#D0453A',.38),{h:0,sh:0,net:0,a:.75});
  if(m.tan)for(const[x,y]of[[-18,6],[-12,9],[-20,11],[13,8],[18,5],[20,11]])f(ell(x,y,1.3),tr(da,'#7a3a1a',.6),{h:0,sh:0,net:0});
  const nh=m.nhin||0;
  if(m.vui)for(const s of[-1,1])l(cung(s*11.5+nh,1,5,Math.PI*1.1,Math.PI*1.9),P.muc,3,{phang:1});else for(const s of[-1,1])f(ell(s*11.5+nh,-1+(m.xuong||0),2.9,3.7),P.muc,{h:0,sh:0,net:0});
  const mm=m.may||(mt&&mt!==trang&&mt!==bac?tr(mt,'#000000',.2):mt||den);for(const s of[-1,1])l([[s*17+nh*.5,-9.5],[s*11+nh*.5,-13],[s*6+nh*.5,-10.5]],mm,3.4,{phang:1});
  l([[1+nh,0],[4+nh,8],[-1+nh,10]],den2,2.4,{phang:1});
  if(m.rau==='day'){f(mem([[-29,2],[-26,20],[-14,38],[0,44],[14,38],[26,20],[29,2],[20,12],[9,13],[0,15],[-9,13],[-20,12]],true,5),m.mr||mt||den,{h:2});}
  if(m.cuoi===2)f(mem([[-9,16],[0,18],[9,16],[6,24],[0,26],[-6,24]],true,4),m.rau?'#F4EFE6':'#7a1f22',{h:0,sh:0,net:1.6}),m.rau||l([[-6,18],[0,19],[6,18]],'#FBF6EC',3,{phang:1});else l([[-7,18+(m.cuoi?-1:0)],[0,21],[8,17.5]],m.rau==='day'?'#F2D0B0':'#7a2a26',3,{phang:1});
  if(m.rau==='mep')f(mem([[-15,17],[-7,12],[0,14],[7,12],[15,17],[7,17],[0,16],[-7,17]],true,4),m.mr||mt||den,{h:1,net:0});
  if(m.nhan){for(const s of[-1,1]){l([[s*19,-3],[s*23,-1]],den2,1.6,{phang:1});l([[s*12,10],[s*15,18]],den2,1.8,{phang:1})}l([[-9,-22],[0,-23],[9,-22]],den2,1.6,{phang:1})}
  if(kt)TOC[kt].t(mt);if(d.mu&&MU[d.mu[0]])MU[d.mu[0]](d.mu[1]);
  if(m.kinh){for(const s of[-1,1])l(m.kinh===2?rr(s*12-9.5,-10,19,16,4).concat([[s*12-5.5,-10]]):cung(s*12,-1,10,0,HAI+.2),m.mk||P.muc,3,{phang:1});l([[-3,-2],[0,-4],[3,-2]],m.mk||P.muc,2.6,{phang:1})}
  if(d.hoa){for(let i=0;i<5;i++){const a=i/5*HAI;f(ell(26+Math.cos(a)*8,-26+Math.sin(a)*8,6),P.hong,{h:2,net:1.6})}f(ell(26,-26,4.5),P.vang,{h:2,net:0})}
  if(d.but)G(31,-12,1,.5,()=>{f(rr(-3,-20,6,30,2),d.but,{h:2,net:1.8})});
  if(d.bt)for(const s of[-1,1])f(ell(s*31,14,4.5),P.vang,{h:2,net:1.4});
  if(kt&&TOC[kt].n)TOC[kt].n(mt)}
const giua=(a,b,l=0)=>{const x=b[0]-a[0],y=b[1]-a[1];return[(a[0]+b[0])/2-y*l,(a[1]+b[1])/2+x*l]};
const tay=(s,e,h,m,w=28)=>{f(ong([s,giua(s,e),e],w,w*.92),m,{h:3,net:2.6});f(ong([e,giua(e,h),h],w*.92,w*.70),m,{h:3,net:2.6});if(kieu==='B')f(ell(e[0],e[1],w*.33),m,{h:0,sh:0,net:0})};

const ban=(x,y,da,r=0,cong=1)=>G(x,y,1,r,()=>{f(mem([[-11,-9],[2,-12],[12,-7],[13,5],[6,12],[-8,11],[-13,2]],true,5),da,{h:3,net:2.4});if(cong)for(let i=0;i<3;i++)ln(1,-5+i*5.5,12,-6+i*6,tr(da,'#5a1f1f',.5),1.6,{phang:1})});
// ---- cách cầm: vẽ sau thân, có thể có phần sau đầu
const TU={
 truoc:{t(m,da){G(0,68,1.02,-.03,sanPham);for(const s of[-1,1]){tay([s*54,46],[s*66,84],[s*46,86],m);ban(s*42,78,da,s>0?Math.PI:0)}}},
 cao:{s(m,da){},t(m,da){tay([54,44],[84,12],[72,-34],m);G(66,-66,.92,.14,sanPham);ban(72,-40,da,-1.5);tay([-54,46],[-66,84],[-40,94],m);ban(-34,96,da)}},
 om:{t(m,da){G(-2,66,1,.16,sanPham);tay([-54,46],[-60,96],[-6,92],m);ban(6,90,da);tay([54,46],[66,74],[34,56],m);ban(30,54,da,Math.PI)}},
 nach:{t(m,da){G(52,66,.95,.30,sanPham);tay([54,40],[84,70],[66,96],m);ban(56,96,da,Math.PI*.9);tay([-54,46],[-70,80],[-44,94],m);ban(-38,97,da)}},
 xoe:{t(m,da){tay([-54,46],[-86,78],[-66,60],m);ban(-62,54,da,-.4,0);G(-58,14,.86,-.12,sanPham);tay([54,46],[66,82],[40,94],m);ban(34,97,da,Math.PI)}},
 dau2:{t(m,da){for(const s of[-1,1]){tay([s*52,42],[s*84,6],[s*50,-60],m,25)}G(0,-84,.88,0,sanPham);for(const s of[-1,1])ban(s*39,-74,da,s>0?Math.PI:0)}},
 chi:{t(m,da){G(-34,64,.98,-.14,sanPham);tay([-54,46],[-78,88],[-60,94],m);ban(-54,90,da);tay([54,46],[70,86],[34,72],m);ban(26,68,da,Math.PI,0);f(ong([[18,64],[2,58]],8,6),da,{h:3,net:2})}},
 don:{t(m,da){G(0,40,.98,0,sanPham);for(const s of[-1,1]){tay([s*54,46],[s*76,78],[s*50,52],m);ban(s*43,46,da,s>0?Math.PI:0)}}}
};
export function nguoi(d,khong){const da=D[d.da],p=khong?NGHI:TU[d.tu];p.s?.(d.tay||d.ao[1],da);
  const [ka,m1,m2]=d.ao,y=!khong&&d.tu==='dau2'?16:0;G(0,y,1,0,()=>{const s=TOC[d.toc?.[0]]; // tóc dài phủ sau vai
    if(d.toc?.[0]==='dai'||d.mu?.[0]==='trumdau')0;AO[ka](m1,m2,da);d.phu&&PHU[d.phu]();G(d.tu==='chi'?-3:0,-36,1,d.ng||0,()=>dau(d));if(d.khandau)khanDau(d)});
  p.t(d.tay||m1,da)}
const NGHI={t(m,da){for(const s of[-1,1]){tay([s*54,46],[s*70,82],[s*40,95],m);ban(s*34,97,da,s>0?Math.PI:0)}}};
function khanDau(d){const m=d.khandau;f(mem([[-40,38],[-42,-30],[-28,-72],[0,-84],[28,-72],[42,-30],[40,38],[0,52]],true,6).concat([]),m,{h:0,a:0,net:0});
  // vòng khăn quanh mặt: ghép từ hai nửa để chừa mặt
  for(const s of[-1,1])f(mem([[0,-82],[s*30,-72],[s*43,-34],[s*44,10],[s*34,40],[0,50],[0,8],[s*18,-6],[s*26,-28],[s*24,-54],[0,-64]],true,5),m,{h:3,net:2.6});l([[-30,20],[-4,34],[30,44]],tr(m,'#000000',.3),2.4,{phang:1})}
// ---- 24 người
export const DS=[
 {da:'b',toc:['bui',den],ao:['somi',P.kem,'#ffffff'],phu:'thuoc',tu:'xoe',nen:'#3F6B57',mat:{cuoi:1},bt:1},                       // thợ may
 {da:'c',toc:['tron',den],mu:['bep','#F6F1E6'],ao:['bep','#F6F1E6',P.cam],tu:'cao',nen:'#8A5A2E',mat:{rau:'mep',cuoi:1,day:1}},      // đầu bếp
 {da:'a',toc:['ngangtai',bac],ao:['somi',P.la,P.kem],tu:'om',nen:'#7C4A44',mat:{kinh:1,nhan:1,cuoi:1}},                              // giáo viên
 {da:'d',toc:['tron',den],mu:['len',P.vang],ao:['trum',P.xanhdem,P.kem],phu:'mayanh',tu:'chi',nen:'#2F6470',mat:{rau:'day',mr:den,cuoi:2}}, // thợ ảnh
 {da:'f',toc:['bob',P.hong],ao:['tapde',P.muc,P.lam],phu:'keo',tu:'truoc',nen:'#8B6A3A',mat:{cuoi:2,vui:1},bt:1,tay:'#3A2F2C'},       // thợ làm tóc
 {da:'e',toc:['xoan',den],ao:['tapde',P.vang,P.la],tu:'dau2',nen:'#6E3F48',mat:{cuoi:2,vui:1},bt:1},                                  // chủ shop
 {da:'b',toc:['duoi',naut],mu:['khan',P.lam],ao:['yem',P.kem,P.go],tu:'nach',nen:'#2D4468',mat:{tan:1,cuoi:1}},                       // người làm gốm
 {da:'a',toc:['bob',hat],mu:['beret',P.la],ao:['len',P.cam,P.kem],tu:'truoc',nen:'#34566B',mat:{cuoi:1,nhin:-1},but:P.vang,ng:-.08},     // hoạ sĩ
 {da:'c',toc:['tron',den],mu:['non',P.ngo],ao:['somi',P.nau,P.go],tu:'om',nen:'#3F6B4C',mat:{nhan:1,cuoi:1,vui:1}},                   // nông dân
 {da:'b',toc:['duoi',den],ao:['blouse','#F6F1E6',P.lam],phu:'ongnghe',tu:'chi',nen:'#7A4A3A',mat:{cuoi:1}},                           // bác sĩ
 {da:'f',toc:['tron',hat],ao:['caro',P.cam,P.xanhdem],tu:'nach',nen:'#2E5B4C',mat:{rau:'day',mr:hat,cuoi:1,day:1},but:P.vang},         // thợ mộc
 {da:'d',toc:['duoi',den],mu:['bang',P.vang],ao:['ba',P.lam,P.lam],tay:D.d,lat:1,tu:'cao',nen:'#8A5A2E',mat:{cuoi:2,vui:1}},                 // huấn luyện viên
 {da:'a',toc:['hoi',trang],ao:['len',P.lam,P.vang],tu:'truoc',nen:'#6B4A2A',mat:{kinh:2,nhan:1,rau:'day',mr:trang,may:trang,cuoi:1}},  // cụ ông
 {da:'c',toc:['dungngan',den],mu:['tai',P.cam],ao:['thun',P.vang,P.nau],tu:'chi',nen:'#5E4B33',mat:{cuoi:2}},                         // nhạc sĩ
 {da:'b',toc:['tron',naut],mu:['luoi',P.nau],ao:['tapde','#E9DFC9',P.xanhdem],tu:'om',nen:'#2F6470',mat:{rau:'mep',cuoi:1},phu:0},       // pha cà phê
 {da:'a',toc:['bim',vangt],hoa:1,ao:['tapde',P.hong,P.la],tu:'xoe',nen:'#5A3B2E',mat:{cuoi:1,vui:1}},                               // bán hoa
 {da:'b',toc:['bob',den],ao:['colo',P.muc,'#3a2f2b'],tay:'#3A2F2C',tu:'nach',nen:'#8B6A3A',mat:{kinh:1,mk:P.cam,cuoi:1}},                 // kiến trúc sư
 {da:'c',toc:['tron',den],mu:['trum',P.la],ao:['trum',P.la,P.kem],tu:'xoe',nen:'#6E3F48',mat:{cuoi:1,kinh:2}},                        // lập trình viên
 {da:'d',toc:['tron',den],mu:['baoho',P.vang],ao:['yem',P.cam,P.xanhdem],lat:1,tu:'cao',nen:'#34566B',mat:{rau:'mep',cuoi:1}},               // thợ máy
 {da:'b',khandau:P.lam,ao:['choang',P.lam,P.hong],tay:P.hong,tu:'truoc',nen:'#7C4A44',mat:{cuoi:1,may:den}},                          // kế toán, khăn trùm
 {da:'a',toc:['dungngan',naut],ao:['thun',P.xanhdem,P.vang],phu:'balo',tu:'dau2',nen:'#3F6B4C',mat:{cuoi:2,vui:1,tan:1}},                // sinh viên
 {da:'e',toc:['afro',den],ao:['vest',P.hong,P.la],tu:'om',nen:'#2D4468',mat:{cuoi:1},bt:1},                                           // quản lý
 {da:'f',toc:['dai',hat],mu:['khan',P.cam],ao:['bep','#EFE4D0',P.lam],tu:'chi',nen:'#2E5B4C',mat:{tan:1,cuoi:1}},                      // thợ bánh
 {da:'c',toc:['bui',trang],ao:['choang',P.vang,P.nau],tay:P.nau,tu:'don',nen:'#6E3F48',mat:{nhan:1,cuoi:1,vui:1,may:bac},phu:0},          // bà lão
 {da:'f',toc:['ngangtai',naut],ao:['vest',P.lam,P.cam],tu:'chi',mat:{cuoi:1,kinh:1,mk:P.nau}},                                          // tư vấn
 {da:'c',toc:['bob',naut],ao:['yem',P.vang,P.lam],tu:'truoc',mat:{cuoi:2,vui:1},bt:1}                                                 // làm vườn
];
