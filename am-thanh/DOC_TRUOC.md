# Nhạc và tiếng động

Bộ này không kèm nhạc và tiếng động, vì giấy phép của các kho đó không cho phát lại file rời. Không có file nào ở đây thì máy vẫn dựng bình thường, video chỉ có giọng nói.

Tự thêm:
1. Tải ở kho bạn được phép dùng, ví dụ Mixkit, Pixabay, YouTube Audio Library. Đọc giấy phép của từng bài, nhất là khi video có mục đích bán hàng.
2. Nhạc bỏ vào `am-thanh/nhac/`, tiếng động bỏ vào `am-thanh/tieng-dong/`. Dùng mp3 hoặc wav.
3. Khai tên file trong `video.json` của bài:
```
"nhac": {"file": "ten-bai-nhac.mp3", "tu": 0, "thap_hon": 5.5, "ha": []},
"sfx": [{"t": "@cụm từ trong lời", "file": "cham.mp3", "dai": 0.5, "muc": -4, "vi": "thẻ chạm chỗ"}]
```
Khai tên mà thiếu file thì máy báo và bỏ qua tiếng đó.

Nên có sẵn sáu loại tiếng ngắn: lướt nhanh, chạm nhẹ, cạch, rẹt kéo ra, bật lên, chuông nhỏ. Mỗi file dùng tối đa hai lần một bài.

Ghi lại tên bài, nơi tải và giấy phép vào một file để sau này còn tra.
