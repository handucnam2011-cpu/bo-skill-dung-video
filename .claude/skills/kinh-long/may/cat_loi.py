"""Cắt lời theo video.json "doan": [[tiếng bắt đầu, tiếng kết thúc, lặng thêm, {"het": giây, "tat": giây}], ...] theo giây của clip chuẩn hoá.
Hình cắt đúng khung 1/30, tiếng cắt mịn hơn bên trong. "het"/"tat": cho riêng một đoạn dừng tiếng ở giây khác và tắt dần dài hơn, số khung hình không đổi;
dùng khi đuôi chữ bị cụt (tiếng chồng sang đầu đoạn sau) hoặc còn dính nửa chữ kế tiếp."""
import json, wave
from chung import *


def cat(b):
    a = doc_tieng(b.giong_loc); ds = b.c['doan']; khung = []; doan = []; n = 0
    g = np.zeros(int((sum(d[1] - d[0] + (d[2] if len(d) > 2 else 0) for d in ds) + 3) * SR), np.float32)
    for d in ds:
        a0, a1 = d[0], d[1]; them = d[2] if len(d) > 2 else 0; rieng = d[3] if len(d) > 3 else {}
        f0 = int(np.floor(a0 * 30 + 1e-6)); L = max(int(np.round((a1 + them) * 30)) - f0, int(np.ceil(a1 * 30 - .35)) - f0)
        i0 = int(a0 * SR); x = a[i0:int(rieng.get('het', a1) * SR)].copy(); kr = int(rieng.get('tat', .020) * SR)
        if len(x) < kr + 480: loi(f'đoạn {d} quá ngắn hoặc nằm ngoài clip ({len(a) / SR:.1f} s)')
        x[:480] *= np.linspace(0, 1, 480); x[-kr:] *= np.linspace(1, 0, kr) ** .7
        o = i0 - f0 * 1600 + n * 1600; x = x if rieng else x[:(n + L) * 1600 - o]; g[o:o + len(x)] += x
        khung += range(f0, f0 + L); doan.append(dict(ra=n, src=f0, L=L)); n += L
    g = g[:n * 1600]
    with wave.open(str(b.tam / 'giong.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(g, -1, 1) * 32767).astype('<i2').tobytes())
    (b.tam / 'cat.json').write_text(json.dumps(dict(n=n, khung=khung, doan=doan))); return n


def nhan_chu(b):
    """Mốc từng từ của bản cắt → moc-tu.json. File này được sửa tay (thêm chữ máy bỏ sót), nên chỉ nghe lại khi danh sách cắt đổi, và bản cũ được giữ."""
    f = b.dir / 'moc-tu.json'
    if f.exists():
        d = json.loads(f.read_text())
        if d.get('cat') == b.dau_cat(): return len(d['tu']), False
        f.replace(b.dir / 'moc-tu.cu.json')
    r = nghe_may(str(b.tam / 'giong.wav'), word_timestamps=True)
    W = [[round(float(x['start']), 2), round(float(x['end']), 2), x['word'].strip()] for s in r['segments'] for x in s['words'] if x['word'].strip()]
    f.write_text('{"cat": "%s", "tu": [\n' % b.dau_cat() + ',\n'.join(json.dumps(w, ensure_ascii=False) for w in W) + '\n]}\n'); return len(W), True
