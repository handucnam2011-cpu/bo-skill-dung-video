# Thước cuộn

**Ý hình:** một cây thước thép. Lời in lên mặt thước, dài hay ngắn là lớn hay nhỏ.

**Bố cục:** thước luồn sau đầu rồi ra trước ngực (`vong`), hai vòng (`hai`), thẳng hoặc chạy ngoằn ngoèo kín khung để so sánh (`thuocBan` `thang`, `ran`), gập góc chỉ xuống chỗ bình luận (`thuocGap`). Phụ đề thường ở y 1240.

**Chữ:** Inter Tight đậm trên mặt thước, đen, từ khoá đỏ. Một hàng khoảng 14 chữ cái ở cỡ 118, 20 ở cỡ 74.

**Chuyển động:** thước chạy ra tới từ nào thì từ đó hiện.
| Lúc | Cách |
|---|---|
| Vào | `vao` sớm hơn từ đầu tiên khoảng 0,78 giây, vì thước phải đi vòng qua đầu |
| Giữ | tới `het` thì khựng, đầu móc rung nhẹ rồi đứng yên |
| Đổi cảnh | `rut`: giật về trong 0,3 giây, rồi thước khác chạy ra |
| Ra | `thuocGap` cho lời kêu gọi, hoặc rút về và để mặt |

**Vật có sẵn:** `thuocQuan`, `thuocBan`, `thuocGap`, `hangNguoi`, `phuDeThuoc`, `matBan`. Đổi màu: `Object.assign(TH,{mat,den,do})`.

**Dễ hỏng**
- Tay giơ trước ngực bị thước đè, trông như thước dán lên tay. Tránh đoạn đó, hoặc dời từ khoá.
- Phụ đề và thước cùng một vùng: khai `bo` trong `phuDeThuoc` để phụ đề nhường.
- Số trên thước phải là số thật, kèm nguồn. Hàng người trên thước chỉ nói "nhiều", không phải số đếm.
- Vàng và đỏ khá gắt. Thương hiệu sang trọng thì đổi thước trắng hoặc xanh than.

**Chưa thử có chuyển động:** `hai`, `thuocBan`, `thuocGap`, đổi màu thước. Mới có ảnh tĩnh.
