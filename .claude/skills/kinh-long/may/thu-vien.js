// Một chỗ để canh.js lấy mọi thứ: import {...} from '/may/thu-vien.js'
export * from './khoi.js';export * from './san.js';export * from './quang.js';export * from './nen-clip.js';export * from './the-mat.js';export * from './dien-thoai.js';export * from './vat.js';
export {GIO,DANG,nhanTien,tick,mauHex} from './hinh.js';export {DS} from './nguoi.js';
export {NGHE,theNghe,XEP7,XEP11,HOP,quay,cuaCuon,khoiGop,SP,sanPham,sach} from './vat-nghe.js';
// Mốc theo lời: moc('sản phẩm số') = giây chữ đầu bật ra; moc('khách',1) = lần thứ hai. Không có trong lời thì báo lỗi ngay.
const chuan=s=>s.toLowerCase().replace(/[.,?!:;"]/g,'');
export function moc(cum,lan=0){const C=chuan(cum).split(/\s+/),W=window.MOC||[];for(let i=0;i<=W.length-C.length;i++)if(C.every((c,k)=>chuan(W[i+k][2])===c)&&lan--===0)return W[i][0];throw Error(`moc('${cum}') không có trong lời`)}
export const DAI=window.VIDEO?.dai||30; // độ dài bản cắt, giây
export {theVe,DO,theDo,manKho,veBieuDo,veSoCai,veNha,veRoi,veBinhLuan,veMayBay,kinhChan} from './vat-do.js';
