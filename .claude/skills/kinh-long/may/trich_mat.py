"""Trích từng khung mặt theo _tam/cat.json, canh khung mặt và bù lệch đầu ở chỗ nối bằng Apple Vision."""
import json, shutil
from chung import *


def trich(b):
    c = b.c['mat']; V = b.hinh_goc; d = json.loads((b.tam / 'cat.json').read_text()); M = b.tam / 'mat'; dau = json.dumps([b.dau_cat(), c['sang'], c['net']]); f = b.tam / 'mat-dau.txt'
    if not (f.exists() and f.read_text() == dau and len(list(M.glob('*.jpg'))) >= d['n']):
        if not V.exists(): loi('không còn clip chuẩn hoá cfr30.mov, chạy chuan-bi')
        shutil.rmtree(M, ignore_errors=True); M.mkdir()
        for s in d['doan']:
            ss = max(0, s['src'] / 30 - 2); off = s['src'] - round(ss * 30)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-threads', '2', '-ss', f'{ss:.5f}', '-i', str(V), '-vf', f"trim=start_frame={off}:end_frame={off + s['L']},setpts=PTS-STARTPTS,lutyuv=y='val*{c['sang']}',unsharp={c['net']}", '-frames:v', str(s['L']), '-q:v', '2', '-start_number', str(s['ra']), str(M / '%04d.jpg')], check=True, stdin=subprocess.DEVNULL)
        co = len(list(M.glob('*.jpg')))
        if co != d['n']: loi(f'trích được {co}/{d["n"]} khung mặt')
        f.write_text(dau)
    ten = lambda k: f'{k:04d}.jpg'; noi = [s['ra'] for s in d['doan'][1:]]
    if c['khung'] == 'tu-dong':
        m = list(do_mat([M / ten(k) for k in range(0, d['n'], 30)]).values())
        if not m: print('  CẢNH BÁO: không dò thấy mặt, tạm lấy tâm (540, 640). Sửa tay mat.tam [x, y] trong video.json cho đúng mũi người nói')
        x, y = np.median(m, 0)[:2] if m else (517, 674); b.ghi_cfg(mat={'khung': [int(min(61, max(0, x - 516))), int(min(799, max(0, y - 522))), 1019, 1121], 'tam': [int(x + 23), int(y - 34)]})
    if c['bu_lech'] == 'tu-dong' or c.get('lech_cua') not in (None, b.dau_cat()):   # "doan" đổi thì số máy tự đo cũ sai chỗ: đo lại
        z = do_mat([M / ten(k) for q in noi for k in (q - 1, q)]); L = {}
        for q in noi:
            if ten(q) in z and ten(q - 1) in z: v = [int(round(z[ten(q)][i] - z[ten(q - 1)][i])) for i in (0, 1)]; L[str(q)] = [max(-100, min(100, w)) for w in v]
        b.ghi_cfg(mat={'bu_lech': L, 'lech_cua': b.dau_cat()})
    (b.tam / 'video-ra.json').write_text(json.dumps(dict(dai=d['n'] / 30, n=d['n'], lech=b.c['mat']['bu_lech'], mat=dict(khung=b.c['mat']['khung'], tam=b.c['mat']['tam'])))); return d['n']
