---
name: bo-style
description: Bộ sáu style dựng video một người nói trước máy (talking head, 9:16), gồm sa bàn, cửa lùa, máy chiếu, thước cuộn, thêu, vang. Dùng khi có clip người nói cần chọn kiểu hoặc cần dựng, khi người dùng gọi tên một style ("sa bàn", "cửa lùa", "máy chiếu", "thước cuộn", "thêu", "vang", "bộ style"), và khi muốn thêm style mới vào bộ. Muốn hình kiểu app bằng kính trong thì dùng skill kinh-long. Không dùng cho video không có người nói.
---
# Bộ style cho video người nói

Sáu style này còn trẻ: mới thử chủ yếu trên một người nói, một bối cảnh. Nói thật điều đó khi người dùng hỏi, và luôn dựng thử vài giây trước.

## Chọn style
| Style | Hợp với | Cần có thêm | Không dùng khi |
|---|---|---|---|
| [Sa bàn](tham-khao/sa-ban.md) | Chuyên gia, người dạy, khoá học | Khung chừa trống phần ngực, Blender | Cần gấp, quay sát mặt |
| [Cửa lùa](tham-khao/cua-lua.md) | Quán, cửa hàng, thương hiệu có hàng | 8–12 cảnh hàng quay sát, nét | Không có cảnh hàng, nội dung trừu tượng |
| [Máy chiếu](tham-khao/may-chieu.md) | Phỏng vấn, podcast, chuyện người thật | 6–10 ảnh hoặc clip có quyền dùng | Không có tư liệu, clip quá sáng, cần không khí vui |
| [Thước cuộn](tham-khao/thuoc-cuon.md) | Bất động sản, tài chính, tư vấn | Số liệu kèm nguồn | Chuyện tình cảm, không có gì để đếm hay so sánh |
| [Thêu](tham-khao/theu.md) | Làm đẹp, sức khoẻ, cưới, thời trang | Clip quay chắc máy, bảng màu, loài hoa | Nhiều dữ kiện, giảm giá, nhịp nhanh |
| [Vang](tham-khao/vang.md) | Video ngắn, làm nhiều, nền quay xấu | Hai màu thương hiệu | Cần giải thích kỹ, cần thấy nơi quay, nhiều người trong khung |
| Kính lỏng, skill `kinh-long` | Sản phẩm số, app, dịch vụ online | Không | Video cần thấy đồ thật |

Người dùng chưa chọn thì đề xuất hai style kèm lý do, rồi hỏi. Chưa có tư liệu phụ thì Vang và Thêu là hai style chạy được ngay từ một clip nói.

## Quay clip thế nào
- Dọc, máy đứng yên, thấy từ đỉnh đầu tới ngang bụng, đầu cách mép trên ít nhất 5% khung.
- Áo trơn, không logo, **khác màu với phông phía sau**. Áo tối trước nền tối thì máy tách mất tay áo.
- Tay cử động trong khung được, tránh che miệng.

## Quy trình
Chạy `python3 cai-dat/kiem_tra.py` trước. Clip gốc chỉ được đọc, không sửa, không xoá.
```
S="python3 .claude/skills/bo-style/may/style.py"
$S <TÊN> moi <style> --clip FILE    # tạo bai/<TÊN>/: video.json, canh.js khởi đầu (Sa bàn thêm mo-hinh.py)
$S <TÊN> chuan-bi                   # lần đầu: chuẩn hoá, gợi ý chỗ cắt rồi dừng
$S <TÊN> nghe                       # nghe lại từng mảnh, sửa "doan" trong video.json
$S <TÊN> chuan-bi                   # cắt thật, mốc từng từ, so chữ. Xử lý hết chỗ lệch
$S <TÊN> xem 0:6:0.25 --cot 8       # ảnh ghép ở _tam/xem.jpg
$S <TÊN> ban3d --nhap               # chỉ Sa bàn: vẽ nháp; bỏ --nhap khi đã chốt
$S <TÊN> dung                       # chạy nền. Sửa một chỗ: dung --doan 2-6
$S <TÊN> giao                       # xong hẳn: dọn clip chuẩn hoá
```
1. Đọc lời thật, rồi viết ngắn: mỗi ý chính một hình. Đọc `tham-khao/<style>.md`.
2. Đánh dấu từ khoá bằng `*` trong `dong` của `video.json`. Cảnh khởi đầu chạy được ngay từ đó. Xem thử trước, rồi sửa tay từng chỗ.
3. Dựng 20–30 giây cho người dùng xem, gật rồi mới dựng cả bài.
4. Trước khi giao, xem lại ở 10 khung/giây: `$S <TÊN> xem a:b:0.1 --cot 10`.

Cắt lời, soát chữ, `video.json`, trộn tiếng, xuất, soát kỹ thuật đều là máy của kinh-long: đọc `../kinh-long/tham-khao/may-dung.md`. Hàm và ô cấu hình riêng của bộ: [may-dung.md](tham-khao/may-dung.md).

## Luật chung
- Hình phải nói đúng câu đang nói. Tắt tiếng vẫn hiểu ý chính.
- Mọi chuyển động bám mốc từ bằng `moc('cụm từ')`, không gõ giây tay.
- Không vật nào nằm yên trên mắt hoặc miệng. Cửa lùa che mặt chỉ khi cố ý, dưới 1 giây.
- Một lúc một dòng chữ. Dòng sau đợi dòng trước tắt (`tre`).
- Không tự đặt số, tên, lời khen. Số phải kèm nguồn do người dùng đưa.
- **Quyền:** không dùng trailer phim, nhạc trend, hình tìm trên mạng, logo hãng khác. Nhạc và tư liệu phải là thứ người dùng có quyền dùng. Phông kèm trong bộ đều theo giấy phép OFL.
- Clip có mặt người khác thì hỏi người dùng đã được người đó đồng ý chưa.

## Điểm yếu chung
- **Tay áo, logo trên áo.** Áo trùng màu nền thì tay áo ở mép khung lúc có lúc mất, logo sáng trên áo có thể bị thủng. Lộ rõ khi thay cả nền. Cách tránh: chọn áo khác màu nền, đặt người thấp xuống như Vang, hoặc để cánh cửa, bàn, chữ che phần đó.
- Tóc dài, kính, hai người, người đi lại: chưa thử.
- Tách người chỉ chạy trên Mac (Apple Vision). Năm style trừ Sa bàn đều cần.

Thêm style mới: [tham-khao/them-style.md](tham-khao/them-style.md).
