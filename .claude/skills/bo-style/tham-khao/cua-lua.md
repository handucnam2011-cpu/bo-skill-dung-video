# Cửa lùa

**Ý hình:** màn hình là bộ cửa lùa. Mỗi cánh là một cảnh hàng quay sát hoặc một mảng màu đặc. Người đứng giữa hai lớp cánh.

**Bố cục:** bảy thế trong `THE` (`cua-lua.js`): `dong` kín, `mo` người ở trên và hàng ở dưới, `nep` cửa ép hai mép, `nepChu` như nep và có băng chữ dưới ngực, `nam` kín hàng với băng chữ ngang, `ket`, `trong`. Lớp 0 sau người, lớp 1 trước người.

**Chữ:** Archivo rất đậm, cỡ 84–150, màu kem, nằm trên băng màu hoặc trên cảnh hàng tối. Không quá 13 chữ cái một dòng ở cỡ 125.

**Chuyển động:** cánh trượt theo ray rồi khựng, 0,36 giây. Cảnh trong cánh vẫn chạy và trôi lệch nhau (`troi`).
| Lúc | Cách |
|---|---|
| Vào | `[0,'dong'],[.12,'mo']` |
| Giữ | ở `mo` hoặc `nep`, cảnh hàng trôi chậm |
| Đổi cảnh | `[moc('từ')-.08,'nam']` cửa sập kín, băng chữ hiện đúng từ, rồi `nep` |
| Ra | `ket` hoặc `dong` |

**Vật có sẵn:** `cuaLua(t,LICH,HANG,{cam,chuBang})`, `chuLon`. `HANG={h1:{canh:'ten',x,y,w,troi}}`, cánh thiếu cảnh thì tô `mau`. Đổi `MAU` theo màu món hàng.

**Dễ hỏng**
- Cửa che mặt lúc sập: giữ dưới 1 giây, dùng nhiều nhất hai, ba lần một bài.
- Chữ cũ còn trên màn khi cánh đã trượt thì trông lỗi: cho `het` sớm hơn lúc cửa chạy ít nhất 0,02 giây.
- Chữ sáng trên cánh sáng mất nét. Cánh `d3` là nền của chữ, giữ màu tối hoặc đậm.
- Cảnh hàng lộ nhãn hãng khác. Xem từng cảnh phụ trước khi gán.
- Tay, hình xăm hay phần thừa ở đầu cuối cảnh phụ lọt vào giữa lúc cửa chạy: chọn `tu`, `dai` hẹp.

**Chưa thử:** thế `ket` và `trong` có chuyển động, bài trên 4 giây với 8–12 cảnh.
