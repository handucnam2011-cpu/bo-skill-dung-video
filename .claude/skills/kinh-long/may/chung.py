"""Đường dẫn và cấu hình chung. Mọi thứ riêng của một bài nằm trong bai/<TÊN>/ (video.json, canh.js, moc-tu.json); đồ tạm ở bai/<TÊN>/_tam/.
Đường dẫn riêng của máy bạn ghi trong cau-hinh.json ở thư mục gốc của bộ (xem cai-dat/CAI_DAT.md)."""
import hashlib, json, os, pathlib, platform, shutil, subprocess, sys
MAY = pathlib.Path(__file__).resolve().parent; GOC = MAY.parents[3]
try: import numpy as np
except ImportError:   # chưa có numpy: thử python trong .venv của bộ
    _py = GOC / '.venv/bin/python'
    if _py.exists() and not os.environ.get('BO_SKILL_PY'): os.environ['BO_SKILL_PY'] = '1'; os.execv(str(_py), [str(_py)] + sys.argv)
    sys.exit(f'LỖI: thiếu numpy. Xem {GOC / "cai-dat/CAI_DAT.md"}, hoặc chạy: python3 cai-dat/kiem_tra.py')
MAC = platform.system() == 'Darwin'; SR = 48000; KHO_MAY = GOC / '_may'   # _may: các chương trình Swift đã biên dịch, xoá được
SFX_GOC = [GOC / 'am-thanh/tieng-dong']; NHAC_GOC = [GOC / 'am-thanh/nhac']
NICE = ['nice', '-n', '15'] if shutil.which('nice') else []


def loi(s): sys.exit('LỖI: ' + s)


def cau_hinh(k, mac_dinh=None):
    f = GOC / 'cau-hinh.json'; v = json.loads(f.read_text()).get(k) if f.exists() else None
    return os.path.expanduser(v) if isinstance(v, str) and v else mac_dinh


def mo_hinh_nghe(): return cau_hinh('mo_hinh_nghe', 'mlx-community/whisper-large-v3-turbo')   # lần đầu mlx-whisper tự tải, khoảng 1,6 GB


def nghe_may(x, **k):
    try: import mlx_whisper
    except ImportError: loi('thiếu mlx-whisper (chỉ chạy trên Mac chip Apple). Xem cai-dat/CAI_DAT.md')
    return mlx_whisper.transcribe(x, path_or_hf_repo=mo_hinh_nghe(), language=cau_hinh('ngon_ngu', 'vi'), **k)


def tron(a, b):
    for k, v in b.items(): a[k] = tron(a[k], v) if isinstance(v, dict) and isinstance(a.get(k), dict) and k != 'bu_lech' else v
    return a


class Bai:
    def __init__(self, dir):
        self.dir = pathlib.Path(dir).resolve(); self.ma = self.dir.name; self.tam = self.dir / '_tam'; self.f = self.dir / 'video.json'
        if not self.f.exists(): loi(f'chưa có {self.f}. Bài mới: dung.py {self.ma} chuan-bi --clip FILE')
        self.c = tron(json.loads((MAY / 'mau/video.json').read_text()), json.loads(self.f.read_text())); self.tam.mkdir(exist_ok=True)
        self.ten = self.c.get('ten') or self.ma

    def ghi_cfg(self, **k):   # chỉ thêm khoá máy vừa tính, giữ nguyên phần người dựng đã viết
        d = json.loads(self.f.read_text()); tron(d, k); tron(self.c, k); self.f.write_text(gon(d) + '\n')

    @property
    def hinh_goc(self): return self.tam / 'k1/cfr30.mov'

    @property
    def giong_loc(self): return self.tam / 'giong_loc.wav'

    def dau_cat(self): return hashlib.md5(json.dumps(self.c['doan']).encode()).hexdigest()[:12]


def gon(o, sau=0):
    """JSON dễ đọc: mảng ngắn nằm trên một dòng."""
    s = json.dumps(o, ensure_ascii=False)
    if len(s) < 150 and sau: return s
    i = ' ' * (sau + 1)
    if isinstance(o, dict): return '{\n' + ',\n'.join(f'{i}{json.dumps(k, ensure_ascii=False)}: {gon(v, sau + 1)}' for k, v in o.items()) + '\n' + ' ' * sau + '}'
    if isinstance(o, list): return '[\n' + ',\n'.join(i + gon(v, sau + 1) for v in o) + '\n' + ' ' * sau + ']'
    return s


def doc_tieng(p, kenh=1):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-ac', str(kenh), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True, stdin=subprocess.DEVNULL).stdout
    x = np.frombuffer(b, np.float32).copy(); return x if kenh == 1 else x.reshape(-1, kenh)


def tim(ten, goc):
    """Tên file trong am-thanh/, ví dụ 'cham.mp3', hoặc đường dẫn đầy đủ. Không thấy thì báo và trả None: bài vẫn dựng được, chỉ thiếu tiếng đó."""
    p = pathlib.Path(ten).expanduser()
    for q in [p] if p.is_absolute() else [g / x for g in goc for x in (ten, ten + '.mp3', ten + '.wav')]:
        if q.is_file(): return q
    print(f'  CẢNH BÁO: không thấy file tiếng "{ten}" trong {[str(g) for g in goc]}, bỏ qua')


def bien_dich(nguon, ten):
    """Biên dịch một chương trình Swift nhỏ vào _may/. Trả None nếu máy không có Swift."""
    ra = KHO_MAY / ten
    if ra.exists() and ra.stat().st_mtime >= nguon.stat().st_mtime: return ra
    if not (MAC and shutil.which('swiftc')): return None
    KHO_MAY.mkdir(exist_ok=True); r = subprocess.run(['swiftc', '-O', str(nguon), '-o', str(ra)], capture_output=True, text=True)
    if r.returncode: print(f'  CẢNH BÁO: không biên dịch được {nguon.name}. Thử: xcode-select --install\n' + r.stderr[-500:]); return None
    return ra


def do_mat(ds):
    """Dò mặt bằng Apple Vision: {tên file: (mũi x, mũi y, bề rộng mặt, đáy cằm)} theo px của ảnh 1080×1920. Không có Swift thì trả {}."""
    may = bien_dich(MAY / 'mat.swift', 'do-mat'); ra = {}
    if not may: return ra
    for i in range(0, len(ds), 100):
        for l in subprocess.run([str(may)] + [str(x) for x in ds[i:i + 100]], capture_output=True, text=True).stdout.splitlines():
            o = json.loads(l); m = max(o['mat'], key=lambda z: z['w'] * z['h'], default=None)
            if m and 'mui' in m: u = m['mui']; ra[pathlib.Path(o['f']).name] = ((u[0] + u[2]) * 540, (u[1] + u[3]) * 960, m['w'] * 1080, (m['y'] + m['h']) * 1920)
    return ra
