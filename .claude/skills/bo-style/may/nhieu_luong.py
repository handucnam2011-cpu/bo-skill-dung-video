"""Chụp khung nhiều luồng: mở N tiến trình quay.mjs của kinh-long, mỗi tiến trình một trình duyệt riêng, chia khúc xen kẽ (k mod N).
Máy kinh-long không đổi gì, nên dùng được cho cả bài kinh-long.
  nhieu_luong.py do <thư mục bài> <giây đầu> [--luong 1,2,3] [--dai 20] [--giay 4]    đo tốc độ và so từng khung giữa các cách chạy"""
import argparse, json, os, pathlib, re, shutil, subprocess, sys, tempfile, threading, time
KL = pathlib.Path(__file__).resolve().parents[2] / 'kinh-long/may'; QUAY = KL / 'quay.mjs'


def ban():
    """Việc nặng khác đang chạy: Blender vẽ nền (mở cửa sổ Blender thì không tính), hay một bản chụp khác."""
    r = subprocess.run(['ps', '-axo', 'command'], capture_output=True, text=True).stdout.splitlines()
    return [l[:90] for l in r if re.match(r'\S*[Bb]lender(\.app/Contents/MacOS/Blender)? .*(-b|--background)\b', l) or re.match(r'(node|nice)\S* .*quay\.mjs khuc', l) and str(os.getpid()) not in l]


class Canh(threading.Thread):
    """Nhìn mỗi giây xem Blender có chạy trong lúc đo không."""
    def __init__(self): super().__init__(daemon=True); self.dem = self.ban = 0; self.dung = False; self.start()
    def run(self):
        while not self.dung: self.dem += 1; self.ban += any('lender' in l for l in ban()); time.sleep(1)


def chup(ks, ra, bai, tong, dai=60, luong=2, them=(), nice=19):
    ks = list(ks); luong = max(1, min(luong, len(ks))); P = []
    for i in range(luong):
        P.append(subprocess.Popen([*(['nice', '-n', str(nice)] if shutil.which('nice') else []), 'node', str(QUAY), 'khuc', ','.join(map(str, ks[i::luong])), str(ra), '--bai', str(bai), '--tong', str(tong), '--dai', str(dai), *map(str, them)],
                                  stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True))
    ra_ = [p.communicate()[0] for p in P]; hong = [o for p, o in zip(P, ra_) if p.returncode]
    if hong: sys.exit('LỖI khi chụp:\n' + '\n'.join(hong)[-1500:])
    return ra_


def do(A):
    bai = pathlib.Path(A.bai).resolve(); n = json.loads((bai / '_tam/cat.json').read_text())['n']; k0 = int(A.dau * 30) // A.dai; ks = range(k0, k0 + int(A.giay * 30) // A.dai); K = {}; kq = []
    print('Máy rảnh' if not ban() else 'ĐO KHI MÁY BẬN: ' + ban()[0])
    for L in map(int, A.luong.split(',')):
        with tempfile.TemporaryDirectory() as d:
            c = Canh(); t = time.time(); chup(ks, d, bai, n, A.dai, L, ['--n', A.n]); s = time.time() - t; c.dung = True
            K[L] = [subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{d}/{k:04d}.mp4', '-f', 'framemd5', '-'], capture_output=True, text=True).stdout.splitlines()[-A.dai:] for k in ks]
            h = [[x.split(',')[-1] for x in v] for v in K[L]]; g = [[x.split(',')[-1] for x in v] for v in K[list(K)[0]]]; khac = sum(p != q for u, v in zip(h, g) for p, q in zip(u, v))
            kq.append(dict(luong=L, giay=round(s, 1), khung=len(ks) * A.dai, khac=khac, giay_co_blender=c.ban)); print(kq[-1], flush=True)
    return kq


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); p.add_argument('viec', choices=['do']); p.add_argument('bai'); p.add_argument('dau', type=float)
    p.add_argument('--luong', default='1,2,3'); p.add_argument('--dai', type=int, default=20); p.add_argument('--giay', type=float, default=4); p.add_argument('--n', type=int, default=16); do(p.parse_args())
