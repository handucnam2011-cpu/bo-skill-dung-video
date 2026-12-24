"""Kho vật của Sa bàn (Blender 5.x). mo-hinh.py của bài gọi: from vat import *
Đơn vị: bàn rộng khoảng 4,3 ở hàng quân. Trục x sang phải, y ra xa, z lên."""
import bpy, math, random
from mathutils import Vector
S = None; R = random.Random(4); DAU = 0; V = {}


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]; return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def vl(mau, rough=.6, metal=0, van=0, gon=0):
    m = bpy.data.materials.new('v'); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin(mau); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if van:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = gon; t.inputs['Detail'].default_value = 6; c = n.new('ShaderNodeTexCoord'); l.new(c.outputs['Object'], t.inputs['Vector'])
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = van; bp.inputs['Distance'].default_value = .01; l.new(t.outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], b.inputs['Normal'])
    return m


def moi_canh():
    """Cảnh trống, bảng chất liệu, máy ảnh. Gọi trước mỗi mô hình."""
    global S, R, DAU
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; R = random.Random(4); DAU = 0; V.clear()
    V.update(ni=vl('1E5A48', .92, 0, .35, 160), ranh=vl('123C30', .95), thach=vl('F1ECE2', .62, 0, .12, 60), dong=vl('D9A441', .24, 1), go=vl('5B3823', .5, 0, .2, 14), soi=vl('D9B384', .5, 0, .15, 24), occho=vl('6B4329', .42, 0, .15, 20), datnung=vl('C06A45', .6, 0, .12, 60), xam=vl('A9B3AB', .7))
    c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(c); S.camera = c
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; b = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); b.inputs[0].default_value = lin('E2CDAF'); b.inputs[1].default_value = .62
    S.render.resolution_x = 1080; S.render.film_transparent = True; return S


def _ob(vat): o = bpy.context.object; o.data.materials.append(vat); return o
def _tron(o, canh=.03, seg=3):
    b = o.modifiers.new('b', 'BEVEL'); b.width = canh; b.segments = seg; b.limit_method = 'ANGLE'
    for p in o.data.polygons: p.use_smooth = True
    return o
def hop(x, y, z, sx, sy, sz, vat, rot=0, canh=.03):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + sz / 2), rotation=(0, 0, rot)); o = _ob(vat); o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); return _tron(o, canh)
def tru(x, y, z, r, h, vat, canh=.02, v=96):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=(x, y, z + h / 2)); return _tron(_ob(vat), canh)


def quan(x, y, z=0, s=1, vat=None, huong=0, nga=0., kieu=None):
    """Quân gỗ tiện, bốn dáng: 0 thon, 1 đậm, 2 váy búi tóc, 3 đội mũ. Bỏ trống vat, kieu thì tự đổi cho đa dạng."""
    global DAU; DAU += 1; k = (DAU * 5 + DAU // 4) % 4 if kieu is None else kieu; vat = vat or [V['thach'], V['soi'], V['thach'], V['occho'], V['thach'], V['soi'], V['datnung']][(DAU * 3 + DAU // 7) % 7]
    pr = [(0, 0), (.150, 0), (.158, .02), (.150, .05), (.118, .20), (.108, .32), (.122, .41), (.118, .455), (.085, .49), (.05, .505), (0, .51)]
    if k == 1: pr = [(0, 0), (.17, 0), (.178, .02), (.172, .05), (.150, .20), (.146, .34), (.140, .42), (.118, .465), (.08, .49), (.05, .505), (0, .51)]
    if k == 2: pr = [(0, 0), (.185, 0), (.192, .02), (.18, .05), (.125, .22), (.082, .33), (.105, .42), (.10, .46), (.07, .49), (.045, .505), (0, .51)]
    N = 40; vs = [(r * math.cos(2 * math.pi * i / N) * .86, r * math.sin(2 * math.pi * i / N) * 1.05, h) for r, h in pr for i in range(N)]; fs = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(len(pr) - 1) for i in range(N)]
    me = bpy.data.meshes.new('n'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('n', me); S.collection.objects.link(o); me.materials.append(vat)
    for p in me.polygons: p.use_smooth = True
    d = o.modifiers.new('s', 'SUBSURF'); d.levels = 1; d.render_levels = 2
    def cau(r, l, a=40, b=24): bpy.ops.mesh.primitive_uv_sphere_add(segments=a, ring_count=b, radius=r, location=l); e = _ob(vat); bpy.ops.object.shade_smooth(); e.parent = o
    def dia(r, h, z_): bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=r, depth=h, location=(0, 0, z_)); e = _ob(vat); _tron(e, .006 if h < .05 else .02); e.parent = o
    cau(.105, (0, 0, .605))
    if k == 3: dia(.17, .018, .655); dia(.10, .08, .70)
    if k == 2: cau(.055, (-.05, 0, .715), 32, 16)
    o.location = (x, y, z); o.scale = (s,) * 3; o.rotation_mode = 'XYZ'; o.rotation_euler = (0, nga, huong); return o


def ranh(x0, y0, x1, y1, w, vat=None, h=.012): return hop((x0 + x1) / 2, (y0 + y1) / 2, 0, math.hypot(x1 - x0, y1 - y0), w, h, vat or V['ranh'], math.atan2(y1 - y0, x1 - x0), .004)
def hopdong(x, y, s=1, rot=.5, mo=0, z=0):
    """"Sản phẩm": hộp đồng có nắp. Trả về (thân, ruột, nắp); nhấc nắp bằng dat(nắp, ...)."""
    return hop(x, y, z, .62 * s, .62 * s, .40 * s, V['dong'], rot, .035 * s), hop(x, y, z + .40 * s, .56 * s, .56 * s, .03 * s, V['go'], rot, .005), hop(x, y, z + (.43 + mo) * s, .62 * s, .62 * s, .15 * s, V['dong'], rot, .035 * s)
def dongho(x=0, y=-.05, n=12, sang=5):
    """Đĩa đồng hồ mặt trời: n ô, `sang` ô đầu bằng đồng. Trả về các ô."""
    tru(x, y, 0, 1.42, .07, V['thach'], .02, 160); tru(x, y, .07, 1.02, .012, V['xam'], .004, 128); r = []
    for i in range(n): g = math.radians(205 - i * (230 / (n - 1))); r.append(hop(x + 1.21 * math.cos(g), y + 1.21 * math.sin(g), .07, .22, .13, .17 if i < sang else .10, V['dong'] if i < sang else V['occho'], g, .02))
    return r


def ban(sau=1.55, rong=12): hop(0, sau - 6, -.16, rong, 12, .16, V['ni'], 0, .02); hop(0, sau + .03, -.17, rong, .10, .20, V['go'], 0, .02)
def nhin(vt, toi, lens=50):
    c = S.camera; c.location = vt; c.rotation_euler = (Vector(toi) - Vector(vt)).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = lens; c.data.sensor_fit = 'HORIZONTAL'
def den(vt, toi, co, nl, mau='FFE3B8'):
    d = bpy.data.lights.new('d', 'AREA'); d.size = co; d.energy = nl; d.color = lin(mau)[:3]; o = bpy.data.objects.new('d', d); S.collection.objects.link(o); o.location = vt; o.rotation_euler = (Vector(toi) - Vector(vt)).to_track_quat('-Z', 'Y').to_euler(); return o
def nua_khung():
    """Bàn ở nửa dưới, nhìn từ phía người xem: bàn, máy ảnh, ba đèn. Cao 830 px."""
    S.render.resolution_y = 830; ban(); nhin((0, -5.0, 3.35), (0, -.02, 0), 52); den((-3.4, .9, 4.0), (0, 0, 0), .7, 330); den((3.5, -3, 4), (0, 0, 0), 4, 90, 'FFF1DD'); den((0, 5, 2.2), (0, 0, .4), 3, 160, 'FFF6E8')
def toan_khung():
    """Nhìn từ trên xuống, cả khung 1080x1920."""
    S.render.resolution_y = 1920; hop(0, 0, -.16, 30, 30, .16, V['ni']); nhin((0, -5.9, 8.8), (0, .02, 0), 82); den((-4, 3.6, 5.5), (0, 0, 0), 1.3, 900); den((4, -4, 6), (0, 0, 0), 5, 260, 'FFF1DD')


# ---- chuyển động. Mọi hàm ghi khung khoá theo giây của video; máy chỉ vẽ khung nào có vật động.
FPS = 30; DONG = []   # DONG: các quãng (khung đầu, khung cuối) có chuyển động
_f = lambda t: t * FPS
def _khoa(o, thuoc, K, kieu='SINE', em='EASE_IN_OUT'):
    for t, v in K: setattr(o, thuoc, v); o.keyframe_insert(thuoc, frame=_f(t))
    DONG.append((_f(K[0][0]), _f(K[-1][0])))
def dat_xuong(o, t, tu=(0, 0, .55), dai=.36):
    """Quân được đặt xuống bàn, chạm đúng giây t. Rơi có sức nặng, không nảy."""
    d = Vector(o.location); c = d + Vector(tu); o.hide_render = True; o.keyframe_insert('hide_render', frame=_f(t - dai) - 1); o.hide_render = False; o.keyframe_insert('hide_render', frame=_f(t - dai))
    for con in o.children: con.hide_render = True; con.keyframe_insert('hide_render', frame=_f(t - dai) - 1); con.hide_render = False; con.keyframe_insert('hide_render', frame=_f(t - dai))
    n = 9; _khoa(o, 'location', [(t - dai + dai * i / n, c.lerp(d, (lambda p: p * p * (3 - 2 * p) if p < 1 else 1)(i / n) ** 1.25)) for i in range(n + 1)])
def truot(o, t0, t1, den_, nga=.08):
    """Quân trượt trên bàn từ chỗ đang đứng tới (x, y), tới nơi lúc t1; người hơi ngả theo hướng đi."""
    a = Vector(o.location); d = Vector((den_[0], den_[1], a.z)); n = 12; em = lambda p: p * p * p * (p * (6 * p - 15) + 10); g = o.rotation_euler.copy()
    _khoa(o, 'location', [(t0 + (t1 - t0) * i / n, a.lerp(d, em(i / n))) for i in range(n + 1)]); s = 1 if d.x >= a.x else -1; _khoa(o, 'rotation_euler', [(t0, g), (t0 + (t1 - t0) * .4, (g.x, g.y + nga * s, g.z)), (t1, g)])
def nang(o, t0, t1, cao): a = Vector(o.location); n = 8; _khoa(o, 'location', [(t0 + (t1 - t0) * i / n, a + Vector((0, 0, cao * (i / n) ** 2 * (3 - 2 * i / n)))) for i in range(n + 1)])
def cui(t0, t1, vt, toi):
    """Máy ảnh nghiêng dần sang chỗ nhìn mới. Mọi khung trong quãng đều phải vẽ, nên giữ quãng ngắn."""
    c = S.camera; a = Vector(c.location); q0 = c.rotation_euler.to_quaternion(); b = Vector(vt); q1 = (Vector(toi) - b).to_track_quat('-Z', 'Y'); c.rotation_mode = 'QUATERNION'; n = 12; em = lambda p: p * p * (3 - 2 * p)
    for i in range(n + 1): p = em(i / n); c.location = a.lerp(b, p); c.rotation_quaternion = q0.slerp(q1, p); f = _f(t0 + (t1 - t0) * i / n); c.keyframe_insert('location', frame=f); c.keyframe_insert('rotation_quaternion', frame=f)
    DONG.append((_f(t0), _f(t1)))
