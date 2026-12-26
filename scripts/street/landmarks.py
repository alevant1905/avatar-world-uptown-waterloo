"""landmarks.py - dev tool. The one-off buildings and places. Looks follow the notes already in the game's text."""
import bpy, math, random
import numpy as np
import kit as K
import parts as P
from kit import Batch, paint, metal, wood, plain, glow, stone, brick, plaster, siding, shingle, seam, cloth, glass, light, text, S, bar, sash, lintel, wall, cornice, door
from parts import at


def steps(b, m, x0, x1, n, y0, rise=.16, run=.3):
    for i in range(n):
        b.box(m, x0 - .06 * i, x1 + .06 * i, y0 - run * (i + 1), y0, 0, rise * (n - i))


def gable_roof(b, m, x0, x1, z, h, y0, y1, over=.35, t=.14, trim=None):
    """front-facing gable: two sloping slabs"""
    cx = (x0 + x1) / 2; k = h / (cx - x0); xl, xr = x0 - over, x1 + over; zl = z - over * k
    b.along_y(m, [(xl, zl), (cx, z + h), (cx, z + h + t), (xl, zl + t)], y0, y1); b.along_y(m, [(cx, z + h), (xr, zl), (xr, zl + t), (cx, z + h + t)], y0, y1)
    if trim:
        b.along_y(trim, [(xl, zl - .1), (cx, z + h - .1), (cx, z + h + .03), (xl, zl + .03)], y0 - .03, y0 + .04); b.along_y(trim, [(cx, z + h - .1), (xr, zl - .1), (xr, zl + .03), (cx, z + h + .03)], y0 - .03, y0 + .04)


def side_roof(b, m, x0, x1, z, h, y0, y1, over=.35, hip=0.0, edge=None):
    """roof that slopes toward the street; hip pulls the ridge in at both ends"""
    ym = (y0 + y1) / 2; xl, xr = x0 - over, x1 + over; yf = y0 - over
    b.poly(m, [(xl, yf, z), (xr, yf, z), (xr - hip, ym, z + h), (xl + hip, ym, z + h)])
    if hip: b.poly(m, [(xr, yf, z), (xr, y1, z), (xr - hip, ym, z + h)]); b.poly(m, [(xl, y1, z), (xl, yf, z), (xl + hip, ym, z + h)])
    if edge: b.box(edge, xl, xr, yf - .04, yf + .03, z - .14, z + .03); b.poly(edge, [(xl, y0, z - .12), (xr, y0, z - .12), (xr, yf, z - .12), (xl, yf, z - .12)])


def flag(b, x, z, h=2.6, kind="ca"):
    m = metal("#c9cccf", .3); b.tube(m, (x, 0, z), (x, 0, z + h), .03, .02, 8); b.ball(metal("#d8b35c", .3), (x, 0, z + h + .04), .05, 8)
    def ripple(x0, x1, z0, z1, mat, dy=0):
        n = 14
        for i in range(n):
            xa, xb = x0 + (x1 - x0) * i / n, x0 + (x1 - x0) * (i + 1) / n; f = lambda q: .07 * math.sin((q - x) * 6)
            b.poly(mat, [(xa, f(xa) + dy, z0), (xb, f(xb) + dy, z0), (xb, f(xb) + dy, z1), (xa, f(xa) + dy, z1)], True)
    t, w, hh = z + h - .05, 1.3, .66
    if kind == "ca":
        r, wh = cloth("#c8201f"), cloth("#f3f1ec")
        ripple(x + .03, x + .03 + w * .25, t - hh, t, r); ripple(x + .03 + w * .25, x + .03 + w * .75, t - hh, t, wh); ripple(x + .03 + w * .75, x + .03 + w, t - hh, t, r)
        leafp = [(0, -.5), (.04, -.2), (.34, -.24), (.28, -.1), (.5, .12), (.4, .16), (.44, .32), (.26, .28), (.22, .36), (.1, .22), (.14, .5), (.05, .45), (0, .62)]
        pts = leafp + [(-a, c) for a, c in leafp[::-1][1:-1]]
        b.poly(r, [(x + .03 + w / 2 + a * .42, -.1, t - hh / 2 + c * .42 - .02) for a, c in pts])
    else:
        for i, c in enumerate(kind): ripple(x + .03, x + .03 + w, t - hh * (i + 1) / len(kind), t - hh * i / len(kind), cloth(c))


def grid_block(b, x0, x1, z0, floors, fh, wm, frame, n, ww, wh, sill=None, parapet=.7, cap=None, cols=1, rows=1, lh=.55, lk=None, reveal=.16):
    """a plain block with a regular window grid"""
    top = z0 + floors * fh + parapet; holes = []
    for f in range(floors):
        for i in range(n):
            cx = x0 + (x1 - x0) * (i + .5) / n; zz = z0 + lh + fh * f; holes.append((cx - ww / 2, cx + ww / 2, zz, zz + wh))
    wall(b, wm, x0, x1, z0, top, holes, reveal=reveal)
    for h in holes:
        sash(b, *h, reveal, frame, cols=cols, rows=rows, sill=sill)
        if lk: lintel(b, lk, h[0], h[1], h[3])
    b.box(cap or metal("#4a4e52", .5), x0 - .04, x1 + .04, -.1, .3, top - .12, top)
    K.shell(b, wm, x0, x1, top - .1)
    return top


# ---------------------------------------------------------------- Albert Street
def science(x0=165, w=375):
    b = Batch(x0 / S, K.depth(520), 0, .86); W = w / S / .86; wm = brick("#9c6b4f", "#83563e", "#b3a48f"); fr = paint("#23262a", .4); st = stone("#cfc4ae", (1.2, .4))
    g = 3.5; holes = []
    top = grid_block(b, 0, W, g, 2, 3.05, wm, fr, 5, 1.12, 1.75, st, 1.15, st, 2, 2, .6, st)
    for f in (0, 1): b.box(st, 0, W, -.05, 0, g + 3.05 * f + .1, g + 3.05 * f + .26)
    dx = W / 2; hs = [(dx - 1.5, dx + 1.5, .02, 2.75)] + [(W * (i + .5) / 5 - .6, W * (i + .5) / 5 + .6, .85, 2.6) for i in (0, 1, 3, 4) if abs(W * (i + .5) / 5 - dx) > 2.0]
    wall(b, wm, 0, W, 0, g, hs, reveal=.3)
    for h in hs[1:]: sash(b, *h, .3, fr, cols=2, rows=2, sill=st)
    K.shopfront(b, hs[0][0], hs[0][1], 2.75, fr, y=.3, door_at=.5, door_w=1.7, bulk=.12, style="books", wallc="#d9d6cd", floorc="#9a9a98", lamp="#fff1dc", transom=.5)
    b.box(paint("#d9a514", .4, .1), dx - 1.85, dx + 1.85, -1.1, .05, 2.86, 3.08)
    b.box(paint("#1d1d1f", .5, .1), 0.02, W - .02, -.1, 0, top - 1.1, top - .3)
    text(b, "SCIENCE BUILDING", dx, -.12, top - .58, .42, paint("#e3b11f", .35, 0), "sans", W * .8); text(b, "FACULTY OF SCIENCE · 75 UNIVERSITY AVE W", dx, -.11, top - .93, .16, paint("#efe7d2", .4, 0), "sans", W * .8, .004)
    if K.NIGHT: light(b, "AREA", (dx, -.6, 2.8), 60, "#fff0d8", 2)
    b.flush()


def src(x0=556, w=140):
    b = Batch(x0 / S, K.depth(516), 0, .8); W = w / S / .8; pn = plaster("#8b95a2", .3); fr = metal("#c9ced3", .35)
    for f in range(4):
        z = .5 + f * 2.75
        b.box(pn, 0, W, -.02, .3, z - .5, z + .45); sash(b, .12, W - .12, z + .45, z + 2.25, .1, fr, cols=3, rows=2, lit=K.NIGHT and f != 2)
    b.box(pn, -.09, .12, -.04, 1.6, 0, 11.05); b.box(pn, W - .12, W + .09, -.04, 1.6, 0, 11.05); b.box(paint("#1d1d1f", .5, .1), -.12, W + .12, -.1, .4, 11.0, 11.6)
    text(b, "RESEARCH CENTRE", W / 2, -.12, 11.3, .3, paint("#e3b11f", .35, 0), "sans", W * .88); b.flush()


def house85(x0=780, w=262):
    b = Batch(x0 / S, K.depth(524)); W = w / S; sd = siding("#a9c3d3"); tr = paint("#f4f1e8", .45); st = stone("#a59b8c", (.45, .24)); fr = paint("#fbfaf5", .4, .1); fh = 2.55; g = .55; cx = W / 2
    wall(b, st, 0, W, 0, g, [(.35, 1.15, .12, .46)], reveal=.15); sash(b, .35, 1.15, .12, .46, .15, fr, cols=2, rows=1, lit=True)
    holes = [(.45, 1.45, g + .72, g + 2.2), (W - 1.45, W - .45, g + .72, g + 2.2), (cx - .5, cx + .5, g, g + 2.32)]
    for f in (1, 2): holes += [(c - .42, c + .42, g + fh * f + .62, g + fh * f + 2.1) for c in (W * .19, cx, W * .81)]
    zt = g + fh * 3
    wall(b, sd, 0, W, g, zt, holes, reveal=.12, rev=tr)
    for i, h in enumerate(holes):
        if i == 2: continue
        sash(b, *h, .12, fr, cols=2, rows=2, sill=tr, lit=K.NIGHT and i != 7, t=.05)
        b.box(tr, h[0] - .11, h[0], -.045, .02, h[2] - .05, h[3] + .02); b.box(tr, h[1], h[1] + .11, -.045, .02, h[2] - .05, h[3] + .02); b.box(tr, h[0] - .15, h[1] + .15, -.075, .02, h[3], h[3] + .16)
        if i in (3, 4, 5): P.window_box(b, h[0] - .05, h[1] + .05, h[2] - .03, -.08, i)
        if i in (0, 1):
            sh = paint("#2e4a5c", .5)
            for a in (h[0] - .42, h[1] + .13):
                b.box(sh, a, a + .29, -.05, 0, h[2], h[3])
                for q in range(12): b.box(sh, a + .04, a + .25, -.065, -.045, h[2] + .06 + q * .115, h[2] + .12 + q * .115)
    for x in (0, W): b.box(tr, x - .07, x + .07, -.06, .06, g, zt)
    b.box(tr, 0, W, -.05, 0, g + fh - .08, g + fh + .06); b.box(tr, 0, W, -.05, 0, g + fh * 2 - .08, g + fh * 2 + .06)
    ht = 1.75; b.along_y(sd, [(0, zt), (W, zt), (cx, zt + ht)], 0, .2)
    rf = shingle("#474a55"); gable_roof(b, rf, 0, W, zt, ht, -.38, 1.6, .32, .13, tr)
    b.lathe(tr, 0, 0, [], 3); n = 20
    b.poly(paint("#2b3440", .4), [(cx + .24 * math.cos(a), -.03, zt + .72 + .24 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, n, endpoint=False)])
    for i in range(n):
        a0, a1 = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n; q = lambda a, r: (cx + r * math.cos(a), -.05, zt + .72 + r * math.sin(a)); b.poly(tr, [q(a0, .23), q(a0, .31), q(a1, .31), q(a1, .23)][::-1])
    b.box(brick("#8d4a38", "#6f3729"), W * .74, W * .74 + .5, .5, 1.0, zt + .2, zt + ht + .55); b.box(stone("#9b9184"), W * .74 - .05, W * .74 + .55, .45, 1.05, zt + ht + .55, zt + ht + .65)
    # porch
    door(b, cx - .5, cx + .5, g + 2.32, .12, fr, paint("#1f8f82", .35, .1), transom=.36, glassy=False, panels=True)
    b.along_y(tr, [], 0, 0) if False else None
    py = -1.35; dk = wood("#9b8a76", .7, .14, 1); b.box(dk, cx - 1.25, cx + 1.25, py, 0, g - .08, g); b.box(st, cx - 1.2, cx + 1.2, py + .06, 0, 0, g - .08)
    for x in (cx - 1.13, cx + 1.13):
        b.box(tr, x - .09, x + .09, py + .04, py + .22, g, g + .12); b.box(tr, x - .065, x + .065, py + .065, py + .195, g + .12, g + 2.36); b.box(tr, x - .09, x + .09, py + .04, py + .22, g + 2.36, g + 2.46)
        for q in np.arange(0, 1.05, .12): b.box(tr, x - .02, x + .02, py + .25 + q, py + .28 + q, g + .1, g + .78)
        b.box(tr, x - .04, x + .04, py + .2, 0, g + .78, g + .84)
    b.box(tr, cx - 1.3, cx + 1.3, py - .03, 0, g + 2.46, g + 2.66); b.poly(rf, [(cx - 1.42, py - .16, g + 2.66), (cx + 1.42, py - .16, g + 2.66), (cx + 1.42, 0, g + 3.0), (cx - 1.42, 0, g + 3.0)]); b.box(tr, cx - 1.42, cx + 1.42, py - .18, py - .13, g + 2.58, g + 2.69)
    steps(b, st, cx - .7, cx + .7, 3, py, .16, .27)
    text(b, "85", cx + .74, -.03, g + 1.62, .3, metal("#2b2620", .4), "serif", None, .02); K.wall_lamp(b, cx - .76, g + 1.75, 0)
    b.box(plain("#6d5a3e", .95), cx - .42, cx + .42, py + .4, py + .85, g, g + .02)
    if K.NIGHT: light(b, "POINT", (cx, -.7, g + 2.3), 55, "#ffcf90", .1)
    b.flush()
    for s, c in ((-1, ("#d8345f", "#fff3e8")), (1, ("#e8a33a", "#8e5fc0"))): P.planter(x0 + w / 2 + s * 92, 536, .5, c, 3 + s, "#8a5a44")


def library(x0=1130, w=300):
    b = Batch(x0 / S, K.depth(524)); W = w / S; wm = brick("#a8765a", "#8f6048", "#b9aa94", .3, .09); fr = metal("#30363a", .4); cn = plaster("#d6d2c8", .35)
    K.shopfront(b, 1.0, W - .3, 3.0, fr, y=.35, door_at=.42, door_w=1.7, bulk=.1, style="books", wallc="#e4ddcf", floorc="#8b7b66", lamp="#fff0d6", transom=.55, mull=1.3)
    b.box(wm, 0, 1.0, -.15, .5, 0, 5.0); b.box(wm, W - .3, W, -.05, .5, 0, 5.0); b.box(cn, -.08, W + .08, -1.15, .4, 3.05, 3.4)
    wall(b, wm, 1.0, W - .3, 3.4, 5.0, [(1.4, W - .7, 3.7, 4.55)], reveal=.15); sash(b, 1.4, W - .7, 3.7, 4.55, .15, fr, cols=5, rows=1, lit=True)
    b.box(cn, -.06, W + .06, -.2, .4, 5.0, 5.28)
    text(b, "WATERLOO PUBLIC LIBRARY", W / 2 + .1, -1.17, 3.22, .27, paint("#1f5f49", .4, 0), "sans", W * .9, .02); text(b, "35\nALBERT", .5, -.17, 2.5, .24, metal("#d9d3c4", .4), "sans", .8, .02)
    b.box(paint("#1f6f54", .4, .1), .2, .8, -.19, -.14, .9, 1.9); text(b, "BOOKS\nFOR ALL", .5, -.2, 1.4, .16, paint("#ffffff"), "sans", .5, .004)
    if K.NIGHT: light(b, "AREA", (W / 2, -.5, 3.02), 70, "#fff0d6", 3)
    K.shell(b, wm, 0, W, 5.0); b.flush()


def carnegie(x0=1650, w=360):
    b = Batch(x0 / S, K.depth(522)); W = w / S; rb = brick("#9d3f30", "#84321f", "#b89a86", .23, .078); ss = stone("#cdb48c", (.7, .34)); sm = paint("#cbb28a", .8, .3); fr = paint("#efe8d6", .45); cx = W / 2
    g = .95; f2 = g + 3.0; zt = f2 + 2.75
    wall(b, ss, 0, W, 0, g, [], reveal=.1); b.box(sm, -.05, W + .05, -.09, 0, g - .1, g + .05)
    low = [(.75, 1.95, g + .55, g + 2.35, .28), (W - 1.75, W - .75, g + .55, g + 2.35, .28), (W - 2.75, W - 2.12, g + .7, g + 2.3, .3)]; dr = (cx - .75, cx + .75, g, g + 2.6)
    wall(b, rb, 0, W, g, f2, low + [dr], reveal=.22, rev=sm)
    for i, h in enumerate(low):
        if i == 2:
            sash(b, *h[:4], .22, fr, h[4], 1, 1, lit=True, sill=sm); cols = ["#c62f25", "#e8b53a", "#2f56b0", "#1f9a72", "#e8b53a", "#c62f25", "#5a2f86", "#2f8fb0"]
            for q in range(8):
                xa = h[0] + .06 + (q % 2) * .26; za = h[2] + .1 + (q // 2) * .33; c = cols[q]
                b.box(glow(c, 1.6) if K.NIGHT else K.cached(("stain", c), lambda n, c=c: _stain(n, c)), xa, xa + .23, .175, .185, za, za + .29)
        else: sash(b, *h[:4], .22, fr, h[4], 2, 2, sill=sm)
        lintel(b, sm, h[0], h[1], h[3], h[4], "arch", key=sm)
    up = []
    for c in (1.35, cx, W - 1.35):
        for d, ww in ((-.62, .42), (0, .66), (.62, .42)): up.append((c + d - ww / 2, c + d + ww / 2, f2 + .6, f2 + 2.05))
    wall(b, rb, 0, W, f2, zt, up, reveal=.2, rev=sm)
    for h in up: sash(b, *h, .2, fr, cols=1, rows=2)
    for c in (1.35, cx, W - 1.35): b.box(sm, c - 1.0, c + 1.0, -.12, .02, f2 + .48, f2 + .6); b.box(sm, c - 1.0, c + 1.0, -.08, .02, f2 + 2.05, f2 + 2.28)
    b.box(sm, -.03, W + .03, -.1, 0, f2 - .12, f2 + .12)
    for x in (cx - 1.35, cx + 1.35):      # pilasters with capitals
        b.box(rb, x - .19, x + .19, -.14, .02, g, zt - .3); b.box(sm, x - .24, x + .24, -.2, .02, g, g + .22); b.box(sm, x - .25, x + .25, -.21, .02, zt - .46, zt - .2); b.box(sm, x - .21, x + .21, -.17, .02, zt - .56, zt - .46)
    for x in (.12, W - .12): b.box(rb, x - .15, x + .15, -.07, .02, g, zt - .1)
    # sandstone doorway, reached by four steps
    b.box(sm, cx - 1.05, cx - .75, -.24, .1, g, g + 2.7); b.box(sm, cx + .75, cx + 1.05, -.24, .1, g, g + 2.7); b.box(sm, cx - 1.15, cx + 1.15, -.32, .1, g + 2.62, g + 2.98)
    text(b, "CARNEGIE LIBRARY", cx, -.34, g + 2.8, .2, plain("#4a3a26", .8), "roman", 2.1, .008)
    for s in (-1, 1): door(b, cx - .75 if s < 0 else cx, cx if s < 0 else cx + .75, g + 2.6, .22, paint("#4a3122", .45), transom=.45)
    K.shop_room(b, cx - .75, cx + .75, g + 2.9, .4, "#c9b48c", "#7b5636", 2.5, "books")
    steps(b, ss, cx - 1.0, cx + 1.0, 6, -.02, g / 6, .24)
    for s in (-1, 1): b.box(ss, cx + s * 1.6 - .2, cx + s * 1.6 + .2, -1.3, 0, 0, g - .1); K.wall_lamp(b, cx + s * 1.36, g + 1.85, -.14)
    b.box(metal("#7a5a34", .4), 2.32, 2.32 + .5, -.03, 0, g + .9, g + 1.75); text(b, "HONOUR\nROLL", 2.57, -.04, g + 1.35, .13, metal("#d8b878", .3), "roman", .42, .004)
    text(b, "40 ALBERT ST", W - 1.0, -.02, .5, .16, plain("#4a3a26", .8), "roman", 1.3, .004); text(b, "1903", .5, -.02, .45, .2, plain("#4a3a26", .8), "roman", .7, .004)
    # dentil cornice, deep eaves, metal roof, pediment
    cornice(b, sm, 0, W, zt - .28, .42, .4, 0); sf = wood("#6b4c33", .6)
    for i in range(24): xx = -.35 + (W + .7) * (i + .5) / 24; b.box(sf, xx - .05, xx + .05, -.72, 0, zt + .1, zt + .2)
    side_roof(b, seam("#586a63"), 0, W, zt + .2, 1.35, 0, 4.2, .72, 1.9, paint("#e6dcc4", .5)); py = -.5
    b.along_y(rb, [(cx - 1.5, zt + .1), (cx + 1.5, zt + .1), (cx, zt + 1.05)], py, .6); gable_roof(b, sm, cx - 1.5, cx + 1.5, zt + .1, .95, py - .14, .7, .16, .13)
    b.box(sm, cx - 1.66, cx + 1.66, py - .14, 0, zt - .02, zt + .12); b.lathe(sm, 0, 0, [], 3); b.tube(sm, (cx, py - .05, zt + .45), (cx, py, zt + .45), .22, n=18)
    b.box(rb, W - 1.25, W - .65, 1.2, 1.7, zt + .4, zt + 1.75); b.box(sm, W - 1.32, W - .58, 1.13, 1.77, zt + 1.75, zt + 1.88)
    b.flush()


def _stain(name, c):
    s = K.Nodes(name); return s.out(s.pbr(K.lin(c), .12, spec=.8), snow=False)


def gazebo(px=2150, sy=536):
    b = at(px, sy); w = paint("#f1ede2", .5, .35); r = 1.55; n = 8; dk = wood("#a58c70", .7, .14, 0)
    ang = [2 * math.pi * (i + .5) / n for i in range(n)]; q = lambda a, rr, z: (rr * math.cos(a), rr * math.sin(a), z)
    b.poly(dk, [q(a, r + .1, .36) for a in ang]);
    for i in range(n):
        a0, a1 = ang[i], ang[(i + 1) % n]; b.poly(stone("#a59b8c", (.4, .2)), [q(a0, r + .1, 0), q(a1, r + .1, 0), q(a1, r + .1, .36), q(a0, r + .1, .36)])
        b.tube(w, q(a0, r, .36), q(a0, r, 2.55), .055, n=8); b.tube(w, q(a0, r, 2.45), q(a1, r, 2.45), .07, n=4); b.tube(w, q(a0, r, 2.2), q(a1, r, 2.2), .025, n=4)
        for t in np.linspace(.08, .92, 9): p = [q(a0, r, 0)[k] * (1 - t) + q(a1, r, 0)[k] * t for k in (0, 1)]; b.tube(w, (*p, 2.2), (*p, 2.42), .014, n=4)
        if i != 5:
            b.tube(w, q(a0, r, 1.2), q(a1, r, 1.2), .035, n=5); b.tube(w, q(a0, r, .5), q(a1, r, .5), .025, n=5)
            for t in np.linspace(.08, .92, 10): p = [q(a0, r, 0)[k] * (1 - t) + q(a1, r, 0)[k] * t for k in (0, 1)]; b.tube(w, (*p, .5), (*p, 1.2), .014, n=4)
        b.poly(shingle("#5d4a42"), [q(a0, r + .32, 2.5), q(a1, r + .32, 2.5), q(a1, .28, 3.55), q(a0, .28, 3.55)]); b.poly(w, [q(a0, .26, 3.5), q(a1, .26, 3.5), q(a1, .26, 3.8), q(a0, .26, 3.8)]); b.poly(shingle("#5d4a42"), [q(a0, .4, 3.78), q(a1, .4, 3.78), (0, 0, 4.25)])
    b.tube(metal("#c9a24e", .3), (0, 0, 4.2), (0, 0, 4.55), .02, .005, 6)
    if K.NIGHT or K.WINTER: b.flush(); P.string_lights([(px - 88, 2.52), (px - 30, 2.52), (px + 30, 2.52), (px + 88, 2.52)], 6, .16, y=K.depth(sy) - 1.62)
    if K.NIGHT: light(b, "POINT", (0, 0, 2.3), 90, "#ffd08c", .15)
    b.flush()


# ---------------------------------------------------------------- King Street
def macgregor(x0=3325, w=275):
    b = Batch(x0 / S, K.depth(520), 0, .92); W = w / S / .92; wm = brick("#97523d", "#7b3f2d", "#b5a490"); st = stone("#cfc2a6", (.7, .3)); fr = paint("#ece6d8", .45); cx = W / 2
    b.box(st, 0, W, -.08, .1, 0, .7); fh = 3.1; hs = []
    for f in (0, 1):
        for c in (.95, 1.95, W - 1.95, W - .95): hs.append((c - .38, c + .38, .7 + fh * f + .75, .7 + fh * f + 2.5, .16))
    hs2 = [(cx - .45, cx + .45, .7 + fh + .75, .7 + fh + 2.5, .4)]
    wall(b, wm, 0, W, .7, .7 + fh * 2 + .5, hs + hs2, reveal=.2)
    for h in hs + hs2: sash(b, *h[:4], .2, fr, h[4], 2, 2, sill=st); lintel(b, st, h[0], h[1], h[3], h[4], "arch", key=st)
    zt = .7 + fh * 2 + .5; b.box(st, 0, W, -.07, 0, .7 + fh - .05, .7 + fh + .15); b.box(st, 0, W, -.07, 0, zt - .5, zt - .36); cornice(b, st, 0, W, zt - .3, .4, .4, 9)
    side_roof(b, shingle("#50474a"), 0, W, zt + .1, 1.0, 0, 3.4, .4, 1.6, st)
    b.along_y(wm, [(cx - 1.25, zt), (cx + 1.25, zt), (cx + 1.25, zt + .3), (cx, zt + 1.35), (cx - 1.25, zt + .3)], -.12, .5); gable_roof(b, st, cx - 1.25, cx + 1.25, zt + .3, 1.05, -.24, .5, .1, .13); b.tube(st, (cx, -.2, zt + .55), (cx, -.1, zt + .55), .3, n=20)
    o = K.arch_top(cx - .95, cx + .95, 2.3, .95, 16); b.along_y(st, [(cx - 1.2, .0), (cx + 1.2, 0), (cx + 1.2, 3.3), (cx - 1.2, 3.3)], -.3, 0); b.poly(plain("#1d1a18", .9), [(cx - .95, -.31, .1), (cx + .95, -.31, .1)] + [(x, -.31, z) for x, z in o])
    for s in (-1, 1): door(b, cx - .8 if s < 0 else cx, cx if s < 0 else cx + .8, 2.5, -.32, paint("#2e4a3c", .4), transom=0)
    text(b, "MACGREGOR PUBLIC SCHOOL", cx, -.09, .7 + fh + .33, .26, st, "roman", 3.4, .03); K.shell(b, wm, 0, W, zt); b.flush()
    f = at(x0 + w / 2, 545); m = metal("#1c1e21", .45); L = w / S / 2
    for s in (-1, 1):
        for t in np.arange(1.0, L - .1, .13): f.tube(m, (s * t, 0, .05), (s * t, 0, 1.0), .011, n=4, caps=False)
        f.box(m, min(s * .95, s * L), max(s * .95, s * L), -.015, .015, .2, .23); f.box(m, min(s * .95, s * L), max(s * .95, s * L), -.015, .015, .86, .89)
        f.box(brick("#97523d", "#7b3f2d", "#b5a490"), s * .85 - .17, s * .85 + .17, -.17, .17, 0, 1.25); f.box(stone("#cfc2a6"), s * .85 - .22, s * .85 + .22, -.22, .22, 1.25, 1.36)
    f.flush()


def huether(x0=4866, w=424):
    b = Batch(x0 / S); W = w / S; bb = brick("#c9a565", "#b18c4e", "#cdbf9f", .23, .078, .45); rb = brick("#9a4a36", "#833b29"); st = stone("#bdb09a", (.75, .36), wear=.7); tm = paint("#ece3cc", .5); fr = paint("#26352f", .4); cx = W / 2; g = 3.55; fh = 2.5
    n = 7; hs = []
    for f in (0, 1):
        for i in range(n): c = W * (i + .5) / n; hs.append((c - .34, c + .34, g + .5 + fh * f, g + 2.12 + fh * f, .34 if f else .2))
    zt = g + fh * 2 + .35
    wall(b, bb, 0, W, g, zt, hs, reveal=.2)
    for h in hs: sash(b, *h[:4], .2, fr, h[4], 1, 2, sill=st); lintel(b, rb if h[4] < .3 else tm, h[0], h[1], h[3], h[4], "arch", key=tm)
    for z in (g + fh - .02,): b.box(rb, 0, W, -.04, 0, z, z + .16); b.box(tm, 0, W, -.07, 0, z + .16, z + .24)
    z = g; i = 0
    while z < zt - .3:
        l = .22 if i % 2 else .13
        for a, c in ((0, l), (W - l, W)): b.box(st, a, c, -.05, .02, z, z + .3)
        z += .33; i += 1
    m = 34
    for i in range(m): c = W * (i + .5) / m; b.box(bb, c - .06, c + .06, -.12, 0, zt - .34, zt - .06)
    cornice(b, tm, 0, W, zt - .1, .5, .48, 15)
    # mansard roof with dormers
    z0 = zt + .4; hm = 1.75; sl = shingle("#4a4f5c", .2, .13); b.poly(sl, [(0, .02, z0), (W, .02, z0), (W - .25, .75, z0 + hm), (.25, .75, z0 + hm)])
    b.box(tm, .15, W - .15, .55, .95, z0 + hm, z0 + hm + .13); ir = metal("#1a1c1f", .5)
    for i in range(46): c = .25 + (W - .5) * i / 45; b.tube(ir, (c, .72, z0 + hm + .13), (c, .72, z0 + hm + (.42 if i % 3 == 0 else .32)), .012, .004, 4)
    b.box(ir, .25, W - .25, .71, .73, z0 + hm + .24, z0 + hm + .26)
    for i in range(5):
        c = W * (i + .5) / 5; b.box(tm, c - .45, c + .45, -.02, .7, z0 + .12, z0 + 1.12); h = (c - .28, c + .28, z0 + .22, z0 + 1.08, .2); b.poly(plain("#15181c", .8), [(h[0], -.025, h[2]), (h[1], -.025, h[2]), (h[1], -.025, h[3]), (h[0], -.025, h[3])])
        lit = K.NIGHT and i in (0, 2, 3); b.box(glow("#ffd092", 2.2) if lit else plain("#39434c", .08, .9), h[0] + .04, h[1] - .04, -.03, -.026, h[2] + .04, h[3] - .04); bar(b, fr, c - .015, c + .015, h[2], h[3], -.03, .02); bar(b, fr, h[0], h[1], z0 + .63, z0 + .67, -.03, .02)
        gable_roof(b, tm, c - .45, c + .45, z0 + 1.1, .36, -.1, .8, .1, .07); b.along_y(tm, [(c - .45, z0 + 1.1), (c + .45, z0 + 1.1), (c, z0 + 1.46)], -.02, .3)
    for c in (.6, W - .6): b.box(bb, c - .3, c + .3, 1.0, 1.4, z0 + .8, z0 + hm + .75); b.box(st, c - .36, c + .36, .95, 1.45, z0 + hm + .75, z0 + hm + .86)
    # stone ground floor: Cafe 1842, the arched entrance, Lion Brewery
    ae = (cx - .8, cx + .8, .02, 2.75, .75); wl = [(.55, 3.0, 0, 2.55), (W - 3.0, W - .55, 0, 2.55)]
    wall(b, st, 0, W, 0, g, [ae, *wl], reveal=.35); o = K.arch_top(ae[0] - .28, ae[1] + .28, 2.0, 1.03, 18); inn = K.arch_top(ae[0], ae[1], 2.0, .75, 18)
    for a in range(len(o) - 1): b.poly(tm, [K.top_y(o[a], -.08), K.top_y(o[a + 1], -.08), K.top_y(inn[a + 1], -.08), K.top_y(inn[a], -.08)]); b.poly(tm, [K.top_y(o[a + 1], -.08), K.top_y(o[a], -.08), K.top_y(o[a], 0), K.top_y(o[a + 1], 0)])
    b.along_y(tm, [(cx - .1, 2.7), (cx + .1, 2.7), (cx + .16, 3.12), (cx - .16, 3.12)], -.18, 0)
    for s in (-1, 1): door(b, cx - .8 if s < 0 else cx, cx if s < 0 else cx + .8, 2.75, .35, paint("#5a2a20", .4), transom=.62)
    K.shop_room(b, cx - .8, cx + .8, 2.9, .5, "#a9764a", "#6b4630", 3, "bar")
    K.shopfront(b, *wl[0][:2], 2.55, fr, y=.3, door_at=.98, door_w=.95, bulk=.55, style="cafe", wallc="#b98a5c"); K.shopfront(b, *wl[1][:2], 2.55, fr, y=.3, door_at=.02, door_w=.95, bulk=.55, style="bar", wallc="#7d4a34")
    for h, t in ((wl[0], "CAFÉ 1842"), (wl[1], "LION BREWERY")): b.box(paint("#26352f", .4), h[0] - .1, h[1] + .1, -.1, 0, 2.62, 3.02); text(b, t, (h[0] + h[1]) / 2, -.12, 2.82, .3, metal("#dbb566", .3), "roman", 2.2); K.goose(b, h[0] + .2, 3.34, .5); K.goose(b, h[1] - .2, 3.34, .5); K.NIGHT and light(b, "SPOT", ((cx + (h[0] + h[1]) / 2) / 2, -1.5, g + 1.3), 80, "#ffe0b0", .06, (48, 0, 0), 100)
    b.box(paint("#1d2925", .4), cx - 2.0, cx + 2.0, -.16, .02, g - .08, g + .44); b.box(metal("#dbb566", .3), cx - 2.04, cx + 2.04, -.14, .0, g - .12, g + .48); text(b, "Huether Hotel", cx, -.18, g + .2, .44, metal("#e6c077", .28), "serif", 3.5, .03)
    text(b, "59 KING ST N", cx, -.09, 3.24, .1, plain("#4a3a26", .8), "roman", .9, .004)
    b.box(tm, -.02, W + .02, -.14, .02, g - .24, g - .1); K.shell(b, bb, 0, W, zt)
    K.blade(b, W - 1.62 + 1.25, 4.35, "JAZZ\nROOM", paint("#241a33", .4), metal("#e6c077", .3), .72, .95, "deco"); b.flush()


def princess(x0=5859, w=253):
    b = Batch(x0 / S); W = w / S; wm = brick("#6f2f2a", "#592420", "#8d7a6d"); st = stone("#d3c6ac", (.8, .3)); gd = metal("#d7ae5c", .3); cx = W / 2; g = 3.7; top = 8.9
    hs = [(cx + d - .3, cx + d + .3, 5.4, 7.3, .3) for d in (-1.75, -.9, .9, 1.75)]
    wall(b, wm, 0, W, g, top, hs, reveal=.2)
    for h in hs: sash(b, *h[:4], .2, paint("#1d1b1e", .4), h[4], 1, 3, sill=st); lintel(b, st, h[0], h[1], h[3], h[4], "arch", key=st)
    for x in (.14, W - .14): b.box(st, x - .15, x + .15, -.1, .02, g, top)
    b.along_y(wm, [(cx - 1.2, top - .1), (cx + 1.2, top - .1), (cx + 1.2, top + .3), (cx + .7, top + .75), (cx - .7, top + .75), (cx - 1.2, top + .3)], -.04, .3); b.box(st, -.05, W + .05, -.15, .3, top - .16, top); b.box(st, cx - .8, cx + .8, -.1, .32, top + .7, top + .82)
    v = paint("#8e1d22", .35, .1); b.box(gd, cx - .4, cx + .4, -.7, -.12, 4.95, 8.55); b.box(v, cx - .34, cx + .34, -.73, -.1, 5.0, 8.5)       # vertical sign
    for i, c in enumerate("PRINCESS"): text(b, c, cx, -.75, 8.22 - i * .42, .42, glow("#fff0cf", 5 if K.NIGHT else 1.1), "deco", .5, .02)
    for s in (-1, 1):
        for i in range(17): b.ball(glow("#ffd27a", 22 if K.NIGHT else 1.5), (cx + s * .37, -.74, 5.1 + i * .205), .028, 6)
    # marquee: the listings are drawn by the game, on the lit panel
    m0, m1 = .12, W - .12; b.box(v, m0, m1, -1.5, 0, 3.0, 4.35); b.box(gd, m0 - .04, m1 + .04, -1.54, 0, 4.35, 4.45); b.box(gd, m0 - .04, m1 + .04, -1.54, 0, 2.93, 3.0); b.box(glow("#fff6e2", 1.0 if K.NIGHT else .92), m0 + .16, m1 - .16, -1.52, -1.5, 3.12, 3.86); text(b, "PRINCESS TWIN CINEMAS", cx, -1.53, 4.1, .27, glow("#ffe2a0", 6 if K.NIGHT else 1.2), "deco", W * .86, .02)
    for i in range(30):
        for zz in (3.04, 4.29): b.ball(glow("#ffd27a", 20 if K.NIGHT else 1.5), (m0 + .06 + (m1 - m0 - .12) * i / 29, -1.52, zz), .026, 6)
    if K.NIGHT: light(b, "AREA", (cx, -.8, 2.9), 150, "#ffdca0", 2.2)
    tl = stone("#5c2f2c", (.3, .15), .4); b.box(tl, 0, W, 0, .35, 2.95, g); b.box(tl, 0, 1.15, -.05, .4, 0, 3); b.box(tl, W - 1.15, W, -.05, .4, 0, 3)
    for x in (.58, W - .58):
        b.box(gd, x - .4, x + .4, -.1, -.04, .85, 2.35); c = K.R.choice(["#223a5e", "#7a2a22", "#2b5a4a"]); b.box(plain(c, .5), x - .34, x + .34, -.11, -.09, .92, 2.28); b.ball(plain(K.R.choice(["#e0a84a", "#d8d2c4", "#c9583c"]), .5), (x, -.1, 1.72), .2, 14, (1, .08, 1)); b.box(plain("#ece4d0", .6), x - .24, x + .24, -.115, -.1, 1.08, 1.2)
    K.shopfront(b, 1.15, W - 1.15, 2.95, metal("#b8955a", .3), y=.6, door_at=.5, door_w=1.5, bulk=.3, style="cafe", wallc="#7a2f2c", floorc="#5a2020", transom=.4)
    text(b, "46 KING ST N", cx, -.02, 4.72, .15, st, "roman", 1.2, .01); K.shell(b, wm, 0, W, top - .1); b.flush()


def postoffice(x0=6112, w=333):
    b = Batch(x0 / S); W = w / S; rb = brick("#a4553c", "#8b4430", "#bba893"); st = stone("#c8bda6", (.8, .38), wear=.6); fr = paint("#1f3b34", .4); g = 3.75; tx0, tx1 = W / 2 - .95, W / 2 + .95; zt = 7.7
    hs = [(c - .42, c + .42, g + .65, g + 2.75, .3) for c in (.75, 1.8, W - 1.8, W - .75)] + [(W / 2 - .45, W / 2 + .45, g + .65, g + 2.75, .45)]
    wall(b, rb, 0, W, g, zt, hs, reveal=.22)
    for h in hs: sash(b, *h[:4], .22, fr, h[4], 2, 2, sill=st); lintel(b, st, h[0], h[1], h[3], h[4], "arch", key=st)
    cornice(b, st, 0, W, zt - .45, .5, .42, 0); b.box(rb, 0, W, 0, .3, zt, zt + .4); b.box(st, -.05, W + .05, -.08, .35, zt + .4, zt + .52)
    b.box(rb, tx0, tx1, -.18, 1.4, g, 9.6)                                  # clock tower
    h = hs[-1]; b.box(st, tx0 - .02, tx0 + .22, -.22, 0, g, 9.5); b.box(st, tx1 - .22, tx1 + .02, -.22, 0, g, 9.5)
    b.poly(plain("#20262a", .15, .9) if not K.NIGHT else glow("#ffd596", 1.6), [(h[0], -.19, h[2]), (h[1], -.19, h[2])] + [(x, -.19, z) for x, z in K.arch_top(h[0], h[1], h[3] - .45, .45)]); bar(b, fr, W / 2 - .03, W / 2 + .03, h[2], h[3], -.19, .04); bar(b, fr, h[0], h[1], h[2] + 1, h[2] + 1.07, -.19, .04); lintel(b, st, h[0], h[1], h[3], .45, "arch", -.18, st)
    cz = 8.55; b.tube(st, (W / 2, -.26, cz), (W / 2, -.18, cz), .66, n=32); b.tube(glow("#fff4d8", 2.4) if K.NIGHT else plain("#f3eee0", .4), (W / 2, -.28, cz), (W / 2, -.26, cz), .55, n=32); k = plain("#17181a", .4)
    for i in range(12): a = math.pi * i / 6; b.tube(k, (W / 2 + .44 * math.sin(a), -.285, cz + .44 * math.cos(a)), (W / 2 + .51 * math.sin(a), -.285, cz + .51 * math.cos(a)), .016, n=4)
    b.tube(k, (W / 2, -.295, cz), (W / 2 - .22, -.295, cz + .2), .024, .012, 5); b.tube(k, (W / 2, -.295, cz), (W / 2 + .1, -.295, cz + .42), .018, .008, 5)
    cornice(b, st, tx0, tx1, 9.25, .42, .32, 0); b.poly(seam("#4f7a6c"), [(tx0 - .3, -.5, 9.66), (tx1 + .3, -.5, 9.66), (W / 2, .6, 10.7)]); b.tube(metal("#cda654", .3), (W / 2, .55, 10.55), (W / 2, .55, 11.2), .025, .006, 6)
    text(b, "POST OFFICE", W / 2, -.21, g + .3, .2, plain("#4a4030", .8), "roman", 1.35, .012); text(b, "1913", W / 2, -.25, 7.72, .24, plain("#4a4030", .8), "roman", 1, .012)
    b.box(st, 0, .3, -.06, .5, 0, g); b.box(st, W - .3, W, -.06, .5, 0, g); b.box(st, tx0, tx1, -.2, .5, 0, g); b.box(st, 0, W, 0, .4, 3.0, g); b.box(st, -.02, W + .02, -.16, .02, g - .1, g + .06)
    door(b, W / 2 - .5, W / 2 + .5, 2.6, -.2, paint("#3b2a20", .4), transom=.5, glassy=False, panels=True)
    for a, c, nm, sub, sg, fg, face, sty, wc, aw in ((.3, tx0, "Old Firehall", "DESSERT CAFÉ · 35 KING ST N", paint("#8f1f24", .4), paint("#f7ecd2", .4), "serif", "bakery", "#e6cfa6", cloth("#a3282b", "#f2ead8")), (tx1, W - .3, "Poppy's", "BAGEL & BAKERY · 35 KING ST N", paint("#5d3a2a", .4), paint("#f3c566", .4), "script", "bakery", "#d9a766", cloth("#d98d32", "#f7ecd6"))):
        K.shopfront(b, a, c, 2.92, fr, door_at=.02 if a > 1 else .98, door_w=.92, bulk=.5, style=sty, wallc=wc); K.fascia(b, a + .02, c - .02, 3.0, 3.62, sg, fg, nm, sub, face, st, lamps=2); K.awning(b, aw, a + .05, c - .05, 2.95, .5, .85)
    K.shell(b, rb, 0, W, zt); b.flush()


def loft(x0=7445, w=425):
    b = Batch(x0 / S); W = w / S; rb = brick("#9a5f43", "#7f4a33", "#b39f8a", .24, .08, .75); st = stone("#bdb09c", (.9, .35)); fr = metal("#23292c", .5); g = 3.8; fh = 2.95; n = 5; top = g + fh * 2 + .85
    hs = [(W * (i + .5) / n - .62, W * (i + .5) / n + .62, g + .45 + fh * f, g + 2.6 + fh * f, .16) for f in (0, 1) for i in range(n)]
    wall(b, rb, 0, W, g, top, hs, reveal=.26)
    for h in hs: sash(b, *h[:4], .26, fr, h[4], 4, 5, sill=st, t=.04, meet=False); lintel(b, brick("#8a4d35", "#74402c", "#a8947f"), h[0], h[1], h[3], h[4], "arch")
    for i in range(n + 1): c = min(max(W * i / n, .2), W - .2); b.box(rb, c - .2, c + .2, -.12, .02, g + .1, top - .35); b.box(rb, c - .2, c + .2, -.05, .5, 0, g + .1) if i in (0, n) else None
    b.box(rb, 0, W, -.12, .02, top - .42, top - .14); b.box(st, -.06, W + .06, -.2, .3, top - .14, top)
    b.box(paint("#3a2a20", .6, .4), W / 2 - 2.1, W / 2 + 2.1, -.2, .02, g + fh * 2 + .02, g + fh * 2 + .46); text(b, "SEAGRAM LOFTS", W / 2, -.215, g + fh * 2 + .24, .34, paint("#f3e6c8", .6, .3), "cond", 3.8, .008, spacing=1.2)
    for d in range(1): b.tube(metal("#6d665c", .5), (W - .5, -.16, 0), (W - .5, -.16, top - .4), .05, n=8)
    b.box(st, 0, W, -.09, .4, 3.05, g + .1); half = W / 2; b.box(rb, half - .3, half + .3, -.05, .5, 0, 3.1)
    for a, c, nm, sub, sg, fg, face, sty, wc, dr, bn in ((.4, half - .2, "ABE ERB", "15 KING ST S · CASUAL · CRAFTED", paint("#22402f", .4), metal("#e0b767", .3), "slab", "bar", "#8d5b3c", .98, None), (half + .2, W - .4, "Rosie's Burgers", "15 KING ST S · UNIT 5", paint("#b8382a", .4), paint("#fff2d8", .4), "round", "cafe", "#f0d9b0", .02, cloth("#b8382a", "#fbf1dc"))):
        K.shopfront(b, a, c, 2.98, fr, door_at=dr, door_w=1.0, bulk=.45, style=sty, wallc=wc, tile=rb); K.fascia(b, a - .05, c + .05, 3.06, 3.72, sg, fg, nm, sub, face, lamps=3, out=.18)
        if bn: K.awning(b, bn, a, c, 3.02, .5, .85)
    K.shell(b, rb, 0, W, top); b.flush()


# ---------------------------------------------------------------- Public Square
def townsquare(x0=8445, w=355):
    b = Batch(x0 / S, K.depth(532)); W = w / S; fr = metal("#2c3236", .4); pn = metal("#b9bec1", .4, .5); st = stone("#c4bba9", (.9, .45)); tb = wood("#a9764a", .5, .16)
    half = W / 2
    for a, c, nm, sub, sg, fg, face, sty, wc, dr in ((.3, half - .1, "FOUR ALL", "ICE CREAM · 75 KING ST S", paint("#1f8a80", .4), paint("#fff7ea", .4), "round", "cafe", "#f3c9d2", .5), (half + .1, W - .3, "Lee & Me", "BOUTIQUE · 75 KING ST S", paint("#f2dfe2", .4), paint("#a53a68", .4), "serif", "clothes", "#f4ebe4", .5)):
        K.shopfront(b, a, c, 3.1, fr, y=.3, door_at=dr, door_w=1.05, bulk=.12, style=sty, wallc=wc, floorc="#b9a78c", lamp="#fff0dc", transom=.5); K.fascia(b, a, c, 3.12, 3.75, sg, fg, nm, sub, face, lamps=0)
    for x in (.15, half, W - .15): b.box(st, x - .15, x + .15, -.2, .5, 0, 5.2)
    b.box(tb, .3, W - .3, -.02, .4, 3.75, 5.2); b.box(pn, -.25, W + .25, -1.5, .5, 5.2, 5.42)
    b.box(metal("#2c3236", .4), .5, W - .5, -.24, -.2, 4.22, 4.8); text(b, "THE SHOPS AT WATERLOO TOWN SQUARE", half, -.26, 4.51, .3, paint("#ffffff", .4, 0), "sans", W * .84, .03)
    for i in range(6):
        c = W * (i + .5) / 6; b.tube(glow("#fff2d8", 10 if K.NIGHT else 2), (c, -.9, 5.2), (c, -.9, 5.18), .08, n=12)
        if K.NIGHT and i % 2 == 0: light(b, "SPOT", (c, -.9, 5.15), 90, "#ffe6c0", .06, (0, 0, 0), 110)
    K.shell(b, pn, 0, W, 5.2); b.flush()


def cityhall(x0=8805, w=320):
    b = Batch(x0 / S, K.depth(526)); W = w / S; cn = stone("#c9c4b8", (1.6, .8), .8, .01, .5); fr = metal("#51606b", .35); dk = metal("#2b3238", .45); g = 3.6; fh = 1.95
    for f in range(3):
        z = g + fh * f; b.box(cn, 0, W, -.05, .3, z, z + .72); sash(b, .35, W - .35, z + .72, z + fh, .14, fr, cols=9, rows=1, lit=K.NIGHT and f != 1)
        b.box(cn, 0, .35, -.05, .3, z + .72, z + fh); b.box(cn, W - .35, W, -.05, .3, z + .72, z + fh)
    top = g + fh * 3 + .75; b.box(cn, -.05, W + .05, -.12, .35, top - .75, top); b.box(dk, 0, W, -.14, 0, top - .62, top - .12)
    text(b, "WATERLOO CITY HALL", W / 2, -.16, top - .36, .34, paint("#f1eee6", .4, 0), "sans", W * .84, .02)
    K.shopfront(b, .6, W - .6, 2.9, fr, y=.7, door_at=.5, door_w=1.8, bulk=.1, style="books", wallc="#d9d3c6", floorc="#8f8a80", lamp="#fff0da", transom=.5, mull=1.1)
    b.box(cn, 0, W, -.3, .9, 2.9, g)
    for x in (.3, W * .33, W * .67, W - .3): b.box(cn, x - .16, x + .16, -.28, .05, 0, 2.9)
    text(b, "100 REGINA ST S", W / 2, -.32, 3.25, .22, dk, "sans", 2.6, .012); K.shell(b, cn, 0, W, top); b.flush()
    f = at(x0 + 28, 544); flag(f, 0, 0, 5.4); f.flush()
    c = at(x0 + w - 40, 549); gs = stone("#a8a59d", (1, .5), .6); c.box(gs, -.55, .55, -.4, .4, 0, .2); c.box(gs, -.4, .4, -.3, .3, .2, .4); c.along_y(gs, [(-.28, .4), (.28, .4), (.2, 1.9), (-.2, 1.9)], -.2, .2); c.along_y(gs, [(-.2, 1.9), (.2, 1.9), (0, 2.15)], -.2, .2)
    text(c, "LEST WE\nFORGET", 0, -.21, 1.2, .13, plain("#3b3a36", .8), "roman", .36, .004); P.wreath(c, 0, -.33, .72, .16) if not K.WINTER else None; c.flush()


def fountain(px=8290, sy=552):
    b = at(px, sy); gr = stone("#8f8c86", (.8, .4), .45); cap = stone("#b7b2a8", (1.2, 1.2), .5); W = 1.75
    if K.WINTER:      # the square floods its rink here each winter
        ice = K.water(); r0 = 2.55
        ang = np.linspace(0, 2 * math.pi, 48, endpoint=False); e = lambda a, k, z: (math.cos(a) * r0 * k, math.sin(a) * 1.25 * k + .1, z)
        b.poly(ice, [e(a, 1, .03) for a in ang])
        for i in range(48): a0, a1 = ang[i], ang[(i + 1) % 48]; [b.poly(P.snow(), q, True) for q in ([e(a0, 1, .03), e(a1, 1, .03), e(a1, 1.05, .16), e(a0, 1.05, .16)], [e(a0, 1.05, .16), e(a1, 1.05, .16), e(a1, 1.14, 0), e(a0, 1.14, 0)])]
        y0 = 1.5
    else: y0 = .2
    b.box(gr, -W, W, y0, y0 + .5, 0, 2.5); b.box(cap, -W - .08, W + .08, y0 - .08, y0 + .58, 2.5, 2.62)
    if not K.WINTER:
        wt = K.cached("sheet", _sheet); b.box(wt, -W + .2, W - .2, y0 - .05, y0 - .01, .4, 2.46)
        for r, z in ((2.6, .42), (1.9, .62)):
            n = 40; ang = np.linspace(0, 2 * math.pi, n, endpoint=False); q = lambda a, k, zz: (math.cos(a) * (r + k), math.sin(a) * (r + k) * .42 - .1, zz)
            for i in range(n):
                a0, a1 = ang[i], ang[(i + 1) % n]; b.poly(gr, [q(a0, 0, 0), q(a1, 0, 0), q(a1, 0, z), q(a0, 0, z)], True); b.poly(cap, [q(a0, .04, z), q(a1, .04, z), q(a1, -.24, z), q(a0, -.24, z)]); b.poly(cap, [q(a0, .04, z - .08), q(a1, .04, z - .08), q(a1, .04, z), q(a0, .04, z)])
            b.poly(K.water("#3a7f93"), [q(a, -.24, z - .07) for a in ang])
        for x in np.linspace(-1.3, 1.3, 7): b.tube(K.cached("jet", _jet), (x, -.55, .55), (x + .02, -.5, 1.05 + .25 * math.cos(x * 2)), .03, .012, 7)
        if K.NIGHT:
            for x in (-1.2, 0, 1.2): light(b, "SPOT", (x, -.5, .5), 70, "#8fd8ff", .05, (155, 0, 0), 80)
    text(b, "WATERLOO PUBLIC SQUARE", 0, y0 - .06, 2.33 if K.WINTER else 2.33, .2, metal("#e9e6de", .3), "sans", W * 1.8, .02); b.flush()


def _sheet(n):
    s = K.Nodes(n); n1 = s.noise(3.2, 7, .7, stretch=(7, 7, .45)); col = s.ramp(n1, [(.38, "#5e8fa3"), (.55, "#a9cbd8"), (.68, "#f4fafc")])
    b = s.pbr(col, .12, s.bump(n1, .6, .05), spec=.8); return s.out(s.n("MixShader", _0=.35, _1=b, _2=s.n("BsdfTransparent").outputs[0]).outputs[0], snow=False)


def _jet(n):
    s = K.Nodes(n); return s.out(s.n("MixShader", _0=.45, _1=s.pbr((.85, .95, 1, 1), .1, spec=.8), _2=s.n("BsdfTransparent").outputs[0]).outputs[0], snow=False)


def shade_leaf(px, sy=544):
    b = at(px, sy); m = metal("#aeb4b8", .35); w = wood("#b07b48", .5); b.tube(m, (0, 0, 0), (0, 0, 3.2), .07, .05, 12); n = 34; L = 1.85
    q = lambda t, s: (t * L, s * .95 * (1 - abs(t) ** 2.0) , 3.35 + .42 * (1 - t * t) - .25 * abs(s) + t * .18)
    for i in range(n):
        t = -1 + 2 * (i + .5) / n; d = .021; b.poly(w, [q(t - d, -1), q(t + d, -1), q(t + d, 0), q(t - d, 0)]); b.poly(w, [q(t - d, 0), q(t + d, 0), q(t + d, 1), q(t - d, 1)]); a, c = q(t - d, -1), q(t + d, -1); b.poly(w, [(a[0], a[1], a[2] - .12), (c[0], c[1], c[2] - .12), c, a])
    for s in (-1, 0, 1):
        for i in range(16): t0, t1 = -1 + i / 8, -1 + (i + 1) / 8; b.tube(m, q(t0, s), q(t1, s), .03, n=6, caps=False)
    for t in (-.5, .5): b.tube(m, (0, 0, 2.6), q(t, 0), .025, n=6)
    b.flush()


def bookkiosk(px=9670, sy=549):
    b = at(px, sy); w = wood("#6f4b33", .5); n = paint("#2b3350", .4); b.box(w, -.95, .95, -.05, .75, 0, .5); b.box(w, -.95, -.88, -.05, .75, .5, 2.1); b.box(w, .88, .95, -.05, .75, .5, 2.1); b.box(w, -.95, .95, .7, .75, .5, 2.1); r = random.Random(4)
    for z in (.5, .98, 1.46):
        b.box(w, -.9, .9, .1, .72, z, z + .04); x = -.85
        while x < .82: bw = r.uniform(.03, .06); b.box(plain(r.choice(K.GOODS), .6), x, x + bw * .9, .25, .5, z + .04, z + .04 + r.uniform(.24, .37)); x += bw
    b.box(n, -1.1, 1.1, -.35, .8, 2.1, 2.55); text(b, "Chapter & Verse", 0, -.37, 2.33, .28, metal("#e3bf74", .3), "serif", 1.95, .015); b.along_x(shingle("#4b4248"), [(-.45, 2.55), (.9, 2.55), (.2, 2.95)], -1.18, 1.18)
    if K.NIGHT: light(b, "AREA", (0, .1, 2.08), 26, "#ffd9a0", 1)
    b.flush()


def busker(px=9850, sy=548):
    b = at(px, sy); w = wood("#a77a4c", .55, .14, 1); b.box(w, -1.25, 1.25, -.35, 1.0, 0, .3); b.box(plain("#2a2226", .8), -1.25, 1.25, -.37, -.35, 0, .28); cl = cloth("#4a2a5c")
    for x in (-1.15, 1.15): b.tube(metal("#1c1e21"), (x, .9, .3), (x, .9, 2.75), .035, n=8)
    for i in range(22):
        xa, xb = -1.15 + i * 2.3 / 22, -1.15 + (i + 1) * 2.3 / 22; o = .07 if i % 2 else 0; b.poly(cl, [(xa, .9 - o, .3), (xb, .9 - (.07 - o), .3), (xb, .9 - (.07 - o), 2.7), (xa, .9 - o, 2.7)], True)
    b.tube(metal("#1c1e21"), (-1.2, .9, 2.72), (1.2, .9, 2.72), .03, n=8); a = plain("#17181a", .7)
    for x in (-.95, .95): b.box(a, x - .22, x + .22, .3, .65, .3, 1.05); b.tube(plain("#2c2e31", .9), (x, .3, .62), (x, .28, .62), .16, n=16); b.tube(plain("#2c2e31", .9), (x, .3, .92), (x, .28, .92), .07, n=12)
    m = metal("#2a2c2f", .4); b.tube(m, (.12, .1, .3), (.12, .1, 1.62), .012, n=6); b.tube(m, (.12, .1, 1.62), (-.02, .0, 1.72), .012, n=6); b.ball(metal("#55585c", .5), (-.04, -.02, 1.73), .04, 8)
    br = metal("#dba63c", .2); p = [(-.42, .15, 1.45), (-.4, .12, 1.28), (-.42, .1, .8), (-.36, .08, .62), (-.24, .06, .58), (-.14, .04, .7), (-.1, .02, .92)]; rr = [.012, .02, .035, .05, .06, .075, .12]     # saxophone on its stand
    for i in range(len(p) - 1): b.tube(br, p[i], p[i + 1], rr[i], rr[i + 1], 12, caps=False)
    b.tube(m, (-.4, .2, .3), (-.42, .14, .8), .012, n=5); c = K.soil("#8a2f36", "#7a2830"); b.box(plain("#2a1c16", .6), .45, .95, -.3, -.05, .3, .42); b.box(plain("#7c2a34", .9), .48, .92, -.27, -.08, .42, .43); text(b, "TIPS", .7, -.305, .36, .1, paint("#f0dfb8"), "sans", .4, .002)
    if K.NIGHT: light(b, "SPOT", (0, -1.6, 3.4), 220, "#ffc7f0", .08, (38, 0, 0), 60); light(b, "POINT", (0, .5, 2.4), 40, "#ffb35c", .1)
    b.flush()


def bell(px=10010, sy=549):
    b = at(px, sy); br = metal("#8a5a34", .42); b.box(stone("#9b978e", (2, 1)), -.8, .8, -.5, .5, 0, .28)
    b.lathe(br, 0, 0, [(.62, .28), (.6, .34), (.5, 1.25), (.56, 1.27), (.56, 1.33), (.42, 1.35), (.36, 2.05), (.41, 2.07), (.41, 2.12), (.3, 2.14), (.22, 2.6), (.25, 2.62), (.2, 2.7), (0, 2.72)], 32); text(b, "BELL FOR KEPLER", 0, -.51, .14, .12, plain("#3b3a36", .8), "roman", 1.4, .004); b.flush()


def triad(px=10420, sy=550):
    b = at(px, sy); gr = stone("#a19d94", (2, 1)); b.box(gr, -.75, .75, -.45, .45, 0, .22); b.box(gr, -.55, .55, -.35, .35, .22, .95); text(b, "TRIAD · 1981", 0, -.36, .75, .14, metal("#c9a564", .3), "roman", .95, .006); b.box(plain("#f3efe6", .8), -.2, .24, -.365, -.355, .32, .62); text(b, "MISSING", .02, -.37, .53, .1, plain("#b8241c", .7), "sans", .38, .001)
    for x, h in ((-.66, .16), (-.5, .22), (.52, .2), (.66, .13), (-.3, .12)): b.tube(plain("#efe6d0", .5), (x, -.62, 0), (x, -.62, h), .045, n=10); b.ball(glow("#ffb347", 30 if K.NIGHT else 6), (x, -.62, h + .045), .022, 6, (1, 1, 1.8))
    if K.NIGHT: light(b, "POINT", (0, -.8, .35), 26, "#ffae55", .06)
    b.flush()


def station(px0=10180, px1=10860, sy=543):
    b = Batch(px0 / S, K.depth(sy)); W = (px1 - px0) / S; cn = stone("#aeaaa2", (1.5, .5), .8); b.box(cn, 0, W, -.5, .6, 0, .3); b.box(paint("#e2b52a", .7, .5), 0, W, .42, .6, .3, .305); m = metal("#3a4146", .4)
    for c in (W * .24, W * .76):
        for x in (c - 1.5, c + 1.5): b.box(m, x - .05, x + .05, 0, .1, .3, 2.9)
        b.along_x(m, [(-.75, 3.0), (.75, 2.86), (.75, 2.94), (-.75, 3.12)], c - 1.95, c + 1.95); b.box(wood("#a9764a", .5), c - .8, c + .8, -.1, .25, .72, .77); b.box(m, c - .7, c - .66, 0, .2, .3, .72); b.box(m, c + .66, c + .7, 0, .2, .3, .72)
        b.box(glow("#f1f6ff", 7 if K.NIGHT else 1.2), c - 1.5, c + 1.5, -.05, .05, 2.86, 2.88)
        if K.NIGHT: light(b, "AREA", (c, 0, 2.84), 85, "#eaf2ff", 2.4)
    c = W / 2; b.box(m, c - .05, c + .05, -.2, -.1, .3, 3.3); b.box(paint("#1f3f6b", .35, .1), c - 1.7, c + 1.7, -.26, -.12, 2.75, 3.4); text(b, "ION · WATERLOO PUBLIC SQUARE", c, -.28, 3.07, .26, paint("#ffffff", .4, 0), "sans", 3.15, .004); b.flush()
    r = Batch(px0 / S, 0); st = metal("#8f8a84", .35)
    for y in (K.depth(531) - .1, K.depth(531) + 1.0): r.box(st, -1, W + 1, y, y + .07, 0, .1)
    r.flush(); P.tram((px0 + px1) / 2 + 10, 527, 11.6)


def parkade(x0=10540, w=300):
    b = Batch(x0 / S, 9.0, 0, .85); W = w / S / .85; cn = stone("#b5b0a5", (2.4, 1.2), .85, .01, .9); dk = plain("#2a2b2d", .95); r = random.Random(3)
    for f in range(4):
        z = f * 2.35; b.box(cn, 0, W, 0, .25, z + 1.4 if f == 0 else z, z + .95 if f else 0) if f else None; b.box(cn, 0, W, 0, 3, z - .25, z) if f else None
        b.poly(dk, [(0, 4, z), (W, 4, z), (W, 4, z + 2.35), (0, 4, z + 2.35)]); [b.box(glow("#f3f0dc", 5 if K.NIGHT else 1.5), W * t, W * t + .8, 1.4, 1.5, z + 2.0, z + 2.04) for t in (.12, .45, .78)]
        for t in (.1, .42, .74):
            if r.random() < .7: b.box(paint(r.choice(["#7d8288", "#33465e", "#7c2a26", "#c9ccd0"]), .3), W * t, W * t + 1.5, .9, 2.2, z + .9, z + 1.42)
    for x in np.linspace(.2, W - .2, 5): b.box(cn, x - .2, x + .2, -.05, .3, 0, 9.9)
    b.box(cn, -.05, W + .05, -.08, .35, 9.3, 10.1); text(b, "UPTOWN PARKADE", W / 2, -.1, 9.7, .46, paint("#1f3f6b", .4), "sans", W * .7, .02); b.flush()


def gallery(x0=9960, w=260):
    b = Batch(x0 / S, 7.0, 0, .9); W = w / S / .9; cn = stone("#c2ab8a", (1, .5), .8); wd = wood("#7a5636", .5); b.box(cn, 0, .7, 0, .4, 0, 4.2); b.box(cn, W - .7, W, 0, .4, 0, 4.2); b.box(cn, 0, W, 0, .4, 4.2, 5.4); sash(b, .7, W - .7, .1, 4.2, .2, wd, cols=6, rows=4, meet=False, lit=True); b.box(wd, -.2, W + .2, -.5, .6, 5.4, 5.65); text(b, "CLAY & GLASS GALLERY", W / 2, -.02, 4.8, .34, plain("#4a3a28", .7), "sans", W * .8, .02); b.flush()


# ---------------------------------------------------------------- market
def kci(x0=10925, w=305):
    b = Batch(x0 / S, K.depth(522), 0, .9); W = w / S / .9; wm = brick("#a1543c", "#87422d", "#b7a48f"); st = stone("#cdbf9f", (.8, .35)); fr = paint("#e9e4d8", .45); g = 3.4; cx = W / 2; top = grid_block(b, 0, W, g, 2, 2.85, wm, fr, 5, 1.0, 1.75, st, 1.05, st, 2, 2, .55, st)
    hs = [(W * (i + .5) / 5 - .5, W * (i + .5) / 5 + .5, .9, 2.6) for i in (0, 1, 3, 4)]; dr = (cx - .9, cx + .9, 0, 2.7); wall(b, wm, 0, W, 0, g, hs + [dr], reveal=.2)
    for h in hs: sash(b, *h, .2, fr, cols=2, rows=2, sill=st); lintel(b, st, h[0], h[1], h[3])
    for x in (cx - 1.15, cx + 1.15): b.box(st, x - .24, x + .24, -.18, .02, 0, 3.0)
    b.box(st, cx - 1.5, cx + 1.5, -.28, .02, 3.0, 3.42); text(b, "787 KING ST W", cx, -.3, 3.2, .18, plain("#4a3f2e", .8), "roman", 2, .008)
    for s in (-1, 1): door(b, cx - .9 if s < 0 else cx, cx if s < 0 else cx + .9, 2.7, .2, paint("#1c2430", .4), transom=.5)
    K.shop_room(b, cx - .9, cx + .9, 2.9, .4, "#d9cba8", "#8c7a5c", 2.6, "books"); b.box(paint("#19191b", .5, .1), .05, W - .05, -.09, .02, top - .98, top - .18); text(b, "KCI", W * .16, -.11, top - .58, .58, paint("#e3b11f", .35, 0), "slab", 1.3); text(b, "KITCHENER-WATERLOO COLLEGIATE\n& VOCATIONAL SCHOOL", W * .62, -.1, top - .58, .2, paint("#f1ecdf", .4, 0), "sans", W * .64, .006)
    flag(b, W - .5, top - .1, 1.9, ("#c23b34", "#e8b53a", "#1c1c1e")); b.flush()


def stall(px, c1, c2, kind, title, sy=550, w=2.76):
    b = at(px, sy); wd = wood("#8a6239", .6, axis=2); lt = wood("#b98d59", .6, .12); r = random.Random(px); h = w / 2
    for x in (-h + .05, h - .05):
        for y in (-.55, .75): b.box(wd, x - .05, x + .05, y - .05, y + .05, 0, 2.5 if y > 0 else 2.2)
    aw = cloth(c1, c2, .27); b.poly(aw, [(-h - .15, -.95, 2.12), (h + .15, -.95, 2.12), (h + .15, .85, 2.75), (-h - .15, .85, 2.75)])
    n = 13
    for i in range(n): xa, xb = -h - .15 + (w + .3) * i / n, -h - .15 + (w + .3) * (i + 1) / n; b.poly(cloth(c1 if i % 2 else c2), [(xa, -.96, 2.12), (xa, -.96, 1.95), ((xa + xb) / 2, -.96, 1.86), (xb, -.96, 1.95), (xb, -.96, 2.12)][::-1])
    b.box(lt, -h, h, -.5, .1, 0, .72); b.box(lt, -h + .05, h - .05, .35, .75, 0, 1.0)
    pal = {"veg": [("#c4281e", .055), ("#4b8a34", .08), ("#d8a02a", .045), ("#8f2a5a", .05), ("#d96a1e", .05), ("#7fae3f", .07)], "bake": [("#b5743a", .1), ("#d9a860", .08), ("#8a5228", .09), ("#e8c98a", .07), ("#c98f4a", .09), ("#a8632c", .08)], "flora": [("#d8345f", .06), ("#f0b92e", .06), ("#8e5fc0", .055), ("#f3f0e8", .06), ("#e8793a", .06), ("#5a2f86", .05)]}[kind]
    for row, (y0, z) in enumerate(((-.48, .74), (.32, 1.02))):
        for i in range(6):
            x0 = -h + .06 + i * (w - .1) / 6; x1 = x0 + (w - .1) / 6 - .05; col, rad = pal[(i + row * 2) % 6]; t = .1; b.poly(wd, [(x0, y0, z), (x1, y0, z), (x1, y0, z + .12), (x0, y0, z + .12)]); [b.box(wd, a, a + .02, y0, y0 + .42, z, z + .16) for a in (x0, x1 - .02)]
            for q in range(26 if rad < .07 else 14):
                px_, py_ = r.uniform(x0 + rad, x1 - rad), r.uniform(y0 + rad, y0 + .4); sq = (1.5, .8, .7) if kind == "bake" else (1, 1, .92); b.ball(plain(K.shade(col, r.uniform(.8, 1.15)), .35 if kind != "bake" else .7), (px_, py_, z + .08 + (py_ - y0) * .25 + r.uniform(0, .05)), rad * r.uniform(.8, 1.1), 8, sq)
    if kind == "flora": b.flush(); P.flowers_at(b, (-h + .1, h - .1, .3, .7, 1.1), ("#d8345f", "#f0b92e", "#8e5fc0", "#ffffff"), 420, px, .4)
    b.box(paint("#f4efe2", .6), -.75, .75, -1.0, -.97, 2.0, 2.34); b.box(paint(c1, .5), -.78, .78, -.975, -.965, 1.97, 2.37); text(b, title, 0, -1.01, 2.17, .24, paint(c1, .5, 0), "slab", 1.35, .004)
    if K.NIGHT: light(b, "AREA", (0, -.1, 2.05), 60, "#ffd296", 2)
    b.flush()


def arch_sign(px, name, w=6.6, sy=546, h=3.9):
    b = at(px, sy); wd = wood("#6e4a2d", .6, axis=2); bg = paint("#f3ecda", .6, .3)
    for x in (-w / 2, w / 2): b.box(wd, x - .11, x + .11, -.11, .11, 0, h + .1); b.box(stone("#a59b8c"), x - .2, x + .2, -.2, .2, 0, .35)
    b.box(bg, -w / 2 + .11, w / 2 - .11, -.07, .07, h - .78, h - .04); b.box(wd, -w / 2 - .2, w / 2 + .2, -.1, .1, h - .04, h + .1); b.box(wd, -w / 2, w / 2, -.09, .09, h - .88, h - .78); text(b, name, 0, -.09, h - .41, .5, paint("#8f3f1c", .5, 0), "slab", w * .88, .02)
    if K.NIGHT: [light(b, "SPOT", (x, -1.0, h + .5), 110, "#ffe0b0", .06, (48, 0, 0), 110) for x in (-w / 4, w / 4)]
    b.flush()


def hill(px=11850, sy=546):
    b = at(px, sy + 0); n, m = 44, 14; W, H = 2.6, 1.75; g = P.snow() if K.WINTER else K.soil("#6b8f3a", "#8aa650")
    f = lambda u, v: (u * W, .2 + v * 1.6, H * max(0, math.cos(u * math.pi / 2)) ** 1.3 * max(0, math.cos((v - .15) * math.pi / 2.4)) ** 1.2)
    us = np.linspace(-1, 1, n + 1); vs = np.linspace(-1, 1, m + 1)
    for i in range(n):
        for j in range(m): b.poly(g, [f(us[i], vs[j]), f(us[i + 1], vs[j]), f(us[i + 1], vs[j + 1]), f(us[i], vs[j + 1])], True)
    if K.WINTER: w = wood("#b0432e", .4); p = f(-.25, -.3); [b.box(w, p[0] - .55, p[0] + .55, p[1] - .22 + q, p[1] - .12 + q, p[2] + .12, p[2] + .15) for q in (0, .16, .32)]
    else:
        rng = np.random.default_rng(8); u, v = rng.uniform(-1, 1, 26000), rng.uniform(-1, 1, 26000); p = np.array([f(a, c) for a, c in zip(u, v)]) + (b.x, b.y, 0); a = rng.uniform(0, 6.28, len(p)); s = np.stack([np.cos(a), np.sin(a), 0 * a], 1) * .009; t = p + np.stack([rng.normal(scale=.03, size=len(p)), rng.normal(scale=.03, size=len(p)), rng.uniform(.04, .11, len(p))], 1); P.put(P.mesh_from(np.stack([p - s, p + s, t], 1).reshape(-1, 3), np.arange(len(p) * 3).reshape(-1, 3), [K.leaf("#6d9a3c")]))
    b.flush()


def garden(px=12010, sy=551):
    for i, d in enumerate((-62, 62)):
        b = at(px + d, sy); w = wood("#8d6540", .7, .15); b.box(w, -1.1, 1.1, -.35, .45, 0, .5); b.box(K.soil("#3b2c20", "#4a3828"), -1.04, 1.04, -.29, .39, .5, .52); b.flush()
        if not K.WINTER:
            P.flowers_at(b, (-1.0, 1.0, -.25, .35, .52), ("#c4281e",) if i else ("#f0b92e", "#e8793a"), 620, 11 + i, .4); g = at(px + d, sy); [g.tube(wood("#b08a5a", .7, axis=2), (x, .1, .5), (x, .1, 1.35), .014, n=5) for x in np.linspace(-.9, .9, 6)]; g.flush()
    P.signpost(px, ["COMMUNITY", "GARDEN"], sy - 6, 1.5, .62, 1.55, "#24583d", posts="#6e4a2d")


# ---------------------------------------------------------------- Waterloo Park
def lake(px0=12420, px1=13080):
    b = Batch(); x0, x1 = px0 / S, px1 / S; ya, yb = K.depth(533), K.depth(470); n = 60; cx, cy = (x0 + x1) / 2, (ya + yb) / 2; rng = np.random.default_rng(5); w = [1 + .06 * math.sin(3 * a + 1) + .05 * math.sin(5 * a) for a in np.linspace(0, 2 * math.pi, n, endpoint=False)]
    e = lambda i, k, z: (cx + math.cos(2 * math.pi * i / n) * (x1 - x0) / 2 * w[i % n] * k, cy + math.sin(2 * math.pi * i / n) * (yb - ya) / 2 * w[i % n] * k, z); b.poly(K.water("#1f4148"), [e(i, 1.0, .03) for i in range(n)]); bk = K.soil("#6b5a3e", "#7d7048")
    for i in range(n): b.poly(bk, [e(i, .985, .02), e(i + 1, .985, .02), e(i + 1, 1.05, .09), e(i, 1.05, .09)], True); b.poly(bk, [e(i, 1.05, .09), e(i + 1, 1.05, .09), e(i + 1, 1.1, 0), e(i, 1.1, 0)], True)
    b.flush(); r = random.Random(9)
    for i in range(0, n):       # reeds round the shore
        if r.random() < .5 or 34 < i < 56 and r.random() < .5:
            p = e(i, 1.0, .0); q = Batch(p[0], p[1])
            for _ in range(16): a, c = r.uniform(-.28, .28), r.uniform(-.12, .12); h = r.uniform(.35, .85); q.tube(K.leaf("#6c8a3d") if not K.WINTER else plain("#9a8458", .9), (a, c, 0), (a + r.uniform(-.1, .1), c, h), .009, .002, 4, False)
            for _ in range(2): a = r.uniform(-.2, .2); q.tube(plain("#4a2f1c", .9), (a, 0, .78), (a, 0, .95), .02, n=6); q.tube(plain("#7b7a45", .8), (a, 0, 0), (a, 0, .78), .006, n=4)
            q.flush()
    for i in range(18): p = e(r.randrange(n), 1.06, .04); q = Batch(); q.ball(stone("#8d8880", (5, 5)), p, r.uniform(.07, .2), 8, (1.3, 1, .7)); q.flush()


def boardwalk(px0=12470, px1=13010, sy=541):
    b = Batch(px0 / S, K.depth(sy)); W = (px1 - px0) / S; w = wood("#9d7b55", .7, .14, 1); b.box(w, 0, W, -.35, .45, .16, .22); b.box(wood("#7a5c3e", .7), 0, W, -.37, -.33, .05, .2); p = wood("#7a5c3e", .7, axis=2)
    for x in np.arange(.1, W, 1.35): b.box(p, x - .05, x + .05, .36, .46, 0, 1.1)
    for z in (.62, 1.02): b.box(p, 0, W, .38, .44, z, z + .08)
    b.flush(); d = at(px0 + 90, sy - 9); d.box(wood("#a98459", .7, .14, 0), -.7, .7, -.5, 2.6, .14, .2)
    for x in (-.62, .62):
        for y in (-.3, 1.0, 2.4): d.tube(p, (x, y, -.1), (x, y, .52), .06, n=8)
    d.tube(wood("#5f4a34", .5), (.35, .3, .2), (1.05, 1.0, 1.35), .016, .006, 6); d.box(plain("#3f5a6b", .5), -.45, -.12, .2, .45, .2, .42); d.flush()


def meta(px, sy, balls, mat, flip=False, k=1.0, res=.035):
    """an animal built from metaballs"""
    mb = bpy.data.metaballs.new("a"); mb.resolution = res; mb.render_resolution = res; mb.threshold = .4; mb.materials.append(mat)
    for (x, y, z), r, sq in balls: e = mb.elements.new(type="ELLIPSOID"); e.co = (-x if flip else x, y, z); e.radius = 1.0; e.size_x, e.size_y, e.size_z = [r * q for q in sq]; e.stiffness = 4
    o = bpy.data.objects.new("animal%d" % (px * 7 + sy), mb); o.location = (px / S, K.depth(sy), 0); o.scale = (k,) * 3; bpy.context.scene.collection.objects.link(o); return o


def cow(px, sy=548, flip=False):
    def hide(n):
        s = K.Nodes(n); v = s.n("TexCoord").outputs["Object"]; f = s.math("GREATER_THAN", s.noise(1.5, 2, .4, vec=v), .53); return s.out(s.pbr(s.mix(f, K.lin("#e9e4da"), K.lin("#2a2320")), .75, s.bump(s.noise(60, 2), .2, .01)), snow=False)
    B = [((0, 0, 1.0), .62, (1.5, .62, .68)), ((-.55, 0, 1.03), .5, (1, .62, .8)), ((.62, 0, 1.08), .48, (1, .6, .8)), ((.95, 0, 1.28), .3, (1, .6, .9)), ((1.2, -.02, 1.36), .24, (1, .75, .8)), ((1.38, -.04, 1.24), .17, (1.1, .85, .8))]
    for x in (-.68, .62):
        for y in (-.2, .2): B += [((x + (.05 if y > 0 else 0), y, .62), .19, (.8, .8, 2.0)), ((x + (.05 if y > 0 else 0), y, .22), .13, (.75, .75, 2.4))]
    meta(px, sy, B, K.cached("cow", hide), flip); f = -1 if flip else 1; b = at(px, sy); k = plain("#1c1816", .6)
    for y in (-.2, .16): b.ball(k, (1.14 * f, y, 1.5), .07, 8, (.8, 1.6, .5))
    b.ball(plain("#0d0c0b", .1, .9), (1.24 * f, -.2, 1.41), .026, 8); b.ball(plain("#c79a8c", .6), (1.5 * f, -.06, 1.2), .085, 8, (.7, 1.2, .8)); b.tube(plain("#d8d0c2", .8), (-.98 * f, 0, 1.25), (-1.03 * f, -.05, .6), .018, .012, 5); b.ball(k, (-1.03 * f, -.05, .52), .05, 8, (1, 1, 1.8)); b.flush()


def hen(px, sy=557, c="#a5562a", flip=False):
    m = plain(c, .85); meta(px, sy, [((0, 0, .24), .15, (1.3, .85, .95)), ((-.14, 0, .33), .1, (1, .6, 1.3)), ((.13, 0, .36), .075, (.9, .8, 1.4)), ((.16, 0, .46), .06, (1, .85, 1))], m, flip, res=.02); f = -1 if flip else 1; b = at(px, sy); y = plain("#d99a2b", .5); r = plain("#c02a22", .5); b.tube(y, (.2 * f, -.0, .455), (.255 * f, 0, .44), .014, .002, 5); b.ball(r, (.16 * f, 0, .525), .03, 6, (1.3, .4, .9)); b.ball(plain("#0d0c0b", .2), (.18 * f, -.045, .47), .008, 6); [b.tube(y, (.02 * f, q, .14), (.02 * f, q, 0), .008, n=4) for q in (-.04, .04)]; b.flush()


def duck(px, sy, drake=True, flip=False):
    m = plain("#8c7c66" if not drake else "#b9b2a4", .7); f = -1 if flip else 1; meta(px, sy, [((0, 0, .1), .15, (1.6, .8, .75)), ((-.2, 0, .15), .08, (1.3, .6, .6)), ((.17, 0, .2), .055, (.9, .9, 1.7))], m, flip, res=.02); b = at(px, sy); b.ball(plain("#1f5a3c" if drake else "#7a6348", .3, .7), (.2 * f, 0, .33), .062, 10, (1.15, .85, .95)); b.tube(plain("#e8dfd0" if drake else "#8c7c66", .6), (.17 * f, 0, .235), (.18 * f, 0, .26), .05, .045, 10); b.ball(plain("#d9a32c", .4), (.285 * f, 0, .315), .035, 8, (1.4, .8, .45)); b.ball(plain("#0a0a0a", .1), (.225 * f, -.047, .345), .008, 6); b.flush()


def mill(x0=13305, w=270):
    b = Batch(x0 / S, K.depth(522)); W = w / S; fs = stone("#9c9484", (.42, .26), .9, .02, .6); cb = siding("#cdbf9f", .17); tr = wood("#6e5138", .7, axis=2); fr = paint("#efe7d3", .5); sk = shingle("#75614c", .22, .17); g = 1.5; zt = 5.7; cx = W / 2
    dr = (cx - .55, cx + .55, 0, 2.2); lo = [(.6, 1.35, .5, 1.3), (W - 1.35, W - .6, .5, 1.3)]; wall(b, fs, 0, W, 0, g, [dr, *lo], reveal=.3)
    for h in lo: sash(b, *h, .3, fr, cols=2, rows=1)
    hs = [dr] + [(c - .38, c + .38, z, z + 1.05) for z in (2.35, 4.15) for c in (1.0, cx, W - 1.0) if not (z < 3 and c == cx)]; wall(b, cb, 0, W, g, zt, hs, reveal=.14, rev=tr)
    for h in hs[1:]: sash(b, *h, .14, fr, cols=3, rows=2, sill=tr); [b.box(tr, a, c, -.04, .02, h[2] - .07, h[3] + .07) for a, c in ((h[0] - .1, h[0]), (h[1], h[1] + .1))]; b.box(tr, h[0] - .13, h[1] + .13, -.05, .02, h[3], h[3] + .13)
    b.along_y(cb, [(0, zt), (W, zt), (cx, zt + 2.0)], 0, .2); gable_roof(b, sk, 0, W, zt, 2.0, -.4, 2.6, .4, .16, tr); [b.box(tr, x - .09, x + .09, -.05, .04, g, zt) for x in (.02, W - .02)]; b.box(tr, 0, W, -.06, .02, g - .08, g + .1); b.box(plain("#241d18", .9), cx - .4, cx + .4, -.02, 0, zt + .25, zt + 1.15); b.box(tr, cx - .05, cx + .05, -.9, .3, zt + 1.35, zt + 1.5); b.tube(metal("#5a4a38"), (cx, -.8, zt + 1.35), (cx, -.8, zt + .9), .012, n=4)
    b.box(wood("#6b4a30", .6, .16, 2), cx - .5, cx + .5, .1, .18, 0, 2.15); b.box(tr, cx - .68, cx + .68, -.07, .1, 2.18, 2.36); b.box(paint("#f0e7d0", .6), cx - 1.75, cx + 1.75, -.09, -.03, 3.4, 3.88); b.box(tr, cx - 1.8, cx + 1.8, -.07, -.02, 3.35, 3.93); text(b, "Abraham Erb Grist Mill", cx, -.1, 3.66, .3, plain("#4a3320", .7), "serif", 3.2, .006); text(b, "EST. 1816", cx, -.1, 3.47, .11, plain("#4a3320", .7), "sans", 2, .003); b.flush()
    # overshot wheel beside the mill
    q = at(x0 + w + 62, 541); wd = wood("#6a4e36", .75, axis=0); R_ = 1.25; c = (0, 0, 1.32); n = 20
    for y in (-.32, .32):
        for i in range(n):
            a0, a1 = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n
            for r0, r1 in ((R_ - .2, R_),): q.poly(wd, [(r0 * math.cos(a0), y, 1.32 + r0 * math.sin(a0)), (r1 * math.cos(a0), y, 1.32 + r1 * math.sin(a0)), (r1 * math.cos(a1), y, 1.32 + r1 * math.sin(a1)), (r0 * math.cos(a1), y, 1.32 + r0 * math.sin(a1))])
        for i in range(8): a = math.pi * i / 4; q.tube(wd, (0, y, 1.32), ((R_ - .12) * math.cos(a), y, 1.32 + (R_ - .12) * math.sin(a)), .045, n=5)
    for i in range(n): a = 2 * math.pi * i / n; q.poly(wd, [((R_ - .28) * math.cos(a), -.32, 1.32 + (R_ - .28) * math.sin(a)), ((R_ - .28) * math.cos(a), .32, 1.32 + (R_ - .28) * math.sin(a)), (R_ * math.cos(a + .16), .32, 1.32 + R_ * math.sin(a + .16)), (R_ * math.cos(a + .16), -.32, 1.32 + R_ * math.sin(a + .16))])
    q.tube(metal("#3a332c", .5), (0, -.5, 1.32), (0, .6, 1.32), .09, n=12); q.box(wd, -1.5, -.05, -.25, .25, 2.7, 2.78); [q.box(wd, -1.5, -.05, y, y + .05, 2.78, 2.98) for y in (-.27, .22)]
    if not K.WINTER: s = K.cached("sheet", _sheet); q.poly(s, [(-.06, -.24, 2.8), (.5, -.24, 2.35), (.5, .22, 2.35), (-.06, .22, 2.8)]); q.poly(s, [(.5, -.24, 2.35), (1.2, -.24, .4), (1.2, .22, .4), (.5, .22, 2.35)])
    q.box(fs, -1.5, 1.6, .55, .75, 0, .5); q.poly(K.water("#2a4a4c"), [(-1.6, -.6, .03), (1.8, -.6, .03), (1.8, .55, .03), (-1.6, .55, .03)]); [q.ball(stone("#8d8880", (5, 5)), (x, -.62 + .06 * math.sin(x * 9), .03), .13, 8, (1.4, 1, .7)) for x in np.arange(-1.6, 1.8, .27)]; q.flush()


def barn(x0=13850, w=280):
    b = Batch(x0 / S, K.depth(520)); W = w / S; rd = wood("#8f2f26", .8, .24, 2); wh = paint("#efeadd", .6, .5); cx = W / 2; zt = 3.5; b.box(stone("#99907f", (.5, .28), .9, .02), 0, W, -.06, .1, 0, .45)
    pr = [(0, .45), (W, .45), (W, zt), (W * .84, zt + 1.6), (cx, zt + 2.45), (W * .16, zt + 1.6), (0, zt)]; b.along_y(rd, pr, 0, 2.0); sk = seam("#6d6f70", .5); ol = [(-.3, zt - .35), (W * .16, zt + 1.68), (cx, zt + 2.55), (W * .84, zt + 1.68), (W + .3, zt - .35)]
    for (xa, za), (xb, zb) in zip(ol, ol[1:]): b.along_y(sk, [(xa, za), (xb, zb), (xb, zb + .12), (xa, za + .12)], -.4, 2.2); b.along_y(wh, [(xa, za - .1), (xb, zb - .1), (xb, zb + .02), (xa, za + .02)], -.43, -.38)
    d = 1.05; b.box(wood("#7f281f", .8, .2, 2), cx - d, cx + d, -.09, 0, .1, 2.65)
    for a, c in ((cx - d, cx), (cx, cx + d)):
        for t in ((a, a + .12, .1, 2.65), (c - .12, c, .1, 2.65), (a, c, .1, .24), (a, c, 2.5, 2.65)): b.box(wh, t[0], t[1], -.13, -.08, t[2], t[3])
        for s in (0, 1): L = [(a + .06, .16), (c - .06, 2.58)] if s else [(a + .06, 2.58), (c - .06, .16)]; (x0_, z0_), (x1_, z1_) = L; b.poly(wh, [(x0_, -.12, z0_ - .07), (x1_, -.12, z1_ - .07), (x1_, -.12, z1_ + .07), (x0_, -.12, z0_ + .07)])
    b.box(metal("#33302c"), cx - d - .7, cx + d + .7, -.14, -.08, 2.72, 2.8); b.box(wh, cx - .62, cx + .62, -.06, 0, 3.75, 4.95); b.box(plain("#1c1613", .9), cx - .5, cx + .5, -.07, -.05, 3.85, 4.85); b.box(K.cloth("#c9a85a"), cx - .46, cx + .46, -.075, -.06, 3.85, 4.2)
    for c in (.75, W - .75): sash(b, c - .32, c + .32, 1.3, 2.05, .0, wh, cols=2, rows=2); b.box(wh, c - .42, c + .42, -.06, .01, 2.05, 2.15); b.box(wh, c - .42, c + .42, -.08, .01, 1.2, 1.3)
    b.box(paint("#f0e9d8", .6), cx - 1.25, cx + 1.25, -.1, -.05, 2.98, 3.48); text(b, "EBY FARMSTEAD", cx, -.115, 3.23, .3, plain("#7a2a20", .7), "slab", 2.25, .006); b.flush(); K.goose
    if K.NIGHT: light(b, "SPOT", (cx, -1.4, 4.4), 130, "#ffd59a", .06, (28, 0, 0), 130)


def split_rail(px0, px1, sy=548):
    b = Batch(px0 / S, K.depth(sy)); W = (px1 - px0) / S; w = wood("#8c7a64", .85)
    for x in np.arange(0, W + .01, 1.8): b.box(wood("#7d6b56", .85, axis=2), x - .06, x + .06, -.06, .06, 0, 1.05)
    for z in (.35, .68, .97): b.tube(w, (0, 0, z), (W, 0, z + .02), .04, n=6)
    b.flush()


def hay(px, sy=553):
    b = at(px, sy); h = K.cached("hay", lambda n: (lambda s: s.out(s.pbr(s.ramp(s.noise(24, 5, .7, stretch=(.3, 1, 1.6)), [(.3, "#7d602a"), (.7, "#d9b765")]), .95, s.bump(s.noise(30, 4), .9, .03)), lo=.4))(K.Nodes(n)))
    for x, z in ((-.5, 0), (.5, 0), (0, .48)): b.box(h, x - .47, x + .47, -.25, .25, z, z + .46)
    b.flush()


def schoolhouse(x0=14240, w=200):
    b = Batch(x0 / S, K.depth(526)); W = w / S; lg = wood("#86663f", .85, 0, 0); lm = plaster("#cfc6b2", .5); zt = 2.55; n = 9; h = zt / n; cx = W / 2; op = [(cx - .45, cx + .45, 0, 1.98), (.45, 1.1, .95, 1.75), (W - 1.1, W - .45, .95, 1.75)]
    b.box(lm, 0, W, .03, .2, 0, zt)
    for i in range(n):
        z = i * h; xs = [(-.12 if i % 2 else 0, W + (.12 if i % 2 else 0))]
        for o in op:
            if o[2] < z + h * .6 and o[3] > z + h * .4: xs = [s for a, c in xs for s in ((a, min(c, o[0])), (max(a, o[1]), c)) if s[1] - s[0] > .02]
        for a, c in xs: b.box(lg, a, c, -.07 + .012 * math.sin(i * 5), .06, z + .02, z + h - .035)
    b.along_y(wood("#7b5d3b", .85, .2, 2), [(0, zt), (W, zt), (cx, zt + 1.55)], 0, .2); gable_roof(b, shingle("#6b5a48", .2, .16), 0, W, zt, 1.55, -.45, 2.4, .35, .14, wood("#6e5236", .8)); fr = paint("#e9e0cc", .5); [sash(b, *o, .05, fr, cols=3, rows=2, t=.04) for o in op[1:]]
    b.box(wood("#5b3d26", .7, .18, 2), op[0][0], op[0][1], .0, .06, 0, 1.98); b.box(wood("#6e5236", .8), op[0][0] - .08, op[0][1] + .08, -.09, .02, 1.98, 2.1); b.box(paint("#efe6cf", .6), cx - .62, cx + .62, -.05, 0, zt + .3, zt + .66); text(b, "EST. 1820", cx, -.06, zt + .48, .22, plain("#4a3320", .7), "serif", 1.05, .004)
    b.box(stone("#8f8676", (.3, .3)), W - .75, W - .3, .7, 1.1, zt + .4, zt + 1.9)
    for x in (.55, W - .7): b.tube(stone("#9a978f", (4, 4)), (x, -.55, .28), (x, -.43, .3), .3, n=24); b.tube(plain("#4a4844", .9), (x, -.56, .28), (x, -.55, .28), .06, n=10)
    b.flush(); P.signpost(x0 - 62, ["1820 LOG", "SCHOOLHOUSE"], 551, 1.35, .62, 1.25, "#1d3557", "#f0d48a", "serif", "#6e4a2d")


def picnic(px=13720, sy=554):
    b = at(px, sy); w = wood("#96724b", .7)
    for i in range(5): b.box(w, -.95, .95, -.36 + i * .15, -.23 + i * .15, .72, .765)
    for y in (-.75, .62): [b.box(w, -.95, .95, y + q, y + q + .13, .42, .46) for q in (0, .15)]
    for x in (-.65, .65): b.box(w, x - .045, x + .045, -.75, .9, .34, .42); b.tube(w, (x, -.7, 0), (x, -.15, .72), .045, n=4); b.tube(w, (x, .82, 0), (x, .27, .72), .045, n=4)
    b.flush()


def splash(px=12230, sy=553):
    b = at(px, sy); n = 40; ang = np.linspace(0, 2 * math.pi, n, endpoint=False); e = lambda r, a, z: (r * math.cos(a), r * math.sin(a) * .62, z)
    for r, c, z in ((1.75, "#b7b0a2", .02), (1.45, "#3f8fb0", .024), (.95, "#d9c37a", .028), (.5, "#3f8fb0", .032)): b.poly(K.pavers(c, (.6, .6), .5, .004, .05), [e(r, a, z) for a in ang])
    for x, c, h in ((-1.05, "#c8452f", 1.9), (1.05, "#2e8f7d", 1.6)):
        m = paint(c, .3, .1); pts = [(x, 0)] + [(x, z) for z in (h * .4, h * .8)] + [(x - math.copysign(.35 * (1 - math.cos(t)), x), h * .8 + .35 * math.sin(t)) for t in np.linspace(.2, 2.4, 9)]; [b.tube(m, (p[0], 0, p[1]), (q[0], 0, q[1]), .06, n=10) for p, q in zip(pts, pts[1:])]
    b.flush()


def dogpark(px=13160, sy=548):
    b = at(px, sy); g = wood("#e9e3d4", .7, axis=2)
    for x in np.arange(-1.7, 1.71, .24): b.along_y(g, [(x - .045, 0), (x + .045, 0), (x + .045, .82), (x, .9), (x - .045, .82)], -.02, .02)
    for z in (.25, .65): b.box(g, -1.75, 1.75, .02, .05, z, z + .08)
    b.flush(); P.signpost(px, ["PAWS & REFLECT"], sy - 5, 1.9, .5, 1.6, "#2f6b45", posts="#6e4a2d", sub="DOG PARK")


# ---------------------------------------------------------------- Laurel Trail
def factory(x0=14650, w=240):
    b = Batch(x0 / S, K.depth(524)); W = w / S; wm = brick("#b07a4e", "#96633c", "#bfae95", .24, .08, .7); st = stone("#c4b79c"); cx = W / 2; zt = 4.3; fr = metal("#2f3a3c", .5); b.box(wm, 0, W, 0, .2, 0, .02)
    dr = (cx - .55, cx + .55, 0, 2.35, .3); hs = [(c - .5, c + .5, .9, 2.4, .2) for c in (.85, W - .85)]; wall(b, wm, 0, W, 0, zt, [dr, *hs], reveal=.24); [(sash(b, *h[:4], .24, fr, h[4], 4, 4, sill=st, t=.035, meet=False), lintel(b, st, h[0], h[1], h[3], h[4], "arch")) for h in hs]; door(b, cx - .55, cx + .55, 2.35, .24, paint("#3b2a20", .4), transom=.5, glassy=False, panels=True); lintel(b, st, dr[0], dr[1], dr[3], dr[4], "arch")
    b.along_y(wm, [(0, zt), (W, zt), (cx, zt + 1.35)], 0, .25); gable_roof(b, shingle("#5a4c48"), 0, W, zt, 1.35, -.25, 1.8, .25, .13, st); b.box(paint("#efe6cf", .6), cx - 1.7, cx + 1.7, -.06, 0, 3.86, 4.36); text(b, "BUTTON FACTORY ARTS", cx, -.075, 4.11, .3, plain("#5a3a22", .7), "slab", 3.1, .008)
    cs = ["#c23a4e", "#e0a733", "#2f9a7c", "#3f8fc0", "#7d56b0", "#d9683a", "#e8dfc8"]
    for i, (x, z, r) in enumerate(((.55, 3.15, .3), (1.25, 3.35, .24), (1.95, 3.05, .27), (W - 1.95, 3.1, .25), (W - 1.2, 3.4, .28), (W - .5, 3.12, .3), (cx, zt + .62, .33))):
        m = paint(cs[i], .35, .15); b.tube(m, (x, -.07, z), (x, 0, z), r, n=28); b.tube(m, (x, -.095, z), (x, -.07, z), r * .98, r, 28, False); b.tube(paint(K.shade(cs[i], .8), .4), (x, -.08, z), (x, -.071, z), r * .74, n=24); [b.tube(plain("#1c1714", .9), (x + dx * r * .22, -.086, z + dz * r * .22), (x + dx * r * .22, -.079, z + dz * r * .22), r * .1, n=10) for dx in (-1, 1) for dz in (-1, 1)]
    K.shell(b, wm, 0, W, zt - .3); b.flush()


def muralwall(x0=15050, w=270):
    b = Batch(x0 / S, K.depth(536)); W = w / S; b.box(plaster("#e2d9c6", .35), 0, W, 0, .35, 0, 4.0); mp = K.cached("mural", _mural); q = [(.12, -.012, .42), (W - .12, -.012, .42), (W - .12, -.012, 3.88), (.12, -.012, 3.88)]; me = P.mesh_from([(x + b.x, y + b.y, z) for x, y, z in q], [(0, 1, 2, 3)], [mp]); uv = me.uv_layers.new(); [setattr(uv.data[i], "uv", c) for i, c in enumerate(((0, 0), (1, 0), (1, 1), (0, 1)))]; P.put(me); b.box(stone("#a89f8f", (.6, .3)), -.05, W + .05, -.06, .41, 0, .3); b.box(stone("#b9b0a0", (.9, .3)), -.08, W + .08, -.08, .43, 4.0, 4.16)
    if K.NIGHT: [light(b, "SPOT", (x, -1.4, 4.9), 170, "#ffe2b8", .06, (32, 0, 0), 95) for x in (W * .25, W * .75)]
    b.flush()


def _mural(name):
    """mural.jpg (drawn in mural.svg), painted on rough plaster and a little worn"""
    import os
    s = K.Nodes(name); im = bpy.data.images.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), "mural.jpg")); t = s.n("TexImage", Vector=s.n("UVMap").outputs[0]); t.image = im
    col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", s.noise(2.4, 8, .7), .5), 1.3, True), t.outputs[0], K.lin("#d9cfba")); return s.out(s.pbr(col, .85, s.bump(s.noise(38, 4), .3, .008), spec=.2))


def creek(px0, px1, sy=616):
    b = Batch(); n = 90; x0, x1 = px0 / S, px1 / S; f = lambda t: K.depth(sy + 9 * math.sin(t * 9) + 4 * math.sin(t * 23)); wd = lambda t: .42 + .12 * math.sin(t * 17)
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n; xa, xb = x0 + (x1 - x0) * t0, x0 + (x1 - x0) * t1; b.poly(K.water("#2a4a4c"), [(xa, f(t0) - wd(t0), .02), (xb, f(t1) - wd(t1), .02), (xb, f(t1) + wd(t1), .02), (xa, f(t0) + wd(t0), .02)], True); m = K.soil("#6b5a3e", "#7d7048")
        for s in (-1, 1): b.poly(m, [(xa, f(t0) + s * wd(t0), .02), (xb, f(t1) + s * wd(t1), .02), (xb, f(t1) + s * (wd(t1) + .13), .05), (xa, f(t0) + s * (wd(t0) + .13), .05)][::s], True)
    r = random.Random(3)
    for i in range(int((px1 - px0) / 16)): t = r.random(); s = r.choice((-1, 1)); b.ball(stone("#8d8880", (5, 5)), (x0 + (x1 - x0) * t, f(t) + s * (wd(t) + .06), .03), r.uniform(.05, .15), 8, (1.4, 1, .7))
    b.flush()


# ---------------------------------------------------------------- winter visitors
def snowman(px, sy=554):
    b = at(px, sy); s = P.snow(); b.ball(s, (0, 0, .36), .42, 20, (1, 1, .9)); b.ball(s, (0, 0, .92), .3, 18); b.ball(s, (0, 0, 1.34), .21, 16); k = plain("#17181a", .5); [b.ball(k, (x, -.19, 1.4), .025, 6) for x in (-.07, .07)]; [b.ball(k, (0, -.29, z), .025, 6) for z in (.84, .96)]; b.tube(plain("#dd7a22", .6), (0, -.19, 1.34), (.05, -.42, 1.32), .03, .005, 8); [b.tube(K.cached("bark", P._bark), (x * .25, 0, .98), (x * .72, -.05, 1.2), .015, .008, 5) for x in (-1, 1)]; c = cloth("#b3202c"); b.tube(c, (0, 0, 1.12), (0, 0, 1.2), .2, .19, 16); b.box(c, .06, .16, -.24, -.2, .82, 1.16); b.lathe(k, 0, 0, [(.26, 1.5), (.26, 1.53), (.17, 1.53), (.16, 1.78), (0, 1.78)], 16); b.flush()


def hut(px, name, c="#2f6f8f", sy=551, w=1.7):
    b = at(px, sy); wd = wood("#8d6540", .7, .16, 0); h = w / 2; b.box(wd, -h, h, -.1, .9, 0, 1.0); [b.box(wd, x - .06, x + .06, -.1, .9, 1.0, 2.1) for x in (-h + .06, h - .06)]; b.box(wd, -h, h, .8, .9, 1.0, 2.1); b.box(paint("#e9dfc8", .5), -h - .06, h + .06, -.28, .1, 1.0, 1.06); gable_roof(b, shingle("#6b5a48"), -h, h, 2.1, .7, -.45, 1.1, .18, .1, paint(c, .4)); b.along_y(wd, [(-h, 2.1), (h, 2.1), (0, 2.8)], -.1, .1); b.box(paint(c, .4, .1), -h + .05, h - .05, -.16, -.1, 1.82, 2.16); text(b, name, 0, -.17, 1.99, .2, paint("#ffffff", .4, 0), "round", w * .8, .004)
    r = random.Random(px); [b.tube(plain(r.choice(["#c23a4e", "#3f8fc0", "#e0a733", "#7d56b0"]), .4), (x, -.05, 1.06), (x, -.05, 1.24), .05, .06, 10) for x in np.linspace(-h + .2, h - .2, 6)]; light(b, "POINT", (0, .3, 1.8), 34 if K.NIGHT else 12, "#ffd08c", .08); b.flush(); P.string_lights([(px - w * 28, 2.05), (px, 2.8), (px + w * 28, 2.05)], 6, .02, y=K.depth(sy) - .52)


def cat(px, sy=556, c="#c9752e", flip=False):
    """Bitsy, asleep in a curl"""
    def fur(n): s = K.Nodes(n); v = s.n("TexCoord").outputs["Object"]; w = s.noise(3.0, 3, .5, vec=v, stretch=(5, 1, 1)); return s.out(s.pbr(s.ramp(w, [(.4, K.shade(c, .62)), (.52, c), (.7, K.shade(c, 1.2))]), .85, s.bump(s.noise(90, 3), .4, .01), spec=.15), snow=False)
    B = [((math.cos(t) * .15, math.sin(t) * .09, .1), .115, (1, 1, .95)) for t in np.linspace(.6, 5.4, 9)] + [((.17, -.1, .13), .085, (1.05, .95, .9))]
    meta(px, sy, B, K.cached(("fur", c), fur), flip, 1.25, .016); f = -1 if flip else 1; b = at(px, sy, 1.25); m = plain(K.shade(c, .8), .8)
    for dx in (.12, .225): b.tube(m, (dx * f, -.09, .19), (dx * f + .008 * f, -.095, .255), .028, .002, 6)
    b.flush()


def squirrel(px, sy=555):
    m = plain("#6e5240", .85); meta(px, sy, [((0, 0, .13), .085, (1, .8, 1.3)), ((.06, 0, .27), .055, (1.2, .9, .95)), ((-.1, 0, .1), .055, (1, .7, 1)), ((-.15, 0, .2), .065, (.9, .6, 1.3)), ((-.14, 0, .32), .07, (.9, .6, 1.2)), ((-.08, 0, .41), .05, (1.2, .6, .8))], m, res=.014); b = at(px, sy); b.ball(plain("#0a0a0a", .1), (.085, -.045, .285), .01, 6); b.ball(plain("#7a4a22", .6), (.1, -.02, .18), .026, 8); b.flush()


def pigeon(px, sy=558, flip=False):
    m = plain("#7d838c", .7); meta(px, sy, [((0, 0, .15), .085, (1.6, .85, .95)), ((-.15, 0, .13), .045, (2, .7, .5)), ((.1, 0, .23), .042, (.9, .9, 1.5))], m, flip, res=.013); f = -1 if flip else 1; b = at(px, sy); b.ball(plain("#4d5b5e", .3, .8), (.125 * f, 0, .295), .036, 10); b.tube(plain("#3a3a3a", .5), (.15 * f, 0, .29), (.185 * f, 0, .28), .009, .002, 5); b.ball(plain("#d4642a", .2), (.138 * f, -.032, .3), .007, 6); [b.box(plain("#3c4048", .7), (-.1 - q * .045) * f - .012, (-.1 - q * .045) * f + .012, -.076, -.066, .115, .2) for q in (0, 1)]; [b.tube(plain("#b5483a", .6), (.01 * f, q, .08), (.02 * f, q, 0), .007, n=4) for q in (-.03, .03)]; b.flush()


# ---------------------------------------------------------------- neighbourhood project rewards (separate pictures the game adds later)
def bandstand(px, sy=549):
    b = at(px, sy); w = paint("#f1ede2", .5, .3); dk = wood("#a58c70", .7, .14, 0); b.box(stone("#a59b8c", (.4, .2)), -1.7, 1.7, -.8, 1.0, 0, .45); b.box(dk, -1.75, 1.75, -.85, 1.05, .45, .5)
    for x in (-1.6, -.55, .55, 1.6): b.box(w, x - .06, x + .06, -.76, -.64, .5, 2.75); b.box(w, x - .06, x + .06, .84, .96, .5, 2.75)
    b.box(w, -1.75, 1.75, -.8, -.6, 2.72, 2.95); L_ = 1.95; rf = seam("#7a2f36", .3); b.poly(rf, [(-L_, -1.0, 2.95), (L_, -1.0, 2.95), (.5, .1, 3.75), (-.5, .1, 3.75)]); b.poly(rf, [(-L_, 1.2, 2.95), (-L_, -1.0, 2.95), (-.5, .1, 3.75)]); b.poly(rf, [(L_, -1.0, 2.95), (L_, 1.2, 2.95), (.5, .1, 3.75)]); b.box(w, -.5, .5, -.15, .35, 3.72, 4.0); b.poly(rf, [(-.62, -.25, 4.0), (.62, -.25, 4.0), (0, .1, 4.45)])
    for a, c in ((-1.6, -.55), (.55, 1.6)): b.box(w, a, c, -.73, -.67, 1.25, 1.32); [b.box(w, x - .015, x + .015, -.715, -.685, .5, 1.25) for x in np.linspace(a + .12, c - .12, 8)]
    b.flush(); P.string_lights([(px - 80, 2.75), (px, 2.75), (px + 80, 2.75)], 7, .22, y=K.depth(sy) - .86)
    if K.NIGHT: light(b, "POINT", (0, 0, 2.5), 120, "#ffd08c", .15); b.flush()


def fridge(px, sy=549):
    b = at(px, sy); wd = wood("#8d6540", .7, .16, 2); m = paint("#f0efe9", .25, .1); b.box(wd, -1.15, 1.15, .1, .6, 0, 2.2); b.poly(shingle("#6b5a48"), [(-1.35, -.5, 2.2), (1.35, -.5, 2.2), (1.35, .7, 2.55), (-1.35, .7, 2.55)]); b.box(m, -.95, -.05, -.45, .15, .06, 1.9); b.box(plain("#2a2c2e"), -.955, -.045, -.455, -.44, 1.28, 1.3); b.box(metal("#b9bcc0", .3), -.16, -.12, -.5, -.45, .75, 1.2); b.box(metal("#b9bcc0", .3), -.16, -.12, -.5, -.45, 1.4, 1.75); text(b, "TAKE WHAT\nYOU NEED", -.52, -.47, 1.58, .13, paint("#24583d", .4, 0), "round", .7, .002); text(b, "LEAVE WHAT\nYOU CAN", -.52, -.47, .75, .12, paint("#8f3f1c", .4, 0), "round", .7, .002); r = random.Random(3)
    for z in (.35, .85, 1.35): b.box(wd, .1, 1.05, -.25, .1, z, z + .04); [b.box(plain(r.choice(K.GOODS), .5), x, x + .11, -.2, -.02, z + .04, z + .04 + r.uniform(.14, .3)) for x in np.arange(.14, .98, .15)]
    b.box(paint("#24583d", .4, .1), -1.1, 1.1, -.52, -.47, 2.02, 2.32); text(b, "COMMUNITY FRIDGE", 0, -.54, 2.17, .2, paint("#ffffff"), "round", 1.95, .003)
    if K.NIGHT: light(b, "AREA", (0, -.4, 2.0), 40, "#ffe0b0", 1.4)
    b.flush()
