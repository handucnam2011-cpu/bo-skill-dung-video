# Thêu

**Ý hình:** hoa lá thêu chỉ thẳng lên cảnh quay, lớn dần theo bài. Từ khoá thêu bằng chỉ vàng.

**Bố cục:** cành sau vai (vẽ trước `nguoi`) và cành trước ngực ở mép phải (vẽ sau). Chữ canh trái x 60, dòng nhỏ y 1312, dòng thêu y 1465.

**Chữ:** Playfair Display nhỏ (`chuNho`), từ khoá thêu (`chuTheu`, cỡ 110–140).

**Chuyển động:** từng mũi nối nhau, chậm, không nảy, không cắt gấp.
| Lúc | Cách |
|---|---|
| Vào | `theu(t,khoa,[{o,tu,den}])`: cành trước, lá sau, hoa cuối |
| Giữ | mũi đã thêu thì đứng yên |
| Đổi cảnh | chữ mờ đi 0,12 giây rồi thêu dòng mới; hoa mới nở thêm |
| Ra | hoa nở đủ, còn một dòng chữ |

**Vật có sẵn:** `hoa`, `la`, `cuong`, `nu`, `canhHoa`, `vai` nền vải, `soiGom` sợi rời gom lại. Mọi vật vẽ trong `vat('khoá riêng', hạt giống, g=>{...})`. Bảng chỉ ở `CHI`.

**Dễ hỏng**
- Chữ vàng trên tay, da: gọi `toiDuoi(.62)` **sau** `nguoi(t)`. Gọi trước thì tay vẫn sáng, chữ mất nét.
- Hai vật trùng khoá trong `vat` sẽ ra cùng một hình.
- Hoa đứng yên trên khung nên máy quay lắc thì hoa như dán lên màn. Clip phải quay chắc máy.
- Câu nói nhanh thì chữ thêu chưa xong đã phải tắt. Từ khoá cần đứng ít nhất 1 giây.

**Chưa thử:** `soiGom` và `vai` có chuyển động, loài hoa khác, bài đủ dài để hoa lớn dần.
