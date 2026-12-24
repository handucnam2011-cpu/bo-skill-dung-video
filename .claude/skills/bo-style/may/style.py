#!/usr/bin/env python3
"""Dựng video người nói theo một style trong bộ. Cắt lời, soát chữ, phụ đề, trộn tiếng, chụp, xuất, soát: dùng thẳng máy của skill kinh-long.
  style.py <TÊN> moi <style> --clip FILE                      tạo bai/<TÊN>/ với video.json và canh.js khởi đầu của style
  style.py <TÊN> chuan-bi                                     như kinh-long: chuẩn hoá, cắt lời, mốc từng từ, so chữ
  style.py <TÊN> nghe [1-35]                                  nghe lại từng mảnh của clip thô
  style.py <TÊN> xem 1.2,3.4  |  xem 0:4:0.1 [--rong 360] [--cot 6]
  style.py <TÊN> dung [--doan a-b] [--luong 2] [--chi-hinh]   chụp nhiều luồng, ghép, xuất, soát
  style.py <TÊN> ban3d [--nhap]                               Sa bàn: vẽ mô hình 3D còn thiếu (--nhap: cỡ 40%, ít mẫu)
  style.py <TÊN> giao [--het]
TÊN có dấu / là đường dẫn thư mục. style: sa-ban, cua-lua, may-chieu, thuoc-cuon, theu, vang"""
import os, pathlib, sys
MAY_BO = pathlib.Path(__file__).resolve().parent; KL = MAY_BO.parents[1] / 'kinh-long/may'
sys.path[:0] = [str(KL), str(MAY_BO)]
import dung as K   # tự chuyển sang .venv nếu python này chưa có numpy
import argparse, json, re, shutil, subprocess, time
import numpy as np
from chung import GOC, NICE as _N, Bai, bien_dich, cau_hinh, doc_tieng, gon, loi
import nhieu_luong as NL, tieng
NICE = 19
# tach: quãng mặc định cần tách người ("ca" = cả bài). quanh: số khung hai bên phải có thêm mặt nạ
STYLE = {'sa-ban': dict(tach=[]), 'cua-lua': dict(tach='ca'), 'may-chieu': dict(tach='ca'), 'thuoc-cuon': dict(tach='ca'), 'theu': dict(tach='ca'), 'vang': dict(tach='ca', quanh=4)}
LUONG = 2


def chay(*a, **k): return subprocess.run([*(['nice', '-n', str(NICE)] if _N else []), *map(str, a)], check=True, stdin=subprocess.DEVNULL, **k)


def quay(viec, *a):
    if viec != 'khuc': return chay('node', KL / 'quay.mjs', viec, *a)
    ks, ra, *o = a; o = dict(zip(o[::2], o[1::2])); NL.chup([int(k) for k in ks.split(',')], ra, o['--bai'], o['--tong'], int(o['--dai']), LUONG, nice=NICE)


def moi(dir, A):
    st = A.moc
    if st not in STYLE: loi(f'chọn style: {", ".join(STYLE)}')
    if (dir / 'video.json').exists(): loi(f'{dir} đã có video.json')
    if not A.clip: loi('cần --clip FILE')
    K.tao_bai(dir, A.clip, style=st, tach=STYLE[st]['tach'], canh_phu={}, **({'ban_3d': {'mo': {'tu': 0, 'den': 3}}} if st == 'sa-ban' else {})); shutil.copy(MAY_BO / f'mau/{st}.js', dir / 'canh.js')
    if st == 'sa-ban': shutil.copy(MAY_BO / 'mau/sa-ban_mo-hinh.py', dir / 'mo-hinh.py')
    print(f'đã tạo {dir}. Tiếp: style.py {A.ma} chuan-bi')


def noi(b): return [s['ra'] for s in json.loads((b.tam / 'cat.json').read_text())['doan']]


def chuan_canh(b, n):
    """Phần riêng của bộ style: nối thư viện vào _tam, cảnh phụ, độ lớn giọng, tách người. Chạy lại mỗi lần, chỉ làm phần còn thiếu."""
    st = b.c.get('style')
    if st not in STYLE: loi('video.json thiếu "style"')
    l = b.tam / 'style'
    if not l.is_symlink() or l.resolve() != MAY_BO: l.is_symlink() and l.unlink(); l.symlink_to(MAY_BO)
    C = b.tam / 'canh'; C.mkdir(exist_ok=True); D = {'_noi': noi(b)}
    for ten, q in (b.c.get('canh_phu') or {}).items():   # {"ten": {"file":..., "tu": giây, "dai": giây, "rong": px, "loc": "bộ lọc ffmpeg thêm"}}
        f = pathlib.Path(q['file']).expanduser(); f = f if f.is_absolute() else b.dir / f
        if not f.is_file(): loi(f'cảnh phụ "{ten}": không thấy {f}')
        o = C / ten; dau = json.dumps(q, sort_keys=True); s = o / 'dau.txt'
        if not (s.exists() and s.read_text() == dau):
            shutil.rmtree(o, ignore_errors=True); o.mkdir(); anh = f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.webp')
            chay('ffmpeg', '-v', 'error', '-y', *([] if anh else ['-ss', q.get('tu', 0), '-t', q.get('dai', 4)]), '-i', f, '-vf', ('' if anh else 'fps=30,') + f"scale={q.get('rong', 1280)}:-2:flags=lanczos" + (',' + q['loc'] if q.get('loc') else ''), *(['-frames:v', 1] if anh else []), '-q:v', 2, '-start_number', 0, o / '%04d.jpg'); s.write_text(dau)
        D[ten] = {'n': len(list(o.glob('*.jpg')))}
    x = doc_tieng(b.tam / 'giong.wav'); e = np.sqrt([np.mean(x[i * 1600:(i + 1) * 1600] ** 2) + 1e-12 for i in range(n)]); e = np.convolve(np.pad(e, 3, 'edge'), np.hanning(9)[1:-1] / np.hanning(9).sum(), 'valid'); D['_to'] = [round(float(v), 3) for v in np.clip(e / (np.percentile(e, 95) + 1e-9), 0, 1)]
    t = b.c.get('tach', STYLE[st]['tach']); g = lambda v: tieng.giay(b, v); T = [[0, n / 30]] if t == 'ca' else [[max(0, g(p)), min(n / 30, g(q))] for p, q in t]; D['_tach'] = T; D['_quanh'] = STYLE[st].get('quanh', 0)
    (C / 'canh.json').write_text(json.dumps(D, ensure_ascii=False)); tach(b, n, T, D['_quanh'])
    if st == 'sa-ban': ban3d(b, n, chi_kiem=True)


def tach(b, n, T, quanh):
    O = b.tam / 'tach'; O.mkdir(exist_ok=True); dau = (b.tam / 'mat-dau.txt').read_text() + json.dumps(b.c.get('siet', [.42, .92])); s = O / 'dau.txt'
    if not (s.exists() and s.read_text() == dau):
        for f in O.glob('*.png'): f.unlink()
        s.write_text(dau)
    can = sorted({f for p, q in T for f in range(max(0, int(p * 30) - quanh - 1), min(n, int(np.ceil(q * 30)) + quanh + 1))}); thieu = [f for f in can if not (O / f'{f:04d}.png').exists()]
    if not thieu: return
    may = bien_dich(MAY_BO / 'tach/tach.swift', 'tach-nguoi')
    if not may: loi('style này cần tách người khỏi nền bằng Apple Vision, chỉ chạy trên Mac có Command Line Tools (xcode-select --install)')
    N = set(noi(b)); L = []; truoc = None
    for f in thieu:
        if f in N or truoc != f - 1: L.append('#')
        L.append(str(b.tam / f'mat/{f:04d}.jpg')); truoc = f
    ds = b.tam / 'tach.txt'; ds.write_text('\n'.join(L) + '\n'); lo, hi = b.c.get('siet', [.42, .92]); t = time.time()
    r = json.loads(chay(may, ds, O, lo, hi, capture_output=True, text=True).stdout); r['giay_moi_khung'] = round((time.time() - t) / len(thieu), 3); (b.tam / 'tach.json').write_text(json.dumps(r)); print(f'  tách người {len(thieu)} khung: {r["giay_moi_khung"]} s/khung · điểm mép đổi giữa hai khung ở chỗ đứng yên {r["rung_tho_px"]} → {r["rung_loc_px"]} px', flush=True)
    thu = can[::max(1, len(can) // 8)][:8]; phu = [np.frombuffer(chay('ffmpeg', '-v', 'error', '-i', O / f'{f:04d}.png', '-vf', 'alphaextract,scale=54:96', '-f', 'rawvideo', '-pix_fmt', 'gray', '-', capture_output=True).stdout, np.uint8).mean() / 255 for f in thu]
    if np.median(phu) < .08: print(f'  CẢNH BÁO: gần như không tách được người (người chiếm {100 * np.median(phu):.0f}% khung). Người vẽ, người quá nhỏ hoặc trùng màu nền thì máy không nhận ra. Đổi clip, hoặc dùng kính lỏng, sa bàn là hai kiểu không cần tách')


def ban3d(b, n, chi_kiem=False, nhap=False):
    """Mỗi mô hình khai ở video.json "ban_3d": {"ten": {"tu": mốc, "den": mốc, "cao": 830}}. mo-hinh.py dựng cảnh; khung nào không có gì chuyển động thì dùng lại ảnh trước."""
    B3 = b.c.get('ban_3d') or {}; O = b.tam / '3d'; O.mkdir(exist_ok=True); f = O / '3d.json'; J = json.loads(f.read_text()) if f.exists() else {}
    W = json.loads((b.tam / 'moc-ra.json').read_text()); viec = {k: dict(q, tu=int(tieng.giay(b, q['tu']) * 30), den=int(np.ceil(tieng.giay(b, q['den']) * 30))) for k, q in B3.items()}
    if chi_kiem:
        thieu = [k for k, q in viec.items() if k not in J or J[k]['tu'] > q['tu'] or J[k]['tu'] + len(J[k]['khung']) < q['den']]
        if thieu: print(f'  CHƯA VẼ mô hình 3D: {", ".join(thieu)}. Chạy: style.py {b.ma} ban3d --nhap')
        return
    if any('lender' in l for l in NL.ban()): loi('đang có Blender khác chạy, đợi xong. Không chạy hai Blender cùng lúc')
    BL = cau_hinh('blender') or shutil.which('blender') or '/Applications/Blender.app/Contents/MacOS/Blender'
    if not pathlib.Path(BL).exists(): loi('Sa bàn cần Blender (blender.org). Cài ở chỗ khác thì ghi "blender" trong cau-hinh.json')
    if shutil.disk_usage(pathlib.Path.home()).free / 2 ** 30 < 8: loi('ổ dưới 8 GiB')
    v = b.tam / '3d-viec.json'; v.write_text(json.dumps(dict(viec=viec, moc=W, ra=str(O), may=str(MAY_BO / 'sa-ban'), pt=40 if nhap else 100, mau=16 if nhap else 40), ensure_ascii=False))
    p = chay(BL, '-b', '--factory-startup', '--python-exit-code', 3, '--python', MAY_BO / 'sa-ban/dung3d.py', '--', b.dir / 'mo-hinh.py', v, capture_output=True, text=True); print('\n'.join(l for l in p.stdout.splitlines() if l.startswith('BAN')))


goc_san_sang = K.san_sang
def san_sang(b, chat=False): n = goc_san_sang(b, chat); chuan_canh(b, n); return n
K.quay = quay; K.san_sang = san_sang

if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('ma'); p.add_argument('viec', choices=['moi', 'chuan-bi', 'nghe', 'xem', 'dung', 'ban3d', 'giao']); p.add_argument('moc', nargs='?')
    p.add_argument('--clip'); p.add_argument('--doan'); p.add_argument('--rong', type=int, default=360); p.add_argument('--cot', type=int); p.add_argument('--luong', type=int, default=LUONG); p.add_argument('--chi-hinh', action='store_true'); p.add_argument('--het', action='store_true'); p.add_argument('--nhap', action='store_true')
    A = p.parse_args(); LUONG = A.luong; dir = (pathlib.Path(A.ma) if '/' in A.ma else GOC / 'bai' / A.ma).resolve()
    try:
        if A.viec == 'moi': moi(dir, A)
        elif A.viec == 'chuan-bi': K.chuan_bi(dir, A)
        elif A.viec == 'nghe': import nghe_manh; nghe_manh.nghe(Bai(dir), A.moc)
        elif A.viec == 'ban3d': b = Bai(dir); ban3d(b, goc_san_sang(b), nhap=A.nhap)
        else: {'xem': K.xem, 'dung': K.dung, 'giao': K.giao}[A.viec](Bai(dir), A)
    except subprocess.CalledProcessError as e: loi(f'bước con hỏng (mã {e.returncode}): {" ".join(map(str, e.cmd))[:200]}\n{(e.stdout or "")[-1200:] if isinstance(e.stdout, str) else ""}')
