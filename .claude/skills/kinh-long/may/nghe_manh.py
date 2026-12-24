"""Nghe lại từng mảnh giữa hai quãng nghỉ. Bản nhận chữ cả file hay GIẤU chỗ nói lại (gộp hai lần nói thành một câu), nên lập bản cắt phải đọc bản này.
Chạy: dung.py <TÊN> nghe 1-35,71-101   (giây của clip chuẩn hoá; bỏ trống là cả clip)"""
from chung import *


def nghe(b, khoang_=None):
    y = doc_tieng(b.giong_loc); x = np.convolve(y, np.ones(3) / 3, 'same')[::3].astype(np.float32); n = len(x) / 16000
    e = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + 320] ** 2)) + 1e-9) for i in range(0, len(x) - 320, 160)])
    for a, z in [tuple(map(float, p.split('-'))) for p in khoang_.split(',')] if khoang_ else [(0, n)]:
        R = []
        for i in range(int(a * 100), min(len(e), int(z * 100))):
            if e[i] > -34:
                if R and i / 100 - R[-1][1] <= .16: R[-1][1] = i / 100 + .02
                else: R.append([i / 100, i / 100 + .02])
        G = []
        for s, t in R:   # gom thành mảnh tối đa 4,5 s, chỉ cắt ở quãng nghỉ
            if G and t - G[-1][0] <= 4.5 and s - G[-1][1] < .3: G[-1][1] = t
            else: G.append([s, t])
        for s, t in G:
            if t - s < .12: continue
            q = np.concatenate([x[max(0, int((s - .08) * 16000)):int((t + .08) * 16000)], np.zeros(4800, np.float32)])
            r = nghe_may(q, condition_on_previous_text=False)
            print(f"{s:7.2f}-{t:7.2f}  {r['text'].strip()}", flush=True)
