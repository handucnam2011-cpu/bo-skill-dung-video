# Vang

**Ý hình:** tiếng nói thành vòng màu loang ra từ dáng người.

**Bố cục:** người đứng thấp (`dat`, y khoảng 700), nền phẳng thay hẳn cảnh quay. Vòng mới luôn sát người, đẩy vòng cũ ra ngoài. Tối đa ba vòng có chữ một lúc.

**Chữ:** Bricolage Grotesque, chạy cong theo vòng, hiện từng từ. Cỡ 92–140. Dòng trên 20 chữ cái thì chia hai vòng (`chia`).

**Chuyển động**
| Lúc | Cách |
|---|---|
| Vào | `day:'tran'`: màu loang từ viền người ra kín khung, người hạ xuống |
| Giữ | vòng trong cùng phập phồng nhẹ theo độ lớn của giọng |
| Đổi ý | thêm một vòng vào `VONG` ở `moc('từ')` |
| Đổi cảnh, ra | một vòng `'tran'` màu khác xoá hết vòng cũ |

**Vật có sẵn:** `vang(t,t0,VONG,{dat,tam,vien,mauVien})`, bảng màu `B`. `tam` là tâm đầu trong khung gốc, phải đo cho từng clip.

Cảnh khởi đầu tự chia cả bài thành vòng, nên đây là style ít công người nhất. Vẫn phải xem lại chỗ ngắt dòng và đánh dấu từ khoá.

**Dễ hỏng**
- Mất tay áo, thủng logo (xem Điểm yếu chung) lộ rõ nhất ở đây, vì nền thay hết. Đặt người thấp thì phần lớn chỗ đó ra ngoài khung.
- Viền đậm sát người là cố ý, để giấu mép tóc. Đừng bỏ.
- Câu nói dồn thì vòng đẩy nhau liên tục, đọc không kịp. Bỏ bớt vòng ở từ phụ.
- Vòng tính từ trung bình 9 khung nên ở chỗ nối đoạn máy chỉ lấy khung cùng đoạn; đừng bỏ `doanNoi`.

**Chưa thử:** bảng màu khác, hai người trong khung, đầu ngoảnh nhiều, bài trên 4 giây.
