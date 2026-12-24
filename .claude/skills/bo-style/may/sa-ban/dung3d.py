"""Chạy trong Blender: dung3d.py -- <mo-hinh.py của bài> <3d-viec.json>. Gọi qua: style.py <TÊN> ban3d
mo-hinh.py có một hàm cho mỗi mô hình, trùng tên trong video.json "ban_3d": def ten(moc): ...  moc('cụm từ', lần) → giây."""
import bpy, importlib.util, json, math, os, sys, time
A = sys.argv[sys.argv.index('--') + 1:]; Q = json.load(open(A[1])); sys.path.insert(0, Q['may']); import vat
chuan = lambda s: s.lower().strip('.,?!:;"')
def moc(cum, lan=0):
    c = [chuan(x) for x in cum.split()]; W = Q['moc']
    for i in range(len(W) - len(c) + 1):
        if [chuan(w[2]) for w in W[i:i + len(c)]] == c:
            if not lan: return W[i][0]
            lan -= 1
    raise SystemExit(f"moc('{cum}') không có trong lời")
sp = importlib.util.spec_from_file_location('mo_hinh', A[0]); M = importlib.util.module_from_spec(sp); sp.loader.exec_module(M)
f = Q['ra'] + '/3d.json'; J = json.load(open(f)) if os.path.exists(f) else {}
for ten, q in Q['viec'].items():
    vat.DONG.clear(); S = vat.moi_canh(); getattr(M, ten)(moc); r = S.render; S.render.engine = 'CYCLES'; S.cycles.samples = Q['mau']; S.cycles.use_denoising = True; S.cycles.max_bounces = 6; S.cycles.seed = 0; S.cycles.use_animated_seed = False
    try:
        p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
        for d in p.devices: d.use = d.type == 'METAL'
        S.cycles.device = 'GPU'
    except Exception as e: print('BAN cpu', e)
    r.use_persistent_data = True; r.use_motion_blur = True; r.motion_blur_shutter = .5; r.fps = 30; S.view_settings.view_transform = 'Standard'; S.view_settings.exposure = -.25; r.resolution_percentage = Q['pt']; r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
    O = f"{Q['ra']}/{ten}"; os.makedirs(O, exist_ok=True); ds = []; tr = None; n = 0; t0 = time.time()
    for k in range(q['tu'], q['den'] + 1):
        dong = any(a - 1 <= k + .5 <= b + 1 for a, b in vat.DONG)
        if dong or tr is None or tr[1]:   # khung động, hoặc khung đứng đầu tiên sau quãng động
            S.frame_set(k, subframe=.5); r.filepath = f'{O}/{k:04d}.png'; bpy.ops.render.render(write_still=True); n += 1; tr = (k, dong)
        ds.append(tr[0])
    J[ten] = dict(tu=q['tu'], khung=ds, pt=Q['pt']); json.dump(J, open(f, 'w')); print(f"BAN {ten}: {len(ds)} khung hình, vẽ {n} ảnh, {(time.time() - t0) / max(1, n):.1f} s/ảnh, cỡ {Q['pt']}%, {Q['mau']} mẫu", flush=True)
