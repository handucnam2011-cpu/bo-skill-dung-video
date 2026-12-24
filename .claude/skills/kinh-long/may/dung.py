#!/usr/bin/env python3
"""Dựng video người nói kiểu kính lỏng. TÊN là tên thư mục trong bai/ (có dấu / thì hiểu là đường dẫn thư mục).
  dung.py <TÊN> chuan-bi [--clip FILE] [--doan a-b]        chuẩn hoá, cắt lời, mốc từng từ, so chữ, khung mặt. Bài mới thì tạo video.json và canh.js mẫu
                                                           --doan: chỉ lấy lời từ giây a tới b của bản cắt gợi ý
  dung.py <TÊN> nghe [1-35,71-101]                         nghe lại từng mảnh giữa hai quãng nghỉ (giây clip gốc), để lập bản cắt
  dung.py <TÊN> xem 5.3,8.8,12.0 [--rong 360] [--cot 6]    ảnh ghép các mốc → _tam/xem.jpg. Dải: 2:5:0.1 = từ 2 tới 5 s, bước 0,1 s
  dung.py <TÊN> dung [--doan a-b] [--chi-hinh] [--luong 3] trộn tiếng, chụp, ghép, xuất 1080p, _720p, _bang-khung, soát kỹ thuật
  dung.py <TÊN> giao [--het]                               bài đã xong: xoá clip chuẩn hoá trong _tam (--het: xoá cả _tam)
  dung.py bang-ke                                          vẽ lại ảnh bảng kê thư viện → tham-khao/bang-ke-vat.jpg"""
import os, sys
import argparse, json, pathlib, shutil, subprocess, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from chung import *
import cat_loi, chu, chuan_hoa, so_chu, soat, tieng, trich_mat
KHUC = 60   # số khung một khúc; chụp lại theo khúc nên --doan không phải nén lại phần khác
SO = []


def buoc(ten, f):
    t = time.time(); print(f'[{ten}]', flush=True); r = f(); SO.append((ten, time.time() - t)); print(f'  {SO[-1][1]:.1f} s' + (f' · {r}' if r is not None else ''), flush=True); return r


def quay(*a): subprocess.run([*NICE, 'node', str(MAY / 'quay.mjs'), *map(str, a)], check=True, stdin=subprocess.DEVNULL)


def chup_khuc(ks, H, b, n, L):
    """Chụp nhiều luồng, khúc chia xen kẽ. Đo trên M1 16 GB, 12 s video: 1/2/3/4 luồng = 113/68/54/55 s. Blender đang chạy thì mặc định 2."""
    if not L: L = 2 if subprocess.run(['pgrep', '-f', 'Blender.app.* -b'], capture_output=True).returncode == 0 else 3
    P = [subprocess.Popen([*NICE, 'node', str(MAY / 'quay.mjs'), 'khuc', ','.join(map(str, ks[i::L])), str(H), '--bai', str(b.dir), '--tong', str(n), '--dai', str(KHUC)], stdin=subprocess.DEVNULL) for i in range(min(L, len(ks)))]
    if any([p.wait() for p in P]): loi('một luồng chụp hỏng, xem dòng báo ngay phía trên')
    return f'{len(P)} luồng'


def khoang(s):
    try: a, b = map(float, s.split('-')); assert b > a; return a, b
    except (ValueError, AssertionError): loi(f'--doan "{s}" phải có dạng 2.9-6.1')


def tao_bai(dir, clip, **them):
    """Thư mục bài mới: video.json, .gitignore. Clip gốc chỉ được đọc, không bị sửa."""
    dir.mkdir(parents=True, exist_ok=True); d = {**them, **json.loads((MAY / 'mau/video.json').read_text()), **them}
    d['clip'] = str(pathlib.Path(clip).expanduser().resolve()); (dir / 'video.json').write_text(gon(d) + '\n')
    g = dir / '.gitignore'; g.exists() or g.write_text('_tam/\n*.mp4\n*.mov\n*.wav\n*.jpg\n*.png\n')


def chuan_bi(dir, A):
    if not (dir / 'video.json').exists():
        if not A.clip: loi('bài mới cần --clip FILE')
        tao_bai(dir, A.clip)
        if not (dir / 'canh.js').exists(): shutil.copy(MAY / 'mau/canh.js', dir / 'canh.js')
    b = Bai(dir)
    if not (b.giong_loc.exists() and b.hinh_goc.exists()): buoc('chuẩn hoá, lọc giọng', lambda: chuan_hoa.chuan_hoa(b))
    if not b.c['doan']:
        ds = buoc('gợi ý cắt', lambda: chuan_hoa.goi_y(b)) if not A.doan else chuan_hoa.goi_y(b)
        if A.doan:
            x, y = khoang(A.doan); v = 0; r = []
            for p, q in ds:
                s, e = max(p, p + x - v), min(q, p + y - v); v += q - p
                if e - s > .2: r.append([round(s, 3), round(e, 3)])
            ds = r
        if not ds: loi('không có đoạn lời nào trong khoảng đã chọn')
        b.ghi_cfg(doan=ds)
        if not A.doan:
            print(f'\n"doan" trong video.json mới là GỢI Ý, chỉ bỏ quãng lặng, còn câu nói dở và nói lại. Đọc: dung.py {b.ma} nghe  ·  sửa "doan"  ·  rồi chạy lại: dung.py {b.ma} chuan-bi'); return
    n = buoc('cắt lời', lambda: cat_loi.cat(b)); buoc('nhận chữ bản cắt', lambda: '%d từ%s' % ((r := cat_loi.nhan_chu(b))[0], ', nghe mới' if r[1] else ', giữ moc-tu.json'))
    lech = buoc('so chữ', lambda: so_chu.so(b)); buoc('phụ đề', lambda: f'{chu.lam(b, n, not lech)} dòng'); buoc('khung mặt', lambda: f'{trich_mat.trich(b)} khung')
    print(f'\nBản cắt {n / 30:.1f} s. ' + (f'CÒN {lech} CHỖ LỆCH CHỮ (in ở trên): xử lý rồi chạy lại chuan-bi, `dung` không chạy khi còn lệch.' if lech else 'Chữ khớp hoặc đã xem. Sửa "dong" trong video.json rồi vẽ canh.js.'))


def san_sang(b, chat=False):
    """Làm lại các bước nhẹ mỗi lần, để sửa video.json là thấy ngay."""
    if not (b.tam / 'cat.json').exists(): loi(f'chưa chuẩn bị: dung.py {b.ma} chuan-bi')
    n = cat_loi.cat(b); d = json.loads((b.dir / 'moc-tu.json').read_text())
    if d.get('cat') != b.dau_cat(): loi('"doan" đã đổi sau lần chuẩn bị, chạy lại chuan-bi')
    lech = so_chu.so(b, im=not chat)
    if lech and chat: loi(f'còn {lech} chỗ lệch chữ chưa xử lý, chưa dựng')
    if lech: print(f'  còn {lech} chỗ lệch chữ, xem bằng: dung.py {b.ma} chuan-bi')
    chu.lam(b, n, not lech)
    if chat and b.tu_som: loi(f'{len(b.tu_som)} dòng có từ cuối tắt quá sớm (in ở trên), chưa dựng')
    trich_mat.trich(b); return n


def nhac_vai(b):
    """Một người (số trong nguoi.js) vẽ ở nhiều nhóm hình thì nhắc: phải cùng một vai, không thì đổi người."""
    import re
    f = b.dir / 'canh.js'; o = {}; ham = None
    if not f.exists(): return
    for d in f.read_text().splitlines():
        ham = (re.match(r'function (\w+)\(', d) or [None, ham])[1]
        for i in re.findall(r'theNguoi\([\w.]+,\s*t,\s*(\d+)\s*,', d): o.setdefault(int(i), []).append(ham)
    t = [f'người {i} ở {", ".join(dict.fromkeys(v))}' for i, v in sorted(o.items()) if len(set(v)) > 1]
    if t: print('  NHẮC VAI (cùng một người phải cùng một vai): ' + ' · '.join(t))


def xem(b, A):
    if not A.moc: loi('cần mốc giây, ví dụ: xem 5.3,8.8')
    n = san_sang(b); ts = []
    for m in A.moc.split(','):
        p = [float(x) for x in m.split(':')]
        ts += [p[0]] if len(p) == 1 else list(np.arange(p[0], p[1] + 1e-6, p[2] if len(p) > 2 else .1))
    if max(ts) >= n / 30: loi(f'video chỉ dài {n / 30:.2f} s')
    ra = b.tam / 'xem.jpg'; quay('khung', ','.join(f'{t:.3f}' for t in ts), ra, '--bai', b.dir, '--rong', A.rong, '--cot', A.cot or min(6, len(ts)), '--n', 16); print(ra)


def dung(b, A):
    if (t := shutil.disk_usage(pathlib.Path.home()).free / 2 ** 30) < 8: loi(f'ổ còn {t:.0f} GiB, cần ≥ 8')
    n = san_sang(b, True); nhac_vai(b); H = b.tam / 'hinh'; H.mkdir(exist_ok=True); so = -(-n // KHUC); f = H / 'so-khung.txt'; dau = f'{n} {b.dau_cat()}'
    if not (f.exists() and f.read_text() == dau):
        for x in H.glob('*.mp4'): x.unlink()
        f.write_text(dau)
    if A.doan: lai = {k for d_ in A.doan.split(',') for x, y in [khoang(d_)] for k in range(int(x * 30) // KHUC, min(so - 1, int(np.ceil(y * 30) - 1) // KHUC) + 1)}
    else: lai = set(range(so))
    lai |= {k for k in range(so) if not (H / f'{k:04d}.mp4').exists()}; ks = sorted(lai)
    if not A.chi_hinh: buoc('trộn tiếng', lambda: tieng.tron_tieng(b, n))
    buoc(f'chụp {len(ks)}/{so} khúc', lambda: chup_khuc(ks, H, b, n, A.luong))
    if A.chi_hinh: return
    buoc('ghép và xuất', lambda: ghep(b, n, so)); loi_ = soat.soat(str(b.dir / f'{b.ten}.mp4')) | soat.soat(str(b.dir / f'{b.ten}_720p.mp4'), True)
    print('\n' + ' · '.join(f'{t} {s:.0f} s' for t, s in SO) + f' · tổng {sum(s for _, s in SO):.0f} s cho {n / 30:.1f} s video')
    if loi_: sys.exit('Máy soát còn LỖI, sửa rồi dựng lại')


def ghep(b, n, so):
    H = b.tam / 'hinh'; ds = H / 'ds.txt'; ds.write_text(''.join(f"file '{k:04d}.mp4'\n" for k in range(so))); o = b.dir / b.ten; ff = [*NICE, 'ffmpeg', '-v', 'error', '-y']
    ch = lambda *a: subprocess.run([*ff, *map(str, a)], check=True, stdin=subprocess.DEVNULL)
    ch('-f', 'concat', '-i', ds, '-i', b.tam / 'tron.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-t', f'{n / 30:.6f}', '-movflags', '+faststart', f'{o}.mp4')
    ch('-i', f'{o}.mp4', '-vf', 'scale=720:1280:flags=lanczos', '-c:v', 'libx264', '-threads', 6, '-preset', 'slow', '-crf', 19, '-maxrate', f'{(mr := min(6500, int(26.5e6 * 8 / (n / 30) / 1000) - 270))}k', '-bufsize', f'{min(13000, mr * 2)}k', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'copy', '-movflags', '+faststart', f'{o}_720p.mp4')
    ch('-i', f'{o}.mp4', '-vf', f'fps=2,scale=216:-1:flags=area,tile=12x{-(-n // 180)}:padding=4:color=0x334455', '-frames:v', 1, '-update', 1, '-q:v', 3, f'{o}_bang-khung.jpg')
    co = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f'{o}.mp4'], capture_output=True, text=True).stdout.strip().strip(',')
    if int(co) != n: loi(f'ghép ra {co} khung, cần {n}')
    return f'{o}.mp4 · {n} khung'


def giao(b, A):
    """Bài đã xong: bỏ clip chuẩn hoá (vài trăm MB), chạy lại chuan-bi thì máy tự làm lại. --het: bỏ cả _tam."""
    p = b.tam if A.het else b.tam / 'k1'; mb = sum(f.stat().st_size for f in p.rglob('*') if f.is_file()) / 1e6; shutil.rmtree(p, ignore_errors=True); print(f'đã xoá {p}, {mb:.0f} MB')


def bang_ke():
    import tempfile
    with tempfile.TemporaryDirectory() as d:
        (pathlib.Path(d) / '_tam').mkdir(); ra = MAY.parent / 'tham-khao/bang-ke-vat.jpg'
        quay('khung', 'trang', ra, '--bai', d, '--canh', MAY / 'bang-ke/canh.js', '--rong', 700, '--n', 3); print(ra)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('ma'); p.add_argument('viec', nargs='?', choices=['chuan-bi', 'xem', 'dung', 'giao', 'nghe']); p.add_argument('moc', nargs='?')
    p.add_argument('--clip'); p.add_argument('--doan'); p.add_argument('--rong', type=int, default=360); p.add_argument('--cot', type=int); p.add_argument('--chi-hinh', action='store_true'); p.add_argument('--het', action='store_true'); p.add_argument('--luong', type=int, default=0)
    A = p.parse_args()
    if A.ma == 'bang-ke': bang_ke(); sys.exit()
    if not A.viec: p.error('thiếu việc: chuan-bi, nghe, xem, dung hoặc giao')
    dir = (pathlib.Path(A.ma) if '/' in A.ma else GOC / 'bai' / A.ma).resolve()
    try:
        if A.viec == 'chuan-bi': chuan_bi(dir, A)
        elif A.viec == 'nghe': import nghe_manh; nghe_manh.nghe(Bai(dir), A.moc)
        else: {'xem': xem, 'dung': dung, 'giao': giao}[A.viec](Bai(dir), A)
    except subprocess.CalledProcessError as e: loi(f'bước con hỏng (mã {e.returncode}), xem dòng báo ngay phía trên: {" ".join(map(str, e.cmd))[:160]}')
