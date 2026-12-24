# Bộ skill dựng video người nói

Bảy kiểu dựng cho clip một người nói trước máy, quay dọc. Bạn đưa clip, Claude Code đọc lời, viết kịch bản hình, vẽ cảnh bám từng chữ và xuất video 1080×1920.

| Kiểu | Hình trông thế nào | Cần thêm gì |
|---|---|---|
| Kính lỏng | Widget, điện thoại, thẻ bằng kính trong nổi trên cảnh nói đã mờ | Không |
| Vang | Mỗi câu là một vòng màu loang ra từ dáng người | Không |
| Thêu | Hoa lá thêu chỉ mọc quanh người, từ khoá thêu chỉ vàng | Không |
| Thước cuộn | Thước thép luồn sau đầu, chữ in trên mặt thước | Không |
| Cửa lùa | Cánh cửa trượt mở quanh người, mỗi cánh là một cảnh hàng | Cảnh hàng quay sát (chưa có thì là mảng màu) |
| Máy chiếu | Phòng tối, ảnh chiếu lên tường sau lưng | Ảnh, clip bạn có quyền dùng |
| Sa bàn | Quân gỗ, hộp đồng 3D trên bàn trước ngực | Blender |

> **Chỉ chạy trên Mac chip Apple, chưa có bản Windows.** Miễn phí, không được bán lại.

## Bắt đầu
1. Giải nén ra một chỗ cố định, ví dụ thư mục Tài liệu. Giữ nguyên cấu trúc bên trong. Thư mục `.claude` bị ẩn trong Finder, nhấn Cmd+Shift+dấu chấm để thấy.
2. Mở Claude Code **ngay trong thư mục này**, để Claude thấy hai skill.
3. Nói: "Kiểm máy giúp mình, thiếu gì thì hỏi rồi cài." Cài tay thì theo `cai-dat/CAI_DAT.md`.
4. Đưa clip và nói kiểu bạn muốn. Vài câu mẫu:
   - "Dựng clip ~/Downloads/IMG_1234.MOV kiểu vang, làm thử 15 giây đầu trước."
   - "Clip này nói về dịch vụ của mình, dùng kính lỏng. Viết kịch bản hình cho mình xem trước."
   - "Chọn giúp mình hai kiểu hợp với clip này và nói vì sao."
5. Xem ảnh thử rồi hãy cho dựng cả bài. Sửa bằng lời: "giây 12 chữ đè lên tay, dời xuống", "đổi vòng xanh sang cam".

Clip gốc chỉ được đọc. Video ra nằm ở `bai/<TÊN>/`.

## Quay clip
- Quay dọc, máy đứng yên, thấy từ đỉnh đầu tới ngang bụng.
- Áo trơn, khác màu với phông phía sau. Đây là điều ảnh hưởng nhiều nhất tới chất lượng tách người.
- Phòng ít vang. Nói sai thì dừng một nhịp rồi nói lại cả câu.

## Trong gói có gì
| Chỗ | Chứa |
|---|---|
| `.claude/skills/kinh-long` | Kiểu kính lỏng và máy dựng chung |
| `.claude/skills/bo-style` | Sáu kiểu còn lại |
| `cai-dat/` | Script kiểm máy, hướng dẫn cài, file cấu hình mẫu |
| `vi-du/` | Script tạo clip thử bằng giọng máy, một file cảnh mẫu bám lời |
| `am-thanh/` | Chỗ trống để bạn bỏ nhạc và tiếng động vào |
| `bai/` | Video của bạn, mỗi bài một thư mục |

## Cần biết trước
- **Máy:** bộ này chỉ mới thử trên Mac chip Apple. Phần nhận chữ dùng mlx-whisper, phần tách người dùng Apple Vision, cả hai không chạy trên Windows. Kính lỏng và Sa bàn không cần tách người.
- **Mới thử hẹp:** chủ yếu một người nói, một bối cảnh. Tóc dài, kính mắt, hai người trong khung, người đi lại đều chưa thử.
- **Không tự động hoàn toàn:** cảnh khởi đầu chạy được với mọi lời, nhưng đẹp hay không nằm ở kịch bản hình và các lượt sửa.
- **Thời gian:** trên M1 16 GB, một video 30 giây chụp và xuất khoảng 3–5 phút, chưa kể lúc viết cảnh và sửa.
- **Nhạc, tiếng động:** không kèm vì giấy phép, xem `am-thanh/DOC_TRUOC.md`. Không có thì máy vẫn dựng.
- **Dữ liệu của bạn:** cắt, nhận chữ và dựng chạy trên máy bạn. Claude Code có đọc lời thoại và ảnh thử để làm việc, nên những thứ đó được gửi tới Claude.
- **Giấy phép:** dùng miễn phí, **không được bán bộ skill này**. Xem `GIAY_PHEP.md`.
- **Phông chữ:** đều theo giấy phép OFL, file giấy phép nằm cạnh phông.

## Lỗi hay gặp
| Máy báo | Làm gì |
|---|---|
| thiếu playwright, không mở được trình duyệt | `npm install`, rồi `npx playwright install chromium` ở thư mục này |
| thiếu numpy, thiếu mlx-whisper | Làm mục python trong `cai-dat/CAI_DAT.md` |
| CÒN n CHỖ LỆCH CHỮ | Nói với Claude: "xử lý các chỗ lệch chữ". Bạn biết mình đã nói gì, cứ trả lời thẳng |
| Áo hoặc tay bị thủng | Áo trùng màu nền. Đổi sang kiểu không tách người, hoặc quay lại với áo khác màu |
| Máy báo ổ còn ít | Xoá `_tam` trong các bài đã xong |
