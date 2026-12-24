// Chụp khung bằng trình duyệt không màn hình riêng. Người dựng gọi qua dung.py.
//  node quay.mjs khung <giây,giây,...> ra.jpg --bai DIR [--canh canh.js] [--rong 300 --cot 6 --n 16]
//  node quay.mjs do ra.json --bai DIR --tong <số khung>   quãng đi (px) của vật nhanh nhất trong từng khung
//  node quay.mjs khuc <k,k,...> DIR_RA --bai DIR --tong <số khung> [--dai 60 --n 16 --crf 14]   mỗi khúc một file mở đầu bằng khung khoá
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';import os from 'os';import {spawn,execFileSync} from 'child_process';
const MAY=path.dirname(new URL(import.meta.url).pathname),GOC=path.resolve(MAY,'../../../..'),a=process.argv.slice(2),o=(k,d)=>{const i=a.indexOf('--'+k);return i<0?d:a[i+1]};
const BAI=path.resolve(o('bai','.')),CANH=path.resolve(o('canh',path.join(BAI,'canh.js')));
let pw;for(const g of [GOC,process.cwd()])try{pw=createRequire(path.join(g,'x.js'))('playwright');break}catch{}
if(!pw){console.error('LỖI: thiếu playwright. Ở thư mục gốc của bộ, chạy: npm install && npx playwright install chromium');process.exit(2)}
const ch=path.join(GOC,'cau-hinh.json'),TD=fs.existsSync(ch)?JSON.parse(fs.readFileSync(ch,'utf8')).trinh_duyet:null; // đường dẫn trình duyệt riêng, thường bỏ trống
const goc={'/font/':MAY+'/phong/','/may/':MAY+'/','/bai/':BAI+'/'},loai={'.js':'text/javascript','.json':'application/json','.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.ttf':'font/ttf'};
const sv=http.createServer((q,s)=>{const u=decodeURIComponent(q.url.split('?')[0]);let f=u==='/'?path.join(MAY,'trang.html'):u==='/canh.js'?CANH:null;for(const k in goc)if(u.startsWith(k)){const g=path.normalize(path.join(goc[k],u.slice(k.length)));if(g.startsWith(goc[k]))f=g}if(!f||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end()}s.writeHead(200,{'content-type':loai[path.extname(f)]||'application/octet-stream','cache-control':'no-store'});fs.createReadStream(f).pipe(s)}).listen(0,'127.0.0.1');
await new Promise(r=>sv.on('listening',r));
let br;try{br=await pw.chromium.launch({...(TD?{executablePath:TD}:{}),args:[...(process.platform==='darwin'?['--use-angle=metal']:[]),'--enable-gpu','--ignore-gpu-blocklist','--force-color-profile=srgb'],headless:true})}catch(e){console.error('LỖI: không mở được trình duyệt. Chạy: npx playwright install chromium\n'+e.message.slice(0,400));process.exit(2)}
const het=async m=>{await br.close();sv.close();process.exit(m)};
const pg=await br.newPage({viewport:{width:1080,height:1920}});pg.setDefaultTimeout(600000);let loi='';pg.on('console',m=>{if(!/404/.test(m.text()))console.log('trang:',m.text())});pg.on('pageerror',e=>{loi=e.message});
await pg.goto(`http://127.0.0.1:${sv.address().port}/`);const han=Date.now()+60000;while(!(await pg.evaluate('!!window.san'))){if(loi||Date.now()>han){console.error('LỖI canh.js:',loi||'không nạp xong trong 60 giây');await het(1)}await new Promise(r=>setTimeout(r,100))}
const N=+o('n',16);let mau=0;
const lay=async(f,k,q)=>{const[b,n]=await pg.evaluate(async([f,N,k,q])=>{const n=await window.khung(f,N);const b=await new Promise(r=>document.getElementById('ra').toBlob(r,k,q));const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return[btoa(s),n]},[f,N,k,q]);mau+=n>3;return Buffer.from(b,'base64')};
const t0=Date.now();
try{
if(a[0]==='khung'){const ts=a[1]==='trang'?Array.from({length:await pg.evaluate('window.soTrang')},(_,i)=>i+.02):a[1].split(',').map(Number),cot=+o('cot',a[1]==='trang'?Math.min(4,Math.ceil(ts.length/2)):Math.min(6,ts.length)),rong=+o('rong',300),tm=fs.mkdtempSync(path.join(os.tmpdir(),'kinh-'));let i=0;
  for(const t of ts)fs.writeFileSync(`${tm}/${String(i++).padStart(4,'0')}.png`,await lay(Math.max(0,Math.round(t*30)),'image/png'));
  if(o('goc'))fs.cpSync(tm,o('goc'),{recursive:true});
  execFileSync('ffmpeg',['-v','error','-y','-i',`${tm}/%04d.png`,'-vf',`scale=${rong}:-1:flags=area,tile=${cot}x${Math.ceil(ts.length/cot)}:padding=6:color=0x334455`,'-frames:v','1','-update','1','-q:v','3',a[2]]);fs.rmSync(tm,{recursive:true})}
else if(a[0]==='do'){fs.writeFileSync(a[1],JSON.stringify(await pg.evaluate(n=>window.tuDo(n),+o('tong'))))}
else{const D=+o('dai',60),T=+o('tong'),ks=a[1].split(',').map(Number);let xong=0;for(const k of ks){const tu=k*D,den=Math.min(T,tu+D),ra=path.join(a[2],String(k).padStart(4,'0')+'.mp4'),tam=ra.replace('.mp4','.dang.mp4');
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','png','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-threads','2','-preset','medium','-crf',o('crf','14'),'-g',String(D),'-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','30','-video_track_timescale','15360',tam],{stdio:['pipe','inherit','inherit']});const dong=new Promise(r=>ff.on('close',r));
  for(let f=tu;f<den;f++){const b=await lay(f,'image/png');if(!ff.stdin.write(b))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();if(await dong)throw Error('ffmpeg hỏng ở khúc '+k);fs.renameSync(tam,ra);xong+=den-tu;console.log(`khúc ${k} (${(tu/30).toFixed(1)}-${(den/30).toFixed(1)} s) · ${xong} khung · ${((Date.now()-t0)/1000).toFixed(0)} s`)}}
console.log(`xong ${((Date.now()-t0)/1000).toFixed(1)} s, ${mau} khung chụp đủ ${N} mẫu`)}catch(e){console.error('LỖI',loi||e.message);await het(1)}
await het(0);
