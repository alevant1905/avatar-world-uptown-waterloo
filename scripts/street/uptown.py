"""uptown.py - dev tool. The real buildings of Uptown Waterloo, each modelled from photographs.
Proportions are squeezed sideways to fit a game street, but bays, rooflines, materials and colours follow the photos.
Sources are listed in scripts/street/SOURCES.md. Every function takes the block's left edge and width in world px."""
import math, random
import numpy as np
import kit as K
import parts as P
import landmarks as L
from kit import Batch, paint, metal, wood, plain, glow, stone, brick, plaster, siding, shingle, seam, cloth, glass, light, text, S, bar, sash, lintel, wall, cornice, door
from parts import at


# ---------------------------------------------------------------- extra materials
def rubble(c="#9a8f86", c2="#6f5f59", scale=3.2, mortar="#b9b2a6"):
    """fieldstone laid at random"""
    def f(name):
        s = K.Nodes(name); v = s.flat()
        e = s.n("TexVoronoi", {"feature": "DISTANCE_TO_EDGE"}, Vector=v, Scale=scale, Randomness=.9); q = s.n("TexVoronoi", Vector=v, Scale=scale, Randomness=.9)
        rnd = s.n("SeparateColor", _0=q.outputs["Color"]).outputs[0]
        col = s.ramp(rnd, [(0, c2), (.35, c), (.6, K.shade(c, 1.18)), (.8, "#a58a7c"), (1, K.shade(c2, .8))]); n1 = s.noise(14, 5, .65)
        col = s.mix(.4, col, s.ramp(n1, [(.3, "#7d756c"), (.7, "#ffffff")]), "MULTIPLY"); gap = s.math("LESS_THAN", e.outputs[0], .035); col = s.mix(gap, col, K.lin(mortar))
        h = s.math("MULTIPLY", e.outputs[0], 5.0, True)
        return s.out(s.pbr(col, .9, s.bump(s.math("ADD", h, s.math("MULTIPLY", n1, .3)), .7, .035), spec=.2))
    return K.cached(("rubble", c, c2, scale, mortar), f)


def rockface(c="#96604f", c2="#7c4a3d", w=.46, h=.24, mortar="#5d3d34"):
    """rough blocks laid in courses"""
    def f(name):
        s = K.Nodes(name); b = s.n("TexBrick", Vector=s.flat(), Color1=K.lin(c), Color2=K.lin(c2), Mortar=K.lin(mortar), Scale=1.0, Mortar_Size=.012, Mortar_Smooth=.6, Brick_Width=w, Row_Height=h, Bias=0.0)
        n1 = s.noise(5.5, 8, .72); n2 = s.noise(1.0, 4); col = s.mix(.55, b.outputs[0], s.ramp(n1, [(.25, "#6a6058"), (.7, "#ffffff")]), "MULTIPLY"); col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n2, .45), .7, True), col, K.lin(K.shade(c2, .6)))
        return s.out(s.pbr(col, .92, s.bump(s.math("SUBTRACT", s.math("MULTIPLY", n1, 1.6), b.outputs[1]), .9, .05), spec=.2))
    return K.cached(("rock", c, c2, w, h), f)


def panels(c="#b7bcc0", w=.9, h=.6, metalness=.6, rough=.35):
    """metal or concrete cladding in a regular grid"""
    def f(name):
        s = K.Nodes(name); b = s.n("TexBrick", {"offset": 0.0}, Vector=s.flat(), Color1=K.lin(K.shade(c, 1.05)), Color2=K.lin(K.shade(c, .92)), Mortar=K.lin(K.shade(c, .4)), Scale=1.0, Mortar_Size=.006, Brick_Width=w, Row_Height=h)
        n1 = s.noise(1.2, 6, .6, stretch=(1, 1, .3)); col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, .45), .7, True), b.outputs[0], K.lin(K.shade(c, .7)))
        return s.out(s.pbr(col, rough, s.bump(s.math("SUBTRACT", 1.0, b.outputs[1]), .3, .01), metal=metalness, spec=.45))
    return K.cached(("panels", c, w, h, metalness, rough), f)


def corrugated(c="#c3c8cb", pitch=.09):
    def f(name):
        s = K.Nodes(name); p = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"]); fr = s.math("FRACT", s.math("DIVIDE", p.outputs[0], pitch)); wv = s.math("ABSOLUTE", s.math("SUBTRACT", fr, .5))
        n1 = s.noise(1.6, 5); col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, .45), .8, True), K.lin(c), K.lin(K.shade(c, .68)))
        return s.out(s.pbr(col, .38, s.bump(wv, .8, .03), metal=.6, spec=.5))
    return K.cached(("corr", c, pitch), f)


def shakes(c="#6d4a37"):
    return shingle(c, .17, .17)


# ---------------------------------------------------------------- shared pieces
def B(x0, y=0.0, k=1.0, sy=None):
    return Batch(x0 / S, K.depth(sy) if sy else y, 0, k)


def hood(b, m, x0, x1, z, rise, y=0.0, key=True, t=.15, drop=.42):
    """the heavy moulded hood of an Italianate window, with ears, a keystone and turned-down ends"""
    o = K.arch_top(x0 - t, x1 + t, z - rise, rise + t, 18); i = K.arch_top(x0 - .01, x1 + .01, z - rise, rise, 18); yy = y - .13
    for a in range(len(o) - 1):
        b.poly(m, [K.top_y(o[a], yy), K.top_y(o[a + 1], yy), K.top_y(i[a + 1], yy), K.top_y(i[a], yy)]); b.poly(m, [K.top_y(o[a + 1], yy), K.top_y(o[a], yy), K.top_y(o[a], y), K.top_y(o[a + 1], y)]); b.poly(m, [K.top_y(i[a], yy), K.top_y(i[a + 1], yy), K.top_y(i[a + 1], y), K.top_y(i[a], y)])
    zs = z - rise
    for a, c in ((x0 - t, x0 - .01), (x1 + .01, x1 + t)): b.box(m, a, c, yy, y, zs - drop, zs); b.box(m, a - .04, c + .04, yy - .05, y, zs - drop - .1, zs - drop)
    if key: cx = (x0 + x1) / 2; b.along_y(m, [(cx - .07, z - .05), (cx + .07, z - .05), (cx + .12, z + t + .08), (cx - .12, z + t + .08)], yy - .07, y)


def bracketed(b, m, x0, x1, z, n, h=.62, out=.5, ends=.05, stubs=True):
    """a deep Italianate cornice on heavy brackets, with taller blocks at each end"""
    cornice(b, m, x0, x1, z, h, out, n, True, ends)
    if stubs:
        for a, c in ((x0 - .06, x0 + .22), (x1 - .22, x1 + .06)): b.box(m, a, c, -out - .06, .05, z - .5, z + h + .14)


def vtext(b, s, x, y, z, size, mat, face="roman", step=None):
    for i, c in enumerate(s): text(b, c, x, y, z - i * (step or size * 1.08), size, mat, face, None, .01)


def windows(b, hs, y, fr, sill=None, cols=1, rows=2, lit=None, t=.055, lk=None, lm=None, key=None, deep=1.4):
    for h in hs:
        r = h[4] if len(h) > 4 else 0; sash(b, *h[:4], y, fr, r, cols, rows, lit=lit, sill=sill, t=t, deep=deep)
        if lk: lintel(b, lm or sill, h[0], h[1], h[3], r, lk, key=key)


def base(b, m, W, z, out=.05): b.box(m, -out * .5, W + out * .5, -out, .1, 0, z)


def lights_over(b, xs, z, out=.6): [K.goose(b, x, z, out) for x in xs]


def picket(b, m, x0, x1, y, z0, z1, step=.11, top=.06):
    """porch or balcony railing"""
    b.box(m, x0, x1, y - .035, y + .035, z1 - top, z1); b.box(m, x0, x1, y - .025, y + .025, z0 + .06, z0 + .11)
    for x in np.arange(x0 + step / 2, x1, step): b.box(m, x - .016, x + .016, y - .016, y + .016, z0 + .1, z1 - top)


def iron(b, x0, x1, y, z0, z1, m=None, step=.12):
    m = m or metal("#17181a", .5); b.tube(m, (x0, y, z1), (x1, y, z1), .022, n=6); b.tube(m, (x0, y, z0 + .05), (x1, y, z0 + .05), .016, n=5)
    for x in np.arange(x0, x1 + .01, step): b.tube(m, (x, y, z0), (x, y, z1), .01, n=4, caps=False)


def store(b, a, c, z1, fr, name=None, sub=None, sign=None, fg=None, face="sans", style="cafe", wallc="#cbb796", fz=None, lamps=0, awn=None, dr=.5, dw=1.0, bulk=.45, y=.32, size=None, out=.12, trim=None, lamp="#ffd9a0", mull=1.5, tile=None, transom=.5, floorc="#8a6a4a", leaf=None):
    """glazed shopfront with a sign band over it"""
    K.shopfront(b, a, c, z1, fr, y=y, door_at=dr, door_w=dw, bulk=bulk, style=style, wallc=wallc, lamp=lamp, mull=mull, tile=tile, transom=transom, floorc=floorc, leaf=leaf)
    z0, z2 = fz or (z1 + .05, z1 + .68)
    if sign: K.fascia(b, a - .1, c + .1, z0, z2, sign, fg, name, sub, face, trim, out=out, lamps=lamps, size=size)
    if awn: K.awning(b, awn, a, c, z0 - .02, .5, .85)


def steps_up(b, m, x0, x1, n, y0, h): L.steps(b, m, x0, x1, n, y0, h / n, .24)


# ---------------------------------------------------------------- Albert Street
def library(x0, w):
    """Waterloo Public Library, 35 Albert St: fieldstone and concrete, a glazed hall under an upswept concrete canopy"""
    b = B(x0, sy=520); W = w / S; rs = rubble("#a39a92", "#7d6d66", 2.7); cn = plaster("#cfc8ba", .5); fas = metal("#6e4f4c", .45, .5); fr = metal("#3a3d3e", .45); c0, c1 = 2.1, 7.1; dk = plain("#4a453f", .8)
    # stone wings with slit windows
    for a, c in ((0, c0), (c1, W)):
        hs = [((a + c) / 2 - .16 + d, (a + c) / 2 + .16 + d, .7, 3.1) for d in ((-.55, .35) if a < 1 else (-.75,))]
        wall(b, rs, a, c, 0, 3.75, hs if a < 1 else [], reveal=.3)
        if a < 1: windows(b, hs, .3, fr, cols=1, rows=1)
        b.box(cn, a - .25, c + .25, -.75, .5, 3.75, 4.02); b.box(fas, a - .3, c + .3, -.8, .5, 4.02, 4.3)
    b.box(rs, c0 - .3, c0 + .12, -.3, .5, 0, 4.6); b.box(rs, c1 - .12, c1 + .3, -.3, .5, 0, 4.6)
    # the glass hall: two storeys, the name on the concrete band between
    K.shopfront(b, c0 + .12, c1 - .12, 2.55, fr, y=.32, door_at=.5, door_w=1.5, bulk=.12, style="books", wallc="#e4ddcf", floorc="#8b7b66", lamp="#fff0d6", transom=.45, mull=1.1)
    b.box(cn, c0, c1, -.32, .4, 2.55, 3.35); text(b, "WATERLOO PUBLIC LIBRARY", (c0 + c1) / 2, -.34, 2.95, .4, plain("#4b4640", .5), "sans", c1 - c0 - .35, .03)
    n = 3
    for i in range(n):
        a, c = c0 + .12 + (c1 - c0 - .24) * i / n + .05, c0 + .12 + (c1 - c0 - .24) * (i + 1) / n - .05; sash(b, a, c, 3.35, 5.05, .2, fr, cols=2, rows=1, lit=True, t=.07, deep=2.4)
    for i in range(n + 1): x = c0 + .12 + (c1 - c0 - .24) * i / n; b.box(cn, x - .09, x + .09, -.2, .3, 0, 5.1)
    # louvres under the canopy, and the canopy itself: a concrete tray with turned-up ends
    b.box(dk, c0, c1, .5, .6, 5.05, 6.4)
    for x in np.arange(c0 + .1, c1, .17): b.box(cn, x - .035, x + .035, .02, .5, 5.05, 6.35)
    xl, xr = c0 - 1.0, c1 + 1.0; prof = [(-1.7, 6.55), (-1.9, 6.95), (-1.55, 7.1), (1.2, 7.1), (1.2, 6.35), (-.1, 6.2)]
    b.along_x(cn, prof, xl, xr); b.box(fas, xl - .05, xr + .05, -1.62, 1.2, 7.08, 7.4)
    for s, x in ((-1, xl), (1, xr)): b.along_y(cn, [(x, 6.35), (x + s * .32, 6.95), (x + s * .4, 7.55), (x + s * .12, 7.5), (x, 7.05)][::s], -1.7, 1.2); b.along_y(fas, [(x + s * .05, 7.3), (x + s * .42, 7.52), (x + s * .4, 7.7), (x + s * .02, 7.52)][::s], -1.72, 1.2)
    b.box(metal("#2f3538", .4), c1 + .75, c1 + 1.7, -.02, .2, .55, 2.95); b.poly(glass(), [(c1 + .82, -.03, .75), (c1 + 1.63, -.03, .75), (c1 + 1.63, -.03, 2.85), (c1 + .82, -.03, 2.85)]); b.box(cn, c1 + .5, W, -1.15, 0, 0, .55); iron(b, c1 + .55, W - .05, -1.1, .55, 1.45)
    text(b, "35 ALBERT ST", 1.05, -.05, 3.45, .2, metal("#e5dfd2", .3), "sans", 1.7, .02)
    if K.NIGHT: [light(b, "SPOT", (x, -1.2, 6.3), 110, "#ffe6c0", .06, (10, 0, 0), 100) for x in (c0 + 1, c1 - 1)]
    K.shell(b, rs, 0, W, 3.9); b.flush()


def carnegie(x0, w):
    """Carnegie Library, 40 Albert St: red brick on a rough stone basement, a round-arched door in a projecting bay, deep bracketed eaves"""
    b = B(x0, sy=520); W = w / S; rb = brick("#9f4731", "#863a27", "#a07561", .23, .078, .35); rs = rockface("#b39f97", "#8f7a74", .42, .27, "#83776f"); sm = stone("#b09a86", (1.4, .4), wear=.4); fr = paint("#efeadf", .45); dk = paint("#3b2f2b", .5); cx = W / 2; g = 1.35; f2 = g + 2.75; zt = f2 + 2.5; h = 1.35
    for sgn in (-1, 1):      # wings: paired arches over a tripartite window over basement lights
        a, c = (0, cx - h) if sgn < 0 else (cx + h, W); m = (a + c) / 2 + sgn * .05
        bs = [(m - .75, m - .1, .35, 1.05), (m + .1, m + .75, .35, 1.05)]; wall(b, rs, a, c, 0, g, bs, reveal=.2); windows(b, bs, .2, fr, cols=2, rows=1); b.box(sm, a - .03, c + .03, -.08, .05, g - .06, g + .1)
        big = [(m - .85, m + .85, g + .62, g + 2.3)]; up = [(m - .72, m - .1, f2 + .45, f2 + 2.0, .31), (m + .1, m + .72, f2 + .45, f2 + 2.0, .31)]
        wall(b, rb, a, c, g, zt, big + up, reveal=.22); windows(b, big, .22, dk, sm, 3, 2, lk="flat", lm=rb); b.box(dk, m - .82, m + .82, .1, .2, g + 1.68, g + 1.76); windows(b, up, .22, fr, None, 1, 2, lk="arch", lm=rb); b.box(sm, m - .85, m + .85, -.1, .02, f2 + .33, f2 + .45)
        b.box(rb, a if sgn < 0 else c - .3, a + .3 if sgn < 0 else c, -.09, .02, g, zt)
    # the entrance bay stands forward
    e = -.55; q = Batch(b.x, b.y + e); wall(q, rs, cx - h, cx + h, 0, g, [(cx - .55, cx + .55, 0, g)], reveal=.4); q.box(sm, cx - h - .04, cx - .6, -.08, .05, g - .06, g + .1); q.box(sm, cx + .6, cx + h + .04, -.08, .05, g - .06, g + .1)
    dr = (cx - .55, cx + .55, g, g + 2.55, .55); sl = [(cx - 1.12, cx - .82, g + .95, g + 1.75), (cx + .82, cx + 1.12, g + .95, g + 1.75)]; tr = [(cx + d - .27, cx + d + .27, f2 + .5, f2 + 2.0, .27) for d in (-.75, 0, .75)]
    wall(q, rb, cx - h, cx + h, g, zt, [dr, *sl, *tr], reveal=.35); windows(q, sl, .3, dk, sm, 1, 1); windows(q, tr, .25, fr, None, 1, 2, lk="arch", lm=rb); q.box(sm, cx - 1.1, cx + 1.1, -.1, .02, f2 + .38, f2 + .5)
    for r in (.0, .16, .32): lintel(q, rb if r != .16 else brick("#863a27", "#722f1f", "#a07561"), dr[0] - r, dr[1] + r, dr[3] + r, .55 + r, "arch")
    q.box(sm, cx - .13, cx + .13, -.2, .0, g + 2.95, g + 3.3); q.ball(sm, (cx, -.18, g + 3.12), .13, 10)
    for s in (-1, 1): door(q, cx - .55 if s < 0 else cx, cx if s < 0 else cx + .55, g + 2.0, .35, fr, transom=0)
    q.poly(glass(), [(dr[0], .33, g + 2.0), (dr[1], .33, g + 2.0)] + [(x, .33, z) for x, z in K.arch_top(dr[0], dr[1], g + 2.0, .55)]); K.shop_room(q, cx - .55, cx + .55, g + 2.6, .5, "#c9b48c", "#7b5636", 2.5, "books")
    for x in (cx - h, cx + h): q.poly(rb, [(x, 0, g), (x, -e, g), (x, -e, zt), (x, 0, zt)]); q.poly(rs, [(x, 0, 0), (x, -e, 0), (x, -e, g), (x, 0, g)])
    st = plaster("#c5bcad", .5); steps_up(q, st, cx - .8, cx + .8, 6, 0, g); m = metal("#2a2c2e", .4)
    for s in (-1, 1): q.box(rs, cx + s * 1.1 - .2, cx + s * 1.1 + .2, -1.15, 0, 0, 1.0); q.tube(m, (cx + s * .84, -1.4, .95), (cx + s * .84, 0, g + .95), .022, n=6); q.tube(m, (cx + s * .84, -1.4, 0), (cx + s * .84, -1.4, .95), .022, n=6)
    [text(q, t, cx + d, -.1, f2 + .23, .17, sm, "roman", .72, .015) for t, d in (("PUBLIC", -.82), ("LIBRARY", .82))]
    # roof: dentils, deep brown bracketed eaves, low hip
    br = paint("#4a3a33", .6); so = paint("#5f4a40", .7)
    for bb, a, c, y in ((b, -.0, W, 0), (q, cx - h, cx + h, 0)):
        bb.box(br, a - .06, c + .06, y - .1, .1, zt - .28, zt)
        for x in np.arange(a - .4, c + .45, .27): bb.box(br, x - .05, x + .05, y - .62, y, zt + .02, zt + .16)
        bb.box(so, a - .6, c + .6, y - .72, y + .2, zt + .16, zt + .24); bb.box(br, a - .66, c + .66, y - .78, y + .2, zt + .24, zt + .42)
    rf = shingle("#5a4c48"); L.side_roof(b, rf, 0, W, zt + .42, .3, .1, 4.4, .72, 2.2)
    ir = metal("#6d6a66", .5); q.box(br, cx - h + .1, cx + h - .1, -.2, .5, zt + .42, zt + .62)
    for x in np.arange(cx - h + .15, cx + h - .1, .11): q.box(ir, x - .035, x + .035, -.2, -.16, zt + .64, zt + .95)
    q.box(ir, cx - h + .08, cx + h - .08, -.22, -.14, zt + .95, zt + 1.0)
    b.box(plaster("#cfc4b0", .4), W - .95, W - .4, -.06, .05, .45, .85); text(b, "CARNEGIE\n1903", W - .675, -.07, .65, .13, plain("#5a4a40", .8), "roman", .5, .004)
    if K.NIGHT: light(q, "POINT", (cx, -.7, g + 2.4), 60, "#ffcf90", .1)
    K.shell(b, rb, 0, W, zt); q.flush(); b.flush()


def eaves(b, width, z, reach, trim):
    """Folded gutter lip, downpipe with two elbows and wall brackets."""
    m = metal("#72716c", .54, .55)
    b.along_x(trim, [(-reach-.1,z+.02),(-reach,z+.02),(-reach,z-.1),(-reach-.07,z-.1)], -.18, width+.18)
    b.tube(m, (-.18,-reach-.1,z+.02), (width+.18,-reach-.1,z+.02), .017)
    x = width - .09
    points = [(x,-reach-.04,z), (x,-reach-.04,z-.17), (x,-.09,z-.42), (x,-.09,.31), (x,-.32,.1), (x,-.58,.1)]
    for a, c in zip(points, points[1:]): b.tube(trim, a, c, .051, n=10)
    for h in (.46, 1.64, z-.53): b.box(m, x-.057, x+.057, -.148, -.012, h, h+.04)


def chimney(b, x, y, z, w, h, rb):
    b.box(rb, x, x+w, y, y+.5, z, z+h)
    b.box(rb, x-.034, x+w+.034, y-.04, y+.54, z+h-.21, z+h-.15)
    b.box(stone("#938475"), x-.055, x+w+.055, y-.05, y+.55, z+h-.07, z+h)
    b.box(plaster("#88462b"), x+.09, x+w-.09, y+.11, y+.39, z+h, z+h+.13)


def h81(x0, w):
    """81 Albert St: Edwardian red brick with cream trim, a gabled roof and a columned porch"""
    b = B(x0 + 22, sy=520); W = (w - 44) / S; rb = brick("#a24a35", "#8a3d2b", "#b18674", wear=.35); cr = paint("#e8dcae", .5); rf = shingle("#57463f"); sh = shakes("#7a5546"); g = .7; f2 = g + 2.65; zt = f2 + 2.35; st = stone("#8f8a82", (.5, .28))
    b.box(st, 0, W, -.04, .1, 0, g); hs = [(.35, 1.75, g + .75, g + 2.15), (W - 1.45, W - .55, g + .2, g + 2.35), (.55, 1.2, f2 + .5, f2 + 1.85), (W - 1.5, W - .75, f2 + .5, f2 + 1.85)]
    wall(b, rb, 0, W, g, zt, [hs[0], hs[1], hs[3]], reveal=.18); sash(b, *hs[0], .18, cr, cols=2, rows=2, sill=cr); door(b, hs[1][0], hs[1][1], g + 2.35, .18, cr, wood("#6b3f26", .45), transom=.35, panels=True, glassy=False); L_ = hs[3]; sash(b, *L_, .18, cr, cols=1, rows=2, sill=cr)
    # cream corner bay upstairs
    for a, c, ya, yb in ((.25, .7, 0, -.45), (.7, 1.6, -.45, -.45), (1.6, 2.05, -.45, 0)):
        b.poly(cr, [(a, ya, f2 + .1), (c, yb, f2 + .1), (c, yb, zt), (a, ya, zt)])
    b.box(plain("#2a2f33", .1, .8), .82, 1.48, -.47, -.45, f2 + .75, f2 + 1.95); bar(b, cr, .82, 1.48, f2 + 1.33, f2 + 1.39, -.47, .02); b.box(cr, .15, 2.15, -.5, 0, f2, f2 + .12)
    for x in (.31, .64, .76, 1.49, 1.58, 1.95):
        y = max(-.45, abs(x-1.15) - .9)
        b.box(cr, x, x+.05, y-.055, y+.06, f2+.1, zt)
    b.box(cr, .67, 1.63, -.55, -.44, f2+.65, f2+.74)
    b.box(cr, .65, 1.65, -.53, -.44, f2+2, f2+2.11)
    b.poly(glass(), [(.82,-.48,f2+.75),(1.48,-.48,f2+.75),(1.48,-.48,f2+1.95),(.82,-.48,f2+1.95)])
    ht = 2.0; b.along_y(sh, [(-.1, zt), (W + .1, zt), (W / 2, zt + ht)], -.02, .2); L.gable_roof(b, rf, 0, W, zt, ht, -.45, 2.4, .4, .13, cr); sash(b, W / 2 - .7, W / 2 - .1, zt + .35, zt + 1.15, .0, cr); sash(b, W / 2 + .1, W / 2 + .7, zt + .35, zt + 1.15, .0, cr)
    # porch
    pz = g + 2.35; b.box(st, W - 2.35, W + .1, -1.5, 0, 0, g); b.box(wood("#8d8276", .7, .14, 1), W - 2.4, W + .15, -1.55, 0, g, g + .06)
    for x in (W - 2.2, W - 1.75, W - .1): b.lathe(cr, x, -1.38, [(.13, g), (.13, g + .1), (.09, g + .15), (.075, pz - .15), (.12, pz - .08), (.12, pz)], 14)
    picket(b, cr, W - 2.2, W - 1.6, -1.4, g + .06, g + .85); b.box(cr, W - 2.4, W + .15, -1.55, 0, pz, pz + .28); L.gable_roof(b, rf, W - 2.4, W + .15, pz + .28, .75, -1.65, 0, .1, .09, cr); b.along_y(cr, [(W - 2.4, pz + .28), (W + .15, pz + .28), (W - 1.125, pz + 1.03)], -1.5, -1.4); L.steps(b, st, W - 1.5, W - .4, 4, -1.5, g / 4, .22)
    for x in (W/2-.7, W/2+.1):
        b.box(plain("#26333b", .2), x+.05, x+.55, -.067, -.05, zt+.4, zt+1.10)
        bar(b, cr, x, x+.6, zt+.72, zt+.76, -.07)
        bar(b, cr, x+.28, x+.32, zt+.4, zt+1.10, -.07)
    chimney(b, W-.9, 1, zt+.3, .5, 1.8, rb)
    K.shell(b, rb, 0, W, zt); b.flush()


def h85(x0, w):
    """85 Albert St, home: a 1916 Craftsman house in orange-red brick, half-timbered above, with a porch recessed under the long front roof"""
    b = B(x0 + 8, sy=520); W = (w - 16) / S; rb = brick("#b2532f", "#9c4627", "#a8694f", .23, .078, .25); sc = stone("#b0a797", (.55, .26), wear=.35); st = plaster("#d9d5cb", .25); tb = paint("#8c8d8c", .5); fr = paint("#f7f5ef", .4, .1); rf = shingle("#6f6d6e", .3, .14); g = .85; ez = g + 2.6; cap = stone("#a99f90", (2, .3), wear=.3)
    b.box(sc, 0, W, -.03, .1, 0, g - .1); b.box(rb, 0, W, -.02, .1, g - .1, g)
    p0, p1 = .62, 3.35; d0, d1 = .92, 1.95          # the porch opening, and the steps into it
    wall(b, rb, 0, W, g, ez, [(p0, p1, g, ez - .28), (3.95, 5.25, g + .72, g + 2.2)], reveal=.32)
    sash(b, 3.95, 5.25, g + .72, g + 2.2, .2, fr, cols=6, rows=4, meet=False, t=.05, lit=True, sill=cap); [b.box(fr, x - .04, x + .04, .1, .2, g + .72, g + 2.2) for x in (4.383, 4.817)]
    # inside the porch
    yb = 1.55; b.poly(rb, [(p0 - .4, yb, g), (p1 + .4, yb, g), (p1 + .4, yb, ez), (p0 - .4, yb, ez)]); b.poly(rb, [(p0 - .05, .3, g), (p0 - .05, yb, g), (p0 - .05, yb, ez), (p0 - .05, .3, ez)]); b.poly(rb, [(p1 + .05, yb, g), (p1 + .05, .3, g), (p1 + .05, .3, ez), (p1 + .05, yb, ez)]); b.box(wood("#8b8378", .7, .13, 1), p0 - .1, p1 + .1, .05, yb, g - .04, g); b.box(paint("#cfd0cb", .6), p0 - .1, p1 + .1, .3, yb, ez - .22, ez - .18)
    door(b, d0, d1, g + 2.12, yb - .02, fr, paint("#f3f1ea", .35, .1), transom=0, glassy=True); sash(b, 2.2, 3.2, g + .65, g + 1.95, yb - .02, fr, cols=4, rows=3, meet=False, lit=True, t=.05)
    b.box(rb, d1 + .12, p1 + .02, -.02, .28, g, g + .72); b.box(cap, d1 + .06, p1 + .08, -.08, .34, g + .72, g + .84)     # brick half wall with a stone sill
    b.along_y(tb, [(p0, ez - .28), (p1, ez - .28), (p1, ez - .02), (p0, ez - .02)], -.04, .06)
    for x in (.03, 3.42): b.box(cap, x, x + .56, -.09, .0, g + 1.62, g + 1.74)
    b.lathe(plain("#f3efe4", .4), 0, 0, [], 3); b.tube(plain("#2c2a28", .4), (.31, -.05, g + 1.95), (.31, -.03, g + 1.95), .15, n=20); b.tube(plain("#f5f1e6", .4), (.31, -.06, g + 1.95), (.31, -.05, g + 1.95), .125, n=20); text(b, "85", .31, -.065, g + 1.95, .15, plain("#2c2a28", .4), "serif", None, .004)
    L.steps(b, plaster("#c9c5bc", .4), d0 - .12, d1 + .02, 5, -.02, g / 5, .24); m = fr
    for x in (d0 - .16, d1 + .05):
        b.box(m, x - .035, x + .035, -1.28, -1.21, 0, 1.0); b.along_x(m, [(-1.28, .92), (-1.28, 1.0), (0, g + .98), (0, g + .9)], x - .035, x + .035); b.along_x(m, [(-1.28, .42), (-1.28, .48), (0, g + .5), (0, g + .44)], x - .02, x + .02)
    # the long front slope over the porch, then the half-timbered gable
    z1 = ez + .02; z2 = z1 + 1.0; ov = .4; b.poly(rf, [(-ov, -.55, z1), (W + ov, -.55, z1), (W + ov, .25, z2), (-ov, .25, z2)]); b.box(tb, -ov, W + ov, -.6, -.53, z1 - .16, z1 + .02); b.poly(tb, [(-ov, 0, z1 - .14), (W + ov, 0, z1 - .14), (W + ov, -.55, z1 - .14), (-ov, -.55, z1 - .14)])
    b.poly(st, [(-.02, .02, z1 - .1), (.02, .02, z1 - .1), (.02, .6, z2), (-.02, .6, z2)])
    a, c = .5, W - .3; cx = (a + c) / 2; zb = z2 - .12; k = 1.16; zs = zb + 1.12; ap = zs + (c - a) / 2 * k
    hs = [(cx - 1.62, cx - .38, zb + .55, zb + 1.85), (cx + .72, cx + 1.42, zb + .55, zb + 1.8)]; at_ = (cx - .28, cx + .4, zb + 2.36, zb + 3.1); yy = .2
    q = Batch(b.x, b.y + yy); wall(q, st, a, c, zb, zs, [(h[0], h[1], h[2], min(h[3], zs)) for h in hs], reveal=.14)
    def edge(x): return zs + ((x - a) if x < cx else (c - x)) * k
    xs = sorted({a, c, cx, *[v for h in hs for v in h[:2]], *at_[:2]})
    for xa, xb in zip(xs, xs[1:]):         # the gable above, cut around the windows
        lo = zs
        for h in hs:
            if h[0] <= xa and xb <= h[1]: lo = max(lo, h[3])
        if at_[0] <= xa and xb <= at_[1]: q.poly(st, [(xa, 0, lo), (xb, 0, lo), (xb, 0, at_[2]), (xa, 0, at_[2])]); lo = at_[3]
        q.poly(st, [(xa, 0, lo), (xb, 0, lo), (xb, 0, edge(xb)), (xa, 0, edge(xa))])
    sash(q, *hs[0], .14, fr, cols=4, rows=4, meet=False, t=.05, lit=K.NIGHT, sill=tb); q.box(fr, (hs[0][0] + hs[0][1]) / 2 - .05, (hs[0][0] + hs[0][1]) / 2 + .05, .04, .14, hs[0][2], hs[0][3]); sash(q, *hs[1], .14, fr, cols=2, rows=4, meet=False, t=.05, sill=tb); sash(q, *at_, .14, fr, cols=2, rows=2, meet=False, t=.05, sill=tb, lit=False)
    for h in (*hs, at_): q.box(tb, h[0] - .1, h[1] + .1, -.045, 0, h[3], h[3] + .1); q.box(tb, h[0] - .1, h[0], -.045, 0, h[2] - .05, h[3]); q.box(tb, h[1], h[1] + .1, -.045, 0, h[2] - .05, h[3])
    for x in (a + .06, cx - 1.95, cx - .05, cx + 1.7 if cx + 1.7 < c - .1 else c - .1):        # the grey timbering
        top = edge(x) - .1; q.box(tb, x - .055, x + .055, -.04, 0, zb, top)
    q.box(tb, a, c, -.045, 0, zb + 2.05, zb + 2.17); q.box(tb, a, c, -.045, 0, zb, zb + .12); q.box(tb, cx + .02 + .5, cx + .62 + .02, -.04, 0, zb + 2.17, edge(cx + .6) - .1); q.box(tb, cx - .62, cx - .5, -.04, 0, zb + 2.17, edge(cx - .55) - .1)
    L.gable_roof(q, rf, a, c, zs, ap - zs, -.5, 3.2, .42, .12, tb); q.flush()
    # the main roof behind, running along the street
    b.poly(rf, [(-ov, .25, z2), (W + ov, .25, z2), (W + ov, 2.6, z2 + 2.35), (-ov, 2.6, z2 + 2.35)]); b.box(tb, -ov - .04, -ov + .06, .1, .3, z2 - .3, z2)
    chimney(b, W-.35, 1.9, z2+1.6, .45, 1.7, rb)
    eaves(b, W, z1, .61, tb)
    for x in (d0-.16, d1+.05):
        for i in range(1, 6):
            t = i/6
            b.box(m, x-.016, x+.016, -1.27+t*1.25, -1.24+t*1.25, .44+g*t, .95+g*t)
    if K.NIGHT: light(b, "POINT", (d1 + .3, .8, ez - .5), 55, "#ffcf90", .1)
    b.poly(plain("#6d5a3e", .95), [(d0 + .05, .9, g + .012), (d1 - .05, .9, g + .012), (d1 - .05, 1.45, g + .012), (d0 + .05, 1.45, g + .012)])
    for x in (0, W): b.poly(rb, [(x, 0, 0), (x, 2.6, 0), (x, 2.6, ez), (x, 0, ez)])
    b.flush()


def h87(x0, w):
    """87 Albert St: a small 1866 house in brown cedar shingles"""
    b = B(x0 + 14, sy=518); W = (w - 28) / S; sh = shakes("#6b4634"); fr = paint("#eeeae0", .45); rf = shingle("#7c7d80", .3, .15); zt = 2.75; hs = [(.55, 1.2, .95, 2.1), (W - 1.25, W - .55, .95, 2.1), (1.85, 2.6, .12, 2.2)]
    eaves(b, W, zt, .45, fr)
    wall(b, sh, 0, W, 0, zt, hs, reveal=.1, rev=fr); [sash(b, *h, .1, fr, cols=1, rows=2, sill=fr) for h in hs[:2]]; door(b, *hs[2][:2], 2.2, .1, fr, paint("#3a3f42", .4), transom=0, glassy=True); K.wall_lamp(b, 2.85, 1.9)
    L.side_roof(b, rf, 0, W, zt, 2.0, 0, 3.6, .4, 0, fr); b.box(brick("#9a4a36", "#833b29"), W * .55, W * .55 + .5, 1.9, 2.4, zt + 1.2, zt + 2.9); L.steps(b, stone("#8f8a82"), 1.75, 2.7, 1, -.02, .12, .3); K.shell(b, sh, 0, W, zt); b.flush()


def dawb(x0, w):
    """The Dr. Alvin Woods Building (DAWB), built in 1970 as the Central Teaching Building: five storeys, five wide bays between tall pale piers,
    each with slim windows over brown brick, on a ground floor set back under a ledge. The quad's white arch stands beside it"""
    bx = x0 + 268; b = B(bx, sy=506); W = 740 / S; cc = plaster("#d8d0c0", .45); cd = plaster("#c3baa9", .5); rb = brick("#7a5142", "#684236", "#94867a", .23, .078, .4); fr = metal("#4a4540", .45); fin = plaster("#cbbfa9", .4); cap = metal("#5a5650", .5)
    g, lg, fh, nf = 2.9, .24, 1.45, 4; z0 = g + lg; zt = z0 + fh * nf; n = 5; pw = .36; pit = (W - pw) / n
    for i in range(n):
        a, c = pw + pit * i, pit * (i + 1); q = Batch(b.x, b.y + .16); m, t = 4, .1; cw = (c - a) / m; hs = [(a + cw * k + t, a + cw * (k + 1) - t, z0 + fh * f + .5, z0 + fh * (f + 1) - .1) for f in range(nf) for k in range(m)]
        wall(q, rb, a, c, z0, zt, hs, reveal=.16)
        for j, h in enumerate(hs): sash(q, *h, .16, fr, cols=1, rows=2, lit=None if not K.NIGHT else (i * 7 + j * 5) % 11 < 4, t=.035)
        for k in range(m + 1): x = a + cw * k; q.box(fin, max(a, x - .05), min(c, x + .05), -.07, .02, z0, zt)
        q.flush()
    for i in range(n + 1): x = pit * i; b.box(cc, x, x + pw, -.16, .6, 0, zt + .02)          # the piers run from the ground to the roof
    b.box(cc, -.06, W + .06, -.2, .5, g, z0); b.box(cc, -.06, W + .06, -.2, .6, zt, zt + .3); b.box(cap, -.1, W + .1, -.24, .6, zt + .3, zt + .36)
    # ground floor: brick and glass, set back in the shade
    q = Batch(b.x, b.y + .95); d0, d1 = pw + pit * 2, pit * 3
    for i in range(n):
        a, c = pw * .5 + pit * i, pw * .5 + pit * (i + 1)
        if i == 2: continue
        wall(q, rb, a, c, 0, g, [(a + .5, c - .5, .75, 2.55)], reveal=.12); q.box(cd, a + .44, c - .44, -.05, .05, .67, .75); sash(q, a + .5, c - .5, .75, 2.55, .12, fr, cols=4, rows=1, lit=True, t=.05)
    K.shopfront(q, d0 - pw * .5, d1 + pw * .5, g, fr, y=.05, door_at=.5, door_w=1.5, bulk=.1, style="lobby", wallc="#5b3a86", floorc="#b9b4aa", lamp="#fff4e2", transom=.5)
    q.box(paint("#e9e4d6", .6), 0, W, -.95, .1, g - .03, g); q.flush()
    if K.NIGHT: [light(b, "AREA", (pit * (i + .5) + pw / 2, .45, g - .08), 30 if i != 2 else 60, "#fff0d8", 1.2) for i in range(n)]
    # the entrance: a purple canopy with the name, steps and rails
    p = paint("#4b2a78", .35, .1); e = Batch(b.x, b.y); mx = (d0 + d1) / 2; e.box(p, d0 - .3, d1 + .3, -1.0, .1, 2.42, 2.86); e.box(paint("#e6b93c", .4), d0 - .3, d1 + .3, -1.012, -1.0, 2.42, 2.47); text(e, "DR. ALVIN WOODS BUILDING", mx, -1.015, 2.67, .19, paint("#fbf7ee", .4, 0), "sans", d1 - d0 + .3, .01)
    [e.tube(metal("#8f9296", .3), (x, -.92, 0), (x, -.92, 2.42), .035, n=10) for x in (d0 - .2, d1 + .2)]; st = plaster("#bdb5a6", .5); e.box(st, d0 - .5, d1 + .5, -1.25, .95, 0, .1); e.box(st, d0 - .7, d1 + .7, -1.55, .95, 0, .05); e.flush()
    text(b, "DAWB", pit * 4 + pw + (pit - pw) / 2, -.215, g + lg / 2, .2, plain("#3f3a34", .5), "sans", None, .012)
    # rooftop plant room
    b.box(plaster("#a89d8c", .6), 0, W, .5, 4.4, zt + .2, zt + .24); b.box(cd, W * .34, W * .72, 2.0, 4, zt, zt + .62); b.box(cap, W * .33, W * .73, 1.95, 4, zt + .62, zt + .7); K.shell(b, rb, 0, W, zt); b.flush()
    # the quad: the white arch on four columns, a brick wall under Boston ivy, stone paving
    a = B(x0 + 158, sy=530); wh = paint("#f3f0e8", .5, .2); pv = K.pavers("#b8aea0", (.6, .6), 0, .008, .12); a.box(pv, -1.75, 1.75, -.9, 1.6, -.02, .025); H = 2.45
    for s in (-1, 1):
        for y in (0, .5): a.lathe(wh, s * 1.12, y, [(.17, 0), (.17, .1), (.125, .14), (.115, H - .15), (.16, H - .08), (.16, H)], 20)
        a.box(wh, s * 1.12 - .3, s * 1.12 + .3, -.22, .72, H, H + .26)
    k = 22; R1, R0 = 1.32, .98
    for i in range(k):
        t0, t1 = math.pi * i / k, math.pi * (i + 1) / k; f = lambda r, t, y: (r * math.cos(t), y, H + .26 + r * math.sin(t))
        a.poly(wh, [f(R1, t0, -.1), f(R1, t1, -.1), f(R0, t1, -.1), f(R0, t0, -.1)]); a.poly(wh, [f(R1, t1, -.1), f(R1, t0, -.1), f(R1, t0, .6), f(R1, t1, .6)]); a.poly(wh, [f(R0, t0, -.1), f(R0, t1, -.1), f(R0, t1, .6), f(R0, t0, .6)])
    a.flush()


def ivywall(px, sy, w, h):
    """a low campus wall covered in Boston ivy, bare stems in winter"""
    b = at(px, sy); rb = brick("#7a5142", "#684236", "#94867a", .23, .078, .4); b.box(rb, -w / 2, w / 2, 0, .3, 0, h); b.box(plaster("#cbbfa9", .4), -w / 2 - .05, w / 2 + .05, -.05, .35, h, h + .1); b.flush()
    r = np.random.default_rng(8); n = 5200 if not K.WINTER else 0
    if n:
        x = r.uniform(-w / 2, w / 2, n); top = h * (.72 + .26 * np.sin(x * 2.3 + 1) * np.cos(x * 5.1)); z = r.uniform(.02, 1, n) ** .8 * top; pts = np.stack([x, r.uniform(-.13, -.02, n), z], 1)
        P.put(P.leaves_mesh(pts, .1, r, K.leaf("#4f7430"), .2), (px / S, K.depth(sy), 0))


def science(x0, w):
    """Laurier's Science Building: pale rose brick with maroon bands, ribbons of blue-green glass, a small green-roofed entrance"""
    b = B(x0, sy=514); W = w / S; rb = brick("#b89a8e", "#a68678", "#a3948a", .3, .1, .3); bd = brick("#7d4a48", "#6e3f3e", "#8f7a74", .3, .1, .3); fr = metal("#39444a", .4); gl = metal("#6fa6ad", .12, .85); cap = metal("#6d5a58", .5); lo = 4.6
    def ribbon(q, a, c, z, h=.62):
        q.box(fr, a, c, -.02, .1, z, z + h); n = max(1, int((c - a) / .42))
        for i in range(n): xa = a + (c - a) * i / n; q.box(gl if (i * 7 + int(z * 3)) % 5 else plain("#274047", .1, .8), xa + .025, xa + (c - a) / n - .025, -.035, -.02, z + .05, z + h - .05)
    def bands(q, a, c, zs):
        for z in zs: q.box(bd, a, c, -.025, 0, z, z + .1)
    b.box(rb, .3, W - 2.6, 0, .4, 0, 9.0); bands(b, .3, W - 2.6, (4.9, 5.25, 7.0, 8.45, 8.65)); ribbon(b, .5, W - 2.8, 5.75); ribbon(b, .5, W - 2.8, 7.55); b.box(cap, .24, W - 2.55, -.08, .4, 9.0, 9.14)
    for x in (2.2, 3.4, 4.6): b.box(fr, x, x + .34, -.03, .1, 4.15, 4.75); b.box(gl, x + .04, x + .3, -.04, -.03, 4.19, 4.71)
    q = Batch(b.x, b.y - .9); a, c = W - 5.4, W; q.box(rb, a, c, 0, 1.2, 0, 6.5); bands(q, a, c, (3.0, 3.25, 5.75, 5.95)); q.box(cap, a - .06, c + .06, -.08, 1.2, 6.5, 6.64)
    text(q, "WILFRID\nLAURIER\nUNIVERSITY", a + 3.0, -.03, 4.72, .62, metal("#5b4247", .4), "roman", 3.7, .05); q.box(paint("#4d2a6e", .4, .1), a + .28, a + .98, -.06, 0, 4.0, 5.5); text(q, "W\nL\nU", a + .63, -.07, 4.76, .4, paint("#e6bd4a", .35, 0), "serif", .4, .01)
    # entrance: a gabled porch with a green metal roof
    e = Batch(b.x, b.y - 1.1); d0, d1 = 1.85, 4.15; e.box(rb, d0 - .5, d0, 0, 1.2, 0, 3.05); e.box(rb, d1, d1 + .5, 0, 1.2, 0, 3.05); K.shopfront(e, d0, d1, 2.6, fr, y=.35, door_at=.5, door_w=1.5, bulk=.1, style="books", wallc="#d9d6cd", floorc="#9a9a98", lamp="#fff1dc", transom=.45)
    e.box(paint("#e9e4d6", .5), d0 - .55, d1 + .55, -.06, 1.2, 2.6, 3.05); text(e, "SCIENCE BUILDING", (d0 + d1) / 2, -.08, 2.83, .27, paint("#4d2a6e", .4, 0), "sans", 2.6, .015); cx = (d0 + d1) / 2; L.gable_roof(e, seam("#5f8f80", .34), d0 - .5, d1 + .5, 3.05, .95, -.25, 1.4, .18, .1, metal("#4e7a6c", .5)); e.along_y(rb, [(d0 - .5, 3.05), (d1 + .5, 3.05), (cx, 4.0)], 0, .2)
    b.box(rb, 4.4, W - 5.4, -.7, .2, 0, 2.6); b.box(bd, 4.4, W - 5.4, -.72, -.7, 2.2, 2.3); b.box(cap, 4.35, W - 5.35, -.76, .2, 2.6, 2.72)
    if K.NIGHT: light(e, "AREA", (cx, -.2, 2.55), 45, "#fff0d8", 1.4); light(q, "SPOT", (a + 2.8, -2.6, .3), 260, "#ffe9cc", .1, (118, 0, 0), 75)
    K.shell(b, rb, .3, W - 2.6, 9); q.poly(rb, [(a, 0, 0), (a, 1.2, 0), (a, 1.2, 6.5), (a, 0, 6.5)]); e.flush(); q.flush(); b.flush()


def green(x0, w):
    L.gazebo(x0 + 170)


# ---------------------------------------------------------------- King Street North, east side
def stop(x0, w): pass


def mortys(x0, w):
    """Morty's Pub, 272 King St N. Pale single-storey frontage and red patio rails"""
    b = B(x0); W = w / S; rb = plaster("#ded8c9", .24); fr = metal("#24282a", .45); red = paint("#b61b23", .38); top = 4.7
    b.box(rb, 0, W, 0, .4, 3.25, top); b.box(metal("#2c3032", .5), -.05, W + .05, -.12, .4, top, top + .14)
    for x in (0, 2.35, W - 2.7, W - .35): b.box(rb, x, x + .35, -.06, .5, 0, 3.3)
    store(b, .35, 2.35, 3.0, fr, style="bar", wallc="#8a5a3a", dr=None, tile=rb, bulk=.8); store(b, W - 2.35, W - .35, 3.0, fr, style="bar", wallc="#8a5a3a", dr=None, tile=rb, bulk=.8); store(b, 2.7, W - 2.7, 3.0, fr, style="bar", wallc="#8a5a3a", dr=.5, dw=1.05, bulk=.15)
    for a, c in ((.2, 2.48), (W-2.48, W-.2)):
        K.awning(b, cloth("#f5f0df"), a, c, 3.17, .36, .72)
        iron(b, a, c, -2.1, .06, .94, red, .155)
        b.box(red, a-.04, c+.04, -2.18, -2.04, .94, 1.02)
        for x in (a,c):
            b.box(red, x-.045, x+.045, -2.16,-2.04, 0,1.07)
    b.box(fr, W/2-2.08, W/2+2.08, -.16, .02, 3.26, 4.48)
    b.box(paint("#fff7ec"), W/2-2, W/2+2, -.18, -.16, 3.33, 4.41)
    text(b, "Morty's", W/2-.42, -.22, 3.88, .94, red, "slab", 2.85, .035)
    text(b, "PUB", W/2+1.43, -.22, 3.77, .43, fr, "tall", .85, .025)
    lights_over(b, (1.2, W/2, W-1.2), 4.7); K.shell(b, rb, 0, W, top); b.flush()
    for offset in (62, w-62): P.patio(x0 + offset, "#edb732", "#ffda64", 550)
    P.aframe(x0+115, "BEST", "WINGS", 552)



def ethels(x0, w):
    """Ethel's Lounge, 114 King St N: a low roadside lounge with its neon sign and a fenced patio """
    b = B(x0); W = w / S; sd = brick("#844932","#693826"); st = brick("#ad674b","#844e37"); fr = paint("#2a1f1c", .45); top = 4.3; wd = wood("#6a4a35", .7, .13, 2)
    wall(b, st, 0, W, 0, 3.0, [(.4, 2.5, .95, 2.45), (3.35, 4.3, .02, 2.45)], reveal=.25); K.shop_room(b, .3, 4.5, 2.7, .3, "#6a3040", "#5a3a2a", 3, "bar", "#ff9fb8")
    for x in (.4, 1.42, 2.44): bar(b, fr, x, x + .07, .95, 2.45, .2)
    b.box(fr, .35, 2.55, .1, .2, .9, .98); b.box(fr, .4, 2.5, .15, .2, 2.4, 2.47); b.poly(glass(reflect=.14), [(.4, .19, .95), (2.5, .19, .95), (2.5, .19, 2.45), (.4, .19, 2.45)]); door(b, 3.35, 4.3, 2.45, .25, fr, paint("#7a2230", .4), transom=0, glassy=True)
    b.box(sd, -.03, W + .03, -.1, .3, 3.0, top); b.box(fr, -.08, W + .08, -.16, .35, top, top + .12); b.box(fr, -.03, W + .03, -.13, .3, 2.94, 3.04)
    # the neon sign from the Detroit original
    b.box(metal("#1d1a1e", .5), .55, 3.55, -.34, -.12, 3.12, 4.22); text(b, "Ethel's", 2.05, -.36, 3.82, .62, glow("#ff5f8f", 9 if K.NIGHT else 2.2), "script", 2.5, .02); text(b, "LOUNGE", 2.05, -.36, 3.32, .3, glow("#63d9ff", 8 if K.NIGHT else 1.8), "deco", 2.0, .015, spacing=1.3)
    if K.NIGHT: light(b, "POINT", (2.0, -.9, 3.6), 60, "#ff8fb0", .2)
    text(b, "114 KING ST N", 4.55, -.115, 3.35, .17, paint("#e6d9bf", .4, 0), "sans", 1.4, .006)
    for a, c in ((.05, 2.9),):        # patio fence
        for x in np.arange(a, c, .16): b.box(wd, x, x + .14, -1.02, -.98, .05, .95)
        b.box(wd, a, c, -1.05, -.95, .95, 1.0); b.box(wd, a - .02, a + .06, -1.0, 0, .05, 1.0)
    # Twin posts and an illuminated letter board by the patio.
    xx = W-.84
    for dx in (-.52,.52): b.box(fr, xx+dx-.04, xx+dx+.04, -1.74,-1.65, 0,5.9)
    b.box(fr, xx-.84, xx+.84, -1.82,-1.61, 4.51,6.04)
    b.box(paint("#ab1925"), xx-.79, xx+.79, -1.85,-1.82, 5.14,5.99)
    white = glow("#fff7d6", 1.4 if K.NIGHT else .86)
    text(b, "Ethel's", xx-.18, -1.88, 5.7, .4, white, "script", 1.08, .012)
    text(b, "LOUNGE", xx-.18, -1.88, 5.32, .18, white, "sans", 1, .01)
    pts = [(.32,5.78),(.68,5.78),(.5,5.55),(.32,5.78),(.5,5.55),(.5,5.33),(.39,5.33),(.61,5.33)]
    for (u,z),(v,h) in zip(pts,pts[1:]): b.tube(white,(xx+u,-1.89,z),(xx+v,-1.89,h),.016,n=6)
    b.box(white, xx-.78, xx+.78,-1.85,-1.82,4.58,5.08)
    text(b, "114 KING ST N", xx, -1.88, 4.82, .18, plain("#15171b"), "cond", 1.37, .005)
    K.shell(b, st, 0, W, top); b.flush(); P.patio(x0 + 70, "#6b2f3a", "#f0e4d0", 547)


def caesar(x0, w):
    """1858 Caesar Bar, 90 King St N, in the old Harmony Lunch: a white patterned parapet, a row of black gooseneck lamps and a roll-up glass front"""
    b = B(x0); W = w / S; wh = paint("#eceae3", .5, .3); bk = plain("#23262a", .5); fr = metal("#1f2225", .45); wd = wood("#3f3430", .6, .12, 2); z0 = 3.0; top = 4.95
    b.box(wh, 0, W, -.14, .35, z0, top); b.box(fr, -.03, W + .03, -.17, .4, top, top + .07); b.box(fr, 0, W, -.16, 0, z0 - .06, z0)
    for r, z in enumerate(np.arange(z0 + .12, top - .05, .2)):
        for x in np.arange(.12 + (.11 if r % 2 else 0), W - .05, .22): b.box(bk, x, x + .035, -.155, -.14, z, z + .075); b.box(plain("#cfccc4", .6), x + .035, x + .07, -.15, -.14, z - .03, z + .05)
    text(b, "1858 CAESAR BAR", W / 2, -.18, 3.92, .62, paint("#b03a40", .4, .1), "round", W - .7, .06); lights_over(b, np.arange(.5, W, 1.15), top + .02, .7)
    for a, c in ((0, .32), (3.55, 3.95), (W - .3, W)): b.box(wd, a, c, -.08, .5, 0, z0)
    K.shop_room(b, .32, W - .3, z0, .45, "#7a4a38", "#5d4030", 3.6, "bar"); bar(b, fr, .32, 3.55, .5, .62, .25); b.box(paint("#b4623a", .6, .5), .28, 3.6, -.2, .25, .12, .5); b.box(stone("#a39c90"), .28, 3.6, -.12, .25, 0, .12)
    for i in range(6): x = .32 + 3.23 * i / 5; bar(b, fr, x - .035, x + .035, .5, 2.75, .25, .06)
    for z in (1.05, 1.6, 2.15, 2.72): bar(b, fr, .32, 3.55, z, z + .06, .25, .06)
    b.poly(glass(reflect=.14), [(.32, .24, .5), (3.55, .24, .5), (3.55, .24, 2.75), (.32, .24, 2.75)]); b.box(wd, .3, 3.6, 0, .3, 2.75, z0)
    door(b, 3.95, W - .3, 2.75, .55, fr, transom=.4); text(b, "90 KING ST N", W - .85, .1, 2.86, .13, wh, "sans", 1, .01); K.shell(b, wh, 0, W, top); b.flush()


def midnight(x0, w):
    """Midnight Run Cafe, 84 King St N, once the 1889 street-railway office: white-painted brick with a red cornice"""
    b = B(x0); W = w / S; wb = siding("#ded8cd", .13); rd = paint("#a4502f", .5, .4); fr = paint("#e9e4d8", .45); dk = paint("#1b2036", .4); top = 7.3
    hs = [(c - .42, c + .42, 4.15, 5.75) for c in (.8, W / 2, W - .8)]; wall(b, wb, 0, W, 3.4, top, hs, reveal=.15, rev=fr); windows(b, hs, .15, fr, fr, 1, 2, lk="flat", lm=fr)
    cornice(b, rd, 0, W, top - .45, .5, .42, 0); b.box(rd, 0, W, -.05, .02, top - .75, top - .45)
    store(b, .15, W - .15, 2.7, dk, "Midnight Run", "CAFÉ · 84 KING ST N", paint("#1b2036", .4), paint("#f0d68a", .4, 0), "deco", "cafe", "#5a628a", lamps=3, dr=.5, trim=fr); b.box(wb, 0, .15, -.03, .5, 0, 3.45); b.box(wb, W - .15, W, -.03, .5, 0, 3.45); K.shell(b, brick("#cfc6bb", "#b9aea2", "#d8d0c6", painted=True), 0, W, top); b.flush()


def rebel(x0, w):
    """Rebel Rebel, 78 King St N: the 1907 Fischer house. White-painted brick, stacked bays, a balcony over the porch and a gabled dormer"""
    b = B(x0, sy=522); W = w / S; wb = brick("#e4e1da", "#d3cfc7", "#c4c0b8", painted=True, wear=.25); cr = paint("#ece8de", .5); tn = siding("#cfc5b6", .09); fr = paint("#f5f2ea", .4); rf = shingle("#6a5146"); g = 1.0; f2 = g + 2.55; zt = f2 + 2.3
    b.box(wb, 0, W, -.05, .1, 0, g); hs = [(4.75, 5.55, g + .75, g + 2.1), (4.75, 5.55, f2 + .5, f2 + 1.75), (2.55, 3.45, g, g + 2.3), (2.5, 3.5, f2 + .05, f2 + 1.95)]; wall(b, wb, 0, W, g, zt, hs, reveal=.18); windows(b, hs[:2], .18, fr, cr, 2, 2); door(b, *hs[2][:2], g + 2.3, .18, fr, wood("#a4622f", .4), transom=.3); door(b, *hs[3][:2], f2 + 1.95, .18, fr, fr, transom=0)
    # the bay on the left, both floors
    pts = [(.35, 0), (.75, -.6), (1.85, -.6), (2.25, 0)]
    for z in (g, f2):
        for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
            P4 = lambda t, zz, o=0: (xa + (xb - xa) * t, ya + (yb - ya) * t - o, zz)
            b.poly(tn, [P4(0, z - .1), P4(1, z - .1), P4(1, z + .75), P4(0, z + .75)]); b.poly(cr, [P4(0, z + .75), P4(1, z + .75), P4(1, z + 2.45), P4(0, z + 2.45)]); b.poly(plain("#2f3a40", .08, .9), [P4(.14, z + .85, .02), P4(.86, z + .85, .02), P4(.86, z + 2.1, .02), P4(.14, z + 2.1, .02)]); b.poly(fr, [P4(.12, z + 1.45, .035), P4(.88, z + 1.45, .035), P4(.88, z + 1.52, .035), P4(.12, z + 1.52, .035)])
        b.poly(cr, [(x, y - .06, z + 2.36) for x, y in pts]); b.along_x(cr, [(0, z + 2.3), (-.66, z + 2.3), (-.66, z + 2.42), (0, z + 2.42)], .68, 1.92)
    b.poly(wb, [(p[0], p[1], 0) for p in pts][::-1]); [b.poly(wb, [(*p, 0), (*q, 0), (*q, g - .1), (*p, g - .1)]) for p, q in zip(pts, pts[1:])]
    # porch with a balcony
    dk = wood("#a8a196", .7, .13, 1); b.box(wb, 2.3, 4.0, -1.35, 0, 0, g - .06); b.box(dk, 2.25, 4.05, -1.4, 0, g - .06, g)
    for x in (2.4, 3.9): b.box(cr, x - .07, x + .07, -1.32, -1.18, g, f2 - .3)
    b.box(tn, 2.25, 4.05, -1.4, 0, f2 - .45, f2 - .05); b.box(cr, 2.18, 4.12, -1.47, 0, f2 - .08, f2 + .02); picket(b, wood("#cbb896", .6), 2.25, 4.05, -1.38, f2 + .02, f2 + .95); br = brick("#8a5a50", "#754a41", "#9c8a80"); L.steps(b, br, 2.65, 3.65, 6, -1.4, g / 6, .23)
    for x in (2.45, 3.85): b.box(plaster("#a7a49d"), x - .16, x + .16, -2.5, -1.4, 0, .55); b.along_x(cr, [(-2.6, .75), (-2.6, .82), (-1.4, g + .9), (-1.4, g + .83)], x - .03, x + .03); b.box(cr, x - .03, x + .03, -2.6, -2.54, 0, .8)
    # hipped roof and the balcony dormer
    b.box(cr, -.4, W + .4, -.42, .2, zt, zt + .2); L.side_roof(b, rf, 0, W, zt + .2, 1.75, 0, 3.6, .42, 1.7); cx = 3.0; dz = zt + .3; b.box(tn, cx - .85, cx + .85, .15, 1.6, dz, dz + 1.2); b.box(fr, cx - .45, cx + .45, .11, .15, dz + .15, dz + 1.15); b.poly(plain("#2f3a40", .08, .9), [(cx - .38, .1, dz + .2), (cx + .38, .1, dz + .2), (cx + .38, .1, dz + 1.05), (cx - .38, .1, dz + 1.05)]); L.gable_roof(b, rf, cx - .85, cx + .85, dz + 1.2, .85, -.2, 1.8, .2, .09, cr); b.along_y(tn, [(cx - .85, dz + 1.2), (cx + .85, dz + 1.2), (cx, dz + 2.05)], .02, .1); b.box(cr, cx - .9, cx + .9, -.35, .1, dz - .12, dz); picket(b, cr, cx - .88, cx + .88, -.32, dz, dz + .55, .1)
    text(b, "78", 3.98, -1.42, g + 1.55, .22, plain("#222222", .4), "sans", None, .01)
    # shop sign on the lawn wall
    b.box(paint("#15161f", .4, .1), 4.3, 6.15, -.12, -.02, g + 2.28, f2 + .32); text(b, "REBEL REBEL", 5.22, -.14, g + 2.62, .32, paint("#ffcf55", .4, 0), "tall", 1.7, .015); text(b, "VINYL · VINTAGE", 5.22, -.135, g + 2.38, .13, paint("#ffffff", .4, 0), "sans", 1.5, .006); K.goose(b, 5.22, f2 + .55, .5)
    K.shell(b, wb, 0, W, zt); b.flush()
    for i, x in enumerate((4.35, 4.75, 5.6, 6.1)): P.spruce(x0 + x * S, 536, (1.7, 1.35, 1.5, 1.2)[i], 20 + i)


def crown(x0, w):
    """Crown Bar & Social, 56 King St N: the 1920 Waterloo Garage. Grey-painted brick piers, tall black windows and a pointed gable over the door"""
    b = B(x0); W = w / S; gr = brick("#8e9399", "#80858b", "#787d83", painted=True, wear=.25); dg = plaster("#4d5257", .5); bk = paint("#17191b", .45); cn = plaster("#8f949a", .3); fr = metal("#141618", .45); cx = W / 2; g = .75; zt = 5.55
    bays = [(.42, 1.95), (2.2, 2.62), (W - 2.62, W - 2.2), (W - 1.95, W - .42)]; dr = (cx - .75, cx + .75, .02, 3.05); hs = [(a, c, g + .1, 3.15) for a, c in bays]
    wall(b, gr, 0, W, g, zt, hs + [(dr[0], dr[1], g, 3.05)], reveal=.3); wall(b, dg, 0, W, 0, g, [(dr[0], dr[1], 0, g)], reveal=.3); K.shop_room(b, .4, W - .4, 3.6, .5, "#4a3a5e", "#4a3630", 3, "bar", "#d8b0ff")
    for a, c, z0, z1 in hs:
        n = max(2, round((c - a) / .24)); [bar(b, fr, a + (c - a) * i / n - .018, a + (c - a) * i / n + .018, z0, z1, .28, .05) for i in range(n + 1)]; [bar(b, fr, a, c, z0 + (z1 - z0) * j / 3 - .02, z0 + (z1 - z0) * j / 3 + .02, .28, .05) for j in range(4)]; b.poly(glass(reflect=.2), [(a, .27, z0), (c, .27, z0), (c, .27, z1), (a, .27, z1)])
        if c - a > 1: b.box(dg, a, c, -.02, .02, 3.6, 3.95); b.box(dg, a, c, -.02, .02, 4.4, 5.05); b.box(gr, a + .1, c - .1, -.03, .0, 4.5, 4.95)
        else: b.box(dg, a, c, -.02, .02, 3.6, 4.9)
    for x in (.21, 2.07, W - 2.07, W - .21): b.box(cn, x - .15, x + .15, -.14, .02, g, zt - .12)
    for x in (cx - .95, cx + .95): b.box(cn, x - .17, x + .17, -.16, .02, g, zt - .1)
    for a, c, z in ((-.05, .5, zt + .3), (.5, cx - 1.25, zt), (cx + 1.25, W - .5, zt), (W - .5, W + .05, zt + .3)): b.box(gr, a, c, -.02, .3, zt - .1, z); b.box(bk, a - .04, c + .04, -.12, .35, z, z + .13)
    b.along_y(cn, [(cx - 1.35, zt - .1), (cx + 1.35, zt - .1), (cx + 1.35, zt + .1), (cx, zt + .95), (cx - 1.35, zt + .1)], -.1, .3)
    for s in (-1, 1): q = [(cx, zt + .95), (cx + s * 1.6, zt + .02), (cx + s * 1.6, zt + .3), (cx, zt + 1.24)]; b.along_y(bk, q if s < 0 else q[::-1], -.26, .4)
    # sign panel and red doors
    b.box(paint("#111214", .5, .1), dr[0] - .02, dr[1] + .02, -.12, .1, 3.05, 4.85); text(b, "CROWN", cx, -.14, 4.2, .4, metal("#e6c062", .3), "roman", 1.3, .02); text(b, "BAR &\nSOCIAL", cx, -.14, 3.6, .22, paint("#f0ead8", .4, 0), "deco", 1.2, .01); K.goose(b, cx, 5.05, .45); st = stone("#6f7276"); rd = paint("#8e1f24", .4)
    for s in (-1, 1): q2 = Batch(b.x, b.y, .45); door(q2, cx - .75 if s < 0 else cx, cx if s < 0 else cx + .75, 2.55, .75, rd, transom=0); q2.flush()
    L.steps(b, st, dr[0] + .05, dr[1] - .05, 3, .35, .15, .28); [K.wall_lamp(b, x, 2.75, -.16) for x in (cx - .95, cx + .95)]; text(b, "56 KING ST N", W - 1.18, -.03, 4.17, .13, paint("#e8e6e0"), "sans", 1.1, .006); K.shell(b, gr, 0, W, zt); b.flush()


def n52(x0, w):
    """52 King St N: pink clapboard over a brick and stone shopfront, on the corner of Princess"""
    b = B(x0); W = w / S; pk = siding("#cdb5b1", .12); gy = paint("#50606b", .5); br = brick("#a98978", "#97776a", "#b9aa9c"); fr = metal("#2b2f31", .45); wh = paint("#cfc9bd", .5); rf = shingle("#45474b"); hs = [(c - .3, c + .3, 3.85, 5.15) for c in (.75, 1.75, 2.85, 3.85)]
    wall(b, pk, 0, W, 3.3, 5.7, hs, reveal=.12, rev=wh); windows(b, hs, .12, wh, wh, 1, 2); b.box(gy, -.08, W + .08, -.12, .1, 3.1, 3.32); b.box(gy, -.3, W + .1, -.35, .1, 5.66, 5.84); L.side_roof(b, rf, 0, W, 5.84, 1.45, 0, 2.9, .36, 0)
    wall(b, br, 0, W, 0, 3.12, [(.35, 2.05, .75, 2.45), (2.5, 3.5, .02, 2.65), (3.75, 4.35, .75, 2.45)], reveal=.25); K.shop_room(b, .3, W - .2, 2.9, .3, "#d9cbb8", "#8a6a4a", 3, "cafe"); [(b.poly(glass(), [(a, .2, .75), (c, .2, .75), (c, .2, 2.45), (a, .2, 2.45)]), [bar(b, fr, x, x + .06, .75, 2.45, .22) for x in (a, c - .06)], bar(b, fr, a, c, .75, .82, .22), bar(b, fr, a, c, 2.39, 2.45, .22)) for a, c in ((.35, 2.05), (3.75, 4.35))]; door(b, 2.5, 3.5, 2.65, .25, fr, transom=.35); K.awning(b, cloth("#1c1d1f"), 2.3, 3.7, 3.08, .55, .8); K.shell(b, pk, 0, W, 5.6); b.flush()


def n50(x0, w):
    """50 King St N: the pink false front with a stepped gable"""
    b = B(x0); W = w / S; pk = siding("#d0b8b2", .12); gy = paint("#8d8a88", .5); br = brick("#a98978", "#97776a", "#b9aa9c"); fr = metal("#2b2f31", .45); wh = paint("#cfc9bd", .5); hs = [(.7, 1.1, 4.45, 5.05), (1.7, 3.15, 3.95, 5.1)]
    wall(b, pk, 0, W, 3.25, 5.75, hs, reveal=.12, rev=wh); sash(b, *hs[0], .12, wh, cols=1, rows=1, sill=wh); sash(b, *hs[1], .12, fr, cols=3, rows=1, sill=wh); b.along_y(pk, [(0, 5.75), (W, 5.75), (W, 5.95), (W - .5, 5.95), (W - .5, 6.2), (W - 1.0, 6.2), (W - 1.0, 6.45), (W / 2, 6.72), (1.0, 6.45), (1.0, 6.2), (.5, 6.2), (.5, 5.95), (0, 5.95)], 0, .25)
    for a, c, z in ((0, .5, 5.95), (.5, 1.0, 6.2), (W - 1.0, W - .5, 6.2), (W - .5, W, 5.95)): b.box(gy, a - .02, c + .02, -.05, .3, z, z + .06)
    for s in (-1, 1): q = [(W / 2, 6.72), (W / 2 + s * (W / 2 - .98), 6.45), (W / 2 + s * (W / 2 - .98), 6.52), (W / 2, 6.79)]; b.along_y(gy, q if s < 0 else q[::-1], -.05, .3)
    b.box(gy, -.04, W + .04, -.16, .1, 3.05, 3.27); wall(b, br, 0, W, 0, 3.08, [(.3, 1.25, .02, 2.55), (1.55, W - .25, .75, 2.5)], reveal=.25); K.shop_room(b, .25, W - .2, 2.9, .3, "#d5b48a", "#7a5a40", 3, "cafe"); door(b, .3, 1.25, 2.55, .25, fr, transom=.35); b.poly(glass(), [(1.55, .2, .75), (W - .25, .2, .75), (W - .25, .2, 2.5), (1.55, .2, 2.5)]); [bar(b, fr, x, x + .06, .75, 2.5, .22) for x in (1.55, W - .31)]; b.box(paint("#7c2b22", .4), 1.45, W - .15, -.1, .05, 2.55, 3.0); text(b, "Grillies", (1.45 + W - .15) / 2, -.12, 2.78, .36, paint("#ffe9c0", .4, 0), "round", 1.7, .012); K.shell(b, pk, 0, W, 5.6); b.flush()


def twin(x0, w):
    """Princess Twin Cinemas, 46 King St N: a one-storey glass front under a long curved silver band with the neon name"""
    b = B(x0); W = w / S; al = corrugated("#c9ced2"); fr = metal("#2a2d30", .4); cn = stone("#8a857c", (.8, .4)); red = glow("#ff4436", 10 if K.NIGHT else 2.5); z0, z1 = 3.35, 5.35; n = 26; bow = lambda x: -.35 - .75 * math.sin(math.pi * min(max((x - .3) / (W - .6), 0), 1)) ** .8
    for i in range(n):
        xa, xb = W * i / n, W * (i + 1) / n; b.poly(al, [(xa, bow(xa), z0), (xb, bow(xb), z0), (xb, bow(xb), z1), (xa, bow(xa), z1)], True); b.poly(metal("#8b9196", .4), [(xa, bow(xa) - .04, z1), (xb, bow(xb) - .04, z1), (xb, .4, z1 + .02), (xa, .4, z1 + .02)]); b.poly(plain("#d8d6d0", .7), [(xa, .5, z0), (xb, .5, z0), (xb, bow(xb), z0), (xa, bow(xa), z0)])
        for z in (z0, z1 - .05): b.poly(metal("#6e7478", .4), [(xa, bow(xa) - .03, z), (xb, bow(xb) - .03, z), (xb, bow(xb) - .03, z + .06), (xa, bow(xa) - .03, z + .06)])
    cx = W / 2; yy = bow(cx) - .16; tcol = glow("#e8f4ff", 1.65 if K.NIGHT else 1.15)
    # Separate the channel letters from the bright silver fascia.
    b.box(paint("#16212c", .74), cx-2.43, cx+2.43, yy+.04, yy+.13, 3.98, 5.15)
    text(b, "PRINCESS TWIN", cx, yy, 4.72, .62, tcol, "deco", 4.6, .05)
    text(b, "CINEMAS", cx + 1.55, yy, 4.2, .31, tcol, "deco", 1.4, .03)
    b.box(red, cx - 2.25, cx + .75, yy - .03, yy + .02, 4.16, 4.22)
    b.box(metal("#33373a", .4), cx - 2.3, cx + 2.3, yy + .06, bow(cx) + .3, 4.34, 4.4)
    for a, c, sty, wc in ((.15, 2.6, "bakery", "#e9e0cf"), (2.75, W - 2.75, "cafe", "#7a2f2c"), (W - 2.6, W - .15, "cafe", "#c9a16a")): K.shopfront(b, a, c, 3.2, fr, y=.35, door_at=.5 if a > 2 and c < W - 1 else None, door_w=1.7, bulk=.25, style=sty, wallc=wc, floorc="#5a2020", transom=.5)
    for x in (0, 2.6, W - 2.75, W - .15): b.box(cn, x, x + .15, -.05, .5, 0, 3.35)
    # the lit listings box over the doors: the game writes today's films on it
    b.box(metal("#1f2224", .4), cx - 1.38, cx + 1.38, bow(cx) - .3, bow(cx), 2.52, 3.3); b.box(glow("#fff8ea", 1.35 if K.NIGHT else .95), cx - 1.3, cx + 1.3, bow(cx) - .32, bow(cx) - .3, 2.58, 3.24)
    for x, c in ((2.98, "#223a5e"), (3.62, "#7a2a22"), (W - 3.62, "#2b5a4a"), (W - 2.98, "#5a3a6e")):
        b.box(metal("#c9a24e", .3), x - .22, x + .22, .1, .18, .95, 1.75); b.box(plain(c, .4), x - .185, x + .185, .09, .1, .99, 1.71); b.ball(plain(K.R.choice(["#e0a84a", "#d8d2c4", "#c9583c"]), .5), (x, .09, 1.42), .1, 12, (1, .08, 1))
    if K.NIGHT: light(b, "AREA", (cx, -.7, 3.3), 150, "#ffeccc", 2.2); light(b, "POINT", (cx, yy - .8, 4.4), 12, "#cfe4ff", .3)
    text(b, "46 KING ST N", W - 1.2, bow(W - 1.2) - .02, 3.62, .16, plain("#33373a", .5), "sans", 1.2, .006); K.shell(b, cn, 0, W, z1 - .1); b.flush()


def carryon(x0, w):
    """Carry-On Comics & Books, 32 King St N: the 1906 Raisig Hotel, tan stucco over three floors with a dark metal roof edge"""
    b = B(x0); W = w / S; st = plaster("#ab7f60", .6); tr = paint("#e2dccd", .5); mt = K.seam("#4a4b4c", .16); fr = paint("#eae5d8", .45); sf = metal("#26333f", .4); hs = []
    for z in (3.95, 6.2): hs += [(c - .24, c + .24, z, z + 1.35) for c in (.55, 1.45, 2.05, 3.0, 3.9, 4.5, 5.55)]
    wall(b, st, 0, W, 3.3, 8.35, hs, reveal=.18); windows(b, hs, .18, fr, tr, 1, 2, t=.045)
    for h in hs: b.ball(st, ((h[0] + h[1]) / 2, -.03, h[3] + .16), .09, 8, (1, .5, 1.2)); b.box(st, h[0] - .06, h[1] + .06, -.05, 0, h[3] + .02, h[3] + .1)
    b.poly(mt, [(-.05, -.42, 8.2), (W + .05, -.42, 8.2), (W + .05, .2, 9.05), (-.05, .2, 9.05)]); b.box(metal("#333537", .5), -.06, W + .06, -.45, .1, 8.1, 8.22)
    half = 3.55; store(b, .3, half - .1, 2.65, sf, "CARRY-ON COMICS", "& BOOKS · SINCE 1980", paint("#1f3b6b", .4), paint("#ffd84f", .4, 0), "tall", "books", "#d9c8a0", lamps=2, dr=.35, fz=(2.72, 3.32)); store(b, half + .1, W - .3, 2.65, sf, None, None, paint("#33302d", .4), None, style="books", wallc="#d5c6a8", dr=.9, fz=(2.72, 3.32))
    for a, c in ((0, .3), (half - .1, half + .1), (W - .3, W)): b.box(st, a, c, -.04, .5, 0, 3.35)
    text(b, "32 KING ST N", 4.9, -.14, 3.02, .2, paint("#e9e2d2", .4, 0), "sans", 1.7, .008); K.shell(b, st, 0, W, 8.3); b.flush()


def seven(x0, w):
    """Stonework, timber canopy and hanging wood sign at Seven Shores."""
    b = B(x0); W = w/S; rb = rubble("#c8bba6", "#a38e73", 3.4)
    fr = paint("#43362d"); oak = wood("#865433", .6); post = wood("#735238", .68, .16, 2)
    b.box(rb, 0, W, 0,.4, 2.7,5); b.box(stone(), -.05, W+.05, -.1,.4, 4.91,5.1)
    for a, c in ((0,.34), (W-.34,W)): b.box(rb,a,c,-.04,.5,0,2.75)
    store(b,.34,W-.34,2.7,fr,style="bakery",wallc="#d9b98a",dr=.5,dw=1.05,bulk=.4)
    K.awning(b, cloth("#78503a"), W/2-.84,W/2+.84, 2.88,.38,.83)
    for x in (.26,W-.26):
        b.box(post, x-.1,x+.1, -1.39,-1.19, 0,3.9)
        b.tube(oak, (x,-1.33,2.77), (x+.69*(1 if x<1 else -1),-1.33,3.47), .085, n=6)
    b.box(oak, 0,W, -1.44,-1.21, 3.42,3.68)
    for x in np.arange(.12,W,.41): b.box(oak,x,x+.09,-1.64,.1,3.68,3.88)
    b.box(oak,.73,W-.73,-1.51,-1.39,2.81,3.6)
    text(b, "seven shores", W/2,-1.54,3.32,.43,paint("#f6f1d6"),"serif",W-1.79,.015)
    text(b, "COMMUNITY CAFE", W/2,-1.54,2.98,.17,paint("#f6f1d6"),"sans",2.4,.012,spacing=1.25)
    if not K.WINTER:
        rr = random.Random(581); leaf = K.leaf("#518241")
        for i in range(370):
            x = rr.uniform(0,W); z = rr.uniform(3.77,4.02) - (rr.random()**2*.9 if min(x,W-x)<.8 else 0)
            y = rr.uniform(-1.71,-1.39)
            b.poly(leaf, [(x-.072,y,z),(x,y+.05,z+.088),(x+.072,y,z),(x,y-.03,z-.086)])
    lights_over(b, (.58,W-.58), 4.33); K.shell(b,rb,0,W,5); b.flush()
    for offset in (20,w-20): P.bush(x0+offset,549,.42,seed=offset)



def longhaul(x0, w):
    """The Long Haul Barber Co., 26 Regina St N: the 1886 Fischer house. Cream boards, green bracketed eaves, a bay window and an arched door"""
    b = B(x0, sy=525); W = w / S; cr = plaster("#e2d3c2", .25); gn = paint("#2f5c50", .45); gb = paint("#5a6d68", .5); fr = paint("#f1ede3", .45); rf = shingle("#4d4c4e"); zt = 4.95; gx = 3.1
    hs = [(.85, 1.2, 3.35, 4.5), (1.95, 2.3, 3.35, 4.5), (2.12, 2.92, .15, 2.5, .3), (4.45, 5.75, .75, 2.1)]; wall(b, cr, 0, W, 0, 3.0, [hs[2], hs[3]], reveal=.15); wall(b, cr, 0, gx, 3.0, zt, hs[:2], reveal=.15); wall(b, cr, gx, W, 3.0, 4.0, [], reveal=.1)
    windows(b, hs[:2], .15, fr, fr, 1, 2); sash(b, *hs[3], .15, fr, cols=6, rows=4, meet=False, sill=fr, lit=True); door(b, 2.12, 2.92, 2.2, .15, fr, gn, transom=0, glassy=False, panels=True); lintel(b, fr, 2.12, 2.92, 2.5, .3, "arch"); b.poly(plain("#dfe5e2", .2, .8), [(2.12, .1, 2.2), (2.92, .1, 2.2)] + [(x, .1, z) for x, z in K.arch_top(2.12, 2.92, 2.2, .3)])
    q = (3.4, 4.1); b.box(fr, q[0] - .07, q[1] + .07, -.05, 0, .1, 2.35); b.box(gn, q[0], q[1], -.08, -.02, .12, 2.25); b.poly(plain("#cfe0e2", .2, .8), [(q[0] + .15, -.085, 1.35), (q[1] - .15, -.085, 1.35), (q[1] - .15, -.085, 2.05), (q[0] + .15, -.085, 2.05)])
    pts = [(.3, 0), (.6, -.5), (1.45, -.5), (1.75, 0)]       # bay window with a hipped top
    for (xa, ya), (xb, yb) in zip(pts, pts[1:]):
        f = lambda t, z, o=0: (xa + (xb - xa) * t, ya + (yb - ya) * t - o, z); b.poly(cr, [f(0, .0), f(1, .0), f(1, .8), f(0, .8)]); b.poly(fr, [f(0, .8), f(1, .8), f(1, 2.45), f(0, 2.45)]); b.poly(plain("#3c444a", .08, .9), [f(.12, .9, .02), f(.88, .9, .02), f(.88, 2.2, .02), f(.12, 2.2, .02)]); b.poly(rf, [f(-.06, 2.5, .1), f(1.06, 2.5, .1), ((xa + xb) / 2 * .5 + .51, -.02, 2.95), ((xa + xb) / 2 * .5 + .51, -.02, 2.95)]); b.poly(gb, [f(-.06, 2.4, .1), f(1.06, 2.4, .1), f(1.06, 2.52, .1), f(-.06, 2.52, .1)])
    ap = zt + 1.6; b.along_y(cr, [(0, zt), (gx, zt), (gx / 2, ap)], 0, .15); L.gable_roof(b, rf, 0, gx, zt, ap - zt, -.4, 2.6, .35, .11, gb)
    for i in range(5):
        for s in (-1, 1): t = (i + .6) / 5.2; x = gx / 2 + s * (gx / 2 + .15) * t; z = ap - (ap - zt) * t * 1.08; b.box(gb, x - .04, x + .04, -.32, 0, z - .32, z - .08)
    b.poly(rf, [(gx - .1, -.35, 3.95), (W + .3, -.35, 3.95), (W + .3, 2.4, 6.0), (gx - .1, 2.4, 6.0)]); b.box(gb, gx, W + .32, -.4, -.33, 3.84, 3.98)
    b.poly(rf, [(gx + .1, -.75, 2.45), (W + .15, -.75, 2.45), (W + .15, .02, 2.95), (gx + .1, .02, 2.95)]); b.box(gb, gx + .08, W + .17, -.8, -.72, 2.36, 2.48)
    b.box(paint("#17301f", .4), 2.0, 3.35, -.62, -.56, 2.62, 3.32); text(b, "The Long Haul", 2.67, -.635, 3.08, .24, metal("#e8c872", .3), "slab", 1.22, .008); text(b, "BARBER CO.", 2.67, -.63, 2.8, .16, metal("#e8c872", .3), "sans", 1.0, .005); [b.tube(metal("#1c1e20", .4), (x, 0, 3.42), (x, -.6, 3.36), .015, n=5) for x in (2.1, 3.25)]
    text(b, "26", 3.24, -.02, 1.6, .18, plain("#2c3a36", .4), "serif", None, .01); K.shell(b, cr, 0, W, 3.8); b.flush(); [P.bush(x0 + x, 537, .3, seed=i, flowers=f) for i, (x, f) in enumerate(((198, ["#d8345f"]), (244, None), (292, ["#e8a33a"])))]; barber_pole(x0 + 152)


def barber_pole(px):
    b = P.at(px, 546); b.tube(metal("#8d9296", .3), (0, 0, 0), (0, 0, 1.3), .035, n=10); b.tube(paint("#f4f1ea", .3), (0, 0, 1.4), (0, 0, 2.1), .085, n=16)
    for i in range(6): a0 = i * .9; b.tube(paint("#b3202c" if i % 2 else "#24508f", .3), (-.09, -.03, 1.42 + i * .11), (.09, -.03, 1.5 + i * .11), .024, n=5)
    for z in (1.3, 2.1): b.lathe(metal("#c9ccd0", .2), 0, 0, [(.0, z), (.12, z), (.12, z + .1), (0, z + .14)], 14)
    b.flush()


def theatre(x0, w):
    """16-24 King St N: the 1936 Waterloo Theatre. Cast stone below, red brick between, three bays, pierced scalloped grilles and an overhanging marquee"""
    b = B(x0); W = w / S; cs = stone("#cdc1a9", (1.1, .5), wear=.45); rb = brick("#9a4f3c", "#823f2e", "#b39d8c"); fr = metal("#2b2e30", .4); cx = W / 2; a, c = cx - 1.45, cx + 1.45; top = 7.2
    b.box(cs, 0, W, 0, .4, 3.0, 3.7); hs = [(x - .5, x + .5, 4.35, 5.7) for x in (.85, W - .85)]; wall(b, rb, 0, a, 3.7, top, [hs[0]], reveal=.2); wall(b, rb, c, W, 3.7, top, [hs[1]], reveal=.2); windows(b, hs, .2, fr, cs, 3, 3); b.box(cs, a, c, -.12, .4, 3.7, top + .45)
    for z in (3.95, 5.95, 6.25, 6.55): [b.box(cs, p, q, -.05, 0, z, z + .1) for p, q in ((0, a), (c, W))]
    for x in np.arange(a + .3, c - .2, .29): b.box(cs, x - .07, x + .07, -.2, -.1, 4.7, top + .2)
    b.box(cs, a - .1, c + .1, -.24, .4, top + .35, top + .55); b.box(cs, -.04, a, -.08, .4, top, top + .14); b.box(cs, c, W + .04, -.08, .4, top, top + .14)
    mq = paint("#7d2026", .4, .1); b.box(mq, a - .35, c + .35, -1.35, 0, 2.95, 3.7); b.box(metal("#cfa957", .3), a - .39, c + .39, -1.39, 0, 3.7, 3.78); b.box(metal("#cfa957", .3), a - .39, c + .39, -1.39, 0, 2.9, 2.96); text(b, "WATERLOO", cx, -1.37, 3.33, .5, glow("#ffe9bd", 6 if K.NIGHT else 1.3), "deco", 3.1, .02, spacing=1.2)
    for i in range(20): b.ball(glow("#ffd27a", 14 if K.NIGHT else 1.4), (a - .3 + (c - a + .6) * i / 19, -1.0, 2.88), .035, 6)
    K.shopfront(b, a + .35, c - .35, 2.85, fr, y=.75, door_at=.5, door_w=1.6, bulk=.2, style="cafe", wallc="#7a3a34", transom=.4)
    gd = metal("#b8955a", .35)
    for s in (-1, 1):
        x = cx + s * 1.28; b.box(cs, x - .17, x + .17, 0, .8, 0, 2.9); b.box(gd, x - .13, x + .13, -.05, 0, .9, 2.0); b.box(plain("#2b4a6a" if s < 0 else "#6e2b30", .4), x - .1, x + .1, -.06, -.05, .95, 1.95)
        p, q = (.0, a) if s < 0 else (c, W); b.box(cs, p, p + .25, -.02, .5, 0, 3.0); b.box(cs, q - .25, q, -.02, .5, 0, 3.0); store(b, p + .25, q - .25, 2.9, fr, style="cafe", wallc="#cdb48c", dr=None, bulk=.5, tile=cs)
        for i in range(3):      # the pierced scallop grilles
            for j in range(4): b.tube(gd, (p + .4 + i * .3, -.03, 3.12 + j * .13), (p + .4 + i * .3, -.01, 3.12 + j * .13), .055, n=10) if p + .4 + i * .3 < q - .1 else None
    if K.NIGHT: light(b, "AREA", (cx, -.7, 2.85), 120, "#ffdca0", 2)
    K.shell(b, rb, 0, W, top); b.flush()


def _whiterow(b, W, zt, hs, fr, chim, cap=False):
    wh = siding("#eceae4", .115); rf = shingle("#4c4a4a"); tr = paint("#f3f1ea", .5); wall(b, wh, 0, W, 3.05, zt, hs, reveal=.1, rev=tr); windows(b, hs, .1, paint("#d9cdb8", .5), tr, 1, 2, t=.05)
    if cap: b.box(tr, -.03, W + .03, -.22, .2, zt - .02, zt + .32); b.box(tr, -.05, W + .05, -.28, .2, zt + .32, zt + .4)
    else: b.box(tr, -.05, W + .05, -.12, .1, zt, zt + .1); L.side_roof(b, rf, 0, W, zt + .1, .85, .05, 3.0, .12, 0)
    for x in chim: b.box(brick("#8c4a3a", "#743b2d"), x, x + .42, 1.0, 1.45, zt + .2, zt + 1.35)
    K.shell(b, wh, 0, W, zt); return wh, tr


def _greenfront(b, W, wh, tr, gn, posts):
    """the row's old wooden shopfronts: white pilasters with green trim under one long green band"""
    b.box(gn, 0, W, -.2, .05, 2.95, 3.1); b.box(tr, 0, W, -.12, .05, 2.78, 2.95); b.box(gn, 0, W, -.15, .05, 2.72, 2.78)
    for x in posts: b.box(tr, x - .15, x + .15, -.12, .5, .2, 2.72); b.box(gn, x - .15, x - .11, -.13, -.1, .3, 2.6); b.box(gn, x + .11, x + .15, -.13, -.1, .3, 2.6); b.box(tr, x - .19, x + .19, -.16, .5, 2.5, 2.72); b.box(gn, x - .18, x + .18, -.15, .5, 0, .2)


def n14(x0, w):
    """Watami Sushi, 14 King St N: the 1846 white-boarded row, once Waterloo's first post office, with its green and white shopfront"""
    b = B(x0); W = w / S; gn = paint("#1f5c46", .45); hs = [(c - .36, c + .36, 3.75, 5.0) for c in (.95, W / 2 + .1, W - .85)]; wh, tr = _whiterow(b, W, 6.05, hs, gn, (.25, W - 1.1)); _greenfront(b, W, wh, tr, gn, (.2, 1.15, W - .2)); K.shopfront(b, 1.3, W - .35, 2.72, gn, y=.3, door_at=.5, door_w=.95, bulk=.55, style="bar", wallc="#c9a06a", transom=.4)
    b.box(wh, .35, 1.0, -.02, .1, 0, 2.72); b.box(tr, .42, .93, -.08, -.02, 1.2, 2.1); b.box(plain("#8a5a44", .5), .47, .88, -.09, -.08, 1.25, 1.6); text(b, "MENU", .675, -.095, 1.85, .13, gn, "serif", .4, .004)
    b.box(paint("#132a4d", .4), 1.35, W - .3, -.3, -.2, 2.98, 3.5); text(b, "Watami Sushi", (1.35 + W - .3) / 2, -.32, 3.27, .36, paint("#ffdca8", .4, 0), "round", 2.5, .015); text(b, "14 KING ST N", (1.35 + W - .3) / 2, -.315, 3.06, .11, paint("#ffffff", .4, 0), "sans", 1.1, .004); b.flush()


def n10(x0, w):
    """King St. Cafe, in the 1850 shop at the end of the white row"""
    b = B(x0); W = w / S; gn = paint("#1f5c46", .45); hs = [(c - .36, c + .36, 3.7, 5.2) for c in (.85, W / 2 + .05, W - .75)]; wh, tr = _whiterow(b, W, 6.0, hs, gn, (.3,), cap=True); _greenfront(b, W, wh, tr, gn, (.2, 1.05, W - .2))
    door(b, .35, .9, 2.72, .25, gn, transom=.4); K.shopfront(b, 1.2, W - .35, 2.72, gn, y=.35, door_at=.5, door_w=.95, bulk=.5, style="cafe", wallc="#c99a68", transom=.4); b.box(paint("#5b3a26", .4), 1.25, W - .3, -.3, -.2, 2.98, 3.5); text(b, "King St. Café", (1.25 + W - .3) / 2, -.32, 3.25, .38, paint("#f7e7c6", .4, 0), "script", 2.4, .015); b.flush()


def hotel2(x0, w):
    """The Waterloo Hotel, 2-4 King St N at Erb: buff brick, three floors of tall windows, a corbelled band and the 1890 datestone peak"""
    b = B(x0); W = w / S; bb = brick("#cdb684", "#b9a171", "#c9bc9c", wear=.35); bk = paint("#2b2a28", .5); st = rubble("#8f8a80", "#6d6860", 3.4, "#a8a297"); fr = paint("#26282a", .4); g = 3.5; fh = 2.25; zt = 9.0; cs = [.55, 1.3, 2.05, 2.8, 4.1, 5.3, 6.35, 7.4]; cs = [c * W / 8.0 for c in cs]
    hs = [(c - .27, c + .27, g + .55 + fh * f, g + 2.05 + fh * f, .1) for f in (0, 1) for c in cs]; wall(b, bb, 0, W, .8, zt, hs, reveal=.18)
    windows(b, hs, .18, fr, bk, 1, 2, lk="arch", lm=bb, t=.04)
    wall(b, st, 0, W, 0, .8, [], reveal=.1); b.box(bb, 0, W, -.07, 0, g + .15, g + .3); b.box(bb, 0, W, -.05, 0, g + fh + .22, g + fh + .32)
    for x in np.arange(.1, W, .21): b.box(bb, x, x + .1, -.09, 0, zt - .62, zt - .36)
    b.box(bb, 0, W, -.11, .02, zt - .36, zt - .2); b.box(bk, -.06, W + .06, -.24, .3, zt - .2, zt); cx = cs[3] + (cs[4] - cs[3]) / 2 - .05
    b.along_y(bb, [(cx - .75, zt - .3), (cx + .75, zt - .3), (cx + .75, zt + .22), (cx + .4, zt + .32), (cx + .3, zt + .72), (cx, zt + .95), (cx - .3, zt + .72), (cx - .4, zt + .32), (cx - .75, zt + .22)], -.16, .2); b.box(stone("#d9cfb4"), cx - .34, cx + .34, -.19, -.15, zt - .1, zt + .24); text(b, "1890", cx, -.2, zt + .07, .22, plain("#5a4a36", .8), "roman", .55, .01)
    for s in (-1, 1): q = [(cx, zt + .95), (cx + s * .36, zt + .7), (cx + s * .36, zt + .78), (cx, zt + 1.05)]; b.along_y(bk, q if s < 0 else q[::-1], -.24, .2)
    # ground floor: oak doors and black awnings
    ok = wood("#c08a46", .45); aw = cloth("#222324")
    for i, (a, c, d) in enumerate(((.3, 1.75, 0), (2.0, 2.75, 1), (3.0, 4.35, 0), (4.6, 5.35, 1), (5.65, W - .35, 0))):
        if d: b.box(fr, a - .03, c + .03, -.03, .02, .02, 2.95); q = Batch(b.x, b.y - .06); door(q, a, c, 2.9, .0, ok, ok, transom=.45); q.flush(); b.box(plain("#30241a", .9), a, c, -.028, -.02, .05, 2.9); L.steps(b, st, a, c, 1, -.03, .12, .3)
        else: b.box(plain("#33302c", .9), a, c, -.03, -.02, .95, 2.75); n = max(2, round((c - a) / .7)); [b.box(fr, a + (c - a) * j / n - .03, a + (c - a) * j / n + .03, -.08, -.03, .95, 2.75) for j in range(n + 1)]; b.box(fr, a, c, -.08, -.03, .9, 1.0); b.box(fr, a, c, -.08, -.03, 2.2, 2.26); b.box(glow("#ffd9a0", 1.4) if K.NIGHT else plain("#4b565c", .06, .9), a + .03, c - .03, -.045, -.035, 1.0, 2.75)
        if not d: K.awning(b, aw, a - .1, c + .1, 3.3, .75, .8); P.window_box(b, a + .1, c - .1, .82, -.12, i, c="#8a5a34")
        else: K.awning(b, aw, a - .1, c + .1, 3.3, .6, .6)
    text(b, "Pur & Simple", 3.67, -.85, 2.47, .17, paint("#f0ead8", .4, 0), "script", 1.3, .004); text(b, "2 KING ST N", (5.65 + W - .35) / 2, -.85, 2.47, .13, paint("#f0ead8", .4, 0), "sans", 1.2, .004); K.shell(b, bb, 0, W, zt - .1); b.flush()


# ---------------------------------------------------------------- King Street South, east side
def s2(x0, w):
    """2-10 King St S: the 1857 Commercial Block, now three fronts. White, buff brick, then grey stucco with framed windows"""
    b = B(x0); W = w / S; a1, a2, a3 = 1.55, 3.45, W; zt = 8.75; fr = metal("#2a2d30", .4)
    wh = brick("#dedbd3", "#cfcbc2", "#c2bdb3", painted=True, wear=.3); bf = brick("#b98d5f", "#a3784c", "#c4b093"); gy = plaster("#c3c0bb", .3); tr = paint("#77706a", .5); dk = paint("#3a3f44", .5)
    hs = [(c - .24, c + .24, z, z + 1.45) for z in (4.05, 6.3) for c in (.45, 1.1)]; wall(b, wh, 0, a1, 3.4, zt - .35, hs, reveal=.15); windows(b, hs, .15, dk, dk, 1, 2, t=.045)
    hs = [(c - .21, c + .21, z, z + 1.55, .21) for z in (4.0, 6.3) for c in (1.93, 2.5, 3.07)]; wall(b, bf, a1, a2, 3.4, zt - .1, hs, reveal=.18); windows(b, hs, .18, paint("#7a4a30", .5), stone("#c9b896"), 1, 2, lk="arch", lm=bf, t=.04); [b.box(bf, x, x + .1, -.08, 0, zt - .65, zt - .4) for x in np.arange(a1 + .06, a2 - .05, .2)]; b.box(bf, a1, a2, -.1, .02, zt - .4, zt - .1)
    hs = [(c - .33, c + .33, 6.35, 7.4) for c in (4.1, 5.2, 6.55, 7.85)] + [(c - .33, c + .33, 4.2, 5.25) for c in (4.1, 5.2)] + [(6.2 - .22, 6.2 + .22, 4.0, 5.6, .22), (6.8, 7.6, 4.0, 5.55), (8.2 - .22, 8.2 + .22, 4.0, 5.6, .22)]; wall(b, gy, a2, a3, 3.4, zt, hs, reveal=.15); windows(b, hs, .15, dk, tr, 1, 2, t=.045)
    for h in hs:
        r = h[4] if len(h) > 4 else 0
        if r: hood(b, tr, h[0], h[1], h[3], r, 0, False, .1, .9)
        else: b.box(tr, h[0] - .1, h[1] + .1, -.05, 0, h[3], h[3] + .12); [b.box(tr, x, x + .1, -.05, 0, h[2] - .05, h[3]) for x in (h[0] - .1, h[1])]
    for c in (4.65, 7.3): b.box(tr, c - .75, c + .75, -.05, 0, zt - .5, zt - .16); b.box(gy, c - .67, c + .67, -.06, .0, zt - .44, zt - .22)
    b.box(tr, a2 - .02, a3 + .02, -.12, .2, zt, zt + .1); b.box(dk, 0, a1, -.08, .2, zt - .35, zt - .25); b.box(paint("#6b4a34"), a1, a2, -.14, .2, zt - .1, zt)
    b.box(gy, a2, a3, -.05, .05, 3.35, 3.55)
    for a, c, nm, sg, fg, face, sty, wc in ((.08, a1 - .05, "LUSTER & OAK", paint("#6e2a2a", .4), paint("#f6ead2", .4, 0), "sans", "clothes", "#e9dfd0"), (a1 + .1, a2 - .1, None, paint("#26292c", .4), None, "sans", "clothes", "#d9cbb8"), (a2 + .1, 5.85, None, stone("#8d8578"), None, "sans", "books", "#e0d8ca"), (6.0, a3 - .15, "CRYSTAL PALACE", paint("#a02336", .4), paint("#ffe6b8", .4, 0), "roman", "cafe", "#c98f5f")):
        store(b, a, c, 2.75, wood("#8a5a34", .5) if a == a1 + .1 else fr, nm, None, sg, fg, face, sty, wc, dr=.5 if c - a > 1.8 else .98, dw=.85, bulk=.45, fz=(2.85, 3.38), out=.1)
    for x in (0, a1 - .05, a2 - .08, 5.86, a3 - .14): b.box(gy if x > a2 else wh, x, x + .14, -.03, .5, 0, 3.4)
    K.shell(b, gy, 0, W, zt - .2); b.flush()


def central(x0, w):
    """12-18 King St S: the white Central Block of 1881, with triple arched windows, a bracketed cornice and a round pediment"""
    b = B(x0); W = w / S; wh = brick("#e6e4dd", "#d9d6ce", "#cbc7bd", painted=True, wear=.22); tr = paint("#efede6", .5); fr = paint("#4a4f55", .45); zt = 8.4; hs = []
    for z in (4.1, 6.25):
        hs += [(c - .2, c + .2, z, z + 1.5, .2) for c in (.55, 1.75, 2.2, 3.0, 3.45, 3.9, 4.7, 5.15, W - .5)]
    wall(b, wh, 0, W, 3.5, zt, hs, reveal=.16); windows(b, hs, .16, fr, None, 1, 2, t=.04); [hood(b, tr, h[0], h[1], h[3], .2, 0, True, .1, .12) for h in hs]; [b.box(tr, h[0] - .08, h[1] + .08, -.09, 0, h[2] - .1, h[2]) for h in hs]
    for x in np.arange(.08, W, .17): b.box(tr, x, x + .085, -.1, 0, zt - .55, zt - .32)
    bracketed(b, tr, 0, W, zt - .3, 9, .5, .42); cx = W * .53; n = 22; R0, R1 = 1.05, .82
    for i in range(n):
        t0, t1 = math.pi * i / n, math.pi * (i + 1) / n; f = lambda t, r, y: (cx + r * math.cos(t), y, zt + .2 + r * .72 * math.sin(t)); b.poly(tr, [f(t0, R1, -.45), f(t0, R0, -.45), f(t1, R0, -.45), f(t1, R1, -.45)]); b.poly(tr, [f(t0, R0, -.45), f(t0, R0, .1), f(t1, R0, .1), f(t1, R0, -.45)]); b.poly(wh, [(cx, -.3, zt + .2), f(t0, R1, -.3), f(t1, R1, -.3)])
    text(b, "CENTRAL BLOCK", cx, -.32, zt + .48, .17, plain("#6b665c", .7), "roman", 1.25, .012); text(b, "1881", cx, -.32, zt + .7, .14, plain("#6b665c", .7), "roman", .5, .012); b.box(tr, -.02, W + .02, -.12, .05, 3.35, 3.6)
    store(b, .15, 2.05, 2.75, paint("#efede6", .45), None, None, paint("#25282b", .4), None, "serif", "clothes", "#ece4d8", dr=.02, dw=.85, fz=(2.82, 3.3), out=.1); store(b, 2.25, W - .15, 2.75, metal("#2f3335", .4), None, None, paint("#1f5c46", .4), None, "sans", "books", "#d9cda8", dr=.42, dw=1.0, bulk=.4, fz=(2.82, 3.3), awn=cloth("#1f6b4e"), out=.1)
    for x in (0, 2.08, W - .15): b.box(wh, x, x + .15, -.03, .5, 0, 3.4)
    K.shell(b, wh, 0, W, zt); b.flush()


def letter(x0, w):
    """38-40 King St S: the Letter Block of 1901, red brick with a triple brick arcade, standing beside the railway track"""
    b = B(x0); W = w / S; rb = brick("#8a4534", "#733628", "#9a7d6e"); fr = paint("#e6e2d8", .45); st = stone("#a89a88"); zt = 9.0; dk = paint("#2f2522", .5)
    cs = [.72, W / 2, W - .72]; hs = [(c - .34, c + .34, 6.05, 7.75, .34) for c in cs] + [(c - .34, c + .34, 3.95, 5.25) for c in cs]; wall(b, rb, 0, W, 3.3, zt, hs, reveal=.2); windows(b, hs[:3], .2, fr, st, 1, 2, lk="arch", lm=rb); windows(b, hs[3:], .2, fr, st, 1, 2, lk="flat", lm=st)
    for x in (.12, W - .12): b.box(rb, x - .12, x + .12, -.08, .02, 3.4, zt - .2)
    for x in np.arange(.1, W, .2): b.box(rb, x, x + .1, -.08, 0, zt - .75, zt - .45)
    b.box(rb, 0, W, -.1, .02, zt - .45, zt - .12); b.box(dk, -.04, W + .04, -.18, .3, zt - .12, zt); b.box(rb, 0, W, -.05, 0, 5.62, 5.74); store(b, .2, W - .2, 2.65, dk, None, None, paint("#3a2a26", .4), None, style="cafe", wallc="#cdb48c", dr=.5, dw=.95, fz=(2.72, 3.25)); [b.box(rb, x, x + .2, -.03, .5, 0, 3.35) for x in (0, W - .2)]; K.shell(b, brick("#c5ad84", "#b19a72", "#c4b79f"), 0, W, zt); b.flush()


def s42(x0, w):
    """42 King St S: a narrow orange-painted brick block on the other side of the track"""
    b = B(x0); W = w / S; ob = brick("#ad5631", "#994927", "#a86a48", painted=True, wear=.4); fr = paint("#e9e4d8", .45); tl = paint("#1f7f86", .45); hs = [(.55, W - .55, 3.95, 5.1)]; wall(b, ob, 0, W, 3.3, 6.1, hs, reveal=.18); sash(b, *hs[0], .18, fr, cols=3, rows=1, sill=fr); [b.box(ob, x, x + .1, -.08, 0, 5.55, 5.8) for x in np.arange(.08, W, .2)]; b.box(ob, -.02, W + .02, -.12, .2, 5.8, 6.0); b.box(metal("#4a3a34", .5), -.04, W + .04, -.16, .3, 6.0, 6.1); store(b, .15, W - .15, 2.65, tl, "HARMONY JEWELRY", "42 KING ST S", paint("#b9cf3a", .4), paint("#25382a", .4, 0), "sans", "clothes", "#eae4da", dr=.98, dw=.9, fz=(2.72, 3.28)); [b.box(ob, x, x + .15, -.03, .5, 0, 3.35) for x in (0, W - .15)]; K.shell(b, ob, 0, W, 6); b.flush()


def s44(x0, w):
    """44-48 King St S: the 1849 Koehler Block, cleaned buff brick under a steep dark roof"""
    b = B(x0); W = w / S; bb = brick("#c7b48e", "#b3a07a", "#c9bda6"); fr = paint("#efece4", .45); rf = shingle("#3f3f42", .26, .14); gn = paint("#1f4a38", .45); st = stone("#cfc6b2"); hs = [(c - .32, c + .32, 3.95, 5.35) for c in (.6, 1.55, 2.5, 3.45, 4.4)]; wall(b, bb, 0, W, 3.3, 5.75, hs, reveal=.18); windows(b, hs, .18, fr, st, 2, 2, lk="flat", lm=st, t=.045); [b.box(bb, x, x + .1, -.1, 0, 5.5, 5.75) for x in np.arange(.08, W, .2)]; b.box(paint("#4a4038"), -.1, W + .1, -.3, .1, 5.75, 5.88); b.poly(rf, [(-.12, -.34, 5.88), (W + .12, -.34, 5.88), (W + .02, .85, 7.9), (-.02, .85, 7.9)])
    store(b, .15, 2.95, 2.65, gn, "McCabe's", "IRISH PUB · 44 KING ST S", gn, metal("#e2bd6a", .3), "slab", "bar", "#8a5a3a", lamps=2, dr=.5, fz=(2.72, 3.32)); store(b, 3.15, W - .15, 2.65, gn, None, None, paint("#2b2f2d", .4), None, style="bar", wallc="#8a5a3a", dr=.02, dw=.9, fz=(2.72, 3.32)); [b.box(bb, x, x + .2, -.03, .5, 0, 3.35) for x in (0, 2.95, W - .2)]; K.shell(b, bb, 0, W, 5.7); b.flush()


def words(x0, w):
    """Words Worth Books, 96 King St S: display glazing, dark trim and a pale fascia"""
    b = B(x0); W = w / S; rb = plaster("#ddd2bc",.25); st = stone("#c9bda4", (.5, .28)); fr = paint("#282b2a", .45); mr = paint("#fff9e9", .4); zt = 6.7; hs = [(c - .42, c + .42, 4.05, 5.5, .1) for c in (.9, W / 2, W - .9)]; wall(b, rb, 0, W, 3.4, zt, hs, reveal=.2); windows(b, hs, .2, fr, st, 2, 2, lk="arch", lm=st, key=st)
    for z in np.arange(3.45, zt - .3, .32): [b.box(st, a, c, -.04, .02, z, z + .27) for a, c in ((0, .26 if int(z * 10) % 2 else .18), (W - (.26 if int(z * 10) % 2 else .18), W))]
    b.box(st, -.04, W + .04, -.12, .3, zt - .12, zt); [b.box(rb, a, c, -.02, .3, zt - .1, zt + h) or b.box(st, a - .03, c + .03, -.1, .3, zt + h, zt + h + .1) for a, c, h in ((0, .5, .25), (W / 2 - .6, W / 2 + .6, .25), (W - .5, W, .25))]
    b.box(fr, .05, W-.05,-.86,.02,3.46,3.55)
    for x in (.17,W-.17): b.tube(fr,(x,-.82,3.52),(x,0,3.93),.018,n=8)
    P.aframe(x0+30,"WORDS WORTH","BOOKS",550)
    store(b, .2, W - .2, 2.7, fr, "WORDS WORTH BOOKS", None, mr, paint("#161919", .4, 0), "book", "books", "#d9c3a0", lamps=2, dr=.8, dw=.95, bulk=.45, fz=(2.78, 3.42), tile=st); [b.box(st, x, x + .2, -.04, .5, 0, 3.45) for x in (0, W - .2)]; K.shell(b, rb, 0, W, zt); b.flush()


# ---------------------------------------------------------------- Regina Street South
def button(x0, w):
    """The Button Factory, 25 Regina St S (1886): buff brick, a wide gable with green trim, rows of green arched windows"""
    b = B(x0, sy=524); W = w / S; bb = brick("#cdbb88", "#b8a672", "#c9c0a6", wear=.35); st = rubble("#a09887", "#7d7568", 3.4, "#b5ad9c"); gn = paint("#1f4d44", .45); rf = shingle("#4a4d4c"); zt = 5.7; cs = [.75, 1.95, 3.15, 4.45, 5.65, 6.6]; cs = [c * W / 7.4 for c in cs]; dc = cs[3]
    hs = [(c - .3, c + .3, 3.45, 4.95, .12) for c in cs] + [(c - .3, c + .3, .95, 2.4, .12) for c in cs if c != dc] + [(dc - .45, dc + .45, .45, 2.6, .14)]; wall(b, st, 0, W, 0, .45, [], reveal=.1); wall(b, bb, 0, W, .45, zt, hs, reveal=.18); windows(b, hs[:-1], .18, gn, stone("#cfc6ac"), 1, 2, lk="arch", lm=bb, t=.05); door(b, dc - .45, dc + .45, 2.5, .18, gn, gn, transom=.42, glassy=False, panels=True); lintel(b, bb, dc - .45, dc + .45, 2.6, .14, "arch"); L.steps(b, st, dc - .6, dc + .6, 3, -.02, .15, .26); b.box(bb, 0, W, -.05, 0, 2.95, 3.08)
    ap = zt + 2.35; b.along_y(bb, [(0, zt), (W, zt), (W / 2, ap)], 0, .2); c = W / 2 - .1; o = [(c - .26, -.02, zt + .55), (c + .26, -.02, zt + .55)] + [(x, -.02, z) for x, z in K.arch_top(c - .26, c + .26, zt + 1.35, .26)]; b.poly(gn, o); b.poly(plain("#4f6a78", .06, .9), [(x * .8 + c * .2, y - .01, z * .86 + (zt + 1.0) * .14) for x, y, z in o]); lintel(b, bb, c - .26, c + .26, zt + 1.61, .26, "arch"); b.box(stone("#cfc6ac"), c - .36, c + .36, -.07, 0, zt + .46, zt + .55)
    k = (ap - zt) / (W / 2)
    for i in range(30):      # corbelled dentils climbing the gable
        for s in (-1, 1): x = W / 2 + s * W / 2 * (i + .5) / 30; z = ap - abs(x - W / 2) * k; b.box(bb, x - .045, x + .045, -.09, 0, z - .36, z - .14)
    L.gable_roof(b, rf, 0, W, zt, ap - zt, -.35, 3.5, .35, .1, gn); b.box(bb, W - 1.7, W - 1.25, 1.6, 2.0, zt + .4, zt + 2.7)
    b.box(paint("#1f4d44", .4, .1), .25, 2.25 if dc > 2.6 else 1.9, -.09, -.02, 2.56, 2.9) ; text(b, "BUTTON FACTORY ARTS", 1.25, -.1, 2.73, .2, paint("#f5efd9", .4, 0), "sans", 1.85, .008); K.goose(b, dc, 3.1, .45); K.shell(b, bb, 0, W, zt); b.flush(); [P.planter(x0 + dc * S + d, 536, .5, ("#d8345f", "#e0508a", "#c22f6a"), i, "#8a5a44") for i, d in enumerate((-52, 52))]; [P.bush(x0 + x, 538, .3, seed=x, flowers=["#e8a33a"] if x % 2 else None) for x in (26, 62, 98, 141, 300, 341)]


def gtr(x0, w):
    """The 1910 Grand Trunk station, 20 Regina St S: buff brick on cut stone, wide flared red roof, arched fanlights in green"""
    b = B(x0, sy=520); W = w / S; bb = brick("#cfa777", "#ba9263", "#cdb898", wear=.3); st = stone("#a39c92", (.6, .3)); gn = paint("#1f5046", .45); rf = shingle("#8c3a2c", .3, .16); zt = 3.2; hs = [(.6, 1.9, 1.05, 2.75, .32), (2.35, 3.25, .1, 2.75, .28), (3.75, 5.15, .85, 2.85, .34), (5.55, 6.45, .1, 2.75, .28)]
    wall(b, st, 0, W, 0, .5, [(h[0], h[1], h[2], .5) for h in hs if h[2] < .5], reveal=.22); wall(b, bb, 0, W, .5, zt, [(h[0], h[1], max(h[2], .5), *h[3:]) for h in hs], reveal=.22)
    for i, h in enumerate(hs):
        lintel(b, bb, h[0], h[1], h[3], h[4], "arch"); zf = h[3] - .62
        if i % 2: door(b, h[0], h[1], zf, .22, gn, gn, transom=0, glassy=True)
        else: sash(b, h[0], h[1], h[2], zf, .22, gn, cols=2, rows=2, sill=st, meet=False)
        bar(b, gn, h[0], h[1], zf - .04, zf + .06, .22); b.poly(glass(), [(h[0], .2, zf + .06), (h[1], .2, zf + .06)] + [(x, .2, z) for x, z in K.arch_top(h[0], h[1], h[3] - h[4], h[4])]); [b.tube(gn, ((h[0] + h[1]) / 2, .19, zf + .05), ((h[0] + h[1]) / 2 + (h[1] - h[0]) * .46 * math.cos(t), .19, zf + .05 + .52 * math.sin(t)), .018, n=5) for t in (.5, 1.05, 1.57, 2.1, 2.64)]
    for x in (0, W - .3): b.box(st, x, x + .3, -.05, .1, .5, zt - .2)
    ov = .85; b.poly(paint("#4a3a30", .7), [(-ov, 0, zt + .1), (W + ov, 0, zt + .1), (W + ov, -1.1, zt - .05), (-ov, -1.1, zt - .05)]); b.box(paint("#2f4a40", .5), -ov, W + ov, -1.16, -1.08, zt - .1, zt + .08)
    b.poly(rf, [(-ov, -1.12, zt + .08), (W + ov, -1.12, zt + .08), (W + .1, .0, zt + .55), (-.1, 0, zt + .55)]); b.poly(rf, [(-.1, 0, zt + .55), (W + .1, 0, zt + .55), (W - 1.3, 1.7, zt + 2.15), (1.3, 1.7, zt + 2.15)]); b.tube(rf, (1.3, 1.7, zt + 2.15), (W - 1.3, 1.7, zt + 2.15), .09, n=8)
    g0, g1 = 3.55, 5.35; b.box(bb, g0, g1, -.12, .9, zt - .2, zt + .85); b.along_y(bb, [(g0, zt + .85), (g1, zt + .85), ((g0 + g1) / 2 + .25, zt + 1.7), ((g0 + g1) / 2 - .25, zt + 1.7)], -.12, .9); m = (g0 + g1) / 2; b.poly(plain("#33464f", .08, .9), [(m - .3, -.14, zt + .75), (m + .3, -.14, zt + .75)] + [(x, -.14, z) for x, z in K.arch_top(m - .3, m + .3, zt + .75, .3)]); lintel(b, bb, m - .3, m + .3, zt + 1.05, .3, "arch", -.12); [b.along_y(st, q, -.16, .9) for q in ([(g0 - .06, zt + .82), (m - .24, zt + 1.7), (m - .24, zt + 1.8), (g0 - .06, zt + .92)], [(m + .24, zt + 1.7), (g1 + .06, zt + .82), (g1 + .06, zt + .92), (m + .24, zt + 1.8)])]; b.box(st, m - .3, m + .3, -.16, .9, zt + 1.7, zt + 1.8)
    b.box(paint("#efe6cf", .5), m - .85, m + .85, -.2, -.13, zt + .2, zt + .55); text(b, "WATERLOO", m, -.21, zt + .375, .27, paint("#23201c", .5, 0), "slab", 1.5, .01); K.shell(b, bb, 0, W, zt - .1); b.flush()


def cityhall(x0, w):
    """Waterloo City Centre, 100 Regina St S (1987): sandy precast, round windows with blue frames, stepped terraces and a glazed entrance"""
    b = B(x0, sy=518); W = w / S; cn = panels("#b09a80", 1.5, .75, 0, .85); cd = panels("#957f68", 1.5, .75, 0, .85); fr = metal("#2f4a63", .4); gl = plain("#2f4350", .06, .9); rl = metal("#c8c4ba", .4); cx = W / 2
    b.box(cd, .9, W - .9, 1.2, 2.2, 0, 8.6); b.box(cd, 1.9, W - 1.9, 1.0, 2.2, 8.6, 9.1); b.box(cn, .55, W - .55, .55, 1.4, 0, 6.6); b.box(cn, 0, W, 0, .8, 0, 4.1)
    for z, y, a, c in ((8.6, 1.1, .9, W - .9), (6.6, .45, .55, W - .55), (4.1, -.08, 0, W)): b.box(cd, a - .05, c + .05, y, y + .6, z, z + .16); iron(b, a + .1, c - .1, y + .1, z + .16, z + .7, rl, .5)
    for i in range(7): x = 1.55 + (W - 3.1) * i / 6; b.box(gl, x - .4, x + .4, 1.17, 1.2, 7.3, 8.2); [b.box(fr, x - .4 + d, x - .37 + d, 1.15, 1.18, 7.3, 8.2) for d in (0, .385, .77)]
    for x in (1.45, 3.0, W - 3.0, W - 1.45):      # the round windows
        b.tube(cd, (x, .53, 5.35), (x, .6, 5.35), .62, n=36); b.tube(fr, (x, .51, 5.35), (x, .6, 5.35), .52, n=36); b.tube(gl, (x, .5, 5.35), (x, .6, 5.35), .45, n=36); b.box(fr, x - .02, x + .02, .47, .5, 4.9, 5.8); b.box(fr, x - .45, x + .45, .47, .5, 5.33, 5.37)
        if K.NIGHT and x < 4: b.tube(glow("#ffd9a0", 1.5), (x, .49, 5.35), (x, .5, 5.35), .43, n=36)
    for a, c in ((.5, 2.7), (W - 2.7, W - .5)): sash(b, a, c, 1.0, 2.9, -.02, fr, cols=4, rows=2, lit=True, meet=False); b.box(cd, a - .1, c + .1, -.12, 0, .85, 1.0); b.box(cd, a - .1, c + .1, -.12, 0, 2.9, 3.02)
    # the entrance pavilion, with its glass gable
    e = Batch(b.x, b.y - .7); a, c = cx - 1.45, cx + 1.45; e.box(cn, a - .35, a, 0, 1, 0, 4.7); e.box(cn, c, c + .35, 0, 1, 0, 4.7); K.shopfront(e, a, c, 2.75, fr, y=.35, door_at=.5, door_w=1.6, bulk=.1, style="books", wallc="#d9d3c6", floorc="#8f8a80", lamp="#fff0da", transom=.45, mull=.7); e.box(cn, a, c, -.05, 1, 2.75, 3.45); text(e, "WATERLOO CITY CENTRE", cx, -.07, 3.1, .25, metal("#2f3f4c", .4), "sans", 2.6, .02)
    e.poly(gl, [(a, .3, 3.45), (c, .3, 3.45), (c, .3, 4.3), (cx, .3, 5.35), (a, .3, 4.3)]); [e.box(fr, x - .025, x + .025, .22, .3, 3.45, 4.3 + (1.45 - abs(x - cx)) / 1.45 * 1.0) for x in np.linspace(a, c, 7)]; e.box(fr, a, c, .22, .3, 4.26, 4.32); [e.along_y(fr, q, .1, .9) for q in ([(a - .1, 4.25), (cx, 5.35), (cx, 5.47), (a - .1, 4.37)], [(cx, 5.35), (c + .1, 4.25), (c + .1, 4.37), (cx, 5.47)])]
    if K.NIGHT: light(e, "AREA", (cx, -.3, 2.7), 60, "#fff0d8", 1.6); light(e, "POINT", (cx, .8, 4.2), 60, "#fff0d8", .2)
    e.flush(); text(b, "100 REGINA ST S", 1.6, -.02, 3.5, .2, metal("#3b342c", .4), "sans", 2, .012); K.shell(b, cn, 0, W, 4); b.flush(); f = at(x0 + 34, 545); L.flag(f, 0, 0, 5.2); f.flush()
    c = at(x0 + w - 44, 549); gs = stone("#a8a59d", (1, .5), .6); c.box(gs, -.55, .55, -.4, .4, 0, .2); c.box(gs, -.4, .4, -.3, .3, .2, .4); c.along_y(gs, [(-.28, .4), (.28, .4), (.2, 1.9), (-.2, 1.9)], -.2, .2); c.along_y(gs, [(-.2, 1.9), (.2, 1.9), (0, 2.15)], -.2, .2); text(c, "LEST WE\nFORGET", 0, -.21, 1.2, .13, plain("#3b3a36", .8), "roman", .36, .004); P.wreath(c, 0, -.33, .72, .16) if not K.WINTER else None; c.flush()


def kci(x0, w):
    """KCI, 787 King St W: red-brown brick on a raised lawn, limestone pilasters and cornice across a long three-storey front, spruces along the wall"""
    b = B(x0, sy=512); W = w / S; rb = brick("#8d5342", "#784436", "#a68c7d", .22, .075); ls = stone("#cbbfa8", (.9, .45), wear=.4); fr = metal("#4b5257", .4); g = .95; zt = 7.7; cx = W / 2; n = 8; a, c = 1.5, W - 1.5; pw = (c - a) / n; hs = [(a + pw * i + .24, a + pw * (i + 1) - .24, z, z + 1.45) for z in (1.75, 3.65, 5.5) for i in range(n) if not (z < 2 and i in (3, 4))]
    wall(b, rb, 0, W, g, zt, hs + [(cx - .85, cx + .85, g, 3.35)], reveal=.22); windows(b, hs, .22, fr, None, 2, 2, t=.045)
    for i in range(n + 1): x = a + pw * i; (b.box(ls, x - .14, x + .14, -.14, .02, 1.3 if i != 4 else 3.7, zt - .75), b.box(ls, x - .19, x + .19, -.18, .02, zt - .95, zt - .75))
    for z in (3.35, 5.2): b.box(ls, a, c, -.05, 0, z, z + .22) if z > 4 else [b.box(ls, p, q, -.05, 0, z, z + .22) for p, q in ((a, cx - 1.1), (cx + 1.1, c))]
    b.box(ls, a - .25, c + .25, -.2, .1, zt - .75, zt - .3); cornice(b, ls, a - .25, c + .25, zt - .3, .42, .42, 0); b.box(rb, 0, W, 0, .3, zt, zt + .35); b.box(ls, -.05, W + .05, -.08, .35, zt + .35, zt + .48); text(b, "KITCHENER-WATERLOO COLLEGIATE", cx, -.22, zt - .52, .28, plain("#5a4c3c", .8), "roman", c - a - .6, .015); b.box(ls, 0, W, -.06, .05, g, g + .35)
    b.box(ls, cx - 1.15, cx - .85, -.3, .1, g, 3.55); b.box(ls, cx + .85, cx + 1.15, -.3, .1, g, 3.55); b.box(ls, cx - 1.3, cx + 1.3, -.4, .1, 3.35, 3.8); [door(b, cx + s * .85 if s < 0 else cx, cx if s < 0 else cx + .85, 3.35, .22, paint("#5a2a24", .4), transom=.6) for s in (-1, 1)]; K.shop_room(b, cx - .85, cx + .85, 3.4, .4, "#cfc2a8", "#8a7a60", 2.5, "books")
    b.box(paint("#e6b92e", .5), W - 1.1, W - .55, -.06, 0, 4.0, 6.6); vtext(b, "KCI", W - .82, -.08, 6.15, .5, paint("#a3202a", .4, 0), "slab", .7)
    # raised lawn, retaining wall, steps and railings
    bw = plaster("#9b958a", .5); hw = K.depth(536) - K.depth(512); gr = K.soil()
    for p, q in ((0, cx - 1.1), (cx + 1.1, W)): b.box(gr, p, q, hw, 0, 0, g - .04); b.box(stone("#a39a8c", (.5, .22)), p, q, hw - .12, hw + .1, 0, g); iron(b, p + .05, q - .05, hw, g, g + .75, metal("#a9adb0", .35), .9)
    L.steps(b, bw, cx - 1.0, cx + 1.0, 6, hw + .7, g / 6, .24); b.box(bw, cx - 1.1, cx + 1.1, hw + .7, 0, 0, g); K.shell(b, rb, 0, W, zt); b.flush()
    y = K.depth(512) + hw * .5
    for x, h, k in ((38, 4.6, 1), (92, 3.8, 2), (176, 3.3, 5), (w - 176, 3.4, 3), (w - 118, 4.9, 4), (w - 66, 4.0, 6)): spr(x0 + x, 524, h, k, g)


def spr(px, sy, h, seed, z):
    n0 = set(o.name for o in K.bpy.data.objects); P.spruce(px, sy, h, seed)
    for o in K.bpy.data.objects:
        if o.name not in n0: o.location.z += z


# ---------------------------------------------------------------- King Street South, west side
def _modern(b, W, wm, cap, top, z0=3.6): b.box(wm, 0, W, 0, .4, z0, top); b.box(cap, -.05, W + .05, -.1, .4, top, top + .14)


def starbucks(x0, w):
    """95 King St S, part of the Shops at Waterloo Town Square: brick and steel shop units (from written descriptions)"""
    b = B(x0); W = w / S; rb = brick("#8a5a46", "#754a39", "#a8968a"); fr = metal("#1f2426", .45); al = panels("#54595c", 1.2, .5); top = 6.6; hs = [(.7, 2.55, 4.4, 5.7), (W - 2.55, W - .7, 4.4, 5.7)]; wall(b, rb, 0, W, 3.6, top, hs, reveal=.2); [sash(b, *h, .2, fr, cols=3, rows=1) for h in hs]; b.box(al, -.05, W + .05, -.12, .35, top - .1, top + .25)
    K.shopfront(b, .35, W - .35, 3.0, fr, y=.3, door_at=.5, door_w=1.05, bulk=.15, style="cafe", wallc="#8a6242"); b.box(paint("#1a4d3c", .4), .25, W - .25, -.18, .05, 3.05, 3.7); text(b, "STARBUCKS", W / 2, -.2, 3.38, .42, paint("#ffffff", .35, 0), "sans", 3.6, .04); [b.box(rb, x, x + .35, -.06, .5, 0, 3.65) for x in (0, W - .35)]; text(b, "95 KING ST S", W - 1.1, -.02, 4.1, .15, paint("#e8e2d4"), "sans", 1.1, .008); K.shell(b, rb, 0, W, top); b.flush()


def wears(x0, w):
    """Willis Way Wears, the game's own boutique, on the corner of Willis Way"""
    b = B(x0); W = w / S; rb = brick("#a58a72", "#8f755f", "#c2b5a4"); fr = paint("#4a2a6a", .4); st = stone("#d5ccba", (.9, .4)); zt = 6.5; hs = [(c - .38, c + .38, 4.2, 5.6) for c in (.9, W / 2, W - .9)]; wall(b, rb, 0, W, 3.4, zt, hs, reveal=.18); windows(b, hs, .18, paint("#f1ede3", .45), st, 2, 2, lk="flat", lm=st); b.box(st, -.05, W + .05, -.14, .3, zt - .15, zt + .05)
    store(b, .25, W - .25, 2.75, fr, "Willis Way Wears", None, paint("#5e2f86", .4), paint("#ffffff", .4, 0), "script", "clothes", "#efe6f2", dr=.5, awn=cloth("#6f3a9a", "#f7f1fa"), fz=(2.9, 3.5)); [b.box(rb, x, x + .25, -.03, .5, 0, 3.45) for x in (0, W - .25)]; K.shell(b, rb, 0, W, zt); b.flush()


def shops(x0, w):
    """The Shops at Waterloo Town Square, 75 King St S: brick piers, glass and a long canopy facing the public square"""
    b = B(x0); W = w / S; rb = brick("#8d5743", "#784736", "#ab998c"); fr = metal("#2c3236", .4); pn = panels("#c3c5c4", 1.2, .6); al = metal("#8c9296", .35); top = 7.4; n = 4; pw = W / n
    hs = [(pw * i + .5, pw * (i + 1) - .5, 4.95, 6.6) for i in range(n)]; wall(b, rb, 0, W, 3.4, top, hs, reveal=.2); [sash(b, *h, .2, fr, cols=3, rows=2, meet=False) for h in hs]; b.box(pn, -.05, W + .05, -.15, .35, top, top + .5)
    for i in range(n + 1): x = min(max(pw * i, .25), W - .25); b.box(rb, x - .25, x + .25, -.18, .5, 0, top)
    b.box(al, -.1, W + .1, -1.5, .1, 3.5, 3.68); [b.tube(al, (pw * (i + .5), -1.4, 3.66), (pw * (i + .5), 0, 4.5), .025, n=6) for i in range(n)]
    for i, (sty, wc, d) in enumerate((("clothes", "#f4ebe4", .5), ("clothes", "#f4ebe4", None), ("cafe", "#f3c9d2", None), ("cafe", "#f3c9d2", .5))): K.shopfront(b, pw * i + (.5 if i == 0 else .25), pw * (i + 1) - (.5 if i == 3 else .25), 3.35, fr, y=.3, door_at=d, door_w=1.05, bulk=.12, style=sty, wallc=wc, floorc="#b9a78c", lamp="#fff0dc", transom=.5)
    for c, nm, sub, sg, fg, face in ((pw, "Lee & Me", "BOUTIQUE", paint("#efdfe1", .4), paint("#a53a68", .4, 0), "serif"), (pw * 3, "FOUR ALL", "ICE CREAM", paint("#1f8a80", .4), paint("#fff7ea", .4, 0), "round")): b.box(sg, c - 1.55, c + 1.55, -1.52, -1.42, 3.7, 4.4); text(b, nm, c, -1.54, 4.12, .42, fg, face, 2.7, .02); text(b, sub, c, -1.535, 3.82, .13, fg, "sans", 1.4, .006)
    text(b, "THE SHOPS AT WATERLOO TOWN SQUARE", W / 2, -.17, top + .25, .34, fr, "sans", W - 1.6, .02)
    if K.NIGHT: [light(b, "SPOT", (pw * (i + .5), -.8, 3.7), 75, "#ffe6c0", .06, (0, 0, 0), 110) for i in range(n)]
    K.shell(b, pn, 0, W, top); b.flush()


def square_back(x0, w):
    """the low mall wing that closes the west side of the public square"""
    b = B(x0, sy=478); W = w / S; rb = brick("#8d5743", "#784736", "#ab998c"); fr = metal("#2c3236", .4); pn = panels("#c3c5c4", 1.2, .6); n = 8; pw = W / n; top = 5.4; hs = [(pw * i + .35, pw * (i + 1) - .35, .25, 2.9) for i in range(n)]; wall(b, rb, 0, W, 0, 4.4, hs, reveal=.2); b.box(pn, -.1, W + .1, -.2, .4, 4.4, top); b.box(metal("#8c9296", .35), 0, W, -1.1, 0, 3.2, 3.34)
    for i, h in enumerate(hs): K.shopfront(b, h[0], h[1], 2.9, fr, y=.25, door_at=.5 if i % 3 == 1 else None, door_w=1.2, bulk=.15, style=["cafe", "clothes", "bar", "books"][i % 4], wallc=["#d9c3a0", "#efe6dc", "#8d5b3c", "#e0d2b8"][i % 4], transom=.5)
    K.shell(b, rb, 0, W, 4.4); b.flush()


def s15(x0, w):
    """15 King St S: the Town Square's newer brick-and-glass block, home of Abe Erb and Rosie's Burgers (built from its written description)"""
    b = B(x0); W = w / S; rb = brick("#7d4a3a", "#693c2f", "#a08d80"); fr = metal("#23282b", .4); al = panels("#4a4f52", 1.0, .5); st = stone("#c0b6a2", (1.1, .5)); top = 7.6; m = W / 2; n = 6; pw = W / n; hs = [(pw * i + .3, pw * (i + 1) - .3, 4.45, 6.6) for i in range(n)]
    wall(b, rb, 0, W, 3.75, top, hs, reveal=.22); [sash(b, *h, .22, fr, cols=2, rows=3, meet=False, sill=st) for h in hs]; b.box(al, -.06, W + .06, -.2, .35, top, top + .4); [b.box(rb, max(pw * i - .2, 0), min(pw * i + .2, W), -.12, .5, 0, top - .1) for i in range(n + 1)]; b.box(st, 0, W, -.14, 0, 3.8, 3.95)
    for a, c, nm, sub, sg, fg, face, sty, wc, dr, aw in ((.3, m - .2, "ABE ERB", "KITCHEN + BREWERY · 15 KING ST S", paint("#22402f", .4), metal("#e0b767", .3), "slab", "bar", "#8d5b3c", .5, None), (m + .2, W - .3, "Rosie's Burgers", "15 KING ST S · UNIT 5", paint("#b8382a", .4), paint("#fff2d8", .4, 0), "round", "cafe", "#f0d9b0", .5, cloth("#b8382a", "#fbf1dc"))):
        K.shopfront(b, a, c, 2.95, fr, y=.35, door_at=dr, door_w=1.05, bulk=.3, style=sty, wallc=wc); K.fascia(b, a, c, 3.02, 3.72, sg, fg, nm, sub, face, lamps=3, out=.2)
        if aw: K.awning(b, aw, a + .1, c - .1, 3.0, .5, .8)
    K.shell(b, rb, 0, W, top); b.flush()


def bank(x0, w):
    """The former Molson's Bank, 3 King St S (1914): Beaux-Arts limestone, engaged Ionic columns, curved pediments and an arched door"""
    b = B(x0); W = w / S; ls = stone("#c9b283", (1.0, .42), wear=.45); lt = stone("#d3be92", (1.6, .5), wear=.3); fr = metal("#25282a", .4); g = 1.0; e1 = 6.35; zt = 7.9; cx = W / 2; pv = 1.95
    b.box(ls, -.04, W + .04, -.16, .1, 0, g - .12); b.box(lt, -.06, W + .06, -.2, .1, g - .12, g)
    tall = [(pv + .18, pv + .82, g + .15, g + 2.5), (W - pv - .82, W - pv - .18, g + .15, g + 2.5), (.6, 1.35, g + .15, g + 2.3), (W - 1.35, W - .6, g + .15, g + 2.3)]; up = [(c - .33, c + .33, g + 3.35, g + 4.6) for c in (pv + .5, cx, W - pv - .5)] + [(c - .36, c + .36, g + 3.35, g + 4.65) for c in (.975, W - .975)]; dr = (cx - .5, cx + .5, g, g + 2.4, .5)
    wall(b, ls, 0, W, g, e1, tall + up + [dr], reveal=.26); windows(b, tall, .26, fr, lt, 1, 2, t=.05); windows(b, up, .26, fr, lt, 1, 2, t=.05); door(b, dr[0], dr[1], g + 1.95, .26, fr, transom=0, glassy=True); b.poly(paint("#1c3f73", .4, .1), [(dr[0], .1, g + 1.95), (dr[1], .1, g + 1.95)] + [(x, .1, z) for x, z in K.arch_top(dr[0], dr[1], g + 1.9, .5)]); lintel(b, lt, dr[0], dr[1], dr[3], .5, "arch", key=lt); L.steps(b, lt, cx - .55, cx + .55, 5, -.2, g / 5, .22)
    for x in (.975, W - .975):       # end pavilions: a curved pediment on consoles
        b.box(ls, x - .97, x + .97, -.1, .02, e1 - .3, e1); [b.box(ls, x + s * .82 - .13, x + s * .82 + .13, -.1, .02, g, e1) for s in (-1, 1)]; [b.box(lt, x + s * .5 - .08, x + s * .5 + .08, -.2, 0, g + 2.2, g + 2.6) for s in (-1, 1)]
        o = K.arch_top(x - .72, x + .72, g + 2.62, .34, 14); b.along_y(lt, [(x - .72, g + 2.62), (x + .72, g + 2.62)] + o[1:-1], -.3, 0); b.box(lt, x - .76, x + .76, -.34, 0, g + 2.54, g + 2.66); iron(b, x - .6, x + .6, -.3, g + .02, g + .5, None, .1)
    for x in (pv + .02, cx - .78, cx + .78, W - pv - .02):       # the Ionic columns
        b.lathe(lt, x, -.12, [(.26, g), (.26, g + .1), (.215, g + .16), (.2, g + .3), (.2, g + 2.5), (.172, e1 - .55), (.2, e1 - .5)], 18); b.box(lt, x - .26, x + .26, -.42, .1, e1 - .3, e1 - .22)
        for s in (-1, 1): b.tube(lt, (x + s * .2, -.4, e1 - .4), (x + s * .2, .1, e1 - .4), .1, n=14); b.tube(ls, (x + s * .2, -.41, e1 - .4), (x + s * .2, -.4, e1 - .4), .05, n=10)
    b.box(lt, -.03, W + .03, -.3, .1, e1 - .22, e1 + .35); text(b, "BANK OF MONTREAL", cx, -.32, e1 + .08, .27, plain("#6b5a3a", .8), "roman", W - 2 * pv - .3, .012); cornice(b, lt, 0, W, e1 + .35, .45, .55, 0); wall(b, ls, 0, W, e1 + .8, zt, [(c - .33, c + .33, e1 + .92, e1 + 1.32) for c in (pv + .5, cx, W - pv - .5)], reveal=.15); [b.box(plain("#2b3338", .1, .8), c - .33, c + .33, .1, .15, e1 + .92, e1 + 1.32) for c in (pv + .5, cx, W - pv - .5)]
    b.box(lt, -.05, W + .05, -.1, .3, zt - .16, zt); b.box(ls, pv, W - pv, -.06, .3, zt, zt + .25); b.box(lt, pv - .05, W - pv + .05, -.12, .34, zt + .25, zt + .37); K.shell(b, ls, 0, W, zt - .1); [L.flag(b, x, zt + .3, 1.9) for x in (cx + .1,)]; b.flush()


# ---------------------------------------------------------------- King Street North, west side
def madras(x0, w):
    """Madras Social, 8 Erb St W (its front is not in the photo sources)"""
    b = B(x0); W = w / S; pl = plaster("#e8dcc4", .4); tl = paint("#1f5f62", .45); gd = metal("#d8a648", .3); zt = 6.6; hs = [(c - .36, c + .36, 4.1, 5.7, .36) for c in (.85, W / 2, W - .85)]; wall(b, pl, 0, W, 3.4, zt, hs, reveal=.2); windows(b, hs, .2, tl, None, 2, 2, lk="arch", lm=paint("#c9702e", .5)); b.box(tl, -.05, W + .05, -.16, .3, zt - .18, zt)
    store(b, .25, W - .25, 2.75, tl, "MADRAS SOCIAL", "KITCHEN & BAR · 8 ERB ST W", paint("#3a1f3f", .4), paint("#ffcf62", .4, 0), "fat", "bar", "#b5652f", lamps=2, lamp="#ffb35c", dr=.5, fz=(2.82, 3.48)); [b.box(pl, x, x + .25, -.03, .5, 0, 3.45) for x in (0, W - .25)]; K.shell(b, pl, 0, W, zt); b.flush()


def n13(x0, w):
    """13 King St N: a dark little frame house from before 1855, with a steep grey roof over a black shopfront"""
    b = B(x0); W = w / S; dk = siding("#474b50", .15); bk = paint("#15171a", .45); rf = shingle("#a8a8a6", .3, .2); fr = paint("#23262a", .45); st = stone("#3b3e41", (.4, .2)); hs = [(.35, .95, 3.65, 4.95), (W - .95, W - .35, 3.65, 4.95)]; wall(b, dk, 0, W, 3.3, 5.0, hs, reveal=.12); windows(b, hs, .12, fr, bk, 2, 3, t=.04); b.box(fr, -.05, W + .05, -.32, .1, 5.0, 5.14); b.poly(rf, [(-.06, -.34, 5.14), (W + .06, -.34, 5.14), (W + .06, 1.0, 6.5), (-.06, 1.0, 6.5)])
    b.box(bk, 0, W, -.14, .05, 2.6, 3.28); b.box(paint("#e6e4de"), 0, W, -.15, -.13, 3.25, 3.3); text(b, "Lost Vessel", W / 2, -.16, 2.95, .34, paint("#f1efe8", .4, 0), "round", 2.2, .012); wall(b, st, 0, W, 0, 2.6, [(.35, .95, .02, 2.4), (1.15, W - .3, .55, 2.35)], reveal=.2); door(b, .35, .95, 2.4, .2, fr, transom=.3); K.shop_room(b, .3, W - .25, 2.55, .35, "#cfc6b8", "#6d5a48", 3, "clothes"); b.poly(glass(), [(1.15, .15, .55), (W - .3, .15, .55), (W - .3, .15, 2.35), (1.15, .15, 2.35)]); [bar(b, fr, x, x + .05, .55, 2.35, .18) for x in (1.15, W - .35)]; K.shell(b, dk, 0, W, 5); b.flush()


def _italianate(x0, w, wm, hm, floors, wins, zt, ground, paired=None, nb=6, arched=True, corbel=False):
    b = B(x0); W = w / S
    hs = [(c - .24, c + .24, z, z + h, r) for z, h, r in floors for c in wins]; wall(b, wm, 0, W, 3.35, zt, hs, reveal=.18)
    fr = paint("#22262b", .45) if hm is not None else None
    for h in hs:
        if h[4]: windows(b, [h], .18, fr, hm, 1, 2, t=.04); hood(b, hm, h[0], h[1], h[3], h[4], 0, True, .11, .22)
        else:      # the two-storey row: square sashes under a separate moulded arch
            windows(b, [h], .18, fr if ground.get("dark") else paint("#efece4", .45), hm, 1, 2, t=.045); hood(b, hm, h[0] - .05, h[1] + .05, h[3] + .52, .3, 0, True, .1, .1)
    if corbel: [b.box(hm if corbel == 2 else wm, x, x + .09, -.08, 0, zt - .95, zt - .72) for x in np.arange(.1, W - .05, .18)]
    bracketed(b, hm, 0, W, zt - .62, nb, .6, .5); b.box(hm, -.02, W + .02, -.1, .05, 3.25, 3.42)
    return b, W


def conrad(x0, w):
    """The Conrad Block, 15 King St N (1888): three floors of charcoal-painted brick, paired round-headed windows under black hoods"""
    W = w / S; wm = brick("#6d7076", "#62656b", "#5c5f65", painted=True, wear=.25); hm = paint("#1b1d20", .45); b, W = _italianate(x0, w, wm, hm, [(4.0, 1.6, .24), (6.35, 1.6, .24)], [.55, W / 2 - .36, W / 2 + .36, W - .55], 9.2, dict(dark=1), nb=7, corbel=2); [b.box(wm, x - .1, x + .1, -.09, .02, 3.42, 8.6) for x in (.1, W - .1)]
    tl = stone("#4a322c", (.6, .14), .5, .005); fr = metal("#1b1d1f", .4); b.box(tl, 0, W, -.12, .4, 2.55, 3.28); [b.box(tl, x, x + d, -.06, .5, 0, 2.6) for x, d in ((0, .35), (W - 1.0, .22), (W - .15, .15))]; text(b, "AJISEN RAMEN", W / 2, -.15, 2.95, .36, paint("#f0ede4", .4, 0), "slab", W - .8, .03); K.shopfront(b, .35, W - 1.0, 2.5, fr, y=.3, door_at=None, bulk=.5, style="cafe", wallc="#a8683f", tile=tl, transom=0); door(b, W - .78, W - .15, 2.5, .35, fr, transom=.35); K.shell(b, wm, 0, W, 9); b.flush()


def n17(x0, w):
    """17-19 King St N: white-painted brick with black hoods"""
    W = w / S; wm = brick("#e9e7e1", "#dcdad3", "#c9c6be", painted=True, wear=.3); hm = paint("#22252a", .45); b, W = _italianate(x0, w, wm, hm, [(4.05, 1.25, 0)], [.5, W / 2 - .33, W / 2 + .33, W - .5], 7.2, {}, nb=6); fr = metal("#25282b", .4); b.box(plaster("#cfccc4", .5), 0, W, -.1, .3, 2.6, 3.27); b.box(paint("#1f5a48", .4), .45, W - .45, -.14, -.08, 2.7, 3.15); K.shopfront(b, .2, W - .2, 2.58, fr, y=.35, door_at=.5, door_w=.9, bulk=.35, style="clothes", wallc="#e2dccf", transom=.3); [b.box(wm, x, x + .2, -.03, .5, 0, 3.3) for x in (0, W - .2)]; K.shell(b, wm, 0, W, 7); b.flush()


def n21(x0, w):
    """21 King St N: cream brick with oxblood hoods and cornice"""
    W = w / S; wm = brick("#dcc99a", "#cfbb8a", "#bfae84", painted=True, wear=.3); hm = paint("#7a2a22", .45); b, W = _italianate(x0, w, wm, hm, [(4.05, 1.25, 0)], [.62, W / 2, W - .62], 7.25, dict(dark=1), nb=6); gy = paint("#8b847a", .5); b.box(paint("#a8242a", .4), 0, W, -.14, .2, 2.62, 3.28); text(b, "Champa Kitchen", W / 2, -.16, 2.96, .34, paint("#ffffff", .4, 0), "round", W - .5, .012); K.shopfront(b, .15, W - .15, 2.6, gy, y=.3, door_at=.18, door_w=.85, bulk=.6, style="cafe", wallc="#c98f5f", transom=.3, mull=.65); [b.box(gy, x, x + .15, -.05, .5, 0, 3.3) for x in (0, W - .15)]; K.shell(b, wm, 0, W, 7); b.flush()


def n23(x0, w):
    """23-25 King St N: the Roos building (1895), white brick with black trim"""
    W = w / S; wm = brick("#e9e7e1", "#dcdad3", "#c9c6be", painted=True, wear=.25); hm = paint("#1b1d20", .45); b, W = _italianate(x0, w, wm, hm, [(4.0, 1.4, 0)], [.68, W / 2, W - .68], 7.3, dict(dark=1), nb=7); [b.ball(hm, (x, -.3, 7.55), .16, 10) for x in (.1, W - .1)]; wd = wood("#b98a55", .5, .11); b.box(paint("#17191b", .45), 0, W, -.1, .2, 2.5, 3.28); b.box(wd, .2, W - .2, -.14, -.08, 2.68, 3.2); text(b, "KATSUYA", W / 2, -.16, 2.95, .34, paint("#1c1a18", .4, 0), "cond", 1.9, .02); K.shopfront(b, .15, W - .15, 2.5, metal("#17191b", .4), y=.3, door_at=.5, door_w=.95, bulk=.25, style="cafe", wallc="#c9a06a", transom=.3); [b.box(paint("#17191b", .45), x, x + .15, -.05, .5, 0, 3.3) for x in (0, W - .15)]; K.shell(b, wm, 0, W, 7); b.flush()


def cibc(x0, w):
    """27 King St N (1912): the old Canadian Bank of Commerce, red brick and white stone with a classical portico"""
    b = B(x0); W = w / S; rb = brick("#8f4a39", "#793b2d", "#b09a8b"); ls = stone("#d5ccba", (1.2, .5), wear=.35); fr = paint("#e8e3d6", .45); zt = 6.7; m = W * .3; hs = [(c - .32, c + .32, 4.3, 5.5) for c in (.7, 1.75, 2.85, 3.85)]; wall(b, rb, 0, W, 3.55, zt, hs, reveal=.18); windows(b, hs, .18, fr, ls, 2, 2, lk="flat", lm=ls, t=.045)
    b.box(ls, -.05, W + .05, -.2, .3, zt - .75, zt - .45); b.box(ls, -.05, W + .05, -.1, .34, zt, zt + .15); [b.box(ls, c - .13, c + .13, -.05, .02, zt - .36, zt - .08) for c in (1.2, 2.3, 3.4)]
    wall(b, rb, 0, W, 0, 3.55, [(m - .5, m + .5, .02, 2.55), (2.75, 4.0, .9, 2.6)], reveal=.25); sash(b, 2.75, 4.0, .9, 2.6, .2, fr, cols=3, rows=2, sill=ls, lit=True); lintel(b, ls, 2.75, 4.0, 2.6); door(b, m - .5, m + .5, 2.55, .25, fr, paint("#3a2a24", .4), transom=.4)
    for x in (m - .85, m + .85): b.lathe(ls, x, -.55, [(.2, 0), (.2, .12), (.15, .2), (.13, 2.6), (.19, 2.72), (.19, 2.85)], 16)
    b.box(ls, m - 1.15, m + 1.15, -.8, 0, 2.85, 3.2); b.along_y(ls, [(m - 1.25, 3.2), (m + 1.25, 3.2), (m, 3.78)], -.86, 0); K.awning(b, cloth("#8c1f2b"), 2.65, 4.1, 3.2, .45, .6); K.shell(b, rb, 0, W, zt); b.flush()


def n31(x0, w):
    """31-33 King St N: red brick with a triple Romanesque arcade upstairs, on the corner of Dupont"""
    b = B(x0); W = w / S; rb = brick("#97412f", "#803324", "#a87c6c"); cr = stone("#d8ccb0", (1, .4), wear=.55); fr = paint("#ece6d8", .45); bk = paint("#1d2022", .45); zt = 7.3; hs = [(.45, 1.25, 4.05, 5.85, .4), (1.72, 2.52, 4.05, 5.85, .4), (3.0, 3.8, 4.05, 5.85, .4)]; hs = [(a * W / 4.3, c * W / 4.3, *r) for a, c, *r in hs]; wall(b, rb, 0, W, 3.35, zt, hs, reveal=.22); windows(b, hs, .22, fr, cr, 1, 2, t=.06)
    for h in hs: lintel(b, rb, h[0], h[1], h[3], .4, "arch")
    for x in (.1, 1.5 * W / 4.3, 2.76 * W / 4.3, W - .1): b.box(rb, x - .1, x + .1, -.07, .02, 3.4, 5.4)
    for x in np.arange(.08, W, .17): b.box(rb, x, x + .085, -.07, 0, 6.12, 6.32)
    cornice(b, cr, 0, W, 6.4, .42, .5, 0); b.box(rb, 0, W, 0, .3, 6.8, zt); b.box(cr, -.05, W + .05, -.08, .34, zt, zt + .14); store(b, .2, W - .2, 2.65, bk, "Coffee Culture", "CAFÉ & EATERY", bk, paint("#f2e3c4", .4, 0), "serif", "cafe", "#a8683f", dr=.5, fz=(2.7, 3.3)); [b.box(bk, x, x + .2, -.04, .5, 0, 3.35) for x in (0, W - .2)]; K.shell(b, rb, 0, W, zt); b.flush()


def post(x0, w):
    """The Old Post Office, 35 King St N (1913): red brick over rough red sandstone, round arches, wall dormers and the clock tower on the Dupont corner"""
    b = B(x0); W = w / S; rb = brick("#96483a", "#80392d", "#a07a6c", .23, .078, .4); ss = rockface(); sm = stone("#9b6352", (.7, .33), wear=.5); fr = paint("#3a2b27", .45); rf = shingle("#4c5259", .26, .15); T = 2.35; g = 3.25; e = 5.55
    # main block
    ga = [(c - .42, c + .42, .95, 2.75, .42) for c in (3.2, 4.5, 5.8, 7.1)]; dr2 = (8.95, 9.85, .3, 2.7, .45); G0 = 8.1
    wall(b, ss, T, W, 0, g, ga + [dr2], reveal=.35); windows(b, ga, .35, fr, sm, 1, 2, t=.06); [lintel(b, sm, h[0], h[1], h[3], .42, "arch", key=sm) for h in ga]; [(b.poly(plain("#2f353a", .1, .8), [(c - .3, -.02, .3), (c + .3, -.02, .3), (c + .3, -.02, .7), (c - .3, -.02, .7)])) for c in (3.2, 4.5, 5.8, 7.1)]
    q = Batch(b.x, b.y); door(q, dr2[0], dr2[1], 2.25, .35, fr, wood("#7a4a2c", .45), transom=0, glassy=True); q.flush(); b.poly(glass(), [(dr2[0], .33, 2.25), (dr2[1], .33, 2.25)] + [(x, .33, z) for x, z in K.arch_top(dr2[0], dr2[1], 2.25, .45)]); K.shop_room(b, dr2[0], dr2[1], 2.7, .5, "#d9a766", "#7b5636", 2, "bakery"); lintel(b, sm, dr2[0], dr2[1], 2.7, .45, "arch", key=sm); L.steps(b, sm, dr2[0] - .1, dr2[1] + .1, 2, -.02, .15, .28)
    up = [(c - .45, c + .45, g + .55, g + 2.0) for c in (3.2, 4.5, 5.8, 7.1)] + [(9.0, 9.8, g + .55, g + 2.0)]; wall(b, rb, T, W, g, e, up, reveal=.25); windows(b, up, .25, fr, sm, 2, 2, lk="flat", lm=sm, t=.05); b.box(sm, T, W, -.09, .05, g - .12, g + .12); b.box(sm, T, W, -.08, 0, e - .16, e + .05)
    b.poly(rf, [(T, -.15, e + .05), (W + .1, -.15, e + .05), (W - .3, 1.6, e + 1.9), (T, 1.6, e + 1.9)])
    for c in (3.2, 4.5, 5.8, 7.1):       # gabled wall dormers
        b.box(rb, c - .42, c + .42, -.05, 1.1, e, e + .85); sash(b, c - .27, c + .27, e + .15, e + .85, -.06, fr, cols=1, rows=2, sill=sm, deep=.5); b.along_y(sm, [(c - .5, e + .85), (c + .5, e + .85), (c, e + 1.42)], -.12, .3); b.along_y(rb, [(c - .32, e + .9), (c + .32, e + .9), (c, e + 1.26)], -.14, -.1); [b.poly(rf, p) for p in ([(c - .52, -.1, e + .86), (c, -.1, e + 1.44), (c, 1.4, e + 1.44), (c - .52, 1.4, e + .86)], [(c, -.1, e + 1.44), (c + .52, -.1, e + .86), (c + .52, 1.4, e + .86), (c, 1.4, e + 1.44)])]
    # the gabled end bay
    p = Batch(b.x, b.y - .22); ap = e + 2.45; wall(p, rb, G0, W, g + .12, e, [(9.0, 9.8, g + .55, g + 2.0)], reveal=.25); windows(p, [(9.0, 9.8, g + .55, g + 2.0)], .25, fr, sm, 2, 2, lk="flat", lm=sm, t=.05); m = (G0 + W) / 2; p.along_y(rb, [(G0, e), (W, e), (m, ap)], 0, .8); o = (m - .27, m + .27, e + .45, e + 1.35, .27); p.poly(fr, [(o[0], -.02, o[2]), (o[1], -.02, o[2])] + [(x, -.02, z) for x, z in K.arch_top(o[0], o[1], o[3] - .27, .27)]); p.poly(plain("#46525a", .08, .9), [(o[0] + .05, -.03, o[2] + .05), (o[1] - .05, -.03, o[2] + .05)] + [(x, -.03, z) for x, z in K.arch_top(o[0] + .05, o[1] - .05, o[3] - .27, .22)]); lintel(p, sm, o[0], o[1], o[3], .27, "arch"); L.gable_roof(p, sm, G0, W, e, ap - e, -.08, .5, .06, .14); p.poly(rb, [(G0, 0, g), (G0, .3, g), (G0, .3, e), (G0, 0, e)]); p.box(ss, G0, dr2[0] - .15, 0, .3, 0, g); p.box(ss, dr2[1] + .15, W, 0, .3, 0, g); p.box(ss, dr2[0] - .15, dr2[1] + .15, 0, .25, 2.95, g); p.box(sm, G0, W, -.06, .1, g - .12, g + .12)
    # clock tower
    t = Batch(b.x, b.y - .45); zc = 9.35; td = (.62, 1.72, .75, 3.0, .55); wall(t, ss, 0, T, 0, g + .55, [td], reveal=.5); lintel(t, sm, td[0], td[1], td[3], .55, "arch", key=sm); lintel(t, sm, td[0] - .16, td[1] + .16, td[3] + .16, .71, "arch"); door(t, td[0], td[1], 2.45, .5, wood("#5a3524", .45), wood("#6b3f28", .45), transom=0, glassy=True); t.poly(glass(), [(td[0], .48, 2.45), (td[1], .48, 2.45)] + [(x, .48, z) for x, z in K.arch_top(td[0], td[1], 2.45, .55)]); K.shop_room(t, td[0], td[1], 3.0, .65, "#e6cfa6", "#7b5636", 2, "bakery"); L.steps(t, sm, td[0] - .15, td[1] + .15, 4, -.02, .19, .25); [iron(t, x - .01, x + .01, -.5, .5, 1.5) for x in (td[0] - .3, td[1] + .3)]
    t.box(sm, -.05, T + .05, -.1, 1.8, g + .5, g + .72); tw = [(T / 2 - .4, T / 2 + .4, 4.3, 5.35), (T / 2 - .45, T / 2 + .45, 5.95, 6.75), (T / 2 - .42, T / 2 + .42, 7.25, 7.8)]; wall(t, rb, 0, T, g + .72, zc - .75, tw, reveal=.22); windows(t, tw[:1], .22, fr, sm, 1, 2, lk="flat", lm=sm); windows(t, tw[1:], .22, fr, sm, 3, 1, lk="flat", lm=sm); t.box(sm, 0, T, -.07, 0, 5.65, 5.8); t.box(sm, 0, T, -.07, 0, 7.0, 7.12); t.box(sm, -.06, T + .06, -.12, 1.8, zc - .8, zc - .66)
    for x in (0, T): t.poly(rb, [(x, 0, 0), (x, 1.8, 0), (x, 1.8, zc), (x, 0, zc)])
    t.box(rb, 0, T, .02, 1.8, zc - .7, zc + .35); t.along_y(rb, [(.3, zc + .3), (T - .3, zc + .3), (T / 2 + .18, zc + 1.0), (T / 2 - .18, zc + 1.0)], -.06, 1.8); [t.along_y(sm, q, -.13, .2) for q in ([(.2, zc + .3), (T / 2 - .16, zc + 1.0), (T / 2 - .16, zc + 1.1), (.2, zc + .42)], [(T / 2 + .16, zc + 1.0), (T - .2, zc + .3), (T - .2, zc + .42), (T / 2 + .16, zc + 1.1)])]; t.box(sm, T / 2 - .2, T / 2 + .2, -.13, .3, zc + 1.0, zc + 1.12)
    for x in (.1, T - .1): t.box(rb, x - .13, x + .13, -.08, .3, zc - .66, zc + .62); t.along_y(sm, [(x - .16, zc + .62), (x + .16, zc + .62), (x, zc + .95)], -.1, .3)
    t.poly(seam("#7d8a88", .25), [(.15, .2, zc + .6), (T - .15, .2, zc + .6), (T / 2, 1.0, zc + 1.75)]); t.tube(sm, (T / 2, -.12, zc), (T / 2, 0, zc), .62, n=32); t.tube(glow("#fff4d8", 2.4) if K.NIGHT else plain("#f1ece0", .4), (T / 2, -.14, zc), (T / 2, -.12, zc), .53, n=32); k = plain("#17181a", .4)
    for i in range(12): a = math.pi * i / 6; t.tube(k, (T / 2 + .4 * math.sin(a), -.148, zc + .4 * math.cos(a)), (T / 2 + .49 * math.sin(a), -.148, zc + .49 * math.cos(a)), .02, n=4)
    t.tube(k, (T / 2, -.155, zc), (T / 2 - .2, -.155, zc + .18), .026, .014, 5); t.tube(k, (T / 2, -.155, zc), (T / 2 + .1, -.155, zc + .4), .02, .01, 5)
    # hanging signs, so the stone stays bare as it is today
    K.blade(t, T + .45, 2.75, "Old Firehall", paint("#8f1f24", .4), paint("#f7ecd2", .4, 0), 1.0, .5, "serif", sub="DESSERT CAFÉ"); K.blade(p, G0 + .45, 2.55, "Poppy's", paint("#5d3a2a", .4), paint("#f3c566", .4, 0), .95, .55, "script", sub="BAGEL & BAKERY")
    K.shell(b, rb, T, W, e); [z.flush() for z in (b, p, t)]; [P.bush(x0 + x, 541, .28, seed=x, flowers=["#e8a33a"] if x % 3 == 0 else None) for x in (150, 192, 240, 288, 336, 380)]


def kraft(x0, w):
    """The Kraft Block, 43-45 King St N (1899): a narrow grey stucco front with arched upper doors and black balconies"""
    b = B(x0); W = w / S; gy = plaster("#c3c0ba", .35); fr = metal("#25282b", .4); bk = metal("#1a1c1e", .5); zt = 9.0; hs = [(c - .4, c + .4, z, z + 1.75, r) for z, r in ((3.75, 0), (6.15, .4)) for c in (W / 2 - .68, W / 2 + .68)]; wall(b, gy, 0, W, 3.3, zt, hs, reveal=.2)
    for h in hs: r = h[4]; sash(b, h[0], h[1], h[2], h[3], .2, fr, r, 2, 1); r and lintel(b, plaster("#d3d0ca", .2), h[0], h[1], h[3], r, "arch")
    b.box(plaster("#d3d0ca", .2), W / 2 - .1, W / 2 + .1, -.06, 0, 6.2, 7.3)
    for z in (3.62, 6.02): b.box(bk, W / 2 - 1.35, W / 2 + 1.35, -.75, 0, z - .08, z); iron(b, W / 2 - 1.32, W / 2 + 1.32, -.72, z, z + .85, bk, .11); [b.tube(bk, (W / 2 + s * 1.32, -.72, z + .85), (W / 2 + s * 1.32, 0, z + .85), .02, n=5) for s in (-1, 1)]
    b.box(gy, 0, W, -.04, .3, zt - .15, zt + .15); b.box(fr, -.03, W + .03, -.08, .34, zt + .15, zt + .22); text(b, "KRAFT BLOCK", W / 2, -.04, 8.45, .27, plain("#2b2d30", .5), "sans", 1.9, .03); K.shopfront(b, .2, W - .2, 2.75, fr, y=.3, door_at=.98, door_w=.95, bulk=.4, style="cafe", wallc="#5a4a44"); b.box(fr, 0, W, -.1, .05, 2.78, 3.32); [b.box(gy, x, x + .2, -.03, .5, 0, 3.35) for x in (0, W - .2)]; K.shell(b, brick("#cdbb88", "#b8a672", "#c9c0a6"), 0, W, zt); b.flush()


def n47(x0, w):
    """47-49 King St N: the old Henderson's Bakery, tan stucco with a stepped parapet over one long dark shopfront"""
    b = B(x0); W = w / S; tn = plaster("#b59f82", .45); ch = plaster("#4a4c50", .4); lt = plaster("#cfcabf", .4); fr = metal("#25282b", .4); wd = wood("#4a3a30", .6, .1, 2); zt = 6.4; hs = [(.75, 1.85, 4.3, 5.1), (3.05, 4.25, 4.3, 5.1)]; wall(b, tn, 0, W, 3.4, zt, hs, reveal=.15); [sash(b, *h, .15, fr, cols=2, rows=1) for h in hs]
    for a, c, h in ((0, 1.2, .0), (1.2, 2.3, .14), (2.3, 3.5, .0), (3.5, W, .14)): b.box(tn, a, c, -.02, .3, zt - .02, zt + h); b.box(paint("#7d6a54"), a - .02, c + .02, -.06, .34, zt + h, zt + h + .07)
    b.box(ch, 0, W, -.1, .1, 2.75, 3.45); text(b, "WHITE RABBIT", 1.2, -.12, 3.1, .27, paint("#f4f1ea", .4, 0), "deco", 1.9, .012); b.box(paint("#eceae4", .4), 2.55, 4.75, -.14, -.1, 2.88, 3.34); text(b, "Hop House", 3.65, -.16, 3.11, .3, paint("#23262a", .4, 0), "slab", 1.8, .012); wall(b, lt, 0, W, .55, 2.75, [(.3, 1.2, .55, 2.5), (1.55, 2.3, .55, 2.45), (2.65, 4.1, .75, 2.45), (4.25, 4.8, .55, 2.45)], reveal=.25); wall(b, wd, 0, W, 0, .55, [(.3, 1.2, 0, .55), (1.55, 2.3, 0, .55), (4.25, 4.8, 0, .55)], reveal=.25); K.shop_room(b, .2, W - .15, 2.7, .32, "#6b5a50", "#5a4030", 3, "bar"); [b.poly(glass(), [(a, .2, z), (c, .2, z), (c, .2, 2.48), (a, .2, 2.48)]) or [bar(b, fr, x, x + .06, z, 2.48, .22) for x in (a, c - .06)] for a, c, z in ((.3, 1.2, .1), (2.65, 4.1, .75))]; [door(b, a, c, 2.45, .25, fr, transom=.3) for a, c in ((1.55, 2.3), (4.25, 4.8))]; K.shell(b, tn, 0, W, zt); b.flush()


def dald(x0, w):
    """Daldongnae Korean BBQ, 51 King St N: grey ribbed cladding over the shopfront"""
    b = B(x0); W = w / S; rb = corrugated("#d6d3cb", .16); lo = corrugated("#8b9296", .16); fr = metal("#25282b", .4); rd = paint("#7a2324", .45); zt = 6.4; hs = [(c - .55, c + .55, 4.25, 5.35) for c in (1.15, W - 1.15)]; wall(b, rb, 0, W, 3.4, zt, hs, reveal=.15); [sash(b, *h, .15, rd, cols=2, rows=2, sill=rd) for h in hs]; b.box(metal("#5b5f62", .4), -.03, W + .03, -.08, .3, zt, zt + .12)
    store(b, .3, W - .3, 2.7, fr, "DALDONGNAE", "KOREAN BBQ · 51 KING ST N", paint("#2b1d1a", .4), paint("#ffcf62", .4, 0), "cond", "bar", "#9a5a3a", lamp="#ffb765", lamps=2, dr=.8, fz=(2.76, 3.42)); K.awning(b, cloth("#7a2324"), .25, W - .25, 2.74, .35, .6); [b.box(lo, x, x + .3, -.04, .5, 0, 3.45) for x in (0, W - .3)]; K.shell(b, rb, 0, W, zt); b.flush()


def n55(x0, w):
    """55-57 King St N: the Schade house, cream boards under a brown side-gabled roof, on the corner of Princess"""
    b = B(x0); W = w / S; cr = siding("#ddd2bd", .2); vb = corrugated("#e2ddd0", .22); bn = paint("#5a3a2c", .5); rf = shingle("#6e4c3c"); fr = metal("#3a332e", .45); st = rubble("#a8a197", "#8a837a", 3.6); hs = [(c - .28, c + .28, 3.75, 4.95) for c in (.75, 1.85, 2.95, 3.95)]; wall(b, vb, 0, W, 3.1, 5.35, hs, reveal=.12, rev=bn); windows(b, hs, .12, paint("#4a4642", .5), bn, 1, 2, t=.045); b.box(bn, -.15, W + .15, -.38, .1, 5.35, 5.5); L.side_roof(b, rf, 0, W, 5.5, 1.6, 0, 3.0, .38, 0)
    wall(b, st, 0, 2.2, 0, .95, [(1.45, 2.2, 0, .95)], reveal=.2); wall(b, vb, 0, W, 0, 3.1, [(.2, 1.3, .95, 2.35), (1.45, 2.2, 0, 2.45), (2.6, 4.1, .95, 2.35)], reveal=.2) ; b.box(st, 0, 1.4, -.08, 0, 0, .9); K.shop_room(b, .15, W - .15, 2.7, .3, "#e6cfa6", "#8a6a4a", 3, "cafe"); [b.poly(glass(), [(a, .15, .95), (c, .15, .95), (c, .15, 2.35), (a, .15, 2.35)]) or [bar(b, fr, x, x + .05, .95, 2.35, .18) for x in (a, (a + c) / 2, c - .05)] for a, c in ((.2, 1.3), (2.6, 4.1))]; door(b, 1.45, 2.2, 2.45, .2, fr, transom=.3); K.awning(b, cloth("#1f6f68"), .1, 1.4, 2.95, .45, .7); K.awning(b, cloth("#7a2333"), 2.5, 4.2, 2.95, .45, .7); text(b, "Snow Day Bingsu", 3.35, -.72, 2.4, .16, paint("#ffffff", .4, 0), "round", 1.5, .004); K.shell(b, cr, 0, W, 5.3); b.flush()


def marsland(x0, w):
    """The Marsland building off Princess St W, whose white concrete fins and dark red bands show over King Street; Loloan Lobby Bar is inside"""
    b = B(x0, sy=520); W = w / S; wh = plaster("#ded9cf", .35); mr = plaster("#6b3a36", .4); gl = plain("#33414a", .06, .9); fr = metal("#23282b", .4); n = 9; g = 3.5; zt = 11.2; b.box(mr, 0, W, .1, .6, g, zt)
    for i in range(n):
        x = W * (i + .5) / n; [b.box(gl if not (K.NIGHT and (i * 5 + int(z * 2)) % 4 == 0) else glow("#ffd9a0", 1.3), x - .15, x + .15, .06, .12, z, z + 1.05) for z in np.arange(g + .5, zt, 1.75)]
    for i in range(n + 1): x = W * i / n; b.box(wh, max(x - .1, 0), min(x + .1, W), -.22, .5, g, zt)
    b.box(wh, -.05, W + .05, -.3, .5, g - .35, g + .05); K.shopfront(b, .4, W - .4, 3.0, fr, y=.35, door_at=.5, door_w=1.2, bulk=.12, style="bar", wallc="#2f5a4a", lamp="#ffc987", transom=.45); [b.box(wh, x, x + .4, -.1, .5, 0, g) for x in (0, W - .4)]; b.box(paint("#12352b", .4), W / 2 - 1.55, W / 2 + 1.55, -.55, -.42, 3.12, 3.95); text(b, "LOLOAN", W / 2, -.57, 3.62, .42, metal("#e8c872", .3), "deco", 2.6, .03, spacing=1.15); text(b, "LOBBY BAR · 14 PRINCESS ST W", W / 2, -.56, 3.25, .13, metal("#e8c872", .3), "sans", 2.7, .006)
    if K.NIGHT: light(b, "SPOT", (W / 2, -1.6, 3.2), 60, "#ffe0b0", .05, (70, 0, 0), 90)
    K.shell(b, wh, 0, W, zt); b.flush()


def huether(x0, w):
    """The Huether Hotel, 59 King St N: buff brick, three bays rising through the slate mansard, paired arched windows, red awnings, a black fire escape on the Princess side"""
    b = B(x0); W = w / S; bb = brick("#c2a56f", "#a98d5a", "#b9ab8c", .23, .078, .5); dk = brick("#6b4a35", "#573a29", "#8a7560"); fr = paint("#4a3630", .5); sl = shingle("#3b3e44", .2, .12); st = stone("#b8a98a", (.8, .3), wear=.6); og = cloth("#b8452c"); g = 3.0; f2 = 5.35; m0 = 7.65; top = 9.95; ed = [0, 2.0, 4.9, 6.9, 9.8, W]; aw = []
    def pair(q, cx, z, h, r=0, w2=.52, gap=.07): return [(cx - w2 - gap, cx - gap, z, z + h, r), (cx + gap, cx + w2 + gap, z, z + h, r)]
    for i in range(5):
        a, c = ed[i], ed[i + 1]; cx = (a + c) / 2; bay = i % 2 == 0; q = Batch(b.x, b.y - (.16 if bay else 0)); zt = top if bay else m0
        ops = [(cx - .48, cx + .48, .5 if i in (0, 2) else .04, 2.6, .48)] if bay else [(cx - 1.05 - .4, cx - 1.05 + .4 + .1, .5, 2.6, .45), (cx + 1.05 - .5, cx + 1.05 + .4, .5, 2.6, .45)]
        if i == 1: ops = [(cx - .5, cx + .5, .04, 2.6, .5), (cx - 1.3, cx - .72, .6, 2.45, .29), (cx + .72, cx + 1.3, .6, 2.45, .29)]
        if i == 3: ops = [(cx - 1.15, cx - .2, .5, 2.6, .47), (cx + .2, cx + 1.15, .5, 2.6, .47)]
        hs = pair(q, cx, g + .55, 1.6, 0 if bay else .26) + pair(q, cx, f2 + .4, 1.6, 0) + (pair(q, cx, m0 + .45, 1.35, .2) if bay else [])
        wall(q, bb, a, c, 0, zt, ops + hs, reveal=.24)
        windows(q, hs, .24, fr, None, 1, 2, t=.045); [q.box(st, h[0] - .08, h[1] + .08, -.12, .02, h[2] - .1, h[2]) for h in hs]
        for h in hs[:2]:
            if h[4]: lintel(q, dk, h[0], h[1], h[3], .26, "arch")
        if not bay: q.box(dk, cx - .1, cx + .1, -.14, 0, g + 1.5, g + 1.95)
        for h in hs[4:]: lintel(q, bb, h[0], h[1], h[3], h[4], "arch", key=st)
        for j, h in enumerate(ops):
            is_door = h[2] < .1; r = h[4]; lintel(q, dk, h[0], h[1], h[3], r, "arch")
            if is_door: door(q, h[0], h[1], h[3] - r, .24, fr, wood("#5a3325", .45), transom=0, glassy=i != 1, panels=True)
            else: sash(q, h[0], h[1], h[2], h[3] - r, .24, fr, cols=2, rows=1, lit=False); K.shop_room(q, h[0] - .05, h[1] + .05, 2.7, .3, "#a9764a", "#6b4630", 2.6, "bar" if i > 2 else "cafe")
            n = 10      # the arched red awnings fill the top of each opening
            for k in range(n):
                t0, t1 = math.pi * k / n, math.pi * (k + 1) / n; mx, hw = (h[0] + h[1]) / 2, (h[1] - h[0]) / 2 + .04; f = lambda t: (mx + hw * math.cos(t), 0, h[3] - r + r * 1.1 * math.sin(t)); fw = lambda t: (mx + hw * math.cos(t), -.5, h[3] - r - .1); q.poly(og, [f(t0), f(t1), fw(t1), fw(t0)], True)
            q.box(og, h[0] - .04, h[1] + .04, -.52, -.49, h[3] - r - .26, h[3] - r - .09)
        for z in (g + .1, f2 + .02): q.box(bb, a, c, -.06, 0, z, z + .12)
        [q.box(bb, x, x + .09, -.1, 0, m0 - .42, m0 - .2) for x in np.arange(a + .05, c - .04, .18)]; q.box(bb, a, c, -.13, .02, m0 - .2, m0)
        if bay:
            [q.box(bb, x, x + .08, -.08, 0, top - .36, top - .18) for x in np.arange(a + .05, c - .04, .16)]; q.box(bb, a, c, -.1, .02, top - .18, top); q.box(metal("#3a3a3a", .5), a - .04, c + .04, -.16, .7, top, top + .08); [q.poly(bb, [(x, 0, m0), (x, 1.2, m0), (x, 1.2, top), (x, 0, top)]) for x in (a, c)]
        else:
            q.poly(sl, [(a, -.02, m0), (c, -.02, m0), (c, .95, top - .35), (a, .95, top - .35)]); q.box(sl, a, c, .9, 1.3, top - .36, top - .28); q.box(fr, a, c, -.2, .05, m0 - .02, m0 + .07)
            q.box(paint("#5b5048", .5), cx - .38, cx + .38, -.02, .8, m0 + .2, m0 + 1.2); q.poly(plain("#d9d4c6", .6), [(cx - .23, -.03, m0 + .28), (cx + .23, -.03, m0 + .28)] + [(x, -.03, z) for x, z in K.arch_top(cx - .23, cx + .23, m0 + .95, .23)]); q.box(plain("#39434c", .08, .9), cx - .17, cx + .17, -.04, -.03, m0 + .33, m0 + .92); L.gable_roof(q, paint("#4a4038", .5), cx - .38, cx + .38, m0 + 1.2, .62, -.18, 1.0, .16, .07); q.along_y(paint("#5b5048", .5), [(cx - .38, m0 + 1.2), (cx + .38, m0 + 1.2), (cx, m0 + 1.82)], -.02, .3)
        q.flush()
    b.box(st, 0, W, -.2, .02, 0, .34); b.box(st, ed[1], ed[2], -.03, .02, 0, .34)
    # painted name down the corner, marquee board, blade signs
    vtext(b, "HUETHER", .22, -.18, 6.95, .3, paint("#5a3524", .5, .3), "roman", .34); bd = paint("#ece7da", .5); m = 5.9; b.box(paint("#4a2f24", .45), m - 1.15, m + 1.15, -1.05, -.85, 3.05, 4.05); b.box(bd if not K.NIGHT else glow("#fff3da", .9), m - 1.08, m + 1.08, -1.07, -1.05, 3.1, 3.72); text(b, "HUETHER HOTEL", m, -1.08, 3.88, .22, paint("#f3e2b8", .4, 0), "roman", 2.1, .01); [text(b, t, m, -1.08, z, .17, plain("#3a2520", .6), "cond", 2, .004) for t, z in (("LION BREWERY · EST 1855", 3.56), ("CAFÉ 1842 · JAZZ ROOM", 3.27))]; [b.tube(metal("#1c1e20", .4), (m + s, -.95, 3.98), (m + s, 0, 4.5), .018, n=5) for s in (-1, 1)]
    n = 24; cxr = W - 1.35 + .35; b.tube(metal("#17181b", .4), (cxr, -.72, 4.35), (cxr, -.62, 4.35), .48, n=n); text(b, "JAZZ\nROOM", cxr, -.74, 4.35, .27, paint("#f1ead6", .4, 0), "deco", .7, .008); b.tube(metal("#1c1e20", .4), (cxr, -.67, 4.83), (cxr, 0, 5.0), .02, n=6); cl = .95; b.tube(metal("#2a221c", .4), (cl, -.72, 4.3), (cl, -.62, 4.3), .42, n=n); text(b, "Café\n1842", cl, -.74, 4.3, .24, metal("#d8b878", .3), "serif", .62, .006)
    if K.NIGHT: [light(b, "SPOT", (x, -2.2, .4), 170, "#ffb35c", .1, (128, 0, 0), 60) for x in (1.0, 5.9, W - 1.0)]
    b.box(bb, W - 1.0, W - .5, 1.4, 1.9, top, top + .9); b.box(bb, .6, 1.1, 1.4, 1.9, top, top + .8); K.shell(b, bb, 0, W, m0); b.flush()
    e = Batch(b.x, b.y); ir = metal("#17181a", .55)      # fire escape on the Princess Street side, seen edge-on at the corner
    for z in (3.2, 5.5, 7.7): e.box(ir, -.62, .02, -.1, 1.6, z, z + .05); iron(e, -.62, .0, -.1, z, z + .75, ir, .1)
    for z in (3.2, 5.5): e.poly(ir, [(-.6, -.12, z), (-.5, -.12, z), (-.06, -.12, z + 2.3), (-.16, -.12, z + 2.3)])
    e.flush()


def n77(x0, w):
    """77 King St N: the old blacksmith's shop turned pub. Black half-timbering over brick, a long teal sign band"""
    b = B(x0); W = w / S; st = plaster("#a99e94", .4); bk = paint("#1b1c1e", .5); rb = brick("#a5583f", "#8d4732", "#b39d8c"); tl = paint("#1f5a62", .45); og = paint("#c9682c", .45); fr = metal("#1b1d1f", .4); zt = 5.95; hs = [(1.5, 2.9, 4.05, 5.2), (W - 2.3, W - .9, 4.05, 5.2)]; wall(b, st, 0, W, 3.3, zt, hs, reveal=.15); [sash(b, *h, .15, paint("#d9d4c8", .5), cols=3, rows=1) for h in hs]; aw = cloth("#1f6f78", "#b02a3a", .14); [K.awning(b, aw, h[0] - .05, h[1] + .05, h[3] + .55, .5, .45) for h in hs]
    for z in (3.32, zt - .16): b.box(bk, 0, W, -.05, 0, z, z + .16)
    b.box(bk, 0, W, -.045, 0, 5.2, 5.3)
    for x in (.05, 1.3, 3.05, 4.1, 5.0, W - 2.5, W - .75, W - .05): b.box(bk, x - .06, x + .06, -.05, 0, 3.4, zt)
    g0, g1 = .55, 3.6; cx = (g0 + g1) / 2; b.along_y(st, [(g0, zt), (g1, zt), (cx, zt + 1.35)], 0, .25); L.gable_roof(b, bk, g0, g1, zt, 1.35, -.12, .4, .1, .12); [b.along_y(bk, q, -.05, 0) for q in ([(cx - .06, zt), (cx + .06, zt), (cx + .06, zt + 1.25), (cx - .06, zt + 1.25)], [(cx - .9, zt), (cx - .75, zt), (cx, zt + .85), (cx, zt + 1.0)], [(cx + .75, zt), (cx + .9, zt), (cx, zt + 1.0), (cx, zt + .85)])]
    b.box(tl, -.06, W + .06, -.3, .05, 2.62, 3.22); b.box(og, -.08, W + .08, -.34, .05, 3.22, 3.3); b.box(og, -.06, W + .06, -.32, .05, 2.56, 2.62); text(b, "GOLD CROWN BREWERY", W / 2, -.32, 2.92, .36, paint("#f0c25a", .4, 0), "slab", 4.4, .015)
    ops = [(.95, 1.75, .85, 2.35), (2.3, 3.1, .85, 2.35), (3.45, 4.75, .03, 2.45), (5.1, 5.9, .85, 2.35), (6.3, W - .3, .03, 2.45)]; wall(b, rb, 0, W, .7, 2.6, [(o[0], o[1], max(o[2], .7), o[3]) for o in ops], reveal=.2); wall(b, bk, 0, W, 0, .72, [(o[0], o[1], 0, .72) for o in ops if o[2] < .1], reveal=.2)
    for i, o in enumerate(ops):
        if o[2] > .1: sash(b, *o, .2, fr, cols=1, rows=1, lit=False); K.shop_room(b, o[0], o[1], 2.5, .3, "#8a5a3a", "#5a4030", 2.4, "bar"); K.awning(b, aw, o[0] - .05, o[1] + .05, 2.58, .3, .4)
        else:
            m = (o[0] + o[1]) / 2; pr = ((o[0], m), (m, o[1])) if o[1] - o[0] > 1 else ((o[0], o[1]),); [door(b, a, c, 2.45, .2, bk, bk, transom=.3) for a, c in pr]
    [K.wall_lamp(b, x, 1.9) for x in (.6, 2.02, 3.28, 4.95, 6.1)]; K.shell(b, st, 0, W, zt); b.flush()


def roost(x0, w):
    """Roost, 85 King St N (1871): a white rough-stucco house with green trim and a dark green roof, turned to face the street"""
    b = B(x0); W = w / S; def_ = K.cached(("rough",), _rough); gn = paint("#1f5a3c", .5); fr = paint("#ddd8cc", .5); rf = shingle("#24423a", .28, .15); br = brick("#cfcac0", "#bdb8ae", "#d8d4cb", painted=True); zt = 5.6; hs = [(c - .3, c + .3, z, z + 1.35) for z in (.95, 3.7) for c in (.85, W / 2 + .2, W - .75) if not (z < 1 and c == W / 2 + .2)]; dr = (2.55, 3.45, .04, 2.35)
    wall(b, def_, 0, W, 0, zt, hs + [dr], reveal=.2); windows(b, hs, .2, fr, gn, 1, 2, t=.05)
    for h in hs: [b.box(gn, a, c, -.04, .02, z0, z1) for a, c, z0, z1 in ((h[0] - .08, h[0], h[2] - .06, h[3] + .08), (h[1], h[1] + .08, h[2] - .06, h[3] + .08), (h[0], h[1], h[3], h[3] + .08))]
    door(b, dr[0], dr[1], 2.35, .2, paint("#17181a", .4), paint("#22120e", .4), transom=0, glassy=True); b.box(paint("#121315", .4), 2.05, 3.95, -.14, -.06, 2.62, 3.08); text(b, "ROOST", 3.0, -.16, 2.85, .36, paint("#f3ead6", .4, 0), "deco", 1.6, .015, spacing=1.2); [K.wall_lamp(b, x, 1.95, 0, "#17181a") for x in (.32, 1.75, 4.1, W - .2)]
    b.box(gn, -.1, W + .1, -.34, .05, zt - .02, zt + .16); L.side_roof(b, rf, 0, W, zt + .16, 2.2, 0, 3.4, .36, 0); [b.box(gn, x - .06, x + .06, -.36, -.28, zt, zt + .2) for x in (-.3, W + .3)]; [b.box(br, x, x + .42, 1.55, 2.0, zt + 1.3, zt + 3.1) for x in (.15, W - .75)]; text(b, "EST. 1871", 4.55, -.05, 2.85, .13, plain("#2c4a3a", .5), "roman", .9, .006); K.shell(b, def_, 0, W, zt); b.flush()


def _rough(n):
    s = K.Nodes(n); e = s.n("TexVoronoi", {"feature": "SMOOTH_F1"}, Vector=s.flat(), Scale=5.5, Randomness=1.0); n1 = s.noise(7, 6, .7); n2 = s.noise(1.1, 5); col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n2, .45), .8, True), K.lin("#ebe9e3"), K.lin("#bfbbb0")); return s.out(s.pbr(col, .8, s.bump(s.math("ADD", e.outputs[0], s.math("MULTIPLY", n1, .5)), .9, .07), spec=.25))


def n99(x0, w):
    """99 King St N (1894): the old St. John's rectory, buff brick with brown trim, bracketed eaves and a corner porch"""
    b = B(x0 + 10, sy=524); W = (w - 20) / S; bb = brick("#c9b583", "#b39f6e", "#c6bb9f"); bn = paint("#5b3a2c", .5); rf = shingle("#5a3a30"); g = .75; f2 = g + 2.5; zt = f2 + 2.25; m = 2.6; st = stone("#8f897e", (.45, .24)); b.box(st, 0, W, -.05, .1, 0, g); hs = [(3.0, 3.65, g + .5, g + 2.05), (3.95, 4.6, g + .5, g + 2.05), (3.0, 3.6, f2 + .45, f2 + 1.95), (4.0, 4.6, f2 + .45, f2 + 1.95), (.75, 1.45, f2 + .45, f2 + 1.95)]; hs = [h for h in hs if h[1] < W - .1]; dr = (1.15, 2.05, g, g + 2.2); wall(b, bb, 0, W, g, zt, hs + [dr], reveal=.18); windows(b, hs, .18, bn, st, 1, 2, lk="flat", lm=bn, t=.06); door(b, *dr[:2], dr[3], .18, bn, bn, transom=.35)
    b.box(bn, -.3, W + .3, -.38, .1, zt, zt + .2); [b.box(bn, x - .06, x + .06, -.34, 0, zt - .4, zt) for x in (.1, 1.1, 2.1, m + .1, m + 1.2, W - .1)]; L.side_roof(b, rf, 0, W, zt + .2, 1.35, 0, 3.2, .36, 1.2); a, c = m, W; cx = (a + c) / 2; b.along_y(bb, [(a, zt + .2), (c, zt + .2), (cx, zt + 1.55)], -.05, .2); L.gable_roof(b, rf, a, c, zt + .2, 1.35, -.4, 1.8, .22, .1, bn); sash(b, cx - .25, cx + .25, zt + .45, zt + 1.05, -.07, bn, deep=.4)
    b.box(st, .35, 4.75 if W > 4.8 else W, -1.35, 0, 0, g); b.box(wood("#8a7a6a", .7, .13, 1), .3, W, -1.4, 0, g, g + .05); [b.box(bb, x - .22, x + .22, -1.3, -.9, g, g + 1.0) for x in (.55, 2.55)]; [b.box(bn, x - .08, x + .08, -1.2, -1.04, g + 1.0, g + 2.3) for x in (.55, 2.55, W - .2)]; b.box(bn, .2, W + .05, -1.42, 0, g + 2.3, g + 2.5); b.poly(rf, [(.1, -1.5, g + 2.5), (W + .1, -1.5, g + 2.5), (W - .1, 0, g + 3.0), (.3, 0, g + 3.0)]); L.steps(b, st, 1.1, 2.1, 4, -1.4, g / 4, .22); K.shell(b, bb, 0, W, zt); b.flush(); P.spruce(x0 + w - 30, 536, 4.4, 5); [P.bush(x0 + x, 541, .34, seed=x) for x in (160, 190)]


def tims(x0, w):
    """Tim Hortons, 109 King St N (a plain one-storey shop; not in the photo sources)"""
    b = B(x0); W = w / S; rb = brick("#8a5f45", "#744d37", "#b3a08c"); tn = plaster("#cbb796", .4); fr = metal("#2a2422", .45); top = 4.7; b.box(tn, 0, W, 0, .4, 3.0, top); b.box(paint("#4a2a20", .5), -.06, W + .06, -.16, .4, top, top + .16); K.shopfront(b, .4, W - .4, 2.85, fr, y=.3, door_at=.5, door_w=1.1, bulk=.4, style="bakery", wallc="#a87a4d", tile=rb); [b.box(rb, x, x + .4, -.05, .5, 0, 3.05) for x in (0, W - .4)]; b.box(paint("#96191f", .35), .3, W - .3, -.2, .02, 3.12, 4.1); text(b, "Tim Hortons", W / 2, -.22, 3.62, .62, paint("#ffffff", .35, 0), "script", W - 1.4, .03); text(b, "109 KING ST N", W / 2, -.02, 4.36, .15, plain("#4a2a20", .5), "sans", 1.4, .008); K.shell(b, rb, 0, W, top); b.flush()


def macgregor(x0, w):
    """MacGregor Public School at King and Central: the 1951 building, long and low in red brick, with ribbon windows, a stone doorway and the old school bell in its front garden"""
    b = B(x0, sy=518); W = w / S; rb = brick("#8f5140", "#7a4334", "#b09c8d"); ls = stone("#d2c8b3", (1.1, .5), wear=.35); fr = metal("#e2e1da", .45, .2); bl = paint("#3f6b86", .45); zt = 6.5; d0, d1 = 3.75, 5.85; hs = [(a, c, z, z + 1.55) for z in (.95, 3.85) for a, c in ((.45, 3.2), (6.4, W - .45))]
    wall(b, rb, 0, W, .4, zt, hs, reveal=.18); [(sash(b, *h, .18, fr, cols=5, rows=3, sill=ls, meet=False, t=.045), b.box(bl, h[0] + .05, h[1] - .05, .1, .15, h[2] + .04, h[2] + .5), b.box(ls, h[0] - .1, h[1] + .1, -.06, 0, h[3], h[3] + .12)) for h in hs]; b.box(ls, 0, W, -.05, .05, 0, .42); b.box(ls, -.06, W + .06, -.14, .35, zt, zt + .2); b.box(rb, 0, W, -.03, 0, 3.0, 3.15)
    b.box(ls, d0, d1, -.35, .3, 0, 7.0); b.box(plain("#2a3338", .08, .9), d0 + .4, d1 - .4, -.37, -.34, 3.7, 6.3); [b.box(fr, x - .025, x + .025, -.4, -.36, 3.7, 6.3) for x in np.linspace(d0 + .4, d1 - .4, 4)]; [b.box(fr, d0 + .4, d1 - .4, -.4, -.36, z, z + .05) for z in (3.7, 4.55, 5.4, 6.25)]; b.box(plain("#2a2624", .8), d0 + .3, d1 - .3, -.36, -.35, .05, 2.6); m = (d0 + d1) / 2; e = Batch(b.x, b.y - .4); [door(e, m + s * .75 if s < 0 else m, m if s < 0 else m + .75, 2.55, .05, fr, paint("#24506b", .4), transom=.4) for s in (-1, 1)]; e.flush(); b.box(ls, d0 - .3, d1 + .3, -1.2, -.3, 2.75, 2.95); text(b, "MACGREGOR\nPUBLIC SCHOOL", m, -.37, 3.3, .24, plain("#3d4348", .5), "sans", 1.95, .015); K.shell(b, rb, 0, W, zt); b.flush()
    c = P.at(x0 + 66, 544); c.box(ls, -.5, .5, -.35, .35, 0, .45); [c.box(ls, s * .4 - .08, s * .4 + .08, -.12, .12, .45, 1.6) for s in (-1, 1)]; c.box(ls, -.52, .52, -.16, .16, 1.6, 1.75); c.lathe(metal("#8a6a3a", .4), 0, 0, [(.3, .72), (.26, .85), (.19, 1.1), (.16, 1.32), (.04, 1.45)], 18); c.flush(); f = P.at(x0 + w - 60, 546); L.flag(f, 0, 0, 4.4); f.flush(); [P.bush(x0 + x, 537, .3, seed=x, flowers=["#d8345f", "#ffffff"] if x % 2 else None) for x in (30, 101, 137, 331, 366, 402, 439)]


def plaza(x0, w):
    """247-255 King St N: shops at the foot of a newer apartment block, shared by Plutus Greek and Second Cup (from its description, not a photo)"""
    b = B(x0); W = w / S; rb = brick("#8a5d4c", "#754c3d", "#ab9a8e"); pn = panels("#c9c6bf", 1.2, .55, 0, .7); dk = panels("#53585c", 1.2, .55, .3, .5); fr = metal("#26292c", .4); g = 3.8; zt = 10.0; n = 5; pw = W / n
    for i in range(n):
        a, c = pw * i, pw * (i + 1); q = Batch(b.x, b.y + (.0 if i % 2 else .25)); wm = rb if i % 2 else pn; hs = [(a + .3, c - .3, z, z + 1.5) for z in (4.3, 6.35, 8.4)]; wall(q, wm, a, c, g, zt, hs, reveal=.15); [sash(q, *h, .15, fr, cols=3, rows=1) for h in hs]
        if not i % 2: [(q.box(dk, a + .15, c - .15, -.75, 0, z - .16, z - .06), iron(q, a + .18, c - .18, -.72, z - .06, z + .65, metal("#7d8488", .35), .14)) for z in (4.3, 6.35, 8.4)]
        q.box(dk, a, c, -.08, .3, zt, zt + .18); q.flush()
    b.box(dk, -.04, W + .04, -.5, .3, g - .1, g + .12); m = W * .5
    for a, c, nm, sub, sg, fg, face, sty, wc, dr, aw in ((.3, m - .2, "Plutus Greek", "247 KING ST N · UNIT 1A", paint("#175a9c", .4), paint("#ffffff", .4, 0), "serif", "cafe", "#dfe8ee", .5, cloth("#1f64a8", "#f4f1e8")), (m + .2, W - .3, "SECOND CUP", "CAFÉ · 255 KING ST N", paint("#2a2220", .4), paint("#f2e8d5", .4, 0), "sans", "cafe", "#b98f63", .5, None)):
        K.shopfront(b, a, c, 2.95, fr, y=.3, door_at=dr, door_w=1.05, bulk=.2, style=sty, wallc=wc); K.fascia(b, a, c, 3.02, 3.68, sg, fg, nm, sub, face, lamps=0, out=.14)
        if aw: K.awning(b, aw, a + .1, c - .1, 3.0, .45, .8)
    for x in (0, m - .2, W - .3): b.box(rb, x, x + (.4 if x else .3), -.06, .5, 0, 3.75)
    K.shell(b, rb, 0, W, g); b.flush()


# ---------------------------------------------------------------- the ION station and the railway track
def station(px0, px1, sy=543):
    """Waterloo Public Square stop: steel posts, a thin dark canopy with the name on it, glass wind shelters and a wall of blue and white glass tiles"""
    b = Batch(px0 / S, K.depth(sy)); W = (px1 - px0) / S; cn = stone("#b5b1a9", (1.5, .5), .8); b.box(cn, 0, W, -.5, .6, 0, .3); b.box(paint("#e2b52a", .7, .5), 0, W, .42, .6, .3, .305); st = metal("#9ba0a4", .3); dk = metal("#23282c", .4); x0, x1 = .5, W - 3.0
    for x in np.linspace(x0 + .4, x1 - .4, 5): b.tube(st, (x, .05, .3), (x, .05, 2.95), .11, n=16); b.box(st, x - .16, x + .16, -.28, .32, 2.9, 3.0)
    b.along_x(dk, [(-.95, 3.28), (.8, 3.0), (.8, 3.1), (-.95, 3.42)], x0, x1); b.box(dk, x0, x1, -.34, -.24, 2.98, 3.24); text(b, "Waterloo Public Square", (x0 + x1) / 2, -.36, 3.11, .2, paint("#f2f4f5", .4, 0), "sans", 3.2, .006); text(b, "ion", x0 + .7, -.36, 3.11, .24, paint("#7fc4ec", .4, 0), "round", None, .006)
    for c in (x0 + 2.6, x1 - 2.4):      # glass shelters and white panels
        g = glass("#dff0ea", .2); [b.poly(g, [(a, -.1, .5), (d, -.1, .5), (d, -.1, 2.6), (a, -.1, 2.6)]) for a, d in ((c - .95, c - .02), (c + .02, c + .95))]; [b.box(st, x - .025, x + .025, -.12, -.06, .3, 2.65) for x in (c - .97, c, c + .97)]; b.box(wood("#a9764a", .5), c - .7, c + .7, .0, .32, .72, .78); [b.box(dk, c + s * .6 - .02, c + s * .6 + .02, .02, .3, .3, .72) for s in (-1, 1)]; b.box(glow("#f1f6ff", 7 if K.NIGHT else 1.2), c - .9, c + .9, -.02, .05, 2.93, 2.96)
        if K.NIGHT: light(b, "AREA", (c, 0, 2.9), 85, "#eaf2ff", 2.4)
    m = W * .43; [b.box(paint("#eef0f0", .3, .1), a, a + .62, -.14, -.08, .7, 2.3) for a in (m, m + .7)]; b.box(dk, m - .06, m + 1.38, -.13, -.09, .5, .68)
    # the feature wall
    a, c = W - 2.4, W - .7; b.box(st, a - .08, c + .08, -.2, .2, .3, 3.75); r = random.Random(4); cols = ["#17365f", "#17365f", "#2f6da8", "#6fb1dc", "#eef4f7"]
    for i in range(9):
        for j in range(17): x = a + (c - a) * i / 9; z = .4 + j * .195; b.box(plain(r.choice(cols), .12, .8), x + .008, x + (c - a) / 9 - .008, -.215, -.2, z, z + .18)
    b.flush(); q = Batch(px0 / S, 0); rl = metal("#8f8a84", .35)
    for y in (K.depth(531) - .1, K.depth(531) + 1.0): q.box(rl, -1, W + 1, y, y + .07, 0, .1)
    q.flush(); P.tram((px0 + px1) / 2 + 10, 527, 11.6)


def tracks(x0, w):
    """the old railway spur slips between 40 and 42 King St S and crosses the road"""
    b = Batch(x0 / S, 0); W = w / S; rl = metal("#8a8580", .3); gr = K.pavers("#5d5c5b", (2.5, 1.2), .5, .01, .06)
    b.box(gr, 0, W, -12, 14, -.3, .012, skip="u"); [b.box(rl, x, x + .07, -12, 14, .0, .03) for x in (W / 2 - .5, W / 2 + .43)]; b.flush()
    c = at(x0 + 8, 549); m = metal("#c9cccf", .35); c.tube(m, (0, 0, 0), (0, 0, 3.0), .045, n=10); wh = paint("#f3f1ea", .4, .1)
    for s in (-1, 1): d = .62; p = [(-d, 2.72 - s * d * .55), (-d, 2.88 - s * d * .55), (d, 2.88 + s * d * .55), (d, 2.72 + s * d * .55)]; c.poly(wh, [(x, -.07 - (s > 0) * .012, z) for x, z in (p[0], p[3], p[2], p[1])]); c.poly(paint("#b3202c", .4), [(x * 1.03, -.06, z + (.02 if z > 2.8 + s * x * .55 else -.02)) for x, z in (p[0], p[3], p[2], p[1])])
    for s in (-1, 1): c.tube(plain("#17181a", .5), (s * .26, -.1, 1.95), (s * .26, -.02, 1.95), .17, n=20); c.tube(glow("#ff3a2a", 6 if K.NIGHT else .7), (s * .26, -.12, 1.95), (s * .26, -.1, 1.95), .09, n=16)
    c.box(m, -.3, .3, -.03, .03, 1.92, 1.98); c.flush()


def tower(x0, w, y=12.5, top=7.8):
    """the white-finned office tower that stands behind the west side of King Street"""
    b = Batch(x0 / S, y); W = w / S; wh = plaster("#e0dbd2", .35); mr = plaster("#6f403b", .4); gl = plain("#3a4650", .06, .9); b.box(mr, 0, W, .2, 2, 0, top); n = 12
    for i in range(n):
        x = W * (i + .5) / n; [b.box(glow("#ffd9a0", 1.3) if K.NIGHT and (i * 5 + j * 3) % 4 == 0 else gl, x - .1, x + .1, .15, .22, top - .75 - j * .95, top - .2 - j * .95) for j in range(6)]
    [b.box(wh, W * i / n - .07, W * i / n + .07, -.1, .4, 0, top + .12) for i in range(n + 1)]; b.box(metal("#5f4a46", .5), W * .2, W * .8, .5, 1.6, top, top + .8); b.flush()


# ---------------------------------------------------------------- around Waterloo Park
def schoolhouse(x0, w):
    """the 1820 log schoolhouse: silver-grey squared logs, a board gable with a white name board, and a railed wooden ramp"""
    px = x0 + 72; b = B(px, sy=524); W = 4.15; lg = wood("#8d8578", .9, 0, 0); lm = plaster("#b9b3a6", .5); bd = wood("#6d655b", .9, .2, 2); zt = 2.6; n = 7; h = zt / n; cx = W / 2; z0 = .32; op = [(cx - .48, cx + .48, z0, z0 + 2.02)]
    b.box(stone("#8d877d", (.4, .2)), .05, W - .05, .02, .3, 0, z0); b.box(lm, 0, W, .03, .2, z0, zt + z0)
    for i in range(n):
        z = z0 + i * h; o = op[0]; xs = [(-.1, W + .1)] if not (o[2] < z + h * .6 and o[3] > z + h * .4) else [(-.1, o[0]), (o[1], W + .1)]
        for a, c in xs: b.box(lg, a, c, -.09 + .02 * math.sin(i * 5), .06, z + .025, z + h - .035)
        for a in (-.12, W - .1): b.box(lg, a, a + .22, -.13, .06, z + .05 + (h * .2 if i % 2 else 0), z + h - .06)
    ap = zt + z0 + 1.75; b.along_y(bd, [(-.1, zt + z0), (W + .1, zt + z0), (cx, ap)], -.06, .2); L.gable_roof(b, shingle("#7d7972", .2, .16), -.1, W + .1, zt + z0, 1.75, -.5, 2.6, .32, .12, wood("#7a7267", .9)); b.box(paint("#efece4", .5), cx - .55, cx + .55, -.12, -.06, ap - .95, ap - .6); text(b, "WATERLOO'S FIRST SCHOOL · 1820", cx, -.13, ap - .775, .12, plain("#3a3a36", .7), "serif", 1.0, .003)
    b.box(wood("#7a7167", .85, .16, 2), op[0][0], op[0][1], -.02, .06, z0, z0 + 2.0); b.box(bd, op[0][0] - .1, op[0][1] + .1, -.13, .02, z0 + 2.0, z0 + 2.14); [b.box(plain("#2b2926", .8), x, x + .05, -.04, -.02, z0 + .4, z0 + .75) for x in (op[0][1] - .14,)]
    # porch, steps and ramp with grey-white rails
    dk = wood("#a7a096", .8, .14, 0); wr = paint("#d6d2c8", .6, .5); b.box(dk, cx - 1.15, cx + 1.15, -1.2, -.05, z0 - .08, z0); [b.box(dk, cx - 1.55 - q * .3, cx - 1.15 - q * .3, -1.2, -.1, 0, z0 * (2 - q) / 3) for q in range(2)]
    for x in (cx - 1.1, cx + .62, cx + 1.12): b.box(wr, x - .045, x + .045, -1.2, -1.1, 0, 1.25)
    for a, c, za, zc in ((cx + .62, cx + 1.12, 1.2, 1.2),): b.box(wr, a, c, -1.18, -1.12, 1.15, 1.22); [b.along_y(wr, [(a, za + s * .75), (a, za + .07 + s * .75), (c, zc + .07 - (1 + s) * .75 + .0), (c, zc - (1 + s) * .75)][::1], -1.17, -1.13) for s in (-1,)]
    P.wreath(b, cx, -.14, z0 + 1.45, .2) if K.WINTER else None
    K.shell(b, bd, 0, W, zt); b.flush(); P.signpost(x0 + w - 56, ["1820 LOG", "SCHOOLHOUSE"], 551, 1.35, .62, 1.25, "#1d3557", "#f0d48a", "serif", "#6e4a2d")


def gallery(x0, w):
    """The Canadian Clay & Glass Gallery, 25 Caroline St N: a long low russet building with concrete piers and a dark steel trellis"""
    b = B(x0, sy=512); W = w / S; rr = brick("#7e4238", "#6e372f", "#6b4a42", .3, .1, .3); rt = K.seam("#83463b", .3); cn = plaster("#b9b2a5", .5); st = metal("#2b2f33", .45); fr = metal("#4c5357", .4); zt = 4.3; hs = [(3.5 + i * .85, 3.5 + i * .85 + .5, 4.55, 5.0) for i in range(4)]
    b.box(rr, 0, 2.3, 0, .5, 0, 5.9); b.box(cn, .1, 2.0, .6, 1.6, 5.9, 6.6); b.box(cn, W - 1.5, W - .5, .8, 2, 4.8, 7.0); wall(b, rr, 2.3, W, 3.2, zt, [], reveal=.1); b.poly(rt, [(2.3, -.02, zt), (W, -.02, zt), (W, 1.7, zt + 1.35), (2.3, 1.7, zt + 1.35)]); [b.box(fr, a, c, -.05 + .2, .5, z0, z1) or b.box(plain("#3a474f", .06, .9), a + .04, c - .04, .13, .15, z0 + .04, z1 - .04) for a, c, z0, z1 in hs]
    K.shopfront(b, 2.6, W - .2, 3.2, fr, y=.5, door_at=.42, door_w=1.3, bulk=.12, style="books", wallc="#ded6c6", floorc="#9b9284", lamp="#fff3de", transom=.6, mull=.8)
    for x in (2.45, 4.35, 6.25, W - .35): b.box(cn, x - .28, x + .28, -.75, .5, 0, 3.3)
    b.box(st, -.6, W + .2, -1.5, -1.38, 3.42, 3.56); b.box(st, 1.6, W + .2, -.35, -.25, 3.42, 3.56); [b.box(st, x - .025, x + .025, -1.75, .1, 3.56, 3.66) for x in np.arange(-.4, W + .1, .42)]; [b.tube(st, (x, -1.44, 0), (x, -1.44, 3.42), .05, n=8) for x in (-.3, 1.4)]
    s = Batch(b.x, b.y - 2.1); s.box(cn, 1.0, 3.0, -.12, .12, 0, .3); s.box(paint("#1d1f21", .5, .1), 1.05, 2.95, -.1, .1, .3, 1.75); text(s, "CANADIAN\nCLAY & GLASS\nGALLERY", 2.0, -.115, 1.05, .32, paint("#efece2", .4, 0), "roman", 1.6, .008); s.flush()
    if K.NIGHT: light(b, "AREA", (W * .6, -.4, 3.1), 70, "#ffe9cc", 3)
    K.shell(b, rr, 0, 2.3, 5.8); b.flush()
    if not K.WINTER: P.flowers_at(at(x0 + 20, 541), (0, 1.6, -.2, .4, .0), ("#b5823c", "#c99a4a", "#a8662c"), 420, 3, .7)
    [P.bush(x0 + x, 540, .36, c="#a5682f" if not K.WINTER else "#4b7231", seed=x) for x in (352, 392)]


def perimeter(x0, w):
    """Perimeter Institute, 31 Caroline St N, from the lake side: gold-bronze glass over a dark base, wrapped at one end by curving silver bands"""
    b = B(x0, sy=510); W = w / S; al = panels("#b9bdbf", 1.4, .5, .5, .4); dk = panels("#2a2d30", 1.1, .55, .5, .45); fr = metal("#1f2326", .4); g = 1.7; zt = 6.5; r = random.Random(6); gold = ["#a98a43", "#c2a254", "#8a713a", "#5d5a48", "#6f7f86", "#b8964a"]
    for x in np.arange(.8, W - .5, 1.3): b.box(dk, x, x + .22, .3, .8, 0, g)
    b.box(plain("#23282b", .3, .6), .3, W - .3, .9, 1.0, 0, g); b.box(dk, 3.0, W, -.05, 1.5, g - .1, g + .1); b.box(dk, 3.0, W, -.05, 1.5, zt, zt + .22)
    n, m = 15, 10
    for i in range(n):
        for j in range(m):
            xa = 3.1 + (W - 3.2) * i / n; xb = 3.1 + (W - 3.2) * (i + 1) / n; z0 = g + .1 + (zt - g - .1) * j / m; z1 = g + .1 + (zt - g - .1) * (j + 1) / m
            lit = K.NIGHT and r.random() < .34; b.box(glow(r.choice(["#ffd38a", "#ffe2b0"]), 1.5) if lit else plain(r.choice(gold), .07, .9), xa + .015, xb - .015, 0, .05, z0 + .012, z1 - .012)
    b.box(dk, 5.6, 6.15, -.12, .1, 3.0, 4.9); b.box(fr, 7.7, 8.7, -.25, .1, 5.2, 6.9); b.box(plain("#5a6c78", .06, .9), 7.8, 8.6, -.28, -.25, 5.3, 6.8)
    k = 26        # the silver bands sweep down and round the end
    for z0, z1, d in ((g - .1, g + .75, .35), (3.1, 3.95, .16), (4.75, 5.6, 0), (6.15, 6.95, -.1)):
        for i in range(k):
            t0, t1 = i / k, (i + 1) / k; f = lambda t: (-.1 + 3.9 * t, .9 - 1.35 * math.sin(math.pi * min(1, t * 1.05) * .55) ** 1.2 + .15 * t); dz = lambda t: d * 4 * (1 - t) ** 2 * -.35
            (xa, ya), (xb, yb) = f(t0), f(t1); b.poly(al, [(xa, ya, z0 + dz(t0)), (xb, yb, z0 + dz(t1)), (xb, yb, z1 + dz(t1)), (xa, ya, z1 + dz(t0))], True); b.poly(al, [(xa, ya, z1 + dz(t0)), (xb, yb, z1 + dz(t1)), (xb, yb + .3, z1 + dz(t1)), (xa, ya + .3, z1 + dz(t0))])
    b.box(plain("#4d5a5f", .08, .9) if not K.NIGHT else glow("#ffdca0", 1.2), .4, 3.2, .55, .6, g, 6.6); b.box(dk, 3.0, W, 0, 2, g + .1, g + .12) if not K.WINTER else None
    b.flush(); P.signpost(x0 + 78, ["PERIMETER INSTITUTE"], 549, 2.4, .5, 1.0, "#1d2124", "#ffffff", "sans", "#4a4d50", sub="THEORETICAL PHYSICS"); [P.bush(x0 + x, 540, .3, seed=x) for x in (190, 236, 282, 330, 378, 424)]


def lofts(x0, w):
    """The Seagram Lofts, 3 and 5 Father David Bauer Dr: buff brick whisky warehouses with rows of small arched windows, blue-grey shutters and the old painted sign"""
    b = B(x0, sy=520); W = w / S; bb = brick("#b9a071", "#a68d60", "#b5a887", .23, .078, .5); fr = paint("#efebe0", .45); sh = paint("#5c6f7c", .55, .4); st = stone("#cfc4a8"); pn = panels("#a39b8d", 1.2, .6, 0, .7); m = 6.4
    def block(q, a, c, rows, cols, fh, z0, pil):
        zt = z0 + rows * fh + (1.15 if rows == 5 else .35); cs = [a + .35 + (c - a - .7) * (i + .5) / cols for i in range(cols)]; hs = [(x - .13, x + .13, z0 + fh * f + .28, z0 + fh * f + .92, .08) for f in range(rows) for x in cs]; wall(q, bb, a, c, 0, zt, hs, reveal=.14)
        for h in hs: sash(q, *h[:4], .14, fr, h[4], 1, 2, t=.03, deep=.8, lit=K.NIGHT and K.R.random() < .3); q.box(sh, h[0] - .2, h[0] - .03, -.045, 0, h[2], h[3]); lintel(q, bb, h[0], h[1], h[3], h[4], "arch")
        for x in pil: q.box(bb, x - .15, x + .15, -.12, .02, .3, zt - .3)
        q.box(bb, a, c, -.14, .02, zt - .3, zt - .08); q.box(st, a - .04, c + .04, -.18, .3, zt - .08, zt + .05); [q.box(bb, x, x + .08, -.12, 0, zt - .52, zt - .32) for x in np.arange(a + .05, c, .17)]; q.box(st, a, c, -.06, .1, 0, .32); return zt
    zt = block(b, 0, m, 5, 9, 1.42, .55, (.15, 2.2, 4.2, m - .15)); b.box(pn, .5, m - .5, .7, 2, zt, zt + .85); [b.box(plain("#3a474f", .06, .9), x, x + .5, .67, .7, zt + .2, zt + .7) for x in np.arange(.9, m - 1, .9)]
    bl = paint("#23344f", .7, .6)
    for z, t in ((7.62, "SEAGRAM"), (7.14, "DISTILLERS")): b.box(bl, 1.35, m - 1.35, -.13, -.1, z, z + .42); text(b, t, m / 2, -.14, z + .21, .4, paint("#dcc998", .7, .5), "slab", m - 3.0, .002)
    q = Batch(b.x, b.y + .9); zt2 = block(q, m + .45, W, 6, 7, 1.32, .5, (m + .6, (m + W) / 2 + .2, W - .15)); q.box(pn, m + .9, W - .4, .6, 2, zt2, zt2 + .6); q.flush()
    door(b, m / 2 - .5, m / 2 + .5, 2.3, -.04, fr, paint("#3d5160", .45), transom=.35); b.box(st, m / 2 - .62, m / 2 + .62, -.2, 0, 2.3, 2.48); K.wall_lamp(b, m / 2 - .75, 1.8, -.02); K.shell(b, bb, 0, m, zt); b.flush()
    c = at(x0 + 52, 546); cg = metal("#7c8488", .4); c.box(stone("#8f8a80"), -.6, .6, -.35, .35, 0, .3); c.lathe(cg, 0, 0, [(.0, .3), (.42, .34), (.5, .8), (.42, 1.25), (.2, 1.5), (.08, 1.9), (0, 1.95)], 20); c.flush()
    [P.tree(x0 + x, 541, "young", i + 2, .8) for i, x in enumerate((300, 420, 530))]; [P.bush(x0 + x, 540, .3, seed=x) for x in range(100, 560, 34) if abs(x - 160) > 30]
