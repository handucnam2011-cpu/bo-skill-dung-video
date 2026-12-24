# Máy chiếu

**Ý hình:** phòng tối, ảnh đời thật chiếu lên tường sau lưng, bóng người đổ lên ảnh.

**Bố cục:** ô sáng trên tường ở `O` (x 60, y 70, 940×760, nghiêng nhẹ). Mặt giữ màu gốc, thân tối dần. Chữ canh giữa, y 1096 và 1184.

**Chữ:** Fraunces nghiêng, từ khoá đậm hơn (`loiKe`). Không màu nhấn.

**Chuyển động:** ít cắt, để lời kể dẫn.
| Lúc | Cách |
|---|---|
| Vào | `toi` đi từ 0 tới 1 trong 0,5 giây: đèn phòng tắt |
| Giữ | ánh đèn chập chờn 2%, ảnh phóng rất chậm, bóng cử động theo người |
| Đổi cảnh | thêm một mục vào `PHIM`: tối 0,13 giây rồi phim mới trượt vào |
| Kín khung | `chieuKin`: ảnh chiếm cả khung, người chỉ còn là bóng |
| Ra | `'trang'` hết phim, hoặc `'tat'` |

**Vật có sẵn:** `phongToi`, `chieuKin`, `loiKe`. `PHIM=[[moc('từ'),{canh,x,y,w,tu}],...]`.

**Dễ hỏng**
- Đầu che giữa ảnh. Ý chính của ảnh phải nằm nửa trái ô sáng.
- Clip quay sáng đều thì mặt sáng hơn phòng, hơi giả. Quay thiếu sáng nhẹ sẽ thật hơn.
- Dòng chữ dưới đè dòng trên khi câu sau tới sớm: `tre(tu('...'), lúc dòng trước tắt)`.
- Bóng trên tường là dựng từ dáng người, không phải bóng thật. Mặt nạ thủng thì bóng cũng thủng.

**Chưa thử:** `chieuKin` có chuyển động, hai người phỏng vấn, clip quay tối thật, ảnh dọc.
