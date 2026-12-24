# Sa bàn

**Ý hình:** người nói giảng bằng mô hình thật trên bàn ngay trước ngực: quân gỗ, hộp đồng, nỉ xanh. Mỗi ý là một cách xếp quân.

**Bố cục:** mặt người ở nửa trên. Bàn trồi lên từ mép dưới, mép bàn ở y khoảng 1300. Chữ canh trái x 70, y 1000–1090, giữa ngực và bàn. Có thể thêm một cảnh toàn bàn nhìn từ trên, phủ kín khung.

**Chữ:** Be Vietnam Pro, trắng; từ khoá vàng đồng, đậm và to hơn (`chuBan`, từ có `nhan`).

**Chuyển động:** chậm, có sức nặng, không nảy.
| Lúc | Hàm |
|---|---|
| Vào | `saBan(t,ten,{vao})`: bàn lên trong 0,55 giây, cảnh quay nhích lên như máy cúi nhìn |
| Giữ | trong `mo-hinh.py`: `dat_xuong(quân, moc('từ'))` quân chạm bàn đúng từ; `truot`, `nang` |
| Đổi cảnh | mô hình khác, hoặc `toanBan` kéo lên phủ kín; `cui` nghiêng máy ảnh |
| Ra | `ra`: bàn hạ xuống trong 0,45 giây |

**Vật có sẵn** (`may/sa-ban/vat.py`): `quan` bốn dáng và sáu chất liệu, `hopdong` có nắp mở, `dongho` đĩa giờ, `ranh`, `hop`, `tru`, `ban`, ba bộ đèn và góc máy (`nua_khung`, `toan_khung`). Ô `ban_3d` trong `video.json`: `{"tên hàm": {"tu": giây hoặc "@cụm từ", "den": ...}}`.

**Tốc độ:** khung nào không có vật chuyển động thì dùng lại ảnh trước. Cỡ 40%, 16 mẫu: 0,8 giây một ảnh, 37 ảnh cho 49 khung. Cỡ thật, 40 mẫu: đo trên ảnh tĩnh 7 giây một khung cảnh bàn, 21 giây một khung toàn bàn. Gộp chuyển động vào ít quãng ngắn là cách giảm giờ máy tốt nhất. `cui` bắt vẽ mọi khung.

**Dễ hỏng**
- Bóng quân cách xa chân khi đang rơi là đúng, nhưng nếu quân dừng mà bóng vẫn rời thì `z` sai.
- Quân ở sát hai mép bị nghiêng vì phối cảnh; giữ x trong khoảng −1,5 tới 1,5.
- Hai quân trên một rãnh phải cùng y, không thì trông như đứng lệch.
- Tay người nói đưa xuống thấp sẽ chui dưới bàn. Chọn đoạn tay để cao hoặc cho bàn vào sau cử chỉ.

**Chưa thử:** cỡ thật có chuyển động dài, `truot`, `nang`, `cui`, `toanBan`, hai mô hình nối nhau, nhoè chuyển động ở cỡ thật.
