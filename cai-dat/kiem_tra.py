#!/usr/bin/env python3
"""Kiểm máy có đủ đồ để dựng không. CHỈ KIỂM và in lệnh cài, không tự cài gì.   python3 cai-dat/kiem_tra.py"""
import json, os, pathlib, platform, shutil, subprocess, sys
G = pathlib.Path(__file__).resolve().parents[1]; MAC = platform.system() == 'Darwin'; ARM = platform.machine() == 'arm64'; thieu = []
CH = json.loads((G / 'cau-hinh.json').read_text()) if (G / 'cau-hinh.json').exists() else {}


def muc(ten, ok, cach='', tuy=False):
    print(f'  [{"đủ" if ok else "tuỳ chọn, thiếu" if tuy else "THIẾU"}] {ten}')
    if not ok:
        print(f'         cài: {cach}')
        if not tuy: thieu.append(ten)


def chay(*c):
    try: r = subprocess.run(c, capture_output=True, text=True, cwd=G, timeout=90); return r.returncode == 0, r.stdout.strip()
    except (OSError, subprocess.TimeoutExpired): return False, ''


print(f'Máy: {platform.system()} {platform.machine()}')
if not (MAC and ARM): print('  CHÚ Ý: bộ này mới thử trên Mac chip Apple. Máy khác: nhận chữ (mlx-whisper) và tách người (Apple Vision) không chạy.')
muc('ffmpeg, ffprobe', bool(shutil.which('ffmpeg') and shutil.which('ffprobe')), 'brew install ffmpeg')
muc('node', bool(shutil.which('node')), 'brew install node')
muc('playwright', chay('node', '-e', "require('playwright')")[0], f'cd "{G}" && npm install')
ok, p = chay('node', '-e', "process.stdout.write(require('playwright').chromium.executablePath())"); td = CH.get('trinh_duyet')
co = bool(td and os.path.exists(os.path.expanduser(td))) or ok and (os.path.exists(p) or any(pathlib.Path(p.split('/chromium-')[0]).glob('chromium_headless_shell-*')))
muc('trình duyệt của playwright', co, f'cd "{G}" && npx playwright install chromium')
PY = str(G / '.venv/bin/python') if (G / '.venv/bin/python').exists() else sys.executable
print(f'  python đang kiểm: {PY}')
for m, ten in (('numpy', 'numpy'), ('mlx_whisper', 'mlx-whisper')): muc(f'python: {ten}', chay(PY, '-c', f'import {m}')[0], f'cd "{G}" && python3 -m venv .venv && .venv/bin/pip install numpy mlx-whisper')
muc('Swift (tách người, dò mặt)', bool(shutil.which('swiftc')) and MAC, 'xcode-select --install')
bl = os.path.expanduser(CH.get('blender') or '') or shutil.which('blender') or '/Applications/Blender.app/Contents/MacOS/Blender'
muc('Blender 5.x (chỉ kiểu Sa bàn)', os.path.exists(bl), 'tải ở blender.org, hoặc: brew install --cask blender', tuy=True)
o = shutil.disk_usage(G).free / 2 ** 30; muc(f'ổ trống {o:.0f} GB (cần 8 trở lên)', o >= 8, 'dọn bớt ổ')
print('\n' + ('CÒN THIẾU: ' + ', '.join(thieu) + '. Chạy các lệnh "cài" ở trên rồi kiểm lại.' if thieu else 'ĐỦ ĐỒ. Lần nhận chữ đầu tiên máy tự tải mô hình nghe, khoảng 1,6 GB.')); sys.exit(bool(thieu))
