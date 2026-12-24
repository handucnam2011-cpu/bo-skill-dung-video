---
name: kinh-long
description: Dựng video một người nói trước máy (talking head, 9:16) theo kiểu kính lỏng, hình vẽ như giao diện app điện thoại bằng kính trong, bám từng chữ trong lời. Dùng khi có clip người nói về sản phẩm số, app, dịch vụ online, kinh nghiệm nghề, AI, và mỗi khi người dùng nói "kính lỏng", "liquid glass", "hình kiểu app". Skill này cũng giữ máy cắt lời, soát chữ, trộn tiếng, xuất video cho skill bo-style. Không dùng cho video không có người nói.
---
# Kính lỏng

Điều làm kiểu này đáng xem là **hình giải thích đúng câu đang nói**, không phải chất kính. Người xem tắt tiếng vẫn hiểu lập luận. Kính đẹp mà hình không khớp lời thì chỉ là trang trí. Nên dành thời gian cho kịch bản hình trước, dựng sau.

Trong tài liệu, "người dùng" là người đưa clip và ra yêu cầu, "người nói" là người trong clip.

## Trước khi làm
Chạy `python3 cai-dat/kiem_tra.py` ở thư mục gốc của bộ. Thiếu gì thì đọc `cai-dat/CAI_DAT.md` và hỏi người dùng trước khi cài.

Clip gốc chỉ được đọc. Không sửa, đổi tên hay xoá clip gốc.

## Làm một video
1. **Đọc lời thật** trong clip. Không viết lại lời.
2. **Viết kịch bản hình** `bai/<TÊN>/KICH_BAN.md` theo `tham-khao/kich-ban-hinh.md`. Mỗi video một bộ vật duy nhất, biến đổi theo lập luận.
3. **Chuẩn bị:** `python3 .claude/skills/kinh-long/may/dung.py <TÊN> chuan-bi --clip FILE`. Lần đầu máy chuẩn hoá clip, gợi ý chỗ cắt rồi **dừng**. Gợi ý chỉ bỏ quãng lặng, còn câu nói dở và nói lại thì giữ nguyên.
   - Chạy `dung.py <TÊN> nghe` để nghe lại từng mảnh giữa hai quãng nghỉ. Bản nhận chữ cả file hay giấu chỗ nói lại, nên phải đọc bản này.
   - Giữ lần nói trọn nhất, sửa `doan` trong `video.json`, chạy lại `chuan-bi`.
   - Máy **so chữ**: nhận chữ cả bài hay bỏ sót từ mà không báo, nên máy nghe lại từng lát và in chỗ lệch. Xử lý hết chỗ lệch, còn lệch thì `dung` không chạy. Cách xử lý ở `tham-khao/may-dung.md`.
4. **Vẽ cảnh** `bai/<TÊN>/canh.js` từ thư viện có sẵn. Chỉ vẽ mới vật mà thư viện chưa có.
5. **Xem khung trước khi xuất:** `dung.py <TÊN> xem 5.3,8.8,12.0`, rồi mở `_tam/xem.jpg`. Soi cả lúc hai vật cùng chuyển động, vì lỗi xuyên nhau chỉ hiện ở đó.
6. **Dựng:** `dung.py <TÊN> dung`, chạy nền ngay từ đầu. Trên M1 16 GB, chụp mất khoảng 4 giây cho mỗi giây video, cộng phần ghép và soát. Sửa một chỗ thì `dung --doan 2.9-6.1`, chỉ chụp lại đoạn đó; nhiều đoạn thì ngăn bằng dấu phẩy.
   Đọc hết dòng CẢNH BÁO và NHẮC trước khi xem khung.
7. **Xem lại cả bài** trên bảng khung `_bang-khung.jpg` và nhắc người dùng nghe bằng tai. Máy không nghe thay được. Xong hẳn thì `dung.py <TÊN> giao` để xoá clip chuẩn hoá trong `_tam`.

Nên dựng 20–30 giây trước cho người dùng xem, rồi mới dựng cả bài.

## Bố cục
- 1080×1920, 30 khung/giây. **Nền luôn là cảnh người nói, tràn khung.** Giữ màu mặt như clip gốc, nền phóng nhẹ và trôi chậm, không cắt đỉnh đầu.
- **Hình vào:** cảnh nói mờ và tối đi trong khoảng 0,36 giây, người vẫn cử động phía sau, hình đứng giữa khung, to và nổi. **Hình tan:** cảnh nét lại. Kính bẻ cong chính cảnh quay mờ đó.
- Vật chỉ vào vùng mặt khi nền đã mờ khoảng ba phần tư, và tan hết trước khi mặt nét lại. Không dừng ở trạng thái nửa mờ.
- Câu mở và khoảng 1 giây cuối luôn là mặt nét. Lúc kết, vật có thể hiện lại thành hàng nhỏ dưới ngực; chật thì để tan hẳn.
- Nhắm mặt nét khoảng nửa thời lượng, mỗi quãng mờ không quá 4–5 giây. Hết quãng thì trả về mặt ở một câu nói thẳng với người xem, rồi mờ lại ở câu sau.

## Hình
- Giống app thật nhưng tự vẽ hết. Không chép logo, biểu tượng, màn hình của hãng nào.
- **Đa dạng:** các vật cùng loại phải khác nhau về dáng, cỡ và màu. Chín widget là chín kiểu đo giờ; hai mươi người mua là hai mươi người khác nhau.
- Mỗi widget một màu trong bảng: cam, vàng nghệ, xanh lá, xanh cổ vịt, hồng san hô, trắng mờ. Đỏ để dành cho thứ đang được nói tới.
- Kính phải bẻ cong nền ở mép, có viền sáng, có vệt phản chiếu trượt. Chỉ mờ và trong suốt thì chưa phải kính.
- Không đặt số tiền, số giờ, số khách vào hình khi người dùng không đưa số thật.
- Cùng một nhân vật không đóng hai vai trong một video.
- Tránh những hình ai cũng dùng: bóng đèn, robot, đồng xu bay, mũi tên tăng trưởng.

## Chuyển động
- Điểm chạm rơi đúng lúc từ bật ra, không phải lúc bắt đầu chuyển động.
- Vào nhanh, quá đà rất nhẹ rồi về; các vật cùng nhóm lệch nhau khoảng 40 ms.
- Vật nào tới tay ai thì ở lại với người đó.
- Máy tự đo tốc độ vật và tăng số mẫu để nhoè cho mượt. Vẫn thấy bóng chồng thì ép tay bằng `NHANH`, xem `tham-khao/may-dung.md`.

## Chữ và tiếng
- Montserrat, đúng lời người nói, phần đang hiện luôn cân giữa. Từ thường 52 px, đậm 66, đỏ 78. Chữ đứng một chỗ cả bài, ngay dưới cằm (y 1225), có bóng đỡ mềm, không hộp. Hình nằm trên dòng chữ, cách ít nhất 35 px.
- 1–2 cụm đỏ mỗi ý, hiện trọn ít nhất 1 giây: đặt cụm đỏ ở đầu dòng; máy báo thiếu thì gộp dòng sau vào bằng " /" hoặc đặt `het`. Hàng rộng quá 960 px máy tự tách đôi. Từ nhấn rơi lúc bàn tay ở ngay dòng chữ thì để đậm trắng, vì đỏ trên da khó đọc.
- Từ cuối dòng phải hiện rõ ít nhất 0,2 giây trước khi dòng tắt. Máy tự lo; máy báo thiếu thì chuyển từ đó sang dòng sau.
- Máy tự xuống hàng không tách từ ghép trong `may/tu-ghep.txt`; chỗ vẫn lệch thì ngắt bằng " /".
- Bộ không kèm nhạc và tiếng động, xem `am-thanh/DOC_TRUOC.md`. Có thì đặt tiếng động đúng điểm chạm của hình, 10–15 điểm mỗi phút, không trống quá 15 giây, mỗi file tối đa 2 lần. Nhạc ngắn hơn bài thì máy tự nối vòng.
- Âm ra −14 LUFS, đỉnh không quá −1 dBTP.
- Cắt theo đuôi âm thật, không theo mốc từ của máy nhận chữ: mốc cuối từ hay sớm hơn đuôi hoặc trễ qua từ sau.

## Tự kiểm
- Bảng khung 2 khung/giây, xem đủ. Đoạn có hai vật cùng chuyển động xem 10 khung/giây.
- Che chữ và tắt tiếng: nhìn hình có hiểu câu đang nói không.
- Mỗi chỗ mờ và nét lại xem 15–20 khung/giây: độ sáng đi liền, không có vật hay bóng của vật còn nằm trên mặt đã nét.
- Máy soát chạy sẵn ở cuối `dung`, nhưng không đọc chữ. Tự xem dấu, chồng chữ, vùng an toàn trên bảng khung.
- Báo rõ phần chưa kiểm, nhất là chưa nghe bằng tai.
