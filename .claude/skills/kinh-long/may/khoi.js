// Hàm chuyển động dùng chung. t tính bằng giây của bản cắt.
export const kep=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), tron=(a,b,p)=>a+(b-a)*p;
export const doan=(t,a,b)=>kep((t-a)/(b-a));
export const E={ io:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, io5:p=>p<.5?16*p**5:1-Math.pow(-2*p+2,5)/2, ra:p=>1-Math.pow(1-p,4), vao:p=>p*p*p, thang:p=>p,
  // vào nhanh, quá đà rất nhẹ rồi về chỗ
  nay:p=>{const c=1.15;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)} };
// đường mốc: [[t0,v0],[t1,v1,ease],...] v là số hoặc mảng
export function duong(t,K){ if(t<=K[0][0])return K[0][1]; for(let i=1;i<K.length;i++){ if(t<=K[i][0]){const a=K[i-1],b=K[i],p=(E[b[2]||'io'])(doan(t,a[0],b[0])); return Array.isArray(a[1])?a[1].map((v,k)=>tron(v,b[1][k],p)):tron(a[1],b[1],p);} } return K[K.length-1][1]; }
// rung tắt dần sau một cú chạm
export const rung=(t,t0,bien=1,f=5,tat=9)=>t<t0?0:bien*Math.exp(-tat*(t-t0))*Math.sin(2*Math.PI*f*(t-t0));
export const ngau=(i,k=0)=>{const x=Math.sin(i*127.1+k*311.7+7.3)*43758.5453;return (x-Math.floor(x))*2-1};
