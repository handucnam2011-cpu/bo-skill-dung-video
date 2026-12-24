// Bố cục mặc định: cảnh nói tràn khung làm nền. Có hình vào thì chính cảnh đó mờ và tối đi, hình tan thì nét lại.
import {kep,tron,doan,E} from './khoi.js';import {may} from './san.js';import {lech} from './the-mat.js';
export const Y_CHU=1225; // dòng phụ đề, đứng yên cả bài, ngay dưới cằm. Hình nằm trong y 100–1130
// Độ mờ 0..1. MO = [[giây bắt đầu mờ, giây bắt đầu nét lại], ...], mỗi lần chuyển mất `tg` giây.
export const doMo=(t,MO,tg=.36)=>MO.reduce((m,[a,b])=>Math.max(m,E.io(doan(t,a,a+tg))*(1-E.io(doan(t,b,b+tg)))),0);
// Độ hiện 0..1 của bộ hình đi cùng một lần mờ: vào khi nền đã mờ khoảng ba phần tư, tan xong trước khi mặt nét lại.
export const hien=(t,[a,b],tg=.36)=>E.io(doan(t,a+tg*.66,a+tg*1.3))*(1-E.io(doan(t,b-.16,b+tg*.35)));
// phong: độ phóng nền, bỏ trống thì trôi chậm 1,08–1,10 và nhích thêm khi mờ. ban: bán kính mờ px · toi: phần sáng bị bớt
export function nenClip(t,anh,{mo=0,phong,ban=46,toi=.50,nhat=.22}={}){const z=phong??1.09-.01*Math.cos(t*.45)+.035*mo,[px,py]=window.VIDEO?.mat?.tam||[600,700],w=1080/z,h=1920/z,L=lech(t);
  may.veClip(anh,[kep(px-px/z+L[0],0,1080-w),kep(py-py/z+L[1],0,1920-h),w,h],ban*mo,toi*mo,nhat*mo)}
