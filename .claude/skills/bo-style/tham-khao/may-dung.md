# Máy của bộ style

`may/style.py` gọi thẳng `dung.py` của kinh-long và chỉ thêm: thư viện style, cảnh phụ, tách người, mô hình 3D, chụp nhiều luồng. Sửa máy của kinh-long thì chạy lại một đoạn thử ở đây.

## Ô thêm trong video.json
| Ô | Nghĩa |
|---|---|
| `style` | `sa-ban`, `cua-lua`, `may-chieu`, `thuoc-cuon`, `theu`, `vang` |
| `tach` | `"ca"` hoặc `[[từ, tới],...]` (giây hoặc `"@cụm từ"`). Chỉ khai quãng có vật luồn sau người thì đỡ tốn máy. Ngoài quãng này `nguoi` không vẽ gì |
| `siet` | `[.42,.92]`: ngưỡng siết mép mặt nạ. Tăng số đầu nếu còn viền sáng quanh tóc |
| `canh_phu` | `{"ten":{"file","tu","dai","rong","loc"}}`. Ảnh hoặc clip; `file` là đường dẫn đầy đủ hoặc tính từ thư mục bài; `loc` là bộ lọc ffmpeg thêm, ví dụ cắt khung |
| `ban_3d` | xem `sa-ban.md` |

## canh.js
Nhập thư viện từ `/bai/_tam/style/<style>.js` và `/bai/_tam/style/bo.js`, rồi `export const ve=dungCanh((t,t0)=>{...})`. Hàm chỉ phụ thuộc `t`: không cộng dồn, không số ngẫu nhiên trong lúc vẽ.

| Hàm trong `bo.js` | Dùng |
|---|---|
| `moc('cụm',lần)`, `cuoi('cụm')` | giây bắt đầu, giây nói xong |
| `tu('cụm')` | danh sách từ kèm mốc, đưa thẳng vào hàm vẽ chữ |
| `nhan(ds)`, `tre(ds,giây)` | đánh dấu từ khoá; bắt dòng sau đợi |
| `cumNhan()`, `CHU`, `chia(ds,n)` | cụm có `*` trong `dong`; mọi dòng phụ đề; chia dòng dài |
| `phuDe(t,{y,co,bo,kieu})` | phụ đề thường cho phần lời không nằm trong hình |
| `nen(t,cam)`, `nguoi(t,cam)`, `dang(t,mau,cam)` | cảnh quay, người đã tách, bóng người. Luôn cùng một `cam` |
| `dungPhu('ten',a,b)`, `canhPhu` | khai trước cảnh phụ trong quãng dùng |
| `do_(số...)` | vật vẽ phải khai vị trí px để máy biết khung nào chạy nhanh. Trả về true thì dừng vẽ |
| `nho(khoá,f)` | tính một lần, dùng cả bài. Khoá phải nêu đủ tham số |

Khung không có vật chạy quá 3 px giữa hai khung thì vẽ một lần. Khung nhanh thì vẽ 16 lần để nhoè. Quên `do_` thì vật chạy nhanh bị giật, không báo lỗi.

## Tốc độ, đo trên MacBook M1 16 GB
| Việc | Khoảng |
|---|---|
| Chụp và xuất, 2 luồng | 6–8 giây máy cho mỗi giây video, đoạn ngắn thì lâu hơn |
| Tách người | 0,1–0,3 giây một khung, gần 1 giây khi máy bận |
| Sa bàn, vẽ nháp cỡ 40% | 0,8 giây một ảnh |
| Sa bàn, cỡ thật | 7 giây một ảnh cảnh bàn, 21 giây một ảnh toàn bàn |

Mặc định `--luong 2`. Khi Blender đang chạy thì để 1. Máy khác thì tự đo: `python3 .claude/skills/bo-style/may/nhieu_luong.py do <thư mục bài> <giây đầu>`.
