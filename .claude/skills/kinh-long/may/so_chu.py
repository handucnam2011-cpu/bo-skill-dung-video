"""So chữ: moc-tu.json (phụ đề sẽ theo) với một lần nghe khác: từng lát 5,5 giây chồng mép 1,5 giây trên đúng bản cắt, để bắt từ máy bỏ sót mà không báo.
Mỗi chỗ lệch có một khoá. Xử lý xong là khi đã sửa moc-tu.json cho hết lệch, hoặc chép khoá vào "chu_da_xem" của video.json."""
import difflib, hashlib, json, re, unicodedata
from chung import *
DAI, BUOC = 5.5, 4.0
THANH = '\u0300\u0301\u0303\u0309\u0323'


def chuan(s):
    """Bỏ dấu câu, hoa thường; đưa dấu thanh về cuối chữ để khoá = khóa, luỹ = lũy."""
    s = unicodedata.normalize('NFD', re.sub(r'[^\w]', '', s.lower())); return ''.join(c for c in s if c not in THANH) + ''.join(c for c in s if c in THANH)


def nghe(g, a, b, moc=False):
    x = np.concatenate([g[int(max(0, a) * SR):int(b * SR)], np.zeros(int(.3 * SR), np.float32)])
    x = np.interp(np.arange(0, len(x), 3), np.arange(len(x)), np.convolve(x, np.ones(3) / 3, 'same')).astype(np.float32)   # 48 → 16 kHz
    return nghe_may(x, word_timestamps=moc, condition_on_previous_text=False)


def nghe_hep(g, t, truoc, X, Y, sau):
    """Nghe lại bốn lát hẹp quanh chỗ lệch, đếm lần ra đúng moc-tu và lần ra đúng bản kia."""
    cum = lambda z: ' ' + ' '.join(chuan(w) for w in f'{truoc} {z} {sau}'.split()) + ' '; dem = [0, 0]
    for a, b in ((.8, .95), (.45, 1.25), (1.2, .85), (1.0, 2.0)):
        c = ' ' + ' '.join(filter(None, map(chuan, nghe(g, t - a, t + b)['text'].split()))) + ' '; dem[0] += cum(X) in c; dem[1] += cum(Y) in c
    return dem


def nghe_lat(g):
    ra = []; n = len(g) / SR; k = 0
    while True:
        a = k * BUOC; b = min(n, a + DAI); cuoi = n - a <= DAI + .5; b = n if cuoi else b
        r = nghe(g, a, b, True)
        mep = (DAI - BUOC) / 2; tu, toi = a + (mep if k else 0), n + 1 if cuoi else a + BUOC + mep   # mỗi lát chỉ lấy phần giữa, mép để lát bên lo
        for s in r['segments']:
            for w in s['words']:
                p, q, c = a + float(w['start']), a + float(w['end']), w['word'].strip()
                if not c or not tu <= (p + q) / 2 < toi: continue
                if ra and chuan(ra[-1][2]) == chuan(c) and p - ra[-1][0] < .25: continue   # một từ nằm ngay ranh hai lát
                ra.append([round(p, 2), round(q, 2), c])
        if cuoi: return ra
        k += 1


def lech(A, B):
    """A là moc-tu, B là bản nghe khác → [(giây, chữ A, chữ B, các từ B kèm mốc, từ đứng trước, từ đứng sau)]"""
    ra = []
    for op, i, j, k, l in difflib.SequenceMatcher(None, [chuan(w[2]) for w in A], [chuan(w[2]) for w in B], autojunk=False).get_opcodes():
        x, y = A[i:j], B[k:l]; X, Y = ' '.join(w[2] for w in x).strip('.,'), ' '.join(w[2] for w in y).strip('.,')
        if op != 'equal' and chuan(X) != chuan(Y): ra.append(((y or x)[0][0], X, Y, y, A[i - 1][2] if i else '', A[j][2] if j < len(A) else ''))
    return ra


def so(b, im=False):
    """In mọi chỗ lệch, trả về số chỗ chưa xử lý."""
    f = b.tam / 'nghe.json'; dau = hashlib.md5((b.tam / 'giong.wav').read_bytes()).hexdigest(); N = json.loads(f.read_text()) if f.exists() else {}
    if N.get('dau') != dau: N = dict(dau=dau, lat=nghe_lat(doc_tieng(b.tam / 'giong.wav'))); f.write_text(json.dumps(N, ensure_ascii=False))
    A = json.loads((b.dir / 'moc-tu.json').read_text())['tu']; gom = {}
    for t, X, Y, y, truoc, sau in lech(A, N['lat']): gom[f'{t:.1f} {X or "∅"} > {Y or "∅"}'] = dict(t=t, X=X, Y=Y, y=y, truoc=truoc, sau=sau)
    chua = [k for k in sorted(gom, key=lambda k: gom[k]['t']) if k not in b.c['chu_da_xem']]
    if chua and not im:
        print(f'  LỆCH CHỮ, {len(chua)} chỗ chưa xử lý (phụ đề đang theo cột "moc-tu"):')
        am = doc_tieng(b.tam / 'giong.wav'); hep = N.setdefault('hep', {})
        for k in chua:
            g = gom[k]
            dai_ = max(len(g['X'].split()), len(g['Y'].split())) > 6   # lệch cả câu là một bản nghe bịa: nghe hẹp không giúp gì mà tốn vài chục giây mỗi chỗ
            if k not in hep: hep[k] = [0, 0] if dai_ else nghe_hep(am, g['t'], g['truoc'], g['X'], g['Y'], g['sau'])
            print(f"  {g['t']:6.2f} s  sau \"{g['truoc']}\"  moc-tu: {g['X'] or '(không có)'}  |  nghe lại: {g['Y'] or '(không có)'}  nghe hẹp 4 lần: {hep[k][0]} như moc-tu, {hep[k][1]} như bản nghe lại" + (f"  từ để chép: {json.dumps(g['y'], ensure_ascii=False)[1:-1]}" if g['y'] else ''))
        f.write_text(json.dumps(N, ensure_ascii=False)); print('  Xem số lần nghe hẹp và nghĩa câu. Phụ đề sai: sửa moc-tu.json. Phụ đề đúng: thêm vào video.json\n  "chu_da_xem": ' + json.dumps(chua, ensure_ascii=False))
    return len(chua)
