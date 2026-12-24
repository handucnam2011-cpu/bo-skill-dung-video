"""Mốc từng từ + dòng phụ đề trong video.json → _tam/chu.json và _tam/moc-ra.json.
Dấu trước từ: * đỏ · + đậm lớn · / xuống dòng · @ có trong lời nhưng không hiện (từ đệm, lặp)."""
import json, re, unicodedata
from chung import *
VIET_LIEN = {'you tube': 'youtube'}   # từ phải viết liền, thêm từ của bạn; sửa bằng cách gộp hai từ trong moc-tu.json
Y = {'mat': 1350, 'the': 864, 'duoi': 1452}   # vị trí của bố cục thẻ; thường thì bỏ y, chữ đứng ở Y_CHU trong nen-clip.js
RO = .2; MO = .06; VAO = .05; TRE = .06   # từ cuối dòng hiện rõ ít nhất RO giây; dòng mờ trong MO, từ rõ sau VAO; dòng sau được trễ tối đa TRE (2 khung)
ro_cuoi = lambda t, het, cat=0: het - (0 if cat else MO) - VAO - t
chuan = lambda s: s.lower().strip('.,?!:;"…*+/@')


def _dau(s):   # "hoá" và "hóa" là một
    s = unicodedata.normalize('NFC', s)
    for a, b in (('òa', 'oà'), ('óa', 'oá'), ('ỏa', 'oả'), ('õa', 'oã'), ('ọa', 'oạ'), ('ùy', 'uỳ'), ('úy', 'uý'), ('ủy', 'uỷ'), ('ũy', 'uỹ'), ('ụy', 'uỵ')): s = s.replace(a, b)
    return s


def tu_ghep():
    f = MAY / 'tu-ghep.txt'
    return {_dau(x.strip().lower()) for x in f.read_text().splitlines() if x.strip() and not x.startswith('#')} if f.exists() else set()


def chia_dong(W):
    """Dòng khởi đầu cho bài mới: ngắt theo dấu câu, chỗ nghỉ, tối đa 6 từ hoặc 24 chữ. Người dựng sửa lại và thêm dấu * +."""
    ra = []; d = []
    for i, w in enumerate(W):
        d.append(w[2].strip('.,')); het = i + 1 == len(W)
        if het or w[2][-1] in '.,?!' or W[i + 1][2][:1].isupper() or W[i + 1][0] - w[1] > .35 or len(d) >= 6 or len(' '.join(d)) + len(W[i + 1][2]) > 24: ra.append(d); d = []
    # từ cuối tắt quá sớm dù đã hiện cùng từ trước thì sang dòng sau
    i = 0
    for k in range(len(ra) - 1):
        while len(ra[k]) > 1:
            z = i + len(ra[k]) - 1; t = W[z - 1][0] if W[z][0] - W[z - 1][1] < .15 else W[z][0]
            if ro_cuoi(t, min(W[z + 1][0] + TRE, W[z][1] + .35)) >= RO: break
            ra[k + 1].insert(0, ra[k].pop())
        i += len(ra[k])
    return [' '.join(d) for d in ra]


def lam(b, n, ghi=True):
    W = [list(w) for w in json.loads((b.dir / 'moc-tu.json').read_text())['tu']]; dai = n / 30; sua = [list(s) for s in b.c['sua_moc']]
    if not W: loi('không nhận được chữ nào trong bản cắt')
    for w in W:
        for s in sua:
            if len(s) == 3 and s[0] == w[2].strip('.,') and abs(s[1] - w[0]) < .2: w[0] = s[2]; s.append(1); break
    if any(len(s) == 3 for s in sua): loi(f'sua_moc không khớp từ nào: {[s for s in sua if len(s) == 3]}')
    if not b.c['dong']:   # còn lệch chữ thì chia tạm, chưa ghi, để sửa xong chia lại
        if ghi: b.ghi_cfg(dong=chia_dong(W))
        else: b.c['dong'] = chia_dong(W)
    i = 0; ra = []; GHEP = tu_ghep()
    chu_dong = ' '.join(chuan(t) for D in b.c['dong'] for t in (D if isinstance(D, str) else D['loi']).split())
    for x, y in VIET_LIEN.items():
        if re.search(rf'(?<!\S){x}(?!\S)', chu_dong): print(f'  CẢNH BÁO: phụ đề viết "{x}", phải là "{y}" (gộp hai từ trong moc-tu.json)')
    for D in b.c['dong']:
        D = {'loi': D} if isinstance(D, str) else D; L = []
        for tk in D['loi'].split():
            bo = tk.startswith('@'); moi = '/' in tk[:2]; c = tk.lstrip('@/'); do = c.startswith('*'); dam = c.startswith('+'); c = c.lstrip('*+')
            if i >= len(W): loi(f'dòng "{D["loi"]}": lời đã hết, thừa từ "{c}"')
            if chuan(W[i][2]) != chuan(c): loi(f'dòng "{D["loi"]}": đang chờ "{W[i][2]}" ở {W[i][0]} s mà gặp "{c}". Máy nghe sai thì sửa moc-tu.json, lời thừa thì thêm @')
            if not bo: L.append({'c': c, 't': W[i][0], 'e': W[i][1], **({'do': 1} if do else {}), **({'dam': 1} if dam else {}), **({'moi': 1} if moi else {})})
            i += 1
        if not L: continue
        for p, w in zip(L, L[1:]):
            if _dau(chuan(p['c']) + ' ' + chuan(w['c'])) in GHEP: w['dinh'] = 1   # chu.js không tự xuống hàng trước từ này
        r = [w for w in L if w.get('do')]
        for w in r: w['t'] = r[0]['t']   # cụm đỏ hiện trọn một lần
        o = {'w': L, 'het': D.get('het'), 'hien_tron': D.get('hien_tron')}
        y = D.get('y'); y = Y.get(y, y)
        if y is not None: o['y'] = y; o.update({'mat': 1} if D.get('mat', D.get('y') == 'mat') else {'mat': 0})
        o['giua'] = D.get('giua', b.c['giua'])
        for k in ('y2', 'cat'):
            if D.get(k): o[k] = D[k]
        ra.append(o)
    if i != len(W): loi(f'còn {len(W) - i} từ chưa vào dòng nào, từ "{W[i][2]}" ở {W[i][0]} s')
    for k, l in enumerate(ra): l['a'] = round(l['w'][0]['t'] - .06, 3); l['b'] = dai
    for k in range(len(ra) - 1):
        a = ra[k + 1]['a']; x = min(a, max(w['e'] for w in ra[k]['w']) + .35); d = [w['t'] for w in ra[k]['w'] if w.get('do')]
        if d: x = max(x, min(max(d) + .05 + 1.0 + .07, a + .24))   # từ đỏ đủ 1 giây
        ra[k]['b'] = round(x, 3)
        if x > a: ra[k + 1]['a'] = round(x, 3)
    ngan = []
    for k, l in enumerate(ra):
        if l.pop('hien_tron'):
            for w in l['w']: w['t'] = l['w'][0]['t']
        h = l.pop('het')
        if h:
            l['b'] = h
            if k + 1 < len(ra): ra[k + 1]['a'] = h
    # từ cuối: hiện cùng từ trước nếu hai từ sát nhau, rồi cho dòng sau trễ tối đa 2 khung; vẫn thiếu thì báo
    som = []
    for k, l in enumerate(ra):
        w = l['w'][-1]; ro = lambda: ro_cuoi(w['t'], l['b'], l.get('cat'))
        if b.c['tu_cuoi'] and ro() < RO - .001:
            if len(l['w']) > 1 and w['t'] - l['w'][-2]['e'] < .15: w['t'] = l['w'][-2]['t']
            if ro() < RO - .001 and k + 1 < len(ra) and l['b'] <= ra[k + 1]['a'] + .001:
                l['b'] = round(max(l['b'], min(ra[k + 1]['w'][0]['t'] + TRE, l['b'] + RO - ro())), 3); ra[k + 1]['a'] = max(l['b'], ra[k + 1]['a'])
        if ro() < RO - .001: som.append((f"{l['b']:.1f} {w['c']}", round(ro(), 2)))
    b.tu_som = [s for s in som if s[0] not in b.c['tu_cuoi_da_xem']]
    for s, r in b.tu_som: print(f'  TỪ CUỐI TẮT SỚM: "{s.split(" ", 1)[1]}" ở {s.split()[0]} s chỉ rõ {max(0, r)} s, cần ≥ {RO}. Chuyển từ đó sang dòng sau trong "dong"')
    if b.tu_som: print('  Đã xem và chấp nhận: "tu_cuoi_da_xem": ' + json.dumps([s for s, _ in b.tu_som], ensure_ascii=False))
    for l in ra:
        d = [w['t'] for w in l['w'] if w.get('do')]; tron_ = l['b'] - (0 if l.get('cat') else .06) - max(d, default=0) - .05
        if d and tron_ < .98: ngan.append((' '.join(w['c'] for w in l['w'] if w.get('do')), round(tron_, 2)))
    for x, s in ngan: print(f'  CẢNH BÁO: cụm đỏ "{x}" chỉ hiện trọn {s} s, cần ≥ 1')
    (b.tam / 'chu.json').write_text(json.dumps(ra, ensure_ascii=False, indent=0)); (b.tam / 'moc-ra.json').write_text(json.dumps(W, ensure_ascii=False)); return len(ra)
