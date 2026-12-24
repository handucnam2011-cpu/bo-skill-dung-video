#!/usr/bin/env python3
"""Tạo một clip người nói GIẢ để thử máy: hình người vẽ bằng mã, giọng máy của macOS. Không dùng hình hay giọng của ai.
  python3 vi-du/tao_clip_thu.py [ra.mp4]        mặc định: vi-du/clip-thu.mp4
Cần giọng tiếng Việt: Cài đặt hệ thống > Trợ năng > Nội dung được đọc > thêm giọng Tiếng Việt (Linh)."""
import pathlib, re, subprocess, sys, tempfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / '.claude/skills/kinh-long/may')); from chung import *
LOI = 'Mỗi ngày mình trả lời cùng một câu hỏi. Mười người hỏi, mười lần gõ lại. Bây giờ mình viết một bài hướng dẫn. Ai hỏi thì gửi bài đó. Thời gian còn lại, mình làm việc khác.'
W, H = 1080, 1920


def giong(f):
    if not shutil.which('say'): loi('máy không có lệnh say (chỉ có trên Mac). Dùng clip của bạn thay cho clip thử')
    g = [m[1].strip() for l in subprocess.run(['say', '-v', '?'], capture_output=True, text=True).stdout.splitlines() if (m := re.match(r'(.+?)\s+vi_VN', l))]
    if not g: loi('chưa có giọng tiếng Việt, xem hướng dẫn ở đầu file này')
    subprocess.run(['say', '-v', next((x for x in g if x.startswith('Linh')), g[0]), '-r', '165', '-o', str(f), LOI], check=True)


def nguoi():
    """(nền, người, độ trong) vẽ một lần. Người vẽ dư ra dưới để nhích lên xuống không hở."""
    Y, X = np.mgrid[0:H + 40, 0:W].astype(np.float32); mem = lambda d, k=2.: np.clip(.5 - d / k, 0, 1)
    tron_ = lambda cx, cy, rx, ry: (np.sqrt(((X - cx) / rx) ** 2 + ((Y - cy) / ry) ** 2) - 1) * min(rx, ry)
    nen = np.stack([205 - Y * .03 + 10 * np.sin(X / 90), 196 - Y * .03 + 8 * np.sin(X / 90), 180 - Y * .03 + 6 * np.sin(X / 90)], -1)[:H]
    A = np.zeros((H + 40, W, 3), np.float32); a = np.zeros((H + 40, W), np.float32)
    def to(m, mau, bong=0.):
        c = np.array(mau, np.float32) * (1 - bong * np.clip((X - 540) / 400, -1, 1))[..., None]; A[:] = A * (1 - m[..., None]) + c * m[..., None]; a[:] = np.maximum(a, m)
    vai = np.maximum(np.abs(X - 540) - (190 + 210 * np.clip((Y - 1000) / 230, 0, 1) ** .5), 1000 - Y)
    to(mem(tron_(540, 640, 218, 268)), (38, 28, 24)); to(mem(vai, 3), (46, 92, 120), .25); to(mem(np.maximum(np.abs(X - 540) - 82, np.maximum(840 - Y, Y - 1060))), (196, 142, 112), .2); to(mem(tron_(540, 1040, 92, 60)), (196, 142, 112), .2)
    to(mem(tron_(540, 690, 182, 236)), (226, 174, 142), .16); to(mem(np.maximum(tron_(540, 560, 205, 170), Y - 575 - 30 * np.cos((X - 540) / 60))), (38, 28, 24))
    for s in (-1, 1):
        to(mem(tron_(540 + s * 72, 672, 33, 17)), (248, 246, 242)); to(mem(tron_(540 + s * 72, 672, 15, 16)), (45, 30, 24)); to(mem(np.maximum(np.abs(X - 540 - s * 72) - 42, np.abs(Y - 628 + s * (X - 540 - s * 72) * -.05) - 6)), (48, 34, 28)); to(mem(tron_(540 + s * 186, 700, 24, 46)), (214, 160, 128))
    to(mem(np.maximum(np.abs(X - 540) - 9 - (Y - 660) * .16, np.maximum(660 - Y, Y - 762)), 6) * .55, (206, 148, 118)); to(mem(tron_(540, 762, 32, 13), 6) * .7, (198, 138, 110)); return nen, A, a


if __name__ == '__main__':
    ra = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).parent / 'clip-thu.mp4').expanduser()
    with tempfile.TemporaryDirectory() as d:
        giong(f := pathlib.Path(d) / 'g.aiff'); x = np.pad(doc_tieng(f), (int(.4 * SR), int(.6 * SR))); n = len(x) // 1600; e = np.array([np.sqrt(np.mean(x[i * 1600:(i + 1) * 1600] ** 2)) for i in range(n)]); e = np.convolve(e / (np.percentile(e, 95) + 1e-9), np.ones(3) / 3, 'same').clip(0, 1)
        nen, A, a = nguoi(); Y, X = np.mgrid[790:900, 440:640].astype(np.float32)
        p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-', '-i', str(f), '-af', 'adelay=400:all=1,apad', '-t', f'{n / 30:.3f}', '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', str(ra)], stdin=subprocess.PIPE)
        for i in range(n):
            B = A.copy(); m = np.clip(.5 - (np.sqrt(((X - 540) / 48) ** 2 + ((Y - 835) / (7 + 24 * e[i])) ** 2) - 1) * 5, 0, 1)[..., None]; B[790:900, 440:640] = B[790:900, 440:640] * (1 - m) + np.array((132, 44, 48), np.float32) * m
            dy = int(round(8 + 6 * np.sin(i / 21) + 4 * e[i])); dx = int(round(7 * np.sin(i / 33))); q = np.roll(a, (dy - 20, dx), (0, 1))[:H, :, None]; P = np.roll(B, (dy - 20, dx), (0, 1))[:H]
            p.stdin.write((nen * (1 - q) + P * q).clip(0, 255).astype(np.uint8).tobytes())
        p.stdin.close()
        if p.wait(): loi('ffmpeg hỏng')
    print(f'{ra} · {n / 30:.1f} s')
