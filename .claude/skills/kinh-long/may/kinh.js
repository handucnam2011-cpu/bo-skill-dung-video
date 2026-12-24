// Bộ dựng kính lỏng (WebGL2). Mỗi lớp kính là một nhóm khối bo góc liên tục, hoà vào nhau như giọt nước (smin),
// bẻ cong hình phía sau ở mép, tách màu nhẹ, viền sáng theo hướng đèn, vệt phản chiếu trượt theo chuyển động, bóng mềm.
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const LAT=`uniform vec4 uL;/*tâm x,y, góc, khoảng cách*/ 
vec2 lat(vec2 p){if(abs(uL.z)<1e-4)return p;vec2 q=p-uL.xy;float s=sin(uL.z),c=cos(uL.z),den=uL.w*c-q.x*s;if(den<uL.w*.02)return vec2(1e5);float x=q.x*uL.w/den;return uL.xy+vec2(x,q.y*(uL.w+x*s)/uL.w);}`;
const DAU=`#version 300 es
precision highp float;out vec4 o;const vec2 R=vec2(1080.,1920.);vec2 px(){return vec2(gl_FragCoord.x*1080./uRes.x,1920.-gl_FragCoord.y*1920./uRes.y);}`;
const H=s=>DAU.replace('out vec4 o;','out vec4 o;uniform vec2 uRes;')+s;
const NEN=H(`uniform vec4 uO[8];uniform vec4 uM[8];uniform float uT;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=px();vec2 w=p+70.*(vec2(n(p/260.+uT*.13),n(p/260.+31.-uT*.11))-.5);vec3 c=vec3(0.);
 for(int i=0;i<8;i++){if(uM[i].a<=0.)continue;float d=length((w-uO[i].xy))/uO[i].z;float v=1.-smoothstep(1.-uO[i].w,1.,d);v*=.55+.45*smoothstep(1.,.1,length(w-uO[i].xy+uO[i].z*vec2(.35,.4))/uO[i].z/1.3);vec3 q=uM[i].rgb*uM[i].a*v;c=c+q-c*q;}
 c*=1.-smoothstep(1130.,1430.,p.y)*uO[7].w;o=vec4(c,1.);}`);
const ANH=H(`uniform sampler2D uB,uC;${LAT}uniform float uLat2;
void main(){vec2 p=px();vec3 b=texture(uB,gl_FragCoord.xy/uRes).rgb;vec2 q=lat(p);if(uLat2>.5)q.x=2.*uL.x-q.x;vec4 c=(q.x<0.||q.x>1080.||q.y<0.||q.y>1920.)?vec4(0.):texture(uC,vec2(q.x/1080.,q.y/1920.));o=vec4(b*(1.-c.a)+c.rgb,1.);}`);
// cảnh quay tràn khung: uK = phần ảnh gốc đang thấy (px), uX = bán kính mờ, bớt sáng, bớt màu
const CLIP=H(`uniform sampler2D uC;uniform vec4 uK;uniform vec3 uX;
void main(){vec2 u=uK.xy+px()/R*uK.zw;vec3 v=vec3(0.);float g=0.,l=max(0.,log2(max(uX.x,1.)/5.));
 if(uX.x<.5)v=textureLod(uC,u/R,0.).rgb;else{for(int i=0;i<40;i++){float q=(float(i)+.5)/40.,a=float(i)*2.39996,w=exp(-2.2*q);v+=w*textureLod(uC,(u+sqrt(q)*uX.x*1.6*vec2(cos(a),sin(a)))/R,l).rgb;g+=w;}v/=g;}
 v=mix(v,vec3(dot(v,vec3(.2126,.7152,.0722))),uX.z)*(1.-uX.y);o=vec4(v,1.);}`);
const KINH=H(`uniform sampler2D uB;${LAT}const int N=48;uniform int uN;uniform vec4 uA[N],uK[N],uC[N];uniform float uk,uBe,uAm,uMo,uGoc,uBo,uT;
float sd(vec2 p,vec4 a,vec4 k){p-=a.xy;float c=cos(k.y),s=sin(k.y);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);float r=min(k.x,min(a.z,a.w));vec2 q=abs(p)-a.zw+r;vec2 m=max(q,0.);float e=2.55;float L=pow(pow(m.x,e)+pow(m.y,e),1./e);return min(max(q.x,q.y),0.)+L-r;}
float D(vec2 p){p=lat(p);float d=1e5;for(int i=0;i<uN;i++){float e=sd(p,uA[i],uK[i]),h=clamp(.5+.5*(d-e)/uk,0.,1.);d=mix(d,e,h)-uk*h*(1.-h);}return d;}
float DM(vec2 p,out vec4 mau,out vec3 t){p=lat(p);float d=1e5;mau=vec4(0.);t=vec3(0.);for(int i=0;i<uN;i++){float e=sd(p,uA[i],uK[i]),h=clamp(.5+.5*(d-e)/uk,0.,1.);d=mix(d,e,h)-uk*h*(1.-h);float g=clamp(.5+.5*(d-e)/(uk*.9+14.),0.,1.);mau=mix(mau,uC[i],i==0?1.:max(h,0.));t=mix(t,vec3(uA[i].xy,uK[i].z),i==0?1.:h);}return d;}
vec3 mo(vec2 p,float r,float l){vec3 s=vec3(0.);for(int i=0;i<10;i++){float f=float(i),q=sqrt((f+.5)/10.)*r,a=f*2.39996;vec2 u=(p+q*vec2(cos(a),sin(a)))/R;s+=textureLod(uB,vec2(u.x,1.-u.y),l).rgb;}return s/10.;}
void main(){vec2 p=px();vec3 b=texture(uB,gl_FragCoord.xy/uRes).rgb;vec4 mau;vec3 tt;float d0=DM(p,mau,tt);
 if(d0>90.){o=vec4(b,1.);return;}
 vec2 g=vec2(D(p+vec2(1.,0.))-D(p-vec2(1.,0.)),D(p+vec2(0.,1.))-D(p-vec2(0.,1.)))*.5;float gl=max(length(g),1e-3);vec2 n=g/gl;float d=d0/max(gl,.35);
 float sh=D(p-vec2(0.,15.));b*=1.-uBo*exp(-max(sh,0.)/24.)*step(0.,d+1.);
 float m=smoothstep(.8,-.8,d)*mau.a;if(m<=0.){o=vec4(b,1.);return;}
 float s=clamp(-d/uBe,0.,1.),e=1.-s;
 // mặt kính cong: gần mép tia sáng bẻ mạnh vào trong
 float bend=e*e*(1.+1.6*e*e);vec2 dp=-n*uAm*bend;float lo=mix(.2,2.2,smoothstep(.05,.7,s)),r=mix(1.5,uMo,smoothstep(.0,.8,s));
 vec3 k;k.r=mo(p+dp*1.10,r,lo).r;k.g=mo(p+dp,r,lo).g;k.b=mo(p+dp*.90,r,lo).b;
 float sang=tt.z;vec2 rel=p-tt.xy;float doc=clamp(.5-rel.y/420.,0.,1.);
 vec3 th=mau.rgb*(.30+.24*doc)*sang;float ta=.52;
 vec3 v=k*mix(vec3(1.18),mau.rgb*1.5+.35,.35)*(1.-ta*.55)+th*ta*1.25+vec3(.030,.033,.037);
 // bóng trong ở đáy, sáng trong ở mép
 vec2 Ld=vec2(cos(uGoc),sin(uGoc));float an=dot(n,Ld);
 v*=1.-.26*e*e*smoothstep(.2,1.,-an);
 v+=(k*.75+mau.rgb*.35+.08)*exp(d/9.)*(.30*pow(abs(an),1.4)+.07)*(.35+.65*sang);
 float vien=smoothstep(-2.9,-1.5,d)*smoothstep(.9,-.5,d);v+=vec3(1.,.985,.96)*vien*(1.0*pow(max(an,0.),2.2)+.62*pow(max(-an,0.),3.)+.13)*(.35+.65*sang);
 float q=dot(rel,normalize(vec2(1.,.62)))-mod(tt.x*1.7+tt.y*1.1+uT*46.,1500.)+750.;v+=vec3(1.)*(.085*exp(-q*q/4200.)+.05*exp(-(q-110.)*(q-110.)/500.))*(.3+.7*sang);
 o=vec4(mix(b,v,m),1.);}`);
const CONG=H(`uniform sampler2D uB;uniform float uW;void main(){o=vec4(texture(uB,gl_FragCoord.xy/uRes).rgb*uW,uW);}`);
const RA=H(`uniform sampler2D uB;uniform float uT;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+uT)*43758.5453);}void main(){vec4 c=texture(uB,gl_FragCoord.xy/uRes);vec3 v=c.rgb/max(c.a,1e-5);float g=h(gl_FragCoord.xy)+h(gl_FragCoord.xy+17.3)-1.;o=vec4(v+g*1.1/255.,1.);}`);
export class May{
  constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false,premultipliedAlpha:false});g.getExtension('EXT_color_buffer_float');g.getExtension('OES_texture_float_linear');this.W=cv.width;this.H=cv.height;
    const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
    const P=s=>{const p=g.createProgram();for(const[t,x]of[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,s]]){const h=g.createShader(t);g.shaderSource(h,x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.bindAttribLocation(p,0,'a');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=g.getActiveUniform(p,i).name;u[k.replace('[0]','')]=g.getUniformLocation(p,k)}return{p,u}};
    this.nen=P(NEN);this.anh=P(ANH);this.clip=P(CLIP);this.kinhP=P(KINH);this.cong=P(CONG);this.raP=P(RA);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    const T=(mip)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,mip?5:1,g.RGBA16F,this.W,this.H);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f}};
    this.tq=g.createTexture();this.a=T(true);this.b=T(true);this.tich=T(false);
    this.tc=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.tc);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)}
  ve(P,dich,gan){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,dich);g.viewport(0,0,this.W,this.H);g.useProgram(P.p);g.uniform2f(P.u.uRes,this.W,this.H);if(P.u.uB){g.uniform1i(P.u.uB,0);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.a.t)}gan(g,P.u);g.drawArrays(g.TRIANGLES,0,3)}
  doi(){[this.a,this.b]=[this.b,this.a]}
  batDau(){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,this.tich.f);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT)}
  veNen(orb,t){if(this.ghi)return;this.ve(this.nen,this.b.f,(g,u)=>{const O=new Float32Array(32),M=new Float32Array(32);orb.forEach((q,i)=>{O.set(q.slice(0,4),i*4);M.set(q[4],i*4);M[i*4+3]=q[5]});O[31]=orb.che??.85;g.uniform4fv(u.uO,O);g.uniform4fv(u.uM,M);g.uniform1f(u.uT,t)});this.doi()}
  // ảnh của một khung chỉ nạp lên một lần, 16 mẫu nhoè dùng chung
  veClip(anh,K,mo,toi,nhat){this.nenThat=true;if(this.ghi)return; // nền thật thì bóng phải tan cùng vật, nền đen cũ không thấy nên giữ nguyên
    const g=this.g;g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.tq);
    if(this.anhCu!==anh){this.anhCu=anh;g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,anh);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)}
    this.ve(this.clip,this.b.f,(g,u)=>{g.uniform1i(u.uC,1);g.uniform4f(u.uK,...K);g.uniform3f(u.uX,mo,toi,nhat)});this.doi()}
  // kinh: ds [{x,y,w,h,r,rot,mau:[r,g,b],a,sang}] (w,h là nửa cạnh)
  kinh(ds,o={}){ds=ds.filter(q=>q.w>.6&&q.h>.6&&(q.a??1)>.003);if(!ds.length)return;if(this.ghi){const L=o.lat||[0,0,0];for(const q of ds){const R=Math.max(q.w,q.h);this.ghi.push(q.x-q.w,q.x+q.w,q.y-q.h,q.y+q.h,R*(q.rot||0),R*(L[2]||0))}return}const g=this.g;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.a.t);g.generateMipmap(g.TEXTURE_2D);
    this.ve(this.kinhP,this.b.f,(g,u)=>{const n=Math.min(48,ds.length),A=new Float32Array(192),K=new Float32Array(192),C=new Float32Array(192);for(let i=0;i<n;i++){const q=ds[i];A.set([q.x,q.y,q.w,q.h],i*4);K.set([q.r,q.rot||0,q.sang??1,0],i*4);C.set([...q.mau,q.a??1],i*4)}
      g.uniform1i(u.uN,n);g.uniform4fv(u.uA,A);g.uniform4fv(u.uK,K);g.uniform4fv(u.uC,C);g.uniform1f(u.uk,Math.max(.01,o.k??.01));g.uniform1f(u.uBe,o.be??30);g.uniform1f(u.uAm,o.am??46);g.uniform1f(u.uMo,o.mo??11);g.uniform1f(u.uGoc,o.goc??-2.1);g.uniform1f(u.uBo,(o.bong??.5)*(this.nenThat?Math.max(...ds.map(q=>q.a??1)):1));g.uniform1f(u.uT,o.t??0);const L=o.lat||[0,0,0,3200];g.uniform4f(u.uL,...L)});this.doi()}
  anhVe(cv,L,dao){if(this.ghi)return;const g=this.g;g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.tc);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cv);this.ve(this.anh,this.b.f,(g,u)=>{g.uniform1i(u.uC,1);g.uniform4f(u.uL,...(L||[0,0,0,3200]));g.uniform1f(u.uLat2,dao?1:0)});this.doi()}
  congDon(w){const g=this.g;g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);this.ve(this.cong,this.tich.f,(g,u)=>g.uniform1f(u.uW,w));g.disable(g.BLEND)}
  xuat(t){const a=this.a;this.a=this.tich;this.ve(this.raP,null,(g,u)=>g.uniform1f(u.uT,t));this.a=a}
}
