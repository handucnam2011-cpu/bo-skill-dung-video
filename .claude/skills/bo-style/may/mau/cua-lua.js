// CỬA LÙA, cảnh khởi đầu: cửa đóng, mở quanh người, sập kín ở vài cụm từ khoá rồi nép ra. Chưa khai cảnh hàng thì cánh là mảng màu.
// Sửa: khai 8–12 cảnh hàng ở "canh_phu", dungPhu('ten') rồi gán HANG={h1:{canh:'ten',x,y,w,troi:[0,-10]},...}; đổi MAU theo màu món hàng.
import {cuaLua,chuLon,MAU} from '/bai/_tam/style/cua-lua.js';import {cumNhan,phuDe,dungCanh} from '/bai/_tam/style/bo.js';
const M=(...c)=>Object.fromEntries(['h1','h2','h3','h4','h5','d1','d2','d3','d4'].map((k,i)=>[k,{mau:c[i%c.length]}])),HANG={...M('#C9B79A','#2C3E57','#8A9A7B','#D9CDB8'),d3:{mau:'#2C3E57'}}; // d3 là nền của chữ, giữ màu tối
const LICH=[[0,'dong'],[.12,'mo']],SAP=[];for(const c of cumNhan()){const a=c.w[0].t,z=c.w[c.w.length-1].t,truoc=SAP.length?SAP[SAP.length-1][1]:-.4;if(a-truoc<1.2||c.w.map(w=>w.c).join(' ').length>13)continue;SAP.push([a-.08,z+.75,c.w]);LICH.push([a-.08,'nam'],[z+.75,SAP.length%2?'nep':'mo'])}
export const ve=dungCanh(t=>{const s=SAP.find(s=>t>=s[0]-.1&&t<s[1]+.4);cuaLua(t,LICH,HANG,{cam:{z:1.04},chuBang:q=>s&&chuLon(t,s[2],q[0]+50,q[1]+215,150,{het:s[1]+.05})});
 phuDe(t,{y:1330,co:54,bo:SAP.map(s=>[s[0]-.05,s[1]+.3]),kieu:w=>({co:54,mau:MAU.chu,ten:'AR',nang:400,gian:-.03,bong:['rgba(30,8,0,.8)',18,2,1]})})});
