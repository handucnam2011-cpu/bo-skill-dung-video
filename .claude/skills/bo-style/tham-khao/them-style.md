# Thêm một style vào bộ

Làm theo thứ tự này để không viết máy trước khi chốt hình.

1. **Ảnh thử trước, chưa viết máy.** Ba, bốn khung tĩnh từ một clip có thật, bám câu có thật trong clip. Mỗi style phải khác các style đang có ở ba thứ: hình nằm ở đâu so với người, chất liệu, cách chuyển động.
2. **Người dùng gật hình** thì mới làm tiếp.
3. **Thư viện `may/<ten>.js`:** nhập từ `./bo.js`, không viết lại nền, tách người, chữ theo từ. Chép khung ngắn nhất là `may-chieu.js`. Bắt buộc:
   - Nạp phông bằng `await phong(...)` ở đầu file; phông OFL đặt trong `may/phong/` kèm giấy phép.
   - Bảng màu xuất ra ngoài để đổi theo thương hiệu.
   - Mỗi hàm vẽ nhận `t` và mốc giây, có đủ bốn lúc vào, giữ, đổi cảnh, ra.
   - Mỗi vật chuyển động gọi `if(do_(x,y,...))return` trước khi vẽ.
   - Vẽ nặng mà không đổi thì bọc `nho(...)`.
4. **Khai style** trong `STYLE` ở đầu `may/style.py`: `tach` là `'ca'` nếu có vật luồn sau người, `[]` nếu không; `quanh` nếu cần mặt nạ của khung lân cận.
5. **Cảnh khởi đầu `may/mau/<ten>.js`:** chạy được với bất kỳ lời nào, chỉ dựa vào `CHU` và `cumNhan()`. Không ghi chữ cố định của một bài, vì `moc` sẽ báo lỗi khi lời không có cụm đó.
6. **Thử máy 3–4 giây** trong thư mục thử, đủ bốn lúc:
   `style.py <thư mục> moi <ten> --clip FILE`, `chuan-bi`, `xem a:b:0.1 --cot 10`, `dung`.
   Soi: rung viền, giật, đè mắt miệng, chữ đè chữ, chữ trên da, hai màu sáng chồng nhau, nhãn hãng lọt vào.
   `node --check may/<ten>.js` bắt lỗi gõ nhanh hơn mở trình duyệt.
7. **Tài liệu `tham-khao/<ten>.md`** theo đúng mục của các style kia, có mục "Chưa thử". Thêm một dòng vào bảng chọn và tên gọi vào `description` trong `SKILL.md`, để gọi tên là skill bật.
8. Ghi thật những gì chưa thử, để lần sau không chào quá tay.

Cắt đoạn dưới 2 giây thì máy nhận chữ hay bịa câu, phải sửa tay `moc-tu.json`.
