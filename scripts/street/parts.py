"""parts.py - dev tool. Trees, lawns, street furniture, vehicles and sky for street.py."""
import bpy, math, random
import numpy as np
import kit as K
from kit import Batch, paint, metal, wood, plain, glow, stone, brick, plaster, light, text, S


def mesh_from(verts, faces, mats, idx=None, smooth=False):
    me = bpy.data.meshes.new("m")
    v = np.asarray(verts, dtype=np.float32); f = np.asarray(faces, dtype=np.int32)
    n, k = f.shape
    me.vertices.add(len(v)); me.vertices.foreach_set("co", v.ravel())
    me.loops.add(n * k); me.loops.foreach_set("vertex_index", f.ravel())
    me.polygons.add(n); me.polygons.foreach_set("loop_start", np.arange(n, dtype=np.int32) * k)
    if smooth: me.polygons.foreach_set("use_smooth", np.ones(n, dtype=bool))
    for m in mats: me.materials.append(m)
    if idx is not None: me.polygons.foreach_set("material_index", np.asarray(idx, dtype=np.int32))
    me.update(calc_edges=True)
    return me


def put(me, loc=(0, 0, 0), rot=0.0, scale=1.0):
    o = bpy.data.objects.new("o", me)
    o.location = loc; o.rotation_euler = (0, 0, rot); o.scale = (scale,) * 3 if np.isscalar(scale) else scale
    bpy.context.scene.collection.objects.link(o)
    return o


# ---------------------------------------------------------------- trees
_trees = {}


def leaves_mesh(pts, size, rng, mat, up=0.5):
    n = len(pts)
    d = rng.normal(size=(n, 3)); d[:, 2] = d[:, 2] * .6 - .25; d /= np.linalg.norm(d, axis=1)[:, None]
    nn = rng.normal(size=(n, 3)) * (1 - up); nn[:, 2] += up; s = np.cross(d, nn); s /= np.linalg.norm(s, axis=1)[:, None] + 1e-6
    L = size * rng.uniform(.7, 1.3, n)[:, None]
    fold = np.cross(s, d) * L * .16
    v = np.stack([pts, pts + d * L * .45 + s * L * .36 + fold, pts + d * L, pts + d * L * .45 - s * L * .36 + fold], 1).reshape(-1, 3)
    i = np.arange(n) * 4
    f = np.concatenate([np.stack([i, i + 1, i + 2], 1), np.stack([i, i + 2, i + 3], 1)], 1).reshape(-1, 3)
    return mesh_from(v, f, [mat])


def tree_mesh(kind, seed):
    key = (kind, seed)
    if key in _trees: return _trees[key]
    rng = np.random.default_rng(seed)
    b = Batch(); tips = []
    H, trunk, spread, lsize, nleaf, col = {
        "maple": (7.2, 2.3, 1.0, .125, 42000, "#47762c"), "street": (5.6, 2.2, .72, .105, 27000, "#5a8a3a"),
        "park": (9.2, 2.6, 1.15, .145, 52000, "#3f6d2b"), "young": (4.2, 1.7, .62, .09, 15000, "#6a9640")}[kind]
    bark = K.cached("bark", lambda n: _bark(n))

    def grow(p, d, L, r, lv):
        q = p; nseg = 3
        for i in range(nseg):
            d = d + rng.normal(scale=.10, size=3); d[2] += .05; d /= np.linalg.norm(d)
            q2 = q + d * L / nseg
            b.tube(bark, q, q2, r * (1 - .28 * i / nseg), r * (1 - .28 * (i + 1) / nseg), n=8 if lv < 2 else 5, caps=False)
            q = q2
        if lv >= 5 or r < .008:
            tips.append(q); return
        if lv >= 3: tips.append(q)
        for j in range(3 if lv < 3 else 2 + int(rng.random() < .5)):
            a = 2 * math.pi * (j / 3 + rng.random() * .3); t = math.radians(rng.uniform(22, 50) * spread)
            u = np.cross(d, (0.3, .2, 1)); u /= np.linalg.norm(u) + 1e-6; w = np.cross(d, u)
            nd = d * math.cos(t) + (u * math.cos(a) + w * math.sin(a)) * math.sin(t); nd[2] += .12
            grow(q, nd / np.linalg.norm(nd), L * rng.uniform(.62, .84), r * rng.uniform(.58, .72), lv + 1)
    grow(np.array([0., 0, -.1]), np.array([0., 0, 1]), trunk, .034 * H * .72, 0)
    tips = np.array(tips); zmax = tips[:, 2].max(); k = H / zmax
    v, f, sm = b.d[bark]
    me = bpy.data.meshes.new("bark"); me.from_pydata((np.array(v) * k).tolist(), [], f); me.polygons.foreach_set("use_smooth", sm); me.materials.append(bark)
    lv = None
    if not K.WINTER:
        base = tips[rng.integers(0, len(tips), nleaf)] * k
        lv = leaves_mesh(base + np.clip(rng.normal(scale=.25 * H / 7, size=(nleaf, 3)), -.5, .5), lsize, rng, K.leaf(col), .45)
    _trees[key] = (me, lv)
    return _trees[key]


def _bark(name):
    s = K.Nodes(name)
    n1 = s.noise(3.0, 7, .7, stretch=(5, 5, .7))
    col = s.ramp(n1, [(.3, "#2f2720"), (.55, "#5a4d40"), (.75, "#83766a")])
    return s.out(s.pbr(col, .95, s.bump(n1, .8, .03), spec=.15), lo=.35, hi=.65)


def tree(px, sy=552, kind="street", seed=1, k=1.0):
    bark, lv = tree_mesh(kind, seed)
    loc = (px / S, K.depth(sy), 0); rot = seed * 1.7
    for me in (bark, lv):
        if me: put(me, loc, rot, k)


def spruce(px, sy=548, h=7.5, seed=1):
    rng = np.random.default_rng(seed + 100); b = Batch(px / S, K.depth(sy))
    b.tube(K.cached("bark", _bark), (0, 0, 0), (0, 0, h * .97), .13, .015, 8)
    pts = []
    for z in np.arange(.5, h, .17):
        r = (h - z) * .27 * rng.uniform(.88, 1.1); n = int(5 + r * 9)
        for a in rng.uniform(0, 2 * math.pi, n):
            m = int(14 + r * 34); t = rng.uniform(.1, 1, m) ** .7
            pts.append(np.stack([math.cos(a) * r * t + rng.normal(scale=.05, size=m), math.sin(a) * r * t + rng.normal(scale=.05, size=m), z - t * r * .33 + rng.normal(scale=.03, size=m)], 1))
    p = np.concatenate(pts)
    put(leaves_mesh(p, .14, rng, K.leaf("#27492f"), .3), (px / S, K.depth(sy), 0))
    if K.WINTER:
        q = p[rng.random(len(p)) < .4] + (0, 0, .05)
        put(leaves_mesh(q, .2, rng, snow(), .9), (px / S, K.depth(sy), 0))
    b.flush()


def snow():
    def f(name):
        s = K.Nodes(name)
        return s.out(s.pbr((.86, .9, .96, 1), .55, s.bump(s.noise(9, 6, .6), .35, .05)), snow=False)
    return K.cached("snow", f)


def bush(px, sy, r=.45, c="#4b7231", seed=1, n=2600, flowers=None):
    rng = np.random.default_rng(seed + 50)
    d = rng.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d[:, 2] = np.abs(d[:, 2])
    p = d * r * rng.uniform(.72, 1.05, n)[:, None] * (1.15, .9, 1)
    loc = (px / S, K.depth(sy), 0)
    if K.WINTER:
        put(leaves_mesh(p * .8, .07, rng, K.leaf("#5a4a38"), .3), loc); put(leaves_mesh(p[p[:, 2] > r * .55] + (0, 0, .03), .13, rng, snow(), .9), loc); return
    put(leaves_mesh(p, .085, rng, K.leaf(c), .4), loc)
    for i, fc in enumerate(flowers or []):
        q = p[rng.random(n) < .055] * 1.06
        put(leaves_mesh(q, .09, rng, plain(fc, .6), .8), loc)


def flowers_at(b, pts_box, cols, n=240, seed=1, h=.16):
    """flowers and greenery in a planter; pts_box in the batch's own coordinates"""
    rng = np.random.default_rng(int(seed)); x0, x1, y0, y1, z = pts_box
    if K.WINTER:
        return
    loc = (b.x, b.y, b.z)
    p = np.stack([rng.uniform(x0, x1, n * 3), rng.uniform(y0, y1, n * 3), z + rng.uniform(0, h, n * 3)], 1) * b.k
    put(leaves_mesh(p, .08 * b.k, rng, K.leaf("#5b8a3c"), .4), loc)
    for i, c in enumerate(cols):
        q = np.stack([rng.uniform(x0, x1, n // 3), rng.uniform(y0, y1, n // 3), z + rng.uniform(h * .6, h * 1.35, n // 3)], 1) * b.k
        put(leaves_mesh(q, .075 * b.k, rng, plain(c, .6), .85), loc)


def grass(px0, px1, sy0, sy1, dens=900, h=.075, seed=3, c="#5f8a36", skip=None):
    """a real lawn: one blade per triangle"""
    x0, x1, y1, y0 = px0 / S, px1 / S, K.depth(sy0), K.depth(sy1)
    b = Batch(); b.box(K.soil(), x0, x1, y0, y1, -.3, .008, skip="u"); b.flush()
    if K.WINTER: dens *= .035
    rng = np.random.default_rng(seed); n = int((x1 - x0) * (y1 - y0) * dens)
    p = np.stack([rng.uniform(x0, x1, n), rng.uniform(y0, y1, n), np.zeros(n)], 1)
    if skip is not None: p = p[~skip(p)]
    n = len(p)
    a = rng.uniform(0, 2 * math.pi, n); w = rng.uniform(.006, .012, n); hh = h * rng.uniform(.5, 1.5, n)
    s = np.stack([np.cos(a), np.sin(a), 0 * a], 1) * w[:, None]
    t = p + np.stack([rng.normal(scale=.03, size=n), rng.normal(scale=.03, size=n), hh], 1)
    v = np.stack([p - s, p + s, t], 1).reshape(-1, 3)
    put(mesh_from(v, np.arange(n * 3).reshape(-1, 3), [K.leaf(c)]))


# ---------------------------------------------------------------- street furniture (each takes world px + screen y of its foot)
def at(px, sy=553, k=1.0):
    return Batch(px / S, K.depth(sy), 0, k)


BLACK = "#1c1e21"


def lamp(px, sy=549, h=3.9, banner=None):
    b = at(px, sy); m = metal(BLACK, .4)
    b.lathe(m, 0, 0, [(.2, 0), (.2, .12), (.13, .2), (.12, .55), (.075, .68), (.055, 1.0), (.045, h - .55), (.08, h - .5), (.05, h - .42), (.13, h - .34)], 14)
    b.lathe(glow("#ffe0a8", 22) if K.NIGHT else plain("#f3eee0", .25), 0, 0, [(.1, h - .34), (.19, h - .05), (.17, h + .1), (.02, h + .16)], 14)
    b.lathe(m, 0, 0, [(.2, h + .08), (.21, h + .12), (.1, h + .26), (.03, h + .3), (.03, h + .38), (0, h + .42)], 14)
    if banner:
        b.tube(m, (0, 0, 3.0), (.5, 0, 3.0), .014, n=6); b.tube(m, (0, 0, 1.95), (.5, 0, 1.95), .014, n=6)
        b.box(paint(banner, .7), .07, .47, -.012, .012, 1.97, 2.98)
    if K.NIGHT: light(b, "POINT", (0, -.32, h), 210, "#ffc983", .16)
    if K.WINTER: wreath(b, 0, -.1, h - .95, .24)
    b.flush()


def wreath(b, x, y, z, r=.22):
    rng = np.random.default_rng(int(abs(x * 77 + z * 13) + 5)); n = 420; a = rng.uniform(0, 2 * math.pi, n)
    p = np.stack([x + np.cos(a) * r + rng.normal(scale=.03, size=n), y + rng.normal(scale=.025, size=n), z + np.sin(a) * r + rng.normal(scale=.03, size=n)], 1)
    put(leaves_mesh(p * b.k, .07 * b.k, rng, K.leaf("#285033"), .2), (b.x, b.y, b.z))
    b.ball(paint("#b3202c", .4), (x, y - .04, z - r), .05, 8)
    for t in (-.09, .09): b.ball(paint("#b3202c", .4), (x + t, y - .04, z - r + .02), .055, 8, (1, .5, .7))


def bench(px, sy=554, w=1.6):
    b = at(px, sy); sl = wood("#8b5e3c", .5); m = metal(BLACK, .45)
    for i in range(4): b.box(sl, -w / 2, w / 2, -.42 + i * .11, -.33 + i * .11, .43, .465)
    for i in range(3): b.box(sl, -w / 2, w / 2, .05 + i * .025, .08 + i * .025, .55 + i * .12, .64 + i * .12)
    for x in (-w / 2 + .12, w / 2 - .12):
        b.box(m, x - .025, x + .025, -.42, -.37, 0, .43); b.box(m, x - .025, x + .025, .02, .07, 0, .9); b.box(m, x - .025, x + .025, -.42, .05, .39, .43)
        b.box(m, x - .02, x + .02, -.42, .04, .62, .65); b.box(m, x - .02, x + .02, -.42, -.38, .43, .65)
    b.flush()


def bin_(px, sy=552):
    b = at(px, sy); m = metal("#24282b", .5)
    b.lathe(m, 0, 0, [(.2, 0), (.24, .05), (.27, .8), (.29, .82), (.29, .88), (.2, .98), (.12, 1.0)], 18)
    for i in range(18):
        a = 2 * math.pi * i / 18; b.tube(m, (.262 * math.cos(a), .262 * math.sin(a), .08), (.29 * math.cos(a), .29 * math.sin(a), .8), .011, n=4)
    b.flush()


def hydrant(px, sy=554):
    b = at(px, sy); m = paint("#c0392b", .4, .35)
    b.lathe(m, 0, 0, [(.17, 0), (.17, .05), (.115, .07), (.105, .5), (.15, .52), (.15, .57), (.12, .6), (.09, .7), (.03, .75), (.03, .8), (0, .8)], 16)
    for d in (-1, 1): b.tube(m, (0, 0, .42), (d * .19, 0, .42), .05, n=10); b.tube(m, (d * .16, 0, .42), (d * .2, 0, .42), .065, n=8)
    b.tube(m, (0, 0, .4), (0, -.19, .4), .07, n=12); b.flush()


def planter(px, sy=553, w=.9, cols=("#d8345f", "#f2c14e", "#8e5fc0"), seed=1, c="#4b4e52"):
    b = at(px, sy); m = stone(c, (3, 3), .7)
    b.box(m, -w / 2, w / 2, -.22, .22, 0, .46); b.box(m, -w / 2 - .03, w / 2 + .03, -.25, .25, .42, .49)
    b.box(K.soil("#3b2c20", "#4a3828"), -w / 2 + .04, w / 2 - .04, -.18, .18, .47, .5)
    b.flush(); flowers_at(b, (-w / 2 + .03, w / 2 - .03, -.19, .19, .5), cols, 230, seed + px, .2)


def window_box(b, x0, x1, z, y=-.05, seed=1, cols=("#d8345f", "#ffffff", "#e8793a"), c="#f2efe6"):
    b.box(paint(c), x0, x1, y - .22, y, z - .2, z); flowers_at(b, (x0 + .02, x1 - .02, y - .24, y - .02, z), cols, 110, seed, .15)


def bike(px, sy=555, c="#c0392b", flip=1, b=None):
    own = b is None; b = b or at(px, sy); m = paint(c, .3, .1, .3); bk = metal(BLACK, .5); ch = metal("#c4c7ca", .25)
    f = flip
    for cx in (-.52, .52):
        n = 28
        for i in range(n):
            a0, a1 = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n
            b.tube(plain("#17181a", .8), (cx + .33 * math.cos(a0), 0, .35 + .33 * math.sin(a0)), (cx + .33 * math.cos(a1), 0, .35 + .33 * math.sin(a1)), .018, n=5, caps=False)
        for i in range(12):
            a0 = math.pi * i / 12; b.tube(ch, (cx - .32 * math.cos(a0), 0, .35 - .32 * math.sin(a0)), (cx + .32 * math.cos(a0), 0, .35 + .32 * math.sin(a0)), .0022, n=3, caps=False)
    P = {"bb": (-.06, .31), "seat": (-.2, .86), "head": (.36, .86), "headl": (.4, .72), "r": (-.52, .35), "f": (.52, .35)}
    q = lambda k: (P[k][0] * f, 0, P[k][1])
    for a, c2, r in (("bb", "seat", .016), ("bb", "headl", .019), ("seat", "head", .016), ("bb", "r", .011), ("seat", "r", .009), ("headl", "f", .013), ("headl", "head", .018)):
        b.tube(m, q(a), q(c2), r, n=7)
    b.box(bk, min(-.31 * f, -.08 * f), max(-.31 * f, -.08 * f), -.06, .06, .94, .985); b.tube(ch, q("seat"), (-.215 * f, 0, .95), .011, n=5)
    b.tube(bk, (.34 * f, -.24, 1.0), (.34 * f, .24, 1.0), .012, n=6); b.tube(ch, (.345 * f, 0, .84), (.34 * f, 0, 1.0), .012, n=6)
    b.lathe(ch, 0, 0, [], 3); b.tube(ch, (-.06 * f, -.04, .31), (-.06 * f, -.05, .31), .085, n=16)
    if own: b.flush()


def bike_rack(px, sy=555, n=3, bikes=("#c0392b", "#2d7f86")):
    b = at(px, sy); m = metal("#9aa0a5", .3)
    for i in range(n):
        x = (i - (n - 1) / 2) * .85
        pts = [(x - .3, 0)] + [(x + .3 * math.cos(t), .55 + .3 * math.sin(t)) for t in np.linspace(math.pi, 0, 10)] + [(x + .3, 0)]
        for p, q in zip(pts, pts[1:]): b.tube(m, (p[0], 0, p[1]), (q[0], 0, q[1]), .024, n=8)
    b.flush()
    for i, c in enumerate(bikes): bike(px + (i * 62 - 25), sy + 2, c, 1 if i % 2 else -1)


def street_sign(px, name, sy=551, h=3.0):
    b = at(px, sy); m = metal("#8f9599", .4)
    b.tube(m, (0, 0, 0), (0, 0, h), .032, n=10); w = .115 * len(name) + .3
    b.box(paint("#1e5c3f", .4, .1), -w / 2, w / 2, -.05, -.03, h - .38, h - .08); b.box(paint("#f4f4f0", .4, .1), -w / 2 - .015, w / 2 + .015, -.031, -.025, h - .395, h - .065)
    text(b, name, 0, -.055, h - .23, .2, paint("#ffffff", .4, 0), "sans", w * .88, .002); b.flush()


def signpost(px, lines, sy=552, w=2.2, h=1.1, z=1.9, bg="#24483a", fg="#f3efe2", face="serif", posts=True, frame=None, sub=None, sizes=None):
    """a freestanding sign on two posts"""
    b = at(px, sy); p = metal(BLACK, .5) if posts is True else wood(posts, .6, axis=2)
    if posts:
        for x in (-w / 2 + .08, w / 2 - .08): b.box(p, x - .05, x + .05, -.05, .05, 0, z + h / 2 + .12)
    b.box(paint(frame or K.shade(bg, .7), .5), -w / 2 - .04, w / 2 + .04, -.1, -.04, z - h / 2 - .04, z + h / 2 + .04)
    b.box(paint(bg, .5, .15), -w / 2, w / 2, -.12, -.05, z - h / 2, z + h / 2)
    n = len(lines); hh = h * (.78 if sub else .9)
    for i, ln in enumerate(lines):
        text(b, ln, 0, -.13, z + h / 2 - hh * (i + .5) / n - h * .05, (sizes[i] if sizes else hh / n * .66), paint(fg, .4, 0), face, w * .9, .006)
    if sub: text(b, sub, 0, -.125, z - h / 2 + h * .13, h * .13, paint(fg, .4, 0), "sans", w * .9, .003)
    if K.NIGHT: light(b, "SPOT", (0, -1.2, z + h * .5 + .8), 70, "#ffe2b8", .06, (42, 0, 0), 100)
    b.flush()


def aframe(px, title, sub="", sy=557):
    b = at(px, sy); w = wood("#6f4a2e", .6); bl = plain("#22282a", .85)
    b.poly(w, [(-.32, -.26, 0), (.32, -.26, 0), (.32, 0, 1.0), (-.32, 0, 1.0)]); b.poly(bl, [(-.27, -.262, .1), (.27, -.262, .1), (.27, -.05, .93), (-.27, -.05, .93)])
    b.poly(w, [(.32, .26, 0), (-.32, .26, 0), (-.32, 0, 1.0), (.32, 0, 1.0)])
    text(b, title, 0, -.12, .66, .17, plain("#f2ead8", .8), "script", .5, .001, (76, 0, 0))
    if sub: text(b, sub, 0, -.19, .4, .09, plain("#e9c46a", .8), "sans", .48, .001, (76, 0, 0))
    b.flush()


def patio(px, c="#a8322d", c2=None, sy=553, seats=2):
    b = at(px, sy); m = metal(BLACK, .45); t = wood("#a97a4e", .5)
    b.lathe(t, 0, 0, [(0, .74), (.42, .74), (.42, .71), (0, .71)], 20); b.tube(m, (0, 0, 0), (0, 0, 2.35), .024, n=8); b.lathe(m, 0, 0, [(.26, 0), (.26, .05), (.05, .08)], 16)
    for x in (-.72, .72)[:seats]:
        s = 1 if x > 0 else -1
        b.box(t, x - .2, x + .2, -.2, .2, .43, .46); b.box(t, x + s * .17, x + s * .2, -.2, .2, .52, .88)
        for lx in (-.18, .18):
            for ly in (-.18, .18): b.tube(m, (x + lx, ly, 0), (x + lx, ly, .43 if lx * s < 0 else .88), .012, n=5)
    if not K.WINTER:
        cm, cd = K.cloth(c), K.cloth(c2 or c); n = 8; r = 1.25
        for i in range(n):
            a0, a1 = 2 * math.pi * (i + .5) / n, 2 * math.pi * (i + 1.5) / n
            p0, p1 = (r * math.cos(a0), r * math.sin(a0), 2.02), (r * math.cos(a1), r * math.sin(a1), 2.02)
            b.poly(cm if i % 2 else cd, [p0, p1, (0, 0, 2.5)]); b.poly(cm if i % 2 else cd, [(p0[0], p0[1], 1.88), (p1[0], p1[1], 1.88), p1, p0])
    b.flush()


def traffic_light(px, sy=551, h=4.4):
    b = at(px, sy); m = metal("#6e7377", .45)
    b.tube(m, (0, 0, 0), (0, 0, h), .07, .05, 12); b.tube(m, (0, 0, h - .1), (1.35, 0, h + .05), .035, n=8)
    y = paint("#d9a21b", .5); k = plain("#141516", .6)
    for x in (.02, 1.25):
        z = h - (1.0 if x < 1 else .85)
        b.box(y, x - .17, x + .17, -.3, -.08, z - .5, z + .5); b.box(k, x - .15, x + .15, -.31, -.3, z - .48, z + .48)
        for i, (c, on) in enumerate((("#e23b2e", 0), ("#e8a92a", 0), ("#35c46a", 1))):
            zz = z + .32 - i * .32
            b.tube(glow(c, 9) if on else plain(K.shade(c, .32), .4), (x, -.32, zz), (x, -.31, zz), .11, n=14); b.tube(k, (x, -.42, zz + .1), (x, -.3, zz + .12), .02, n=5)
    b.box(plain("#141516", .6), -.14, .14, -.2, -.07, 2.15, 2.5); b.box(glow("#f2f2ee", 4), -.05, .05, -.205, -.2, 2.24, 2.42); b.flush()


def bus_shelter(px, sy=549):
    b = at(px, sy); m = metal("#33383c", .45); g = K.glass(reflect=.12); w = 1.5
    for x in (-w, 0, w): b.box(m, x - .035, x + .035, .5, .57, 0, 2.4)
    for x in (-w, w): b.box(m, x - .035, x + .035, -.5, -.43, 0, 2.4); b.poly(g, [(x, -.45, .2), (x, .5, .2), (x, .5, 2.25), (x, -.45, 2.25)])
    b.poly(g, [(-w, .53, .2), (w, .53, .2), (w, .53, 2.25), (-w, .53, 2.25)])
    b.along_x(m, [(-.75, 2.42), (.7, 2.42), (.7, 2.5), (0, 2.6), (-.75, 2.5)], -w - .15, w + .15)
    b.box(wood("#8b5e3c", .5), -w + .3, w - .7, .15, .45, .44, .49)
    for x in (-w + .4, w - .8): b.box(m, x - .02, x + .02, .2, .4, 0, .44)
    b.box(paint("#26557f", .3), w - .62, w - .08, .49, .52, .75, 1.75); b.box(plain("#e9edf0", .4), w - .57, w - .13, .485, .49, .82, 1.68)
    text(b, "ROUTE 7", w - .35, .48, 1.5, .12, plain("#1d3b5a", .5), "sans", .4, .001)
    if K.NIGHT: b.box(glow("#eaf2ff", 8), -w + .2, w - .2, -.1, .1, 2.395, 2.41); light(b, "AREA", (0, 0, 2.36), 40, "#eaf2ff", 1.4)
    b.flush()
    s = at(px + 86, sy + 3); s.tube(metal("#8f9599", .4), (0, 0, 0), (0, 0, 2.7), .03, n=8); s.box(paint("#26557f", .3), -.24, .24, -.05, -.03, 2.1, 2.75)
    text(s, "BUS", 0, -.055, 2.55, .19, paint("#ffffff"), "sans", .4, .002); text(s, "7", 0, -.055, 2.28, .28, paint("#ffffff"), "sans", .4, .002); s.flush()


def newsbox(px, c="#a8322d", name="UPTOWN TIMES", sy=554):
    b = at(px, sy); m = paint(c, .35)
    b.box(m, -.25, .25, -.2, .2, .28, 1.1); b.box(K.glass(reflect=.2), -.19, .19, -.212, -.205, .55, .92); b.box(plain("#e7e2d4", .8), -.17, .17, -.203, -.201, .57, .9)
    for x in (-.2, .2): b.box(metal(BLACK), x - .025, x + .025, -.16, .16, 0, .28)
    text(b, name, 0, -.21, 1.02, .09, paint("#ffffff"), "cond", .44, .002); b.flush()


def mailbox(px, num, sy=556):
    b = at(px, sy); b.box(wood("#e9e4d8", .6, axis=2), -.05, .05, -.05, .05, 0, 1.05); m = paint("#1f2a30", .35)
    pts = [(-.14, 1.05), (.14, 1.05), (.14, 1.22)] + [(.14 * math.cos(t), 1.22 + .14 * math.sin(t)) for t in np.linspace(.3, math.pi - .3, 8)] + [(-.14, 1.22)]
    b.along_y(m, pts, -.32, .22); b.box(paint("#c0392b"), .14, .155, -.12, -.09, 1.2, 1.45); text(b, num, 0, -.335, 1.2, .15, paint("#ffffff"), "serif", .2, .002); b.flush()


def string_lights(pts, n=12, sag=.5, warm="#ffd28a", y=-.6):
    """festoon lights between world-px points (px, height m)"""
    b = Batch(); w = plain("#1c1c1c", .8)
    for (xa, za), (xb, zb) in zip(pts, pts[1:]):
        q = [((xa + (xb - xa) * t) / S, y, za + (zb - za) * t - sag * 4 * t * (1 - t)) for t in np.linspace(0, 1, n + 1)]
        for p, r in zip(q, q[1:]): b.tube(w, p, r, .008, n=4, caps=False)
        for i, p in enumerate(q[1:-1]):
            b.tube(w, p, (p[0], p[1], p[2] - .05), .012, n=5); b.ball(glow(warm, 30 if K.NIGHT else 2.0), (p[0], p[1], p[2] - .1), .045, 8)
            if K.NIGHT and i % 3 == 1: light(b, "POINT", (p[0], p[1] - .1, p[2] - .2), 11, warm, .1)
    b.flush()


# ---------------------------------------------------------------- vehicles: seen from the side only, so the body is a height field
def pchip(xs, ys, x):
    t = np.clip((x - xs[0]) / (xs[-1] - xs[0]), 0, 1); y = np.interp(x, xs, ys)
    k = np.hanning(9); k /= k.sum()
    return np.convolve(np.pad(y, 4, mode="edge"), k, "valid")


CARS = {   # roofline, belt and window outlines in metres
    "sedan": dict(L=4.55, top=[(-2.27, .62), (-2.2, .86), (-1.75, .97), (-1.25, 1.02), (-.62, 1.36), (-.1, 1.45), (.45, 1.42), (1.15, 1.08), (1.35, .99), (2.05, .86), (2.23, .72), (2.28, .55)],
                  win=[(-1.12, 1.0), (-.58, 1.31), (-.08, 1.39), (.4, 1.36), (.98, 1.03), (.98, .97), (-1.12, .97)], pillars=(-.28,), wb=(-1.33, 1.38), wr=.325),
    "suv": dict(L=4.6, top=[(-2.3, .6), (-2.27, 1.05), (-2.05, 1.52), (-1.6, 1.64), (-.4, 1.68), (.35, 1.63), (.95, 1.2), (1.15, 1.09), (2.05, .98), (2.26, .8), (2.31, .55)],
                win=[(-1.98, 1.13), (-1.85, 1.46), (-1.5, 1.55), (-.4, 1.58), (.28, 1.54), (.78, 1.16), (.78, 1.09), (-1.98, 1.09)], pillars=(-1.15, -.22), wb=(-1.36, 1.4), wr=.36),
    "hatch": dict(L=4.05, top=[(-2.03, .6), (-2.0, .98), (-1.72, 1.34), (-1.2, 1.46), (-.4, 1.5), (.2, 1.45), (.85, 1.1), (1.02, 1.0), (1.75, .87), (1.98, .72), (2.03, .52)],
                  win=[(-1.62, 1.07), (-1.42, 1.3), (-1.1, 1.38), (-.4, 1.41), (.14, 1.36), (.68, 1.05), (.68, 1.0), (-1.62, 1.0)], pillars=(-.95, -.2), wb=(-1.22, 1.28), wr=.32)}


def inside(poly, x, z):
    c = np.zeros(x.shape, bool); n = len(poly)
    for i in range(n):
        (xa, za), (xb, zb) = poly[i], poly[(i + 1) % n]
        hit = ((za > z) != (zb > z)) & (x < (xb - xa) * (z - za) / ((zb - za) or 1e-9) + xa); c ^= hit
    return c


def car(px, kind="sedan", c="#7a1f22", sy=612, flip=False, lights=False):
    d = CARS[kind]; b = at(px, sy); f = -1 if flip else 1
    xs = np.linspace(d["top"][0][0], d["top"][-1][0], 190); zt = pchip(*zip(*d["top"]), xs); nz = 64
    t = np.linspace(0, 1, nz); lo = .2
    X = np.repeat(xs[:, None], nz, 1); Z = lo + (zt[:, None] - lo) * t[None, :]
    belt = 1.0 if kind != "suv" else 1.1
    W = .89 - .035 * ((Z - .62) / .45) ** 2                      # flanks bulge a little
    W -= np.clip(Z - belt, 0, 9) * .42                           # cabin leans in
    W -= .05 * np.exp(-((Z - .47) / .035) ** 2) * .22            # crease low on the doors
    W += .012 * np.exp(-((Z - .8) / .03) ** 2)                   # shoulder line
    e = np.clip((np.abs(X) - (d["L"] / 2 - .55)) / .55, 0, 1); W -= .34 * e ** 2.6
    k = np.clip((t - .93) / .07, 0, 1); W = W * (1 - k[None, :] ** 2 * 1.0)      # roof and bonnet close over to the centre
    for wx in d["wb"]:                                            # arches
        r = np.hypot(X - wx, Z - d["wr"]); W -= np.where(r < d["wr"] + .055, .3, 0); W += .018 * np.exp(-((r - d["wr"] - .085) / .03) ** 2)
    for sx in [p for p in d["pillars"]] + [d["win"][-3][0] - .02]:   # door gaps
        W -= .02 * np.exp(-((X - sx) / .009) ** 2) * ((Z > .33) & (Z < belt - .02))
    v = np.stack([X * f, -W, Z], 2).reshape(-1, 3) + (b.x, b.y, 0)
    i = np.arange(189)[:, None] * nz + np.arange(nz - 1)[None, :]
    q = np.stack([i, i + nz, i + nz + 1, i + 1], 2).reshape(-1, 4)
    if f < 0: q = q[:, ::-1]
    cx = ((X[:-1, :-1] + X[1:, 1:]) / 2).ravel(); cz = ((Z[:-1, :-1] + Z[1:, 1:]) / 2).ravel()
    idx = np.zeros(len(cx), int)
    win = inside(d["win"], cx, cz)
    for p in d["pillars"]: win &= np.abs(cx - p) > .035
    idx[win] = 1
    for wx in d["wb"]: idx[np.hypot(cx - wx, cz - d["wr"]) < d["wr"] + .05] = 2
    idx[(cz < .3)] = 2
    idx[(cx > d["L"] / 2 - .42) & (cz > .62) & (cz < .77)] = 3; idx[(cx < -d["L"] / 2 + .3) & (cz > .72) & (cz < .9)] = 4

    def coat(name):
        s = K.Nodes(name); p = s.pbr(K.lin(c), .32, metal=.35, spec=.5, Coat_Weight=1.0, Coat_Roughness=.03); return s.out(p, lo=.6, hi=.9)
    def dark(name):
        s = K.Nodes(name); return s.out(s.pbr(K.lin("#0c1013"), .04, spec=.9), snow=False)
    on = K.NIGHT and lights
    mats = [K.cached(("coat", c), coat), K.cached("carglass", dark), plain("#101113", .7), glow("#fff2d6", 40) if on else plain("#e9eef0", .05, .9), glow("#ff2a1c", 10) if on else plain("#7c1216", .1, .8)]
    put(mesh_from(v, q, mats, idx, True))
    rim = metal("#b8bcc0", .22); ty = plain("#121314", .85)
    for wx in d["wb"]:
        r = d["wr"]; cx0 = wx * f
        n = 26; y0, y1 = -.87, -.62
        for j in range(n):
            a0, a1 = 2 * math.pi * j / n, 2 * math.pi * (j + 1) / n; p = lambda a, rr, y: (cx0 + rr * math.cos(a), y, r + rr * math.sin(a))
            b.poly(ty, [p(a0, r, y1), p(a1, r, y1), p(a1, r, y0), p(a0, r, y0)][::-1], True); b.poly(ty, [p(a0, r * .66, y0), p(a1, r * .66, y0), p(a1, r, y0), p(a0, r, y0)])
            b.poly(rim, [p(a0, r * .58, y0 - .005), p(a1, r * .58, y0 - .005), p(a1, r * .67, y0 - .005), p(a0, r * .67, y0 - .005)])
        for j in range(10):
            a = 2 * math.pi * j / 10; b.tube(rim, (cx0 + .04 * math.cos(a), y0 + .02, r + .04 * math.sin(a)), (cx0 + r * .6 * math.cos(a), y0, r + r * .6 * math.sin(a)), .018, .024, 5)
        b.tube(plain("#1a1b1d", .6), (cx0, -.6, r), (cx0, -.62, r), r * .66, n=20); b.tube(rim, (cx0, y0 - .012, r), (cx0, y0 + .03, r), .05, n=10)
    hx = [p - .16 for p in d["pillars"][-1:]] + [d["win"][-3][0] - 1.12]
    for h in hx: b.box(paint(c, .25, 0, .3), min(h * f, (h + .15) * f), max(h * f, (h + .15) * f), -.915, -.87, belt - .145, belt - .12)
    mx = d["win"][-3][0] - .12; b.ball(paint(c, .25, 0, .3), (mx * f, -.98, belt + .06), .1, 10, (.8, .7, .62))
    if on:
        light(b, "SPOT", ((d["L"] / 2) * f, -.6, .66), 260, "#fff0d0", .06, (0, -80 * f, 0), 60)
    b.flush()


def bus(px, sy=622, lights=False):
    b = at(px, sy); L, H = 11.2, 2.95; w = paint("#eef1f3", .25, .1); bl = paint("#1f5c96", .25, .1); y0 = -1.25
    prof = [(-L / 2, .35), (L / 2 - .25, .35), (L / 2, .7), (L / 2, 1.2), (L / 2 - .22, H - .25), (L / 2 - .45, H), (-L / 2 + .25, H), (-L / 2, H - .25)]
    b.along_y(w, prof, y0, 1.2); b.box(bl, -L / 2 + .02, L / 2 - .1, y0 - .012, y0, .4, .95); b.box(paint("#5aa0c8", .25, .1), -L / 2 + .02, L / 2 - .1, y0 - .014, y0, .95, 1.05)
    gl = K.cached("carglass2", lambda n: (lambda s: s.out(s.pbr(K.lin("#11181d"), .04, spec=.9), snow=False))(K.Nodes(n)))
    g = glow("#ffe9c4", 3.2) if K.NIGHT else gl
    b.box(plain("#15181a", .4), -L / 2 + .25, L / 2 - .5, y0 - .016, y0, 1.25, 2.4)
    n = 8
    for i in range(n):
        xa = -L / 2 + .35 + i * (L - 2.6) / n; b.box(g, xa, xa + (L - 2.6) / n - .1, y0 - .022, y0 - .01, 1.3, 2.34)
    for xa in (L / 2 - 1.95, -.7):
        b.box(plain("#15181a", .4), xa, xa + 1.15, y0 - .02, y0, .42, 2.45); b.box(g, xa + .06, xa + .55, y0 - .026, y0 - .01, .55, 2.36); b.box(g, xa + .6, xa + 1.09, y0 - .026, y0 - .01, .55, 2.36)
    b.box(plain("#15181a", .4), L / 2 - .5, L / 2 - .03, y0 - .02, y0, 1.25, 2.3)
    b.box(plain("#101214", .5), 1.2, 3.1, y0 - .02, y0, 2.5, 2.8); text(b, "7  UPTOWN", 2.15, y0 - .025, 2.65, .22, glow("#ffb02e", 8), "sans", 1.7, .001)
    for wx in (-3.4, 3.2):
        for y in (y0 - .01,):
            b.tube(plain("#0e0f10", .8), (wx, y - .02, .5), (wx, y + .3, .5), .5, n=26); b.tube(metal("#a9adb1", .3), (wx, y - .035, .5), (wx, y - .02, .5), .29, n=22); b.tube(plain("#2a2c2e", .5), (wx, y - .05, .5), (wx, y - .035, .5), .1, n=12)
    b.box(glow("#fff2d6", 30) if K.NIGHT else plain("#f0f3f4", .1, .9), L / 2 - .2, L / 2 - .02, y0 - .02, y0 + .1, .62, .8); b.box(glow("#ff2a1c", 8) if K.NIGHT else plain("#8c1417", .2), -L / 2 - .01, -L / 2 + .1, y0 - .02, y0 + .1, .75, 1.05)
    b.flush()


def tram(px, sy=530, L=15.0):
    """an ION light rail car waiting at the platform"""
    b = at(px, sy); H = 3.45; y0 = -1.3; w = paint("#eef0f2", .22, .08); k = plain("#14171a", .3); bl = paint("#1f6fb0", .22, .08)
    prof = [(-L / 2 + .9, .3), (L / 2 - .9, .3), (L / 2 - .1, .8), (L / 2, 1.3), (L / 2 - .75, 2.9), (L / 2 - 1.3, H - .35), (-L / 2 + 1.3, H - .35), (-L / 2 + .75, 2.9), (-L / 2, 1.3), (-L / 2 + .1, .8)]
    b.along_y(w, prof, y0, 1.3); b.box(metal("#9ba1a5", .4), -L / 2 + 2, L / 2 - 2, -.9, .9, H - .35, H - .05)
    b.box(bl, -L / 2 + .3, L / 2 - .3, y0 - .012, y0, .55, .98); b.box(k, -L / 2 + 1.0, L / 2 - 1.0, y0 - .014, y0, 1.35, 2.72)
    g = glow("#ffeccc", 3.4) if K.NIGHT else K.cached("carglass2", lambda n: (lambda s: s.out(s.pbr(K.lin("#11181d"), .04, spec=.9), snow=False))(K.Nodes(n)))
    x = -L / 2 + 1.15; i = 0
    while x < L / 2 - 2.0:
        if i % 3 == 1:
            b.box(paint("#d9dde0", .3), x, x + 1.4, y0 - .02, y0, .34, 2.85); b.box(g, x + .08, x + .67, y0 - .03, y0 - .01, .9, 2.68); b.box(g, x + .73, x + 1.32, y0 - .03, y0 - .01, .9, 2.68); x += 1.5
        else:
            b.box(g, x, x + 1.35, y0 - .024, y0 - .01, 1.42, 2.64); x += 1.43
        i += 1
    for sx in (-1, 1): b.along_y(k, [(sx * (L / 2 - .14), 1.4), (sx * (L / 2 - .8), 2.8), (sx * (L / 2 - 1.05), 2.8), (sx * (L / 2 - 1.05), 1.4)][::sx], y0 - .016, y0)
    for wx in (-L / 2 + 2.6, L / 2 - 2.6): b.box(k, wx - 1.0, wx + 1.0, y0 + .02, y0 + .2, .02, .4)
    b.box(plain("#101214", .5), -.95, .95, y0 - .03, y0, 2.76, 3.02); text(b, "ION  UPTOWN", 0, y0 - .035, 2.89, .2, glow("#ffb02e", 8), "sans", 1.7, .001)
    b.flush()
