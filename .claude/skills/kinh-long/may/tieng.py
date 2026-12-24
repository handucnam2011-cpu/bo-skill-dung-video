"""Trộn tiếng → _tam/tron.wav. Giọng là lớp gốc; nhạc thấp hơn giọng; tiếng động tự đo để nổi trên nền đúng mức `muc`, ĐỈNH của tiếng đặt trùng mốc."""
import json, re
from chung import *
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)


def nen(x, w=2400): m = x.mean(1); return np.percentile([db(m[i:i + w]) for i in range(0, len(m) - w, w)], 60)


def muc_nhac(x, buoc=480):
    m = x.mean(1); n = len(m) // buoc; return 10 * np.log10((m[:n * buoc].reshape(n, buoc) ** 2).mean(1) + 1e-12)


def noi_vong(q, N, x=1.5):
    """Nhạc ngắn hơn bài: cắt TRƯỚC đoạn file tự tắt dần, nối lại từ đầu thân bài, chồng mờ x giây, chọn điểm nối cho hai đầu trùng phách."""
    e = muc_nhac(q); tron_ = np.convolve(e, np.ones(100) / 100, 'same'); med = np.percentile(e, 60); du = np.where(tron_ >= med - 3)[0]
    a, z = int(du[0]), int(du[-1])   # mốc 10 ms: thân bài bắt đầu và hết to
    if z * 480 >= N: return q[:N], None
    nhip = np.maximum(np.diff(e, prepend=e[0]), 0); X = int(x * 100); W = 400
    if z - a < 2 * W: return np.tile(q, (N // len(q) + 1, 1))[:N], 'đoạn nhạc quá ngắn để nối đúng phách, đang lặp thẳng'
    m = nhip[a:a + W]; diem = lambda c: float(np.dot(nhip[c - X:c - X + W], m) / (np.linalg.norm(nhip[c - X:c - X + W]) * np.linalg.norm(m) + 1e-9))
    c = max(range(max(a + 2 * W, z - 400), z + 1), key=diem)
    s, c_, X = a * 480, c * 480, X * 480; r = np.linspace(0, np.pi / 2, X)[:, None]; ra = q[:c_].copy(); noi = []
    while len(ra) < N:
        noi.append((len(ra) - X) / SR); ra[-X:] = ra[-X:] * np.cos(r) + q[s:s + X] * np.sin(r); ra = np.concatenate([ra, q[s + X:c_]])
    return ra[:N], f'nhạc ngắn hơn bài: đã nối vòng ở {", ".join(f"{t:.1f}" for t in noi)} s (chồng {x} s, bỏ đoạn file tự tắt dần sau {c / 100:.1f} s)'


def soat_nhac(q, ha):
    """Đo nhạc trước khi trộn: giây nào tụt hơn 8 dB so với mức giữa bài thì báo."""
    e = 10 ** (muc_nhac(q, SR) / 10); med = np.median(10 * np.log10(e)); e = 10 * np.log10((e[:-1] + e[1:]) / 2)   # cửa 2 s: một nhịp ngắt của bài nhạc không tính
    tut = [i for i in range(1, len(e) - 2) if e[i] < med - 8 and not any(a - 1 <= i <= b for a, b, _ in ha)]
    if tut: print(f'  CẢNH BÁO: nhạc tụt mức giữa bài ở giây {", ".join(map(str, tut[:12]))} (thấp hơn mức chung hơn 8 dB)')


def soat_sfx(ts, dai):
    """Luật 10–15 tiếng mỗi phút, không trống quá 15 s."""
    if dai < 20: return
    if not ts: print('  NHẮC: bài chưa có tiếng động nào (ô "sfx"), vẫn dựng được'); return
    moi_phut = len(ts) * 60 / dai; m = [0] + sorted(ts) + [dai]; a, b = max(zip(m, m[1:]), key=lambda p: p[1] - p[0])
    if moi_phut < 10: print(f'  CẢNH BÁO: tiếng động thưa, {len(ts)} điểm trong {dai:.0f} s = {moi_phut:.1f}/phút, luật là 10–15')
    if b - a > 15: print(f'  CẢNH BÁO: không có tiếng động từ {a:.1f} tới {b:.1f} s ({b - a:.0f} s), tối đa 15 s')


def giay(b, t):
    """Mốc bằng số giây hoặc '@cụm từ+0.05' (lần thứ hai: '@cụm từ#2')."""
    if not isinstance(t, str): return float(t)
    m = re.fullmatch(r'@(.+?)(?:#(\d+))?([+-][\d.]+)?', t); c = m[1].lower().split(); W = json.loads((b.tam / 'moc-ra.json').read_text()); k = int(m[2] or 1)
    for i in range(len(W) - len(c) + 1):
        if [w[2].lower().strip('.,?!') for w in W[i:i + len(c)]] == c:
            k -= 1
            if not k: return W[i][0] + float(m[3] or 0)
    loi(f'SFX: "{t}" không có trong lời')


def tron_tieng(b, n):
    N = n * 1600; dai = n / 30; g = doc_tieng(b.tam / 'giong.wav', 2); g = np.pad(g, ((0, max(0, N - len(g))), (0, 0)))[:N]
    m = np.abs(g.mean(1)); k = np.exp(-1 / (SR * .012)); k2 = np.exp(-1 / (SR * .16)); e = np.zeros(N); s = 0.   # nén giọng nhẹ để đều câu
    for i in range(N): c = k if m[i] > s else k2; s = c * s + (1 - c) * m[i]; e[i] = s
    th = 10 ** (-19 / 20); g *= np.where(e > th, (np.maximum(e, 1e-9) / th) ** (-.35), 1.)[:, None]; x = g.copy(); Q = b.c['nhac']; nh = np.zeros_like(g)
    if Q.get('file') and (fn := tim(Q['file'], NHAC_GOC)):
        q, bao = noi_vong(doc_tieng(fn, 2)[int(Q['tu'] * SR):], N); q = q.copy(); bao and print('  ' + bao); soat_nhac(q, Q['ha']); q *= 10 ** ((nen(g) - Q['thap_hon'] - nen(q)) / 20)
        du = np.convolve(np.clip(e / th, 0, 1), np.ones(4800) / 4800, 'same'); q *= (10 ** (-1 * du / 20))[:, None]   # né giọng thêm 1 dB
        f = int(.4 * SR); q[:f] *= np.linspace(.3, 1, f)[:, None]; f = int(.9 * SR); q[-f:] *= (np.linspace(1, 0, f) ** 1.5)[:, None]
        for t0, t1, d in Q['ha']: q *= (10 ** (-d * np.interp(np.arange(N) / SR, [t0, t0 + .25, t1 - .25, t1], [0, 1, 1, 0]) / 20))[:, None]
        nh = q; x = g + q
    V = nen(x); dem = {}; sfx = np.zeros_like(x)
    if len(b.c['sfx']) > max(2, 15 * dai / 60 + 1): print(f'  CẢNH BÁO: {len(b.c["sfx"])} tiếng động trong {dai:.0f} s, luật là không quá 15 mỗi phút')
    soat_sfx([giay(b, z['t']) for z in b.c['sfx']], dai)
    for z in b.c['sfx']:
        t = giay(b, z['t']); p = tim(z['file'], SFX_GOC)
        if not p: continue
        d = z.get('dai', .7); dem[p] = dem.get(p, 0) + 1
        if dem[p] > 2: loi(f'{p.name} dùng quá 2 lần')
        y = doc_tieng(p, 2); mm = y.mean(1); w = 480; q = np.array([db(mm[i:i + w]) for i in range(0, max(1, len(mm) - w), w)]); dinh = int(q.argmax()) * w
        a = max(0, dinh - int(min(d * .6, .5) * SR)); y = y[a:a + int(d * SR)].copy(); dinh -= a; fo = min(len(y) // 3, int(.12 * SR)); y[-fo:] *= np.linspace(1, 0, fo)[:, None]; y[:96] *= np.linspace(0, 1, 96)[:, None]
        mm = y.mean(1); top = max(db(mm[i:i + 2400]) for i in range(0, max(1, len(mm) - 2400), 480)); y *= 10 ** ((V + z.get('muc', -4) - top) / 20); y *= min(1, .7 / np.abs(y).max())
        i0 = int(t * SR) - dinh; y = y[max(0, -i0):]; i0 = max(0, i0); L = min(len(y), N - i0)
        if L <= 0: loi(f'SFX {z["t"]} nằm ngoài video')
        sfx[i0:i0 + L] += y[:L]; print(f'  {t:6.2f} s  {p.name:32s} {z.get("vi", "")}')
    tho = b.tam / 'tho.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', str(tho)], input=(x + sfx).astype(np.float32).tobytes(), check=True)
    do = lambda p: subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(p), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True, stdin=subprocess.DEVNULL).stderr
    I = float(re.findall(r'I:\s+([-\d.]+) LUFS', do(tho))[-1]); gain = -14 - I
    for _ in range(3):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tho), '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=4:release=60:level=0:latency=1,aresample=48000', '-c:a', 'pcm_s24le', str(b.tam / 'tron.wav')], check=True, stdin=subprocess.DEVNULL)
        o = do(b.tam / 'tron.wav'); I = float(re.findall(r'I:\s+([-\d.]+) LUFS', o)[-1]); gain += -14 - I
    tho.unlink(); dinh_ = re.findall(r'Peak:\s+([-\d.]+)', o)[-1]; print(f'  giọng {nen(g):.1f} dB, ' + (f'nhạc {nen(nh):.1f} dB' if nh.any() else 'không nhạc') + f', {I} LUFS, đỉnh {dinh_} dBTP')
