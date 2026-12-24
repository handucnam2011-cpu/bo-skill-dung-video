"""Clip thô → _tam/k1/cfr30.mov (1080×1920, 30 khung/giây đều, SDR) và _tam/giong_loc.wav (giọng đã bớt ồn), rồi gợi ý chỗ cắt theo quãng lặng."""
from chung import *
HDR = ('arib-std-b67', 'smpte2084')


def chuan_hoa(b):
    src = pathlib.Path(b.c['clip'] or '').expanduser(); src = src if src.is_absolute() else b.dir / src; K = b.tam / 'k1'; K.mkdir(exist_ok=True); sdr = None
    if not src.is_file(): loi(f'không thấy clip {src}. Sửa ô "clip" trong video.json')
    v = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-of', 'json', str(src)], capture_output=True, text=True).stdout or '{}').get('streams', [])
    h = next((s for s in v if s['codec_type'] == 'video'), None)
    if not h or not any(s['codec_type'] == 'audio' for s in v): loi('clip phải có cả hình và tiếng')
    if not b.hinh_goc.exists():
        if h.get('color_transfer') in HDR:   # clip HDR của điện thoại: để máy Mac tự chuyển về SDR, màu gần bản gốc nhất
            if shutil.which('avconvert'): sdr = K / 'sdr.mov'; sdr.unlink(missing_ok=True); subprocess.run(['avconvert', '--preset', 'Preset1920x1080', '--source', str(src), '--output', str(sdr)], check=True, stdout=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
            else: print('  CẢNH BÁO: clip HDR mà máy không có avconvert, màu sẽ nhạt. Nên quay SDR hoặc chuyển sang SDR trước')
        xoay = any(abs(int(s.get('rotation', 0))) in (90, 270) for s in h.get('side_data_list', [])); w, c = (h['height'], h['width']) if xoay else (h['width'], h['height'])
        if abs(w / c - 9 / 16) > .01: print(f'  CẢNH BÁO: clip {w}×{c} không phải 9:16, máy phóng và cắt giữa')
        ma = ['-c:v', 'h264_videotoolbox', '-b:v', '28M'] if MAC else ['-c:v', 'libx264', '-crf', '14', '-preset', 'fast']; tam = K / 'dang.mov'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(sdr or src), '-map', '0:v:0', '-map', '0:a:0', '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,setsar=1,fps=30,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709,format=yuv420p',
                        *ma, '-g', '15', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '1', str(tam)], check=True, stdin=subprocess.DEVNULL)
        tam.replace(b.hinh_goc); sdr and sdr.unlink(missing_ok=True)
    if not b.giong_loc.exists(): loc_giong(b)
    return f'{len(doc_tieng(b.giong_loc)) / SR:.0f} s'


def loc_giong(b):
    """Bớt ồn nhẹ bằng ffmpeg, đo độ trễ của bộ lọc rồi bù, đưa giọng về khoảng −18 LUFS. Muốn lọc bằng công cụ khác: thay _tam/giong_loc.wav, giữ đúng độ dài."""
    import re
    a = doc_tieng(b.hinh_goc); r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(b.hinh_goc), '-vn', '-ac', '1', '-ar', str(SR), '-af', 'highpass=f=70,afftdn=nr=10:nf=-45', '-f', 'f32le', '-'], capture_output=True, check=True, stdin=subprocess.DEVNULL).stdout; x = np.frombuffer(r, np.float32).copy()
    n = min(len(a), len(x), SR * 20); k = np.ones(96) / 96; p, q = (np.convolve(np.abs(z[:n]), k, 'same') for z in (a, x)); p -= p.mean(); q -= q.mean(); N = 1 << (2 * n - 1).bit_length()
    tre = int(np.argmax(np.fft.irfft(np.fft.rfft(q, N) * np.conj(np.fft.rfft(p, N)), N)[:4000])); x = x[tre:]; x = np.pad(x, (0, max(0, len(a) - len(x))))[:len(a)]
    f = lambda y: subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=y.tobytes(), capture_output=True).stderr.decode()
    m = re.findall(r'I:\s+([-\d.]+) LUFS', f(x)); I = float(m[-1]) if m else -70
    if I < -60: loi('clip gần như không có tiếng nói')
    x *= min(10 ** ((-18 - I) / 20), .98 / (np.abs(x).max() + 1e-9))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', str(b.giong_loc)], input=x.astype(np.float32).tobytes(), check=True)


def goi_y(b, nghi=.35, dau=.10, duoi=.18):
    """Bản cắt gợi ý: bỏ quãng lặng dài hơn `nghi` giây, chừa mép trước và sau. Không biết câu nào nói lại, người dựng phải nghe và sửa."""
    x = doc_tieng(b.giong_loc); w = SR // 100; e = 20 * np.log10(np.sqrt((x[:len(x) // w * w].reshape(-1, w) ** 2).mean(1)) + 1e-9)
    nguong = max(-50, min(-32, np.percentile(e, 10) + .35 * (np.percentile(e, 90) - np.percentile(e, 10)))); R = []; dai = len(x) / SR
    for i in np.where(e > nguong)[0] / 100:
        if R and i - R[-1][1] <= nghi: R[-1][1] = i + .01
        else: R.append([i, i + .01])
    R = [[max(0, p - dau), min(dai, q + duoi)] for p, q in R if q - p > .12]
    if not R: loi('không tìm thấy tiếng nói trong clip')
    return [[round(float(p), 3), round(float(q), 3)] for p, q in R]
