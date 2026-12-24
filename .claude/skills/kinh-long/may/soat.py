#!/usr/bin/env python3
"""Soát kỹ thuật một video đã dựng. Chỉ đọc: soat.py <video> [--xem-nhanh]. Thoát 0 là qua, 1 là có LỖI. Không thay tai, mắt của bạn."""
import json, re, subprocess, sys


def soat(f, xem_nhanh=False):
    chay = lambda *c: subprocess.run(c, capture_output=True, stdin=subprocess.DEVNULL); loi, canh = [], []
    p = json.loads(chay('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', f).stdout or b'{}')
    v = next((s for s in p.get('streams', []) if s['codec_type'] == 'video'), None); t = next((s for s in p.get('streams', []) if s['codec_type'] == 'audio'), None)
    if not v or not t: print('  LỖI: file không mở được hoặc thiếu hình, tiếng'); return 1
    W, H = v['width'], v['height']; n, m = map(int, v['r_frame_rate'].split('/')); fps = n / m; dai = float(v.get('duration') or p['format']['duration']); lech = abs(dai - float(t.get('duration') or dai)); mb = int(p['format']['size']) / 1e6
    if (W, H) != ((720, 1280) if xem_nhanh else (1080, 1920)): loi.append(f'khổ {W}x{H} không đúng')
    if abs(fps - 30) > .01: loi.append(f'{fps:.2f} khung/giây, cần 30')
    if lech > .1: loi.append(f'hình và tiếng dài lệch {lech:.3f} s')
    e = chay('ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-vn', '-f', 'null', '-').stderr.decode(); I = float(re.findall(r'I:\s+(-?[\d.]+|-inf) LUFS', e)[-1]); TP = float(re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', e)[-1])
    if abs(I + 14) > 1: loi.append(f'độ to {I} LUFS, cần −14 ±1')
    if TP > -1: loi.append(f'đỉnh thật {TP} dBTP, cần ≤ −1')
    for s, d in re.findall(r'silence_start: ([\d.]+).*?silence_duration: ([\d.]+)', chay('ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'silencedetect=n=-50dB:d=1.5', '-vn', '-f', 'null', '-').stderr.decode(), re.S): canh.append(f'im lặng {float(d):.1f} s từ {float(s):.2f} s')
    k = 32 * 56; Z = chay('ffmpeg', '-v', 'error', '-i', f, '-vf', 'scale=32:56:flags=area,format=gray', '-f', 'rawvideo', '-').stdout; F = [Z[i:i + k] for i in range(0, len(Z) - k + 1, k)]; Y = [sum(x) / k for x in F]
    den = [i for i, y in enumerate(Y) if y < 3 and max(F[i]) < 40]; chop = [i for i in range(1, len(Y) - 1) if abs(Y[i - 1] - Y[i + 1]) < 8 and min(abs(Y[i] - Y[i - 1]), abs(Y[i] - Y[i + 1])) > 14]
    moc = lambda L: ', '.join(f'{i / fps:.2f}' for i in L[:12]) + (' …' if len(L) > 12 else '')
    if den: loi.append(f'{len(den)} khung đen: {moc(den)} s')
    if chop: loi.append(f'{len(chop)} khung chớp đơn lẻ: {moc(chop)} s')
    print(f'{f}\n  {W}x{H} · {fps:.2f} khung/giây · {dai:.2f} s · {mb:.1f} MB · {I} LUFS · đỉnh {TP} dBTP · {len(Y)} khung')
    for x in canh: print('  CẢNH BÁO:', x)
    for x in loi: print('  LỖI:', x)
    print('  KẾT QUẢ:', 'CÓ LỖI' if loi else 'QUA. Còn phải tự nghe bằng tai, xem chữ, khớp môi'); return int(bool(loi))


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.exit(soat(sys.argv[1], '--xem-nhanh' in sys.argv))
