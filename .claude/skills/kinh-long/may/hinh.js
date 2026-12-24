// Hình vẽ phẳng nằm trên mặt kính: chín kiểu đo thời gian, ba màn hình sản phẩm, thông báo nhận tiền. Tự vẽ hết bằng canvas.
import {kep,tron,doan,E} from './khoi.js';
const TAU=Math.PI*2;export const mauHex={do:'#E30613',cam:'#F28A3C',vang:'#F4BC3E',la:'#35B876',lam:'#1FA6B4',sanho:'#FF7D6B',trang:'#FFFFFF',muc:'#101418'};
const h=mauHex;let x;export const dat=c=>{x=c};
const o=(a,b,r,m)=>{x.beginPath();x.arc(a,b,Math.max(0,r),0,TAU);x.fillStyle=m;x.fill()};
const r=(a,b,w,k,q,m)=>{if(w<=0||k<=0)return;x.beginPath();x.roundRect(a,b,w,k,Math.min(...[].concat(q).map(v=>v),w/2,k/2));x.fillStyle=m;x.fill()};
const n=(a,b,c,d,w,m)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineWidth=w;x.lineCap='round';x.strokeStyle=m;x.stroke()};
const v=(a,b,R,s,e,w,m)=>{x.beginPath();x.arc(a,b,R,s,e);x.lineWidth=w;x.lineCap='round';x.strokeStyle=m;x.stroke()};
const p=(d,m)=>{const q=new Path2D(d);x.fillStyle=m;x.fill(q)};
const W=(a=1)=>`rgba(255,255,255,${a})`,T='rgba(10,14,18,.55)';
// q: k = kim quay (vòng), on = đang nói tới, t
export const GIO=[
 function dongHo(q){for(let i=0;i<60;i++){const a=i/60*TAU,L=i%5?7:16;n(Math.sin(a)*(140-L),-Math.cos(a)*(140-L),Math.sin(a)*140,-Math.cos(a)*140,i%5?2.4:5,W(i%5?.45:.95))}
  const a=q.k*TAU+.35,b=a/12-1.0;n(0,0,Math.sin(b)*66,-Math.cos(b)*66,13,W());n(0,0,Math.sin(a)*106,-Math.cos(a)*106,9,W());const s=q.t*1.1;n(-Math.sin(s)*24,Math.cos(s)*24,Math.sin(s)*116,-Math.cos(s)*116,4,q.on>.02?`rgba(227,6,19,${.35+.65*q.on})`:W(.55));o(0,0,11,q.on>.02?h.do:W());o(0,0,4.5,W())},
 function cat(q){const f=kep(.25+q.k*.55),g=(c)=>{x.beginPath();x.moveTo(-42,-104);x.bezierCurveTo(-42,-50,-7,-26,-7,0);x.bezierCurveTo(-7,26,-42,50,-42,104);x.lineTo(42,104);x.bezierCurveTo(42,50,7,26,7,0);x.bezierCurveTo(7,-26,42,-50,42,-104);x.closePath();c()};
  g(()=>{x.fillStyle=W(.14);x.fill();x.save();x.clip();const y=-88+72*f;x.fillStyle=q.on>.02?h.do:W(.95);x.fillRect(-60,y,120,-y);x.fillRect(-2.2,-4,4.4,110);const y2=104-14-62*f;x.beginPath();x.moveTo(-60,110);x.lineTo(-60,y2+22);x.quadraticCurveTo(0,y2-20,60,y2+22);x.lineTo(60,110);x.fill();x.restore()});g(()=>{x.lineWidth=6;x.strokeStyle=W(.95);x.lineJoin='round';x.stroke()});n(-50,-110,50,-110,12,W());n(-50,110,50,110,12,W())},
 function vong(q){v(0,0,52,0,TAU,13,W(.22));v(0,0,52,-TAU/4,-TAU/4+TAU*kep(.18+.8*q.k),13,W());const a=q.k*TAU+.4;n(0,0,Math.sin(a)*27,-Math.cos(a)*27,7,q.on>.02?h.do:W());o(0,0,7,q.on>.02?h.do:W())},
 function tienDo(q){const a0=TAU*.375,L=TAU*.75;for(let i=0;i<19;i++){const u=i/18,a=a0+L*u,b=u<=.12+.8*q.k;n(Math.cos(a)*42,6+Math.sin(a)*42,Math.cos(a)*56,6+Math.sin(a)*56,6,W(b?1:.26))}const a=a0+L*kep(.12+.8*q.k);n(0,6,Math.cos(a)*28,6+Math.sin(a)*28,8,q.on>.02?h.do:W());o(0,6,8,q.on>.02?h.do:W())},
 function thanh(q){const f=1-kep(.12+.62*q.k);o(-118,0,30,q.on>.02?h.do:W(.2));p('M-126 -15 L-126 15 L-101 0 Z',W());r(-74,-13,206,26,13,W(.24));r(-74,-13,Math.max(26,206*f),26,13,W());for(let i=0;i<8;i++)n(-62+i*26,30,-62+i*26,i%2?36:42,3,W(.5))},
 function lich(q){r(-150,-62,300,24,12,W(.92));for(const s of[-1,1])r(s*92-5,-74,10,22,5,W());const c=Math.floor(3+q.k*6.5);for(let j=0;j<3;j++)for(let i=0;i<7;i++){const m=j*7+i;const X=-150+i*45.4,Y=-24+j*31;if(m===c)r(X-3,Y-3,33,29,10,q.on>.02?h.do:W());else r(X,Y,27,23,8,W(m<c?.75:.26))}},
 function bamGio(q){r(-9,-66,18,14,5,W());n(38,-46,46,-54,9,W());v(0,6,47,0,TAU,8,W());for(let i=0;i<12;i++){const a=i/12*TAU;n(Math.sin(a)*32,6-Math.cos(a)*32,Math.sin(a)*37,6-Math.cos(a)*37,3,W(.7))}const a=q.k*TAU-.7;n(0,6,Math.sin(a)*30,6-Math.cos(a)*30,6,W());o(0,6,6,W())},
 function henGio(q){const f=.68-.5*kep(q.k);x.beginPath();x.moveTo(0,0);x.arc(0,0,50,-TAU/4,-TAU/4+TAU*f);x.closePath();x.fillStyle=W(.92);x.fill();v(0,0,50,0,TAU,4,W(.45));o(0,0,15,W());o(0,0,6,'rgba(10,14,18,.5)')},
 function song(q){for(let i=0;i<19;i++){const u=i/18,a=18+44*Math.abs(Math.sin(u*9.3+q.t*1.7)*Math.sin(u*3.1+.5)),X=-126+i*14;n(X,-a/2,X,a/2,7,W(u<.15+.75*kep(q.k+.25*Math.sin(q.t*.4)**2)?1:.32))}}
];
export function tick(R,a=1){x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(-R*.42,R*.02);x.lineTo(-R*.10,R*.34);x.lineTo(R*.46,-R*.32);x.lineWidth=R*.2;x.lineCap=x.lineJoin='round';x.strokeStyle='#fff';x.stroke();x.restore()}
export function nhanTien(){o(-104,0,31,h.la);x.save();x.translate(-104,0);tick(31);x.restore();r(-58,-19,104,13,6.5,W(.95));r(-58,6,66,10,5,W(.5));r(74,-21,64,42,9,W(.95));o(106,0,11,h.la);r(81,-5,7,10,3,W(0));o(85,0,3.4,h.la);o(127,0,3.4,h.la)}
// ===== ảnh phong cảnh nhỏ
function canhVat(w,k,q,s=1){x.save();x.beginPath();x.roundRect(-w/2,-k/2,w,k,q);x.clip();const g=x.createLinearGradient(0,-k/2,0,k/2);g.addColorStop(0,s===1?'#F9B25A':s===2?'#58C3BE':'#F68F7C');g.addColorStop(1,s===1?'#F47C5C':s===2?'#D9EFD9':'#FBD9A0');x.fillStyle=g;x.fillRect(-w/2,-k/2,w,k);o(w*.2,-k*.12,k*.16,'#FFF1CF');
  const nui=(y,c,a,b)=>{x.beginPath();x.moveTo(-w/2,k/2);x.lineTo(-w/2,y);x.bezierCurveTo(-w*.32,y-a,-w*.18,y-a,0,y+b*.4);x.bezierCurveTo(w*.16,y+b,w*.3,y-a*.7,w/2,y-a*.2);x.lineTo(w/2,k/2);x.fillStyle=c;x.fill()};nui(k*.12,s===2?'#1F8E8B':'#B9473F',k*.34,k*.05);nui(k*.28,s===2?'#12605F':'#7E2C36',k*.16,k*.1);x.restore()}
const tui=(a,b,s,m)=>{x.save();x.translate(a,b);x.scale(s,s);x.beginPath();x.arc(0,-20,15,Math.PI,TAU);x.lineWidth=6;x.strokeStyle=m;x.stroke();r(-30,-20,60,48,13,m);r(-10,-4,20,7,3.5,W(.75));x.restore()};
const coc=(a,b,s,m)=>{x.save();x.translate(a,b);x.scale(s,s);x.beginPath();x.arc(24,2,13,-1.4,1.4);x.lineWidth=6;x.strokeStyle=m;x.stroke();r(-26,-20,50,48,[13],m);r(-26,-20,50,12,6,W(.55));x.restore()};
const cay=(a,b,s,m)=>{x.save();x.translate(a,b);x.scale(s,s);for(const g of[-.75,0,.75]){x.save();x.rotate(g);x.beginPath();x.moveTo(0,4);x.bezierCurveTo(-16,-14,-10,-34,0,-42);x.bezierCurveTo(10,-34,16,-14,0,4);x.fillStyle=h.la;x.fill();x.restore()}r(-19,2,38,28,8,m);x.restore()};
const ao=(a,b,s,m)=>{x.save();x.translate(a,b);x.scale(s,s);p('M-14 -28 Q0 -17 14 -28 L36 -14 L27 6 L18 1 L18 26 Q18 31 13 31 L-13 31 Q-18 31 -18 26 L-18 1 L-27 6 L-36 -14 Z',m);x.restore()};
// ===== ba màn hình: mỗi mảnh [x,y,w,h,r,màu,sáng,vẽ(t giây từ lúc thành hình)]
const m9=(...a)=>({x:a[0],y:a[1],w:a[2],h:a[3],r:a[4],mau:a[5],sang:a[6]??1,ve:a[7]});
const dc=(t,a,b)=>E.io(doan(t,a,b));
export const DANG={
 template:[
  m9(0,-505,500,66,33,'toi',.8,()=>{for(let i=0;i<3;i++)o(-216+i*25,0,7,[h.sanho,h.vang,h.la][i]);r(-74,-7,148,14,7,W(.5));r(150,-17,76,34,17,h.do)}),
  m9(0,-318,500,262,40,'cam',1,t=>{canhVat(476,238,30,1);const e=dc(t,.05,.4);x.save();x.globalAlpha*=e;x.strokeStyle=h.do;x.lineWidth=5;x.strokeRect(-250,-131,500,262);for(const a of[-1,1])for(const b of[-1,1]){r(a*250-10,b*131-10,20,20,5,W());x.lineWidth=4;x.strokeStyle=h.do;x.strokeRect(a*250-8,b*131-8,16,16)}x.restore()}),
  m9(-129,-85,242,164,36,'trang',.8,()=>{r(-92,-52,150,20,10,W(.95));for(let i=0;i<4;i++)r(-92,-14+i*22,[184,164,176,96][i],10,5,W(.5))}),
  m9(129,-85,242,164,36,'lam',1,()=>canhVat(220,142,26,2)),
  m9(0,72,500,110,55,'toi',.9,t=>{['#E30613','#F28A3C','#F4BC3E','#35B876','#1FA6B4','#FFF1DC'].forEach((c,i)=>{const e=E.nay(doan(t,-.1+i*.045,.25+i*.045));o(-195+i*78,0,30*Math.max(0,e),c);if(i===1){v(-195+i*78,0,37,0,TAU,4,W(.95*kep(e)))}})}),
  m9(-172,222,156,152,36,'sanho',1,()=>{o(0,-16,34,W(.95));r(-46,32,92,12,6,W(.6))}),
  m9(0,222,156,152,36,'vang',1,()=>{p('M0 -50 L38 16 Q40 20 34 20 L-34 20 Q-40 20 -38 16 Z',W(.95));r(-46,32,92,12,6,W(.6))}),
  m9(172,222,156,152,36,'la',1,()=>{r(-34,-48,68,66,18,W(.95));r(-46,32,92,12,6,W(.6))}),
  m9(0,474,440,104,52,'trang',.9,()=>{o(-150,0,38,h.do);p('M-162 -18 L-134 2 L-147 4 L-141 18 L-149 21 L-155 7 L-163 15 Z',W());r(-72,-20,40,40,9,W(.95));o(50,0,21,W(.95));x.save();x.translate(150,0);x.rotate(.75);r(-7,-28,14,40,5,W(.95));p('M-7 15 L7 15 L0 29 Z',W(.95));x.restore()})],
 congcu:[
  m9(-129,-410,242,242,121,'trang',.9,t=>{for(let i=0;i<31;i++){const u=i/30,a=TAU*(.375+.75*u);n(Math.cos(a)*88,Math.sin(a)*88,Math.cos(a)*102,Math.sin(a)*102,5,u<=.2+.55*dc(t,.05,.6)?h.do:W(.35))}const g=x.createLinearGradient(0,-70,0,70);g.addColorStop(0,'#FFFFFF');g.addColorStop(1,'#C9CDD0');x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=22;x.shadowOffsetY=10;o(0,0,68,g);x.restore();const a=TAU*(.375+.75*(.2+.55*dc(t,.05,.6)));n(Math.cos(a)*34,Math.sin(a)*34,Math.cos(a)*54,Math.sin(a)*54,9,h.do)}),
  m9(129,-410,242,242,48,'lam',1,t=>{[.42,.66,.5,.86,.62].forEach((u,i)=>{const e=E.io(doan(t,.02+i*.05,.5+i*.05)),H=150*tron([.8,.3,.7,.35,.9][i],u,e);r(-88+i*38,78-H,25,H,9,i===3?h.do:W(.9))})}),
  ...[[-222,.24,.74,'cam'],[-122,.8,.38,'vang'],[-22,.35,.62,'la']].map(([y,a,b,c],i)=>m9(0,y,500,80,40,'toi',.9,t=>{const u=tron(a,b,dc(t,.05+i*.08,.6+i*.08)),X=-205+410*u;r(-215,-9,430,18,9,W(.2));r(-215,-9,X+215,18,9,h[c]);x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=14;x.shadowOffsetY=5;r(X-31,-22,62,44,22,W());x.restore()})),
  ...[[-129,1,'la',.18],[129,0,'sanho',.34]].map(([X,on,c,d])=>m9(X,100,242,120,46,c,.9,t=>{const e=on?dc(t,d,d+.24):1-dc(t,d,d+.24);o(-72,0,27,W(.9));if(on){n(-72,-13,-72,2,5,h.la);v(-72,0,14,-.9,3.99,5,h.la)}else{for(let i=0;i<3;i++)n(-84,-9+i*9,-60,-9+i*9,4.5,h.sanho)}r(-14,-28,108,56,28,W(.24));x.save();x.globalAlpha*=e;r(-14,-28,108,56,28,h[c]);x.restore();o(14+52*e,0,23,W())})),
  m9(0,268,500,176,48,'vang',.8,t=>{for(const y of[-44,0,44])n(-215,y,215,y,2,W(.16));x.beginPath();for(let i=0;i<=60;i++){const u=i/60,y=-Math.sin(u*9+t*2.2)*38*Math.sin(u*Math.PI);i?x.lineTo(-210+420*u,y):x.moveTo(-210,y)}x.lineWidth=8;x.lineCap=x.lineJoin='round';x.strokeStyle=W();x.stroke();const u=.62;x.save();o(-210+420*u,-Math.sin(u*9+t*2.2)*38*Math.sin(u*Math.PI),13,h.do);x.restore()}),
  m9(0,474,440,104,52,'trang',.9,()=>{o(-150,0,38,h.do);p('M-161 -17 L-161 17 L-133 0 Z',W());r(-68,-17,34,34,8,W(.95));v(50,0,17,0,TAU,8,W(.95));for(let i=0;i<3;i++)o(134+i*17,0,5.5,W(.95))})],
 nentang:[
  m9(0,-505,500,66,33,'toi',.8,()=>{v(-212,-2,11,0,TAU,5,W(.9));n(-204,6,-196,14,5,W(.9));r(-172,-6,170,12,6,W(.4));o(216,0,20,h.vang);o(216,-5,7,W());p('M203 14 Q216 0 229 14 Q216 23 203 14 Z',W())}),
  m9(0,-326,500,258,44,'sanho',1,t=>{r(-226,-34,452,146,26,'rgba(255,248,238,.95)');[[-168,'tui','#F28A3C'],[-56,'coc','#1FA6B4'],[56,'cay','#F28A3C'],[168,'ao','#35B876']].forEach(([X,k,c],i)=>{const e=Math.max(.01,E.nay(doan(t,.0+i*.05,.32+i*.05)));({tui,coc,cay,ao})[k](X,54,1.12*e,c)});
    const e=dc(t,-.12,.14),q=488/8;x.save();x.beginPath();x.roundRect(-244,-116,488,200,34);x.clip();for(let i=0;i<8;i++){const a=-244+i*q,H=tron(20,74,e);x.beginPath();x.moveTo(a,-116);x.lineTo(a+q,-116);x.lineTo(a+q,-116+H-14);x.arc(a+q/2,-116+H-14,q/2,0,Math.PI);x.closePath();x.fillStyle=i%2?'#FFFFFF':h.do;x.fill()}x.restore()}),
  m9(-172,-108,156,146,36,'cam',1,()=>{tui(0,-10,1.25,W(.96));r(-38,46,76,10,5,W(.6))}),
  m9(0,-108,156,146,36,'vang',1,()=>{coc(-3,-12,1.25,W(.96));r(-38,46,76,10,5,W(.6))}),
  m9(172,-108,156,146,36,'la',1,()=>{ao(0,-14,1.15,W(.96));r(-38,46,76,10,5,W(.6))}),
  m9(0,84,500,206,44,'lam',1,t=>{canhVat(476,182,32,2);x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;o(0,-10,36,W(.94));x.restore();p('M-10 -27 L-10 7 L20 -10 Z',h.do);r(-206,62,412,9,4.5,W(.4));const u=.32+.06*t;r(-206,62,412*u,9,4.5,h.do);o(-206+412*u,66.5,11,W())}),
  m9(-50,250,400,92,46,'trang',.75,()=>{o(-152,0,30,h.cam);o(-152,-8,10,W());x.save();x.beginPath();x.arc(-152,0,30,0,TAU);x.clip();o(-152,24,20,W());x.restore();r(-106,-20,214,13,6.5,W(.95));r(-106,7,142,13,6.5,W(.55))}),
  m9(74,360,352,84,42,'la',1.1,t=>{r(-136,-19,190,13,6.5,W(.95));r(-136,6,120,13,6.5,W(.65));o(128,0,28,h.lam);o(128,-7,9.5,W());x.save();x.beginPath();x.arc(128,0,28,0,TAU);x.clip();o(128,23,19,W());x.restore()}),
  m9(0,482,460,104,52,'trang',.95,()=>{o(-164,0,40,h.do);p('M-164 -21 L-143 -3 L-148 -3 L-148 16 Q-148 18 -150 18 L-178 18 Q-180 18 -180 16 L-180 -3 L-185 -3 Z',W());tui(-56,-1,.72,W(.95));p('M40 -17 L40 17 L69 0 Z',W(.95));r(140,-20,48,34,13,W(.95));p('M150 10 L150 26 L166 12 Z',W(.95))})]
};
// bút vẽ dùng chung cho các file vật khác (vat-nghe.js): x = canvas đang vẽ, o tròn, r ô bo góc, n nét thẳng, v cung, p đường SVG, W trắng mờ, m9 mảnh màn hình
export {x,o,r,n,v,p,W,m9,dc,canhVat,cay,coc};
