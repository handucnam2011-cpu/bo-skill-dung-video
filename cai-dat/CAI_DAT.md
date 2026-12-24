# Cài đặt

Cách nhanh nhất: mở Claude Code trong thư mục này và nói "kiểm máy giúp mình và cài phần còn thiếu". Claude sẽ hỏi bạn trước khi cài.

Tự làm thì chạy từng bước.

## 1. Kiểm máy
```
python3 cai-dat/kiem_tra.py
```
Script chỉ kiểm và in lệnh cài. Nó không tự cài gì.

## 2. Cài phần thiếu
Cần Homebrew (brew.sh) cho các lệnh `brew`.
```
xcode-select --install                                   # Swift: tách người, dò mặt
brew install ffmpeg node
npm install                                              # playwright, đọc từ package.json
npx playwright install chromium                          # trình duyệt để chụp khung
python3 -m venv .venv
.venv/bin/pip install numpy mlx-whisper                  # nhận chữ
brew install --cask blender                              # chỉ khi dùng kiểu Sa bàn
```
Máy tự tìm python trong `.venv`, bạn không phải bật môi trường.

Lần nhận chữ đầu tiên, `mlx-whisper` tải mô hình nghe từ Hugging Face, khoảng 1,6 GB. Các lần sau chạy không cần mạng.

## 3. Đường dẫn riêng (thường bỏ qua)
Chép `cai-dat/cau-hinh.mau.json` ra thư mục gốc thành `cau-hinh.json`, rồi sửa:

| Ô | Nghĩa |
|---|---|
| `mo_hinh_nghe` | Tên mô hình trên Hugging Face, hoặc thư mục mô hình đã tải |
| `ngon_ngu` | Mã ngôn ngữ của lời, mặc định `vi` |
| `blender` | Đường dẫn Blender nếu cài chỗ khác |
| `trinh_duyet` | Đường dẫn trình duyệt Chromium riêng |

## 4. Thử
Clip thử là hình người vẽ bằng mã và giọng máy của macOS, nên bạn chưa cần quay gì.
```
python3 vi-du/tao_clip_thu.py
python3 .claude/skills/kinh-long/may/dung.py thu chuan-bi --clip vi-du/clip-thu.mp4
python3 .claude/skills/kinh-long/may/dung.py thu chuan-bi
python3 .claude/skills/kinh-long/may/dung.py thu xem 1,3,5,8,11
```
Chạy `chuan-bi` hai lần là đúng: lần đầu máy gợi ý chỗ cắt rồi dừng để bạn xem, lần hai mới cắt. Ảnh thử nằm ở `bai/thu/_tam/xem.jpg`. Máy báo không dò thấy mặt là bình thường, vì mặt trong clip này là hình vẽ.

Chép `vi-du/kinh-long_bam-loi.js` đè lên `bai/thu/canh.js` rồi chạy lại dòng `xem` để thấy hình bám đúng lời.

Các kiểu cần tách người (vang, máy chiếu, cửa lùa, thêu, thước cuộn) phải thử bằng clip người thật. Apple Vision không nhận ra người vẽ.
