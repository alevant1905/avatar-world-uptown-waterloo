"""roomkit.py - dev tool. Furniture, fittings and a camera for the rooms in rooms.py. 1 unit = 1 metre.
X = 0 is the middle of the room, Y = 0 is the line the player walks along (the back wall is further, the viewer nearer), Z is up.
Hotspots are given in the game's 0..780 room coordinates; px(x, y) turns one into metres at a given depth."""
import math, random
import numpy as np
import bpy
import kit as K
import parts as P
from kit import Batch, paint, metal, wood, plain, glow, stone, brick, plaster, siding, cloth, glass, light, text, bar

PPM, D, ZC = 157.0, 8.5, 1.45        # pixels per metre on the player's line, camera distance, eye height
YB = 2.9                              # the back wall
WIDE, X0, FEET = 1386, -303, 560      # the picture is wider than the 780 the hotspots use
R = random.Random(1)
K.JIT = .0001


def px(x, y=0.0): return (x - 390) / PPM * (D + y) / D


def sy(z, y=0.0): return FEET - ZC * PPM + (ZC - z) * PPM * D / (D + y) + 0.0      # screen y of a height at a depth


def sx(x, y=0.0): return 390 + x * PPM * D / (D + y)


# ---------------------------------------------------------------- materials for indoors
def boards(c="#8a6242", w=.13, rough=.35): return K.wood(c, rough, w, 0)


def tiles(c="#d9d4c8", c2=None, s=.3, joint=.006, rough=.25):
    def f(name):
        n = K.Nodes(name); p = n.n("NewGeometry").outputs["Position"]; b = n.n("TexBrick", {"offset": 0.0}, Vector=n.flat(), Color1=K.lin(c), Color2=K.lin(K.shade(c, .95)), Mortar=K.lin(K.shade(c, .55)), Scale=1.0, Mortar_Size=joint, Brick_Width=s, Row_Height=s); col = b.outputs[0]
        if c2: ch = n.n("TexChecker", Vector=n.flat(), Color1=K.lin(c), Color2=K.lin(c2), Scale=1 / s); col = n.mix(b.outputs[1], ch.outputs[0], K.lin(K.shade(c2, .6)))
        g = n.noise(1.4, 6, .6); col = n.mix(n.math("MULTIPLY", n.math("SUBTRACT", g, .5), .5, True), col, K.lin(K.shade(c, .6)))
        return n.out(n.pbr(col, rough, n.bump(n.math("SUBTRACT", 1.0, b.outputs[1]), .25, .005), spec=.45), snow=False)
    return K.cached(("tiles", c, c2, s, joint, rough), f)


def subway(c="#eef0ec", w=.2, h=.1, grout="#b9bbb6"):
    def f(name):
        n = K.Nodes(name); b = n.n("TexBrick", Vector=n.flat(), Color1=K.lin(c), Color2=K.lin(K.shade(c, .95)), Mortar=K.lin(grout), Scale=1.0, Mortar_Size=.004, Brick_Width=w, Row_Height=h)
        return n.out(n.pbr(b.outputs[0], .15, n.bump(n.math("SUBTRACT", 1.0, b.outputs[1]), .4, .006), spec=.6), snow=False)
    return K.cached(("subway", c, w, h, grout), f)


def terrazzo(c="#cfc6b4"):
    def f(name):
        n = K.Nodes(name); v = n.n("TexVoronoi", Vector=n.flat(), Scale=26.0); q = n.n("SeparateColor", _0=v.outputs["Color"]).outputs[0]; col = n.ramp(q, [(0, "#5a5048"), (.18, "#8a5a44"), (.3, K.shade(c, .92)), (.75, c), (1, "#f2ede2")]); d = n.math("LESS_THAN", v.outputs["Distance"], .36); col = n.mix(d, K.lin(c), col)
        return n.out(n.pbr(col, .18, spec=.6), snow=False)
    return K.cached(("terrazzo", c), f)


def tin(c="#c9c2b2", s=.6):
    """pressed-tin ceiling"""
    def f(name):
        n = K.Nodes(name); p = n.n("SeparateXYZ", _0=n.n("NewGeometry").outputs["Position"]); u = n.math("ABSOLUTE", n.math("SUBTRACT", n.math("FRACT", n.math("DIVIDE", p.outputs[0], s)), .5)); v = n.math("ABSOLUTE", n.math("SUBTRACT", n.math("FRACT", n.math("DIVIDE", p.outputs[1], s)), .5)); m = n.math("MAXIMUM", u, v); w = n.math("SINE", n.math("MULTIPLY", m, 48.0))
        return n.out(n.pbr(K.lin(c), .4, n.bump(w, .8, .02), metal=.35, spec=.5), snow=False)
    return K.cached(("tin", c, s), f)


def leather(c="#7a2a24"): return K.cached(("leather", c), lambda name: (lambda n: n.out(n.pbr(n.mix(n.math("MULTIPLY", n.math("SUBTRACT", n.noise(3, 6), .45), .8, True), K.lin(c), K.lin(K.shade(c, .6))), .38, n.bump(n.noise(60, 3), .15, .004), spec=.5), snow=False))(K.Nodes(name)))


def fabric(c="#7a8a9a"): return K.cached(("fabric", c), lambda name: (lambda n: n.out(n.pbr(n.mix(n.math("MULTIPLY", n.math("SUBTRACT", n.noise(5, 6), .4), .5, True), K.lin(c), K.lin(K.shade(c, .72))), .95, n.bump(n.noise(180, 2), .25, .004), spec=.1), snow=False))(K.Nodes(name)))


def rugmat(c, c2, s=.24):
    def f(name):
        n = K.Nodes(name); p = n.n("SeparateXYZ", _0=n.n("NewGeometry").outputs["Position"]); a = n.math("FRACT", n.math("DIVIDE", p.outputs[0], s)); b = n.math("FRACT", n.math("DIVIDE", p.outputs[1], s)); d = n.math("ADD", n.math("ABSOLUTE", n.math("SUBTRACT", a, .5)), n.math("ABSOLUTE", n.math("SUBTRACT", b, .5))); k = n.math("LESS_THAN", n.math("ABSOLUTE", n.math("SUBTRACT", d, .32)), .08); col = n.mix(k, K.lin(c), K.lin(c2)); return n.out(n.pbr(col, .97, n.bump(n.noise(120, 3), .4, .008), spec=.05), snow=False)
    return K.cached(("rug", c, c2, s), f)


def mirror_mat(): return K.cached("mirror", lambda name: (lambda n: n.out(n.pbr(K.lin("#e9eef0"), .02, metal=1.0, spec=.8), snow=False))(K.Nodes(name)))


def clear(): return glass("#eef4f4", .06)


# ---------------------------------------------------------------- the shell of a room
class Room:
    def __init__(s, wall="#e9dfcc", floor=None, ceil=None, hw=4.6, h=3.05, side=None, wains=None, wh=1.0, base="#efe9dc", crown=True, back=None):
        s.b = Batch(); s.hw, s.h = hw, h; s.holes = []; s.wall = plaster(wall, .12) if isinstance(wall, str) else wall; s.side = side or s.wall; s.floor = floor or boards(); s.ceil = ceil or plaster("#f1ece1", .1); s.wains, s.wh, s.base, s.crown = wains, wh, paint(base, .45) if isinstance(base, str) else base, crown; s.back = back or s.wall

    def hole(s, x0, x1, z0, z1, rise=0): s.holes.append((x0, x1, z0, z1, rise))

    def close(s):
        """build walls, floor and ceiling once every opening is known"""
        b, w, h, f = s.b, s.hw, s.h, -5.5; e = Batch()        # e: bare walls, floor and ceiling, kept apart so the house can be redecorated
        K.wall(e, s.back, -w, w, 0, h, s.holes, y=YB, reveal=.2, rev=paint("#efe9dc", .5))
        for x, sg in ((-w, 1), (w, -1)): q = [(x, f, 0), (x, YB, 0), (x, YB, h), (x, f, h)]; e.poly(s.side, q if sg < 0 else q[::-1])
        e.poly(s.floor, [(-w, f, 0), (w, f, 0), (w, YB, 0), (-w, YB, 0)]); e.poly(s.ceil, [(-w, YB, h), (w, YB, h), (w, f, h), (-w, f, h)])
        segs = [(-w, w)]
        for hx0, hx1, z0, _, _ in s.holes:
            if z0 < .3: segs = [q for a, c in segs for q in ((a, min(c, hx0)), (max(a, hx1), c)) if q[1] - q[0] > .02]
        if s.wains:
            low = [(-w, w)]
            for hx0, hx1, z0, _, _ in s.holes:
                if z0 < s.wh: low = [q for a, c in low for q in ((a, min(c, hx0 - .1)), (max(a, hx1 + .1), c)) if q[1] - q[0] > .02]
            for a, c in low: b.box(s.wains, a, c, YB - .03, YB + .01, 0, s.wh); b.box(s.base, a, c, YB - .06, YB, s.wh, s.wh + .05)
            for x, sg in ((-w, 1), (w, -1)): a, c = sorted((x, x + sg * .03)); b.box(s.wains, a, c, f, YB, 0, s.wh); a, c = sorted((x, x + sg * .06)); b.box(s.base, a, c, f, YB, s.wh, s.wh + .05)
        for a, c in segs: b.box(s.base, a, c, YB - .045, YB, 0, .13)
        for x, sg in ((-w, 1), (w, -1)): a, c = sorted((x, x + sg * .045)); b.box(s.base, a, c, f, YB, 0, .13)
        if s.crown: b.along_x(s.base, [(YB, h - .14), (YB - .04, h - .14), (YB - .1, h - .03), (YB - .1, h), (YB, h)], -w, w); [b.box(s.base, *sorted((x, x + sg * .08)), f, YB, h - .1, h) for x, sg in ((-w, 1), (w, -1))]
        s.shell = e.flush("shell"); s.rest = b.flush("rest")


def fill(level=1.0, warm="#fff0dc", h=3.0):
    """soft overall light: bounce from the room behind the viewer, from the ceiling, and up onto the ceiling"""
    q = Batch(); light(q, "AREA", (0, -4.8, 2.2), 255 * level, warm, 4.4, (74, 0, 0)); light(q, "AREA", (-2.2, .6, h - .05), 174 * level, warm, 2.7, (0, 0, 0)); light(q, "AREA", (2.2, .6, h - .05), 150 * level, warm, 3.2, (0, 0, 0)); light(q, "AREA", (0, .2, 1.9), 60 * level, warm, 5.0, (180, 0, 0))
    # Cooler grazing light from the storefront, against the warm practical lights.
    light(q, "AREA", (-3.15, -2.6, 2.5), 145 * level, "#e0ecff", 2.0, (71, 0, -32))
    for o in bpy.context.scene.objects:
        if o.type == "LIGHT": o.visible_glossy = False          # no white squares in the glass


# ---------------------------------------------------------------- openings
def window(rm, x, w=1.5, z0=.95, z1=2.35, cols=2, rows=2, frame="#f2efe6", curtain=None, sill=True, rise=0):
    """a real opening: the game shows its own sky, weather and season through the glass"""
    rm.hole(x - w / 2, x + w / 2, z0, z1, rise); b = rm.b; fr = paint(frame, .45) if isinstance(frame, str) else frame; y = YB; t = .05
    [b.box(fr, a, c, y + .04, y + .12, z0, z1 - rise * .4) for a, c in ((x - w / 2, x - w / 2 + t), (x + w / 2 - t, x + w / 2))]; b.box(fr, x - w / 2, x + w / 2, y + .04, y + .12, z0, z0 + t)
    if not rise: b.box(fr, x - w / 2, x + w / 2, y + .04, y + .12, z1 - t, z1)
    [b.box(fr, x - w / 2 + w * i / cols - .018, x - w / 2 + w * i / cols + .018, y + .05, y + .11, z0, z1 - rise * .15) for i in range(1, cols)]; [b.box(fr, x - w / 2, x + w / 2, y + .05, y + .11, z0 + (z1 - z0) * j / rows - .018, z0 + (z1 - z0) * j / rows + .018) for j in range(1, rows)]
    if not rise: [b.box(fr, a, c, y - .035, y + .01, z0 - .08, z1 + .1) for a, c in ((x - w / 2 - .1, x - w / 2), (x + w / 2, x + w / 2 + .1))]; b.box(fr, x - w / 2 - .12, x + w / 2 + .12, y - .05, y + .01, z1, z1 + .12)
    if sill: b.box(fr, x - w / 2 - .14, x + w / 2 + .14, y - .13, y + .05, z0 - .05, z0)
    if curtain:
        c = cloth(curtain); b.tube(metal("#6b5a42", .4), (x - w / 2 - .3, y - .1, z1 + .2), (x + w / 2 + .3, y - .1, z1 + .2), .014, n=8)
        for a, e in ((x - w / 2 - .26, x - w / 2 + .14), (x + w / 2 - .14, x + w / 2 + .26)): drape(b, c, a, e, y - .1, z0 - .35, z1 + .2)


def drape(b, m, x0, x1, y, z0, z1, n=9, d=.035):
    for i in range(n): a, c = x0 + (x1 - x0) * i / n, x0 + (x1 - x0) * (i + 1) / n; o = d if i % 2 else -d; b.poly(m, [(a, y + o, z0), (c, y - o, z0), (c, y - o, z1), (a, y + o, z1)], True)


def door(rm, at=84, w=.95, h=2.15, frame="#5a3c2a", leaf=None, glassy=True, label=None, panels=False, handle="#c9a86a", lw=.8, fp=.04):
    """the way out. Glass doors show the street the game draws outside. fp: how far the frame stands out; give close neighbours different values"""
    x = px(at, YB); rm.hole(x - w / 2, x + w / 2, 0, h + (.32 if glassy else 0)); b = rm.b; fr = paint(frame, .4) if isinstance(frame, str) else frame; lf = paint(leaf, .4) if isinstance(leaf, str) else leaf or fr; y = YB; top = h + (.32 if glassy else 0)
    [b.box(fr, a, c, y - fp, y + .14, 0, top + .08) for a, c in ((x - w / 2 - .09, x - w / 2 + .02), (x + w / 2 - .02, x + w / 2 + .09))]; b.box(fr, x - w / 2 - .09, x + w / 2 + .09, y - fp, y + .14, top, top + .1)
    if glassy: b.box(fr, x - w / 2, x + w / 2, y, y + .12, h, h + .05); s = .1; [b.box(lf, a, c, y + .03, y + .08, .02, h) for a, c in ((x - w / 2 + .02, x - w / 2 + s), (x + w / 2 - s, x + w / 2 - .02))]; b.box(lf, x - w / 2, x + w / 2, y + .03, y + .08, .02, .28); b.box(lf, x - w / 2, x + w / 2, y + .03, y + .08, h - .1, h); b.box(metal(handle, .25), x - w / 2 + .12, x + w / 2 - .12, y - .03, y, 1.0, 1.04)
    else:
        b.box(lf, x - w / 2, x + w / 2, y + .03, y + .1, .02, h); b.ball(metal(handle, .25), (x + w / 2 - .09, y - .03, 1.02), .035, 10)
        if panels: [b.box(lf, x + s * w * .24 - w * .17, x + s * w * .24 + w * .17, y + .012, y + .03, z0, z1) for s in (-1, 1) for z0, z1 in ((.22, .92), (1.12, h - .16))]
    if label: b.box(paint("#23282b", .4), x - lw / 2, x + lw / 2, y - .06, y - .03, top + .14, top + .34); text(b, label, x, y - .065, top + .24, .11, paint("#f1ebdc", .4, 0), "sans", lw * .9, .003)
    b.box(plain("#4a4038", .95), x - w / 2, x + w / 2, y - .75, y - .1, .001, .012)


# ---------------------------------------------------------------- light fittings
def pendant(b, x, y, z=2.1, kind="cone", c="#26292c", lamp="#ffd9a0", p=38, h=3.05, low=False):
    if not low: y, z = .3, min(z + .32, h - .42)        # hung toward the viewer, clear of the menus on the wall
    b.tube(metal("#1f2224", .5), (x, y, h), (x, y, z + .2), .006, n=5, caps=False); m = metal(c, .4) if c.startswith("#") else c
    if kind == "cone": b.lathe(m, x, y, [(.02, z + .22), (.05, z + .18), (.19, z)], 20)
    elif kind == "dome": b.lathe(m, x, y, [(.02, z + .24), (.12, z + .21), (.2, z + .1), (.21, z)], 22)
    elif kind == "globe": b.ball(glow(lamp, 5.0), (x, y, z + .08), .13, 16); light(b, "POINT", (x, y, z - .12), p, lamp, .12); return
    elif kind == "bulb": b.ball(glow(lamp, 14), (x, y, z + .06), .045, 12); b.tube(metal("#8a6a3a", .4), (x, y, z + .1), (x, y, z + .2), .02, n=8); light(b, "POINT", (x, y, z - .04), p * .7, lamp, .05); return
    elif kind == "lantern": b.ball(glow("#ff6a45", 2.2), (x, y, z + .1), .2, 18, (1, 1, .85)); [b.lathe(paint("#2a1a14", .5), x, y, [(.0, zz), (.09, zz), (.09, zz + .03), (0, zz + .03)], 12) for zz in (z - .08, z + .26)]; light(b, "POINT", (x, y, z - .18), p, "#ffab70", .12); return
    elif kind == "rattan": w = wood("#b98b56", .8); b.lathe(w, x, y, [(.05, z + .26), (.2, z + .16), (.27, z)], 26)
    b.ball(glow(lamp, 16), (x, y, z + .03), .045, 12); light(b, "SPOT", (x, y, z + .02), p * 2.2, lamp, .05, (0, 0, 0), 140)


def track(b, x0, x1, y=1.2, n=5, h=3.05, aim=YB, p=60, lamp="#fff1da"):
    m = metal("#1d1f21", .45); b.box(m, x0, x1, y - .02, y + .02, h - .05, h - .01)
    for i in range(n): x = x0 + (x1 - x0) * (i + .5) / n; b.tube(m, (x, y, h - .05), (x, y + .02, h - .16), .012, n=6); b.tube(m, (x, y - .02, h - .1), (x, y + .1, h - .24), .045, .05, 14); b.tube(glow(lamp, 9), (x, y + .1, h - .24), (x, y + .102, h - .243), .04, n=14); light(b, "SPOT", (x, y + .12, h - .27), p, lamp, .04, (36, 0, 0), 68)


def panel_light(b, x, y, w=1.2, d=.3, h=3.05, p=60, c="#fff6e8"): b.box(glow(c, 4.5), x - w / 2, x + w / 2, y - d / 2, y + d / 2, h - .02, h - .008); light(b, "AREA", (x, y, h - .05), p, c, w, (0, 0, 0))


def sconce(b, x, z=1.95, y=YB, c="#b08a4a", p=14): m = metal(c, .3); b.box(m, x - .035, x + .035, y - .03, y, z - .12, z + .08); b.tube(m, (x, y, z), (x, y - .12, z + .02), .012, n=6); b.lathe(glow("#ffdca6", 3.2), x, y - .13, [(.05, z), (.09, z + .17)], 16); light(b, "POINT", (x, y - .22, z + .14), p, "#ffcf90", .07)


def neon(b, s, x, z, size=.3, c="#ff5f8f", face="script", y=YB - .06, w=None, k=5.0, p=12): text(b, s, x, y, z, size, glow(c, k), face, w, .014); light(b, "POINT", (x, y - .25, z), p, c, .15)


def fairy(b, pts, n=14, y=YB - .15, sag=.16, c="#ffd28a"):
    for (xa, za), (xb, zb) in zip(pts, pts[1:]):
        prev = None
        for i in range(n + 1): t = i / n; p = (xa + (xb - xa) * t, y, za + (zb - za) * t - sag * 4 * t * (1 - t)); prev and b.tube(plain("#2a2622"), prev, p, .004, n=4, caps=False); b.ball(glow(c, 10), (p[0], p[1], p[2] - .03), .016, 6); prev = p


# ---------------------------------------------------------------- walls: boards, pictures, screens
def board(b, x, z, w, h, title, lines=(), kind="chalk", y=YB, sub=None, tc=None, fs=None, face=None, frame=True):
    """a menu board: title, then rows. A row is a string, or (left, right) with the price on the right"""
    bg, fg, ti, fr = {"chalk": ("#23292a", "#efeade", "#ffd98a", "#6b4a30"), "black": ("#17181a", "#f1ede2", "#ffd166", "#17181a"), "cream": ("#f3ecd9", "#3b3026", "#8a3a24", "#8a6a48"), "green": ("#1f4334", "#f1ead6", "#ffd98a", "#b08a4a"), "red": ("#7a1f22", "#fbeedd", "#ffe0a0", "#c9a24e"), "blue": ("#1d4e86", "#f4f7fb", "#ffe6a8", "#e9e4d6"), "pink": ("#f6dfe5", "#6b3a4a", "#b04a70", "#d9a0b4"), "white": ("#f7f5ef", "#33383c", "#23282b", "#c9c4b8"), "wood": ("#6b4a30", "#f3e6cb", "#ffd98a", "#4a321f"), "navy": ("#16243f", "#eef2f6", "#ffcf7a", "#c9a24e")}[kind]
    y0 = y - .05; b.box(paint(fr, .5), x - w / 2 - .035, x + w / 2 + .035, y0, y, z - h / 2 - .035, z + h / 2 + .035) if frame else None; b.box(plain(bg, .85), x - w / 2, x + w / 2, y0 - .012, y0, z - h / 2, z + h / 2); m = plain(fg, .8); yy = y0 - .016; top = z + h / 2; n = len(lines); th = min(.17, h * .2) if title else 0
    if title: text(b, title, x, yy, top - th * .75, th, plain(tc or ti, .7), face or ("sans" if kind in ("white", "blue", "pink") else "slab" if kind in ("wood", "red") else "deco"), w * .9, .001)
    if sub: text(b, sub, x, yy, top - th * 1.55, th * .42, m, "sans", w * .9, .001)
    if n:
        z1 = top - th * (1.95 if sub else 1.5); step = (z1 - (z - h / 2) - .03) / n; fs = fs or min(step * .72, .095)
        for i, ln in enumerate(lines):
            zz = z1 - step * (i + .5)
            if isinstance(ln, tuple): text(b, ln[0], x - w / 2 + .06, yy, zz, fs, m, "sans", w * .74, .001, align="LEFT"); text(b, ln[1], x + w / 2 - .06, yy, zz, fs, plain(tc or ti, .7), "sans", w * .2, .001, align="RIGHT")
            else: text(b, ln, x, yy, zz, fs, m, "sans", w * .9, .001)


def picture(b, x, z, w, h, c="#c9b48a", art=None, frame="#4a3322", y=YB, seed=0, mat=True):
    """a framed print with a small abstract scene, or a caller's own drawing"""
    b.box(paint(frame, .4), x - w / 2, x + w / 2, y - .035, y, z - h / 2, z + h / 2); m = .035 if mat else .015; b.box(plain("#f4f0e4", .7), x - w / 2 + .02, x + w / 2 - .02, y - .038, y - .034, z - h / 2 + .02, z + h / 2 - .02) if mat else None; a, e, g, k = x - w / 2 + m + .02, x + w / 2 - m - .02, z - h / 2 + m + .02, z + h / 2 - m - .02; yy = y - .041; b.poly(plain(c, .7), [(a, yy, g), (e, yy, g), (e, yy, k), (a, yy, k)])
    if art: art(a, e, g, k, yy - .002); return
    r = random.Random(seed * 13 + int(x * 100)); q = K.shade(c, .7); hz = g + (k - g) * r.uniform(.3, .5); pts = [(a, yy - .002, g), (e, yy - .002, g)] + [(e - (e - a) * i / 7, yy - .002, hz + (k - g) * r.uniform(-.06, .16)) for i in range(8)]; b.poly(plain(q, .7), pts); b.ball(plain(K.shade(c, 1.35), .7), (a + (e - a) * r.uniform(.25, .75), yy, g + (k - g) * .74), min(e - a, k - g) * .1, 14, (1, .04, 1))


def poster(b, x, z, w, h, lines, c="#c94f3a", fg="#fff4dc", y=YB, face="tall", art=None):
    b.box(plain(c, .6), x - w / 2, x + w / 2, y - .012, y, z - h / 2, z + h / 2); n = len(lines); m = plain(fg, .7)
    if art: b.ball(plain(art, .6), (x, y - .013, z + h * .16), min(w, h) * .27, 20, (1, .03, 1))
    zt = z + (h * (.36 if not art else -.12)); st = h * (.72 / max(n, 1) if not art else .32 / max(n, 1))
    for i, ln in enumerate(lines): text(b, ln, x, y - .014, zt - st * i - (0 if art else st * .15), min(st * .78, .2), m, face, w * .86, .001)


def tv(b, x, z, w=1.0, y=YB, c="#2f6fb0", c2="#4f9a4a", glowing=2.0, label=None):
    h = w * .57; b.box(plain("#121315", .3), x - w / 2, x + w / 2, y - .09, y - .03, z - h / 2, z + h / 2); a = .02; yy = y - .093; b.poly(glow(c, glowing), [(x - w / 2 + a, yy, z - h / 2 + a), (x + w / 2 - a, yy, z - h / 2 + a), (x + w / 2 - a, yy, z + h / 2 - a), (x - w / 2 + a, yy, z + h / 2 - a)]); b.poly(glow(c2, glowing), [(x - w / 2 + a, yy - .002, z - h / 2 + a), (x + w / 2 - a, yy - .002, z - h / 2 + a), (x + w / 2 - a, yy - .002, z), (x - w / 2 + a, yy - .002, z - h * .05)])
    if label: text(b, label, x, yy - .004, z + h * .22, h * .2, glow("#ffffff", glowing), "sans", w * .8, .001)
    light(b, "POINT", (x, y - .5, z), 5, c, .2)


def clock(b, x, z, y=YB, r=.17, c="#2b2d30"): b.tube(paint(c, .4), (x, y - .04, z), (x, y, z), r, n=28); b.tube(plain("#f6f2e6", .5), (x, y - .045, z), (x, y - .04, z), r * .88, n=28); k = plain("#1a1b1d", .5); [b.tube(k, (x + r * .7 * math.sin(a), y - .047, z + r * .7 * math.cos(a)), (x + r * .8 * math.sin(a), y - .047, z + r * .8 * math.cos(a)), .005, n=4) for a in np.arange(0, 6.2, math.pi / 6)]; b.tube(k, (x, y - .05, z), (x - r * .3, y - .05, z + r * .35), .007, n=5); b.tube(k, (x, y - .05, z), (x + r * .15, y - .05, z + r * .65), .005, n=5)


def mirror(b, x, z, w, h, frame="#b08a4a", y=YB): b.box(metal(frame, .35), x - w / 2 - .05, x + w / 2 + .05, y - .05, y, z - h / 2 - .05, z + h / 2 + .05); b.poly(mirror_mat(), [(x - w / 2, y - .052, z - h / 2), (x + w / 2, y - .052, z - h / 2), (x + w / 2, y - .052, z + h / 2), (x - w / 2, y - .052, z + h / 2)])


# ---------------------------------------------------------------- counters, shelves, machines
def counter(b, x0, x1, y0=1.35, d=.65, h=1.05, front=None, top=None, kick=True, panel=0, foot=False):
    fm = front or wood("#6e4a30", .45, .14, 2); tm = top or stone("#d8d2c6", (9, 9), .15, .001, .3); b.box(fm, x0, x1, y0, y0 + d, .08 if kick else 0, h - .05); b.box(plain("#201d1b", .8), x0 + .04, x1 - .04, y0 + .06, y0 + d, 0, .08) if kick else None; b.box(tm, x0 - .04, x1 + .04, y0 - .06, y0 + d + .02, h - .05, h)
    if panel:
        n = max(1, round((x1 - x0) / panel)); w = (x1 - x0) / n; [b.box(fm, x0 + w * i + .07, x0 + w * (i + 1) - .07, y0 - .018, y0, .2, h - .18) for i in range(n)]
    if foot: b.tube(metal("#c9a24e", .2), (x0, y0 - .16, .18), (x1, y0 - .16, .18), .022, n=8)


def goods(b, x0, x1, y0, y1, z, kind="mix", seed=1, hmax=.3):
    """things standing on a shelf"""
    r = random.Random(seed * 97 + int(x0 * 50) + int(z * 100)); x = x0 + .02; ym = (y0 + y1) / 2
    while x < x1 - .05:
        if kind == "books":
            face = r.random() < .07 and x1-x > .19
            w = .17 if face else r.uniform(.022, .05)
            h = min(hmax, r.uniform(.17, .28)); y = y0+r.uniform(.003,.037)
            b.box(plain(r.choice(K.GOODS), .59), x, x+w*.93, y, y1-.03, z, z+h)
            foil = plain(r.choice(("#dfc799", "#f2ead4", "#383027")), .45)
            for t in (.77,.84,.14):
                b.box(foil, x+w*.14, x+w*.81, y-.002,y, z+t*h,z+t*h+.006)
            if face: b.box(plain(r.choice(K.GOODS)), x+.02,x+.14,y-.003,y,z+.24*h,z+.6*h)
            x += w
            continue
        if kind == "bottles": w = r.uniform(.075, .1); h = min(hmax, r.uniform(.24, .32)); c = plain(r.choice(["#5b2c16", "#2f4a2a", "#a86a24", "#d8c9a0", "#38221a", "#7c8f94", "#1f3a52", "#c9d6d8"]), .08, .8); b.lathe(c, x + w / 2, ym, [(.03, z), (.032, z + h * .6), (.012, z + h * .74), (.012, z + h)], 10); b.box(plain("#efe6cf", .7), x + w / 2 - .024, x + w / 2 + .024, ym - .034, ym - .03, z + h * .2, z + h * .42); x += w; continue
        if kind == "jars": w = r.uniform(.1, .13); h = min(hmax, r.uniform(.14, .2)); b.lathe(plain(r.choice(["#8a5a34", "#d9b06a", "#b5452f", "#5a7a3a", "#e9dcc0", "#5a3a24"]), .3, .6), x + w / 2, ym, [(.0, z), (.042, z), (.044, z + h * .8), (.034, z + h * .86)], 14); b.lathe(metal("#b9bcc0", .35), x + w / 2, ym, [(.038, z + h * .86), (.038, z + h), (0, z + h)], 14); x += w; continue
        if kind == "mugs": w = .1; b.lathe(plain(r.choice(["#f2efe6", "#e6ddcc", "#2f3b45", "#b5452f"]), .3), x + w / 2, ym, [(.0, z), (.036, z), (.04, z + .09), (.036, z + .09), (.034, z + .01)], 14); x += w; continue
        if kind == "boxes": w = r.uniform(.12, .2); h = min(hmax, r.uniform(.12, .26)); b.box(plain(r.choice(K.GOODS), .6), x, x + w * .92, y0 + .03, y1 - .05, z, z + h); x += w; continue
        if kind == "folded": w = .28; c = r.choice(K.GOODS); [b.box(fabric(K.shade(c, 1 - .05 * k)), x, x + w * .9, y0 + .02, y1 - .02, z + .035 * k, z + .035 * k + .032) for k in range(r.randrange(2, 5))]; x += w; continue
        if kind == "records": w = .012; b.box(plain(r.choice(K.GOODS), .5), x, x + w * .8, y0 + .02, y1 - .02, z, z + min(hmax, .31)); x += w; continue
        w = r.uniform(.07, .16); h = min(hmax, r.uniform(.08, .24)); m = plain(r.choice(K.GOODS), .5)
        if r.random() < .5: b.box(m, x, x + w * .85, y0 + .04, y1 - .05, z, z + h)
        else: b.lathe(m, x + w / 2, ym, [(0, z), (w * .36, z), (w * .42, z + h * .5), (w * .2, z + h)], 12)
        x += w


def shelf(b, x0, x1, z0, z1, n, d=.32, kind="books", m=None, y=YB, back=None, seed=1, sides=True, top=True):
    """a case of shelves against the back wall"""
    w = m or wood("#6b4a32", .5); y0 = y - d; st = (z1 - z0) / n
    if back: b.box(back, x0, x1, y - .02, y, z0, z1)
    if sides: [b.box(w, a, a + .03, y0, y, z0, z1) for a in (x0, x1 - .03)]
    for i in range(n + (1 if top else 0)): b.box(w, x0, x1, y0, y, z0 + st * i, z0 + st * i + .025)
    if kind:
        for i in range(n): goods(b, x0 + .04, x1 - .04, y0 + .02, y - .02, z0 + st * i + .026, kind if isinstance(kind, str) else kind[i % len(kind)], seed + i, st - .07)


def espresso(b, x, y=1.65, z=1.05, c="#c9ccd0"):
    m = metal(c, .22); k = plain("#1d1f21", .4); b.box(m, x - .36, x + .36, y - .2, y + .25, z + .1, z + .44); b.box(k, x - .32, x + .32, y - .24, y - .02, z + .02, z + .06); [b.box(k, x + s * .3 - .03, x + s * .3 + .03, y - .15, y + .2, z, z + .1) for s in (-1, 1)]; b.box(k, x - .34, x + .34, y - .21, y - .195, z + .3, z + .4)
    for s in (-.17, .17): b.lathe(m, x + s, y - .13, [(.045, z + .28), (.045, z + .34)], 14); b.tube(wood("#4a2f1e", .4), (x + s, y - .17, z + .28), (x + s, y - .32, z + .26), .013, n=8)
    for s in (-.33, .33): b.tube(m, (x + s, y - .22, z + .34), (x + s * 1.05, y - .27, z + .12), .008, n=6)
    [b.lathe(plain("#f3f0e8", .3), x - .28 + i * .095, y + .02, [(0, z + .44), (.035, z + .44), (.04, z + .52)], 12) for i in range(7)]


def grinder(b, x, y=1.65, z=1.05): k = plain("#1d1f21", .35); b.box(k, x - .08, x + .08, y - .12, y + .12, z, z + .3); b.lathe(clear(), x, y, [(.05, z + .3), (.1, z + .5), (.1, z + .52)], 14); b.lathe(plain("#3a2216", .8), x, y, [(.0, z + .3), (.05, z + .31), (.085, z + .44), (0, z + .45)], 14)


def till(b, x, y=1.55, z=1.05): k = plain("#22262a", .3); b.box(k, x - .14, x + .14, y - .03, y + .1, z, z + .04); b.along_x(k, [(y, z + .04), (y + .03, z + .04), (y + .12, z + .27), (y + .09, z + .28)], x - .16, x + .16); b.poly(glow("#cfe4f2", 1.3), [(x - .14, y + .008, z + .07), (x + .14, y + .008, z + .07), (x + .14, y + .083, z + .255), (x - .14, y + .083, z + .255)])


def case(b, x0, x1, y0=1.3, d=.62, z0=.0, h=1.32, kind="pastry", frame="#2a2d30", base="#6e4a30", rows=2, lit="#fff0d0"):
    """a curved-glass display case, lit from inside"""
    m = metal(frame, .4); bs = K.wood(base, .45, .14, 2) if isinstance(base, str) else base; zb = z0 + h * .42; b.box(bs, x0, x1, y0, y0 + d, z0, zb); b.box(m, x0, x1, y0 - .01, y0 + d, zb, zb + .03); b.box(m, x0, x1, y0 + .12, y0 + d, z0 + h - .03, z0 + h); [b.box(m, x, x + .02, y0 + d - .04, y0 + d, zb, z0 + h) for x in (x0, x1 - .02)]
    g = clear(); b.poly(g, [(x0, y0, zb), (x1, y0, zb), (x1, y0 + .02, z0 + h * .8), (x0, y0 + .02, z0 + h * .8)]); b.poly(g, [(x0, y0 + .02, z0 + h * .8), (x1, y0 + .02, z0 + h * .8), (x1, y0 + .14, z0 + h - .01), (x0, y0 + .14, z0 + h - .01)]); b.box(plain("#b9ab92", .8), x0 + .02, x1 - .02, y0 + d - .03, y0 + d - .02, zb, z0 + h - .03)
    b.box(glow(lit, 3), x0 + .04, x1 - .04, y0 + .15, y0 + .18, z0 + h - .05, z0 + h - .035); light(b, "AREA", ((x0 + x1) / 2, y0 + .28, z0 + h - .07), 5 * (x1 - x0), lit, min(1.2, x1 - x0), (0, 0, 0)); r = random.Random(int(x0 * 100) + len(kind))
    for j in range(rows):
        zz = zb + .035 + (h * .5 / rows) * j; ya, yb = y0 + .07 + .12 * j, y0 + d - .06; b.box(clear() if j else plain("#d9d2c2", .5), x0 + .03, x1 - .03, ya, yb, zz - .012, zz); x = x0 + .1
        while x < x1 - .08:
            if kind == "pastry": q = r.randrange(4); c = plain(K.shade(r.choice(["#b5743a", "#c98f4a", "#8a5228", "#d9a860"]), r.uniform(.9, 1.1)), .6); [(b.ball(c, (x, y, zz + .035), .055, 10, (1.25, .75, .65)) if q == 0 else b.lathe(c, x, y, [(.03, zz), (.05, zz + .02), (.05, zz + .045), (.02, zz + .06)], 14) if q == 1 else b.box(c, x - .055, x + .055, y - .05, y + .05, zz, zz + .05) if q == 2 else b.lathe(c, x, y, [(.018, zz + .01), (.05, zz), (.06, zz + .025), (.045, zz + .045), (.018, zz + .035)], 16)) for y in np.arange(ya + .08, yb - .04, .14)]; x += .15
            elif kind == "donut": c = plain(r.choice(["#c98f4a", "#5a2f1c", "#e8a0b0", "#f0e2c8", "#8a5228"]), .4); [b.lathe(c, x, y, [(.018, zz + .02), (.03, zz), (.052, zz + .005), (.06, zz + .025), (.045, zz + .045), (.018, zz + .03)], 16) for y in np.arange(ya + .08, yb - .04, .13)]; x += .135
            elif kind == "bagel": c = plain(r.choice(["#b9793a", "#c98d4e", "#a8662c", "#d3a060"]), .5); [b.lathe(c, x, y, [(.02, zz + .03), (.032, zz), (.06, zz + .004), (.072, zz + .03), (.05, zz + .058), (.02, zz + .04)], 18) for y in np.arange(ya + .09, yb - .04, .16)]; x += .165
            elif kind == "gelato": c = r.choice(["#f3e6c8", "#c98fa0", "#8fc4a0", "#7a4a30", "#e8c86a", "#d9738a", "#f6f0e4", "#b98a5a", "#9ab8d8"]); b.box(metal("#c9ccd0", .25), x - .08, x + .1, ya + .02, yb - .02, zz, zz + .06); [b.ball(plain(K.shade(c, r.uniform(.94, 1.05)), .6), (x + .01 + r.uniform(-.03, .03), y, zz + .065), .075, 10, (1, 1, .6)) for y in np.arange(ya + .1, yb - .06, .1)]; b.box(plain("#ffffff", .6), x - .03, x + .05, ya + .0, ya + .005, zz + .07, zz + .13); x += .2
            elif kind == "sushi": c = r.choice(["#e8703a", "#d94a3a", "#f0e6d8", "#e8a060"]); [(b.box(plain("#f7f3ea", .7), x - .035, x + .035, y - .02, y + .02, zz, zz + .022), b.box(plain(c, .3), x - .04, x + .04, y - .022, y + .022, zz + .022, zz + .036)) for y in np.arange(ya + .06, yb - .03, .07)]; x += .1
            elif kind == "cake": c = r.choice(["#f3e6d0", "#5a2f1c", "#d98aa0", "#e8c890"]); y = (ya + yb) / 2; b.lathe(plain(c, .5), x + .06, y, [(0, zz), (.11, zz), (.11, zz + .09), (0, zz + .09)], 24); [b.ball(plain("#b3202c", .3), (x + .06 + .075 * math.cos(a), y + .075 * math.sin(a), zz + .1), .014, 6) for a in np.arange(0, 6.2, .9)]; x += .28
            elif kind == "jewel": b.box(fabric("#2a2430"), x - .05, x + .07, ya + .04, yb - .04, zz, zz + .03); [b.ball(metal(r.choice(["#e0c070", "#d8dce0", "#d8a090"]), .1), (x + .01, y, zz + .04), .012, 8) for y in np.arange(ya + .07, yb - .05, .05)]; x += .15
            else: goods(b, x, min(x + .5, x1 - .06), ya, yb, zz, kind, int(x * 9), .2); x += .52


def fridge(b, x, w=.75, h=2.0, y=YB - .02, c="#22262a", kind="bottles"): m = metal(c, .4); d = .62; b.box(m, x - w / 2, x + w / 2, y - d + .05, y, 0, h); b.box(glow("#eaf4ff", 1.1), x - w / 2 + .05, x + w / 2 - .05, y - d + .046, y - d + .05, .3, h - .18); [(b.box(metal("#9aa0a4", .3), x - w / 2 + .06, x + w / 2 - .06, y - d + .02, y - d + .045, z, z + .012), goods(b, x - w / 2 + .07, x + w / 2 - .07, y - d - .02, y - d + .05, z + .014, kind, int(z * 10), .26)) for z in np.arange(.34, h - .4, .33)]; b.poly(clear(), [(x - w / 2 + .04, y - d - .03, .28), (x + w / 2 - .04, y - d - .03, .28), (x + w / 2 - .04, y - d - .03, h - .16), (x - w / 2 + .04, y - d - .03, h - .16)]); [b.box(m, a, a + .05, y - d - .05, y - d + .05, .0, h) for a in (x - w / 2, x + w / 2 - .05)]; b.box(m, x - w / 2, x + w / 2, y - d - .05, y - d + .05, h - .17, h); b.box(m, x - w / 2, x + w / 2, y - d - .05, y - d + .05, 0, .28)


def taps(b, x0, x1, y=1.6, z=1.05, labels=6, c="#c9ccd0"):
    m = metal(c, .18); b.tube(m, (x0, y, z + .42), (x1, y, z + .42), .045, n=14); [b.tube(m, (x, y, z), (x, y, z + .42), .035, n=12) for x in (x0 + .12, x1 - .12)]; cols = ["#d9a23a", "#2f5a3a", "#b3452f", "#1f3a5a", "#e9e0cc", "#4a2f1e", "#7a2a4a", "#3f6b70"]
    for i in range(labels): x = x0 + .1 + (x1 - x0 - .2) * i / max(1, labels - 1); b.tube(m, (x, y - .03, z + .42), (x, y - .1, z + .38), .012, n=8); b.tube(m, (x, y - .1, z + .38), (x, y - .1, z + .3), .012, n=8); b.box(paint(cols[i % 8], .35), x - .028, x + .028, y - .055, y - .03, z + .46, z + .68); b.box(plain("#f4efe2", .5), x - .02, x + .02, y - .058, y - .055, z + .53, z + .62)


def backbar(b, x0, x1, z0=1.25, n=3, m=None, glowc="#ffcf8a", y=YB, mirrorback=True):
    w = m or wood("#3b2619", .45)
    if mirrorback: b.poly(mirror_mat(), [(x0, y - .012, z0), (x1, y - .012, z0), (x1, y - .012, z0 + .42 * n), (x0, y - .012, z0 + .42 * n)])
    for i in range(n): z = z0 + .42 * i; b.box(w, x0 - .03, x1 + .03, y - .26, y, z - .03, z); b.box(glow(glowc, 3), x0, x1, y - .255, y - .245, z - .042, z - .03); goods(b, x0 + .02, x1 - .02, y - .22, y - .04, z, "bottles", i + 3, .33)
    light(b, "AREA", ((x0 + x1) / 2, y - .5, z0 + .2 * n), 14 * (x1 - x0), glowc, 1.0, (90, 0, 0)); [b.box(w, a - .05, a + .03, y - .28, y, z0 - .03, z0 + .42 * n + .06) for a in (x0, x1 + .02)]; b.box(w, x0 - .08, x1 + .08, y - .3, y, z0 + .42 * n + .02, z0 + .42 * n + .1)


# ---------------------------------------------------------------- tables, chairs, sofas
def stool(b, x, y, h=.72, seat="#7a2a24", leg="#2a2c2e", back=False, chrome=False):
    m = metal("#c9ccd0", .15) if chrome else metal(leg, .45); s = leather(seat) if isinstance(seat, str) else seat; b.lathe(s, x, y, [(0, h + .02), (.15, h + .02), (.175, h - .01), (.17, h - .05), (0, h - .05)], 20)
    if chrome: b.lathe(m, x, y, [(.178, h - .055), (.182, h - .02)], 20); b.tube(m, (x, y, .02), (x, y, h - .05), .028, n=12); b.lathe(m, x, y, [(.2, 0), (.2, .02), (.04, .05)], 20); b.lathe(m, x, y, [(.13, .25), (.14, .26), (.13, .27)], 16)
    else: [b.tube(m, (x + dx * .11, y + dy * .11, h - .05), (x + dx * .17, y + dy * .17, 0), .014, n=6) for dx in (-1, 1) for dy in (-1, 1)]; [b.tube(m, (x - .15, y + dy * .15, .25), (x + .15, y + dy * .15, .25), .01, n=5) for dy in (-1, 1)]
    if back: [b.tube(m, (x + s2 * .13, y - .15, h), (x + s2 * .14, y - .19, h + .32), .012, n=6) for s2 in (-1, 1)]; b.box(s, x - .16, x + .16, y - .21, y - .17, h + .18, h + .34)


def chair(b, x, y, turn=0, c="#6b4a30", seat=None, k=1.0, style="wood"):
    """turn: 0 faces the viewer, 1 faces right, 2 faces away, 3 faces left"""
    w = wood(c, .5) if style != "metal" else metal(c, .4); s = seat if seat is not None else w; s = leather(s) if isinstance(s, str) else s; ang = turn * math.pi / 2; ca, sa = math.cos(ang), math.sin(ang); T = lambda u, v, z: (x + (u * ca - v * sa) * k, y + (u * sa + v * ca) * k, z * k)
    def bx(m, u0, u1, v0, v1, z0, z1):
        p = [T(u0, v0, z0), T(u1, v0, z0), T(u1, v1, z0), T(u0, v1, z0), T(u0, v0, z1), T(u1, v0, z1), T(u1, v1, z1), T(u0, v1, z1)]
        for f in ((0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (3, 2, 1, 0)): b.poly(m, [p[i] for i in f])
    [b.tube(w, T(u * .17, v * .17, .44), T(u * .19, v * .19, 0), .016 * k, n=6) for u in (-1, 1) for v in (-1, 1)]; bx(s, -.2, .2, -.2, .2, .43, .47)
    [b.tube(w, T(u * .18, .19, .45), T(u * .18, .23, .9), .015 * k, n=6) for u in (-1, 1)]; bx(w, -.2, .2, .21, .24, .8, .92); [b.tube(w, T(u, .2, .47), T(u, .225, .82), .008 * k, n=5) for u in (-.09, 0, .09)]


def table(b, x, y, r=.38, h=.74, top=None, leg="#26292c", square=False, w=None, d=None, stuff=None):
    t = top or wood("#9a6f47", .35); m = metal(leg, .45)
    if square or w: ww, dd = (w or r * 2) / 2, (d or r * 2) / 2; b.box(t, x - ww, x + ww, y - dd, y + dd, h - .04, h)
    else: b.lathe(t, x, y, [(0, h), (r, h), (r, h - .035), (0, h - .035)], 32)
    if w and w > 1.1: [b.box(m, x + s * (ww - .12) - .03, x + s * (ww - .12) + .03, y - dd + .06, y + dd - .06, 0, h - .04) for s in (-1, 1)]
    else: b.tube(m, (x, y, .02), (x, y, h - .04), .03, n=12); b.lathe(m, x, y, [(.22, 0), (.22, .015), (.04, .04)], 20)
    if stuff: [f(b, x + dx, y + dy, h) for f, dx, dy in stuff]


def cup(b, x, y, z, c="#f4f1e8"):
    b.lathe(plain("#f4f1e8", .3), x, y, [(0, z), (.06, z), (.075, z + .012)], 16); b.lathe(plain(c, .3), x, y, [(.02, z + .01), (.038, z + .03), (.042, z + .075), (.036, z + .075)], 14); b.lathe(plain("#5a3420", .4), x, y, [(0, z + .066), (.037, z + .066)], 14)
    glaze = plain(c,.26)
    def rim(a): return (x+.039+.022*math.sin(a), y, z+.043+.024*math.cos(a))
    for i in range(10):
        b.tube(glaze, rim(i*math.pi/10), rim((i+1)*math.pi/10), .004, n=6)



def glassy(b, x, y, z, c="#c9762a", h=.15): b.lathe(plain(c, .1, .7), x, y, [(0, z + .005), (.03, z + .005), (.036, z + h * .82), (0, z + h * .82)], 14); b.lathe(clear(), x, y, [(.034, z), (.04, z + h)], 14)


def plate(b, x, y, z, c="#c98f4a", r=.11, food=True): b.lathe(plain("#f4f1e8", .25), x, y, [(0, z), (r * .7, z), (r, z + .014), (r * .97, z + .018)], 22); food and [b.ball(plain(K.shade(c, .85 + .1 * i), .6), (x + r * .3 * math.cos(i * 2.1), y + r * .3 * math.sin(i * 2.1), z + .03), r * .32, 9, (1, 1, .6)) for i in range(4)]


def candle(b, x, y, z): b.lathe(plain("#c9742e", .2, .7), x, y, [(0, z), (.035, z), (.04, z + .07)], 14); b.ball(glow("#ffb84a", 12), (x, y, z + .06), .014, 8, (1, 1, 1.6)); light(b, "POINT", (x, y, z + .14), 2.2, "#ffb050", .03)


def booth(b, x, y=1.7, w=1.3, c="#7a2a24", wood_="#4a3020", tableon=True, h=1.15, tuft=False, top=None):
    """a padded bench against the back wall with a table in front of it"""
    l = leather(c); wd = wood(wood_, .5); yb = YB - .04 if y > 1.4 else y + .6; b.box(wd, x - w / 2, x + w / 2, yb - .62, yb, 0, .3); b.box(l, x - w / 2 + .01, x + w / 2 - .01, yb - .66, yb - .1, .3, .46); n = max(2, round(w / .3))
    for i in range(n): a = x - w / 2 + w * i / n; b.box(l, a + .008, a + w / n - .008, yb - .2 - .02, yb - .06, .46, h); tuft and [b.ball(metal("#b08a4a", .3), (a, yb - .225, z), .012, 6) for z in (.66, .86, 1.04) if i]
    b.box(wd, x - w / 2 - .02, x + w / 2 + .02, yb - .16, yb, h, h + .05)
    if tableon: table(b, x, yb - .98, w=w * .72, d=.55, h=.74, top=top or wood("#8a5f3c", .35), leg="#202224")


def sofa(b, x, y=1.9, w=1.8, c="#6b2f3a", d=.8, leg="#3a2a20", chester=False, cushions=()):
    f = leather(c) if chester else fabric(c); y0, y1 = y - d / 2, y + d / 2; b.box(f, x - w / 2 + .1, x + w / 2 - .1, y0 + .04, y1, .12, .3); n = max(1, round(w / .75)); iw = w - .36
    for i in range(n): a = x - iw / 2 + iw * i / n; b.box(f, a + .008, a + iw / n - .008, y0, y1 - .18, .3, .46); b.box(f, a + .008, a + iw / n - .008, y1 - .26, y1 - .06, .44, .86)
    for s in (-1, 1): xx = x + s * (w / 2 - .09); b.box(f, xx - .09, xx + .09, y0 + .02, y1, .12, .58); b.tube(f, (xx, y0 + .008, .58), (xx, y1 - .01, .58), .095, n=20)
    b.tube(f, (x - w / 2 + .1, y1 - .08, .86), (x + w / 2 - .1, y1 - .08, .86), .07, n=14); [b.tube(wood(leg, .5), (x + s * (w / 2 - .12), yy, 0), (x + s * (w / 2 - .12), yy, .13), .025, n=8) for s in (-1, 1) for yy in (y0 + .1, y1 - .1)]
    for dx, cc in cushions: q = fabric(cc); cushion(b, x + dx, y1 - .36, .62, cc, .36, q)


def cushion(b, x, y, z, c, s=.34, m=None):
    f = m or fabric(c); n = 7; q = lambda u, v, d: (x + u * s / 2, y + d * (1 - abs(u) ** 3) * (1 - abs(v) ** 3) * .11, z + v * s / 2)
    for d in (-1, 1):
        for i in range(n):
            for j in range(n): u0, u1, v0, v1 = [-1 + 2 * t / n for t in (i, i + 1, j, j + 1)]; b.poly(f, [q(u0, v0, d), q(u1, v0, d), q(u1, v1, d), q(u0, v1, d)][::-d], True)


def armchair(b, x, y=1.9, c="#6a3f7a", w=.85, **k): sofa(b, x, y, w, c, .78, **k)


def rug(b, x, y, w, d, c="#8a3a34", c2="#d9c08a", border="#5a2422", round_=False):
    if round_: b.lathe(rugmat(c, c2), x, y, [(0, .012), (w / 2 - .08, .012)], 48); b.lathe(fabric(border), x, y, [(w / 2 - .08, .013), (w / 2, .013), (w / 2, 0)], 48); return
    b.box(fabric(border), x - w / 2, x + w / 2, y - d / 2, y + d / 2, 0, .01); b.box(rugmat(c, c2), x - w / 2 + .08, x + w / 2 - .08, y - d / 2 + .08, y + d / 2 - .08, .0, .014)


def plant(b, x, y, h=1.1, c="#3f7a3a", pot="#c9beb0", seed=1, kind="leafy"):
    r = random.Random(seed); b.lathe(plaster(pot, .15) if pot != "clay" else paint("#b5633f", .7), x, y, [(0, 0), (.12, 0), (.17, .3), (.18, .32), (.15, .32), (.14, .28), (0, .28)], 22); lf = K.leaf(c)
    if kind == "leafy":
        for i in range(26):
            a = r.uniform(0, 6.28); t = r.uniform(.25, 1); z = .3 + (h - .3) * t; rr = .1 + .26 * r.random() * (h / 1.1); tip = (x + rr * 1.5 * math.cos(a), y + rr * 1.5 * math.sin(a), z + r.uniform(-.05, .12)); mid = (x + rr * .8 * math.cos(a), y + rr * .8 * math.sin(a), z + .08); s = .055; u = (-math.sin(a) * s, math.cos(a) * s); b.tube(plain("#4a6a34", .8), (x, y, .28), mid, .004, n=4, caps=False); b.poly(lf, [(x + rr * .5 * math.cos(a), y + rr * .5 * math.sin(a), z), (mid[0] + u[0], mid[1] + u[1], mid[2]), tip, (mid[0] - u[0], mid[1] - u[1], mid[2])])
    else:
        for i in range(16): a = r.uniform(0, 6.28); hh = h * r.uniform(.6, 1); d = r.uniform(.05, .22); s = .03; b.poly(lf, [(x + .03 * math.cos(a) - s * math.sin(a), y + .03 * math.sin(a), .28), (x + .03 * math.cos(a) + s * math.sin(a), y + .03 * math.sin(a), .28), (x + d * math.cos(a) + s * .5, y + d * math.sin(a), hh * .75), (x + d * 1.3 * math.cos(a), y + d * 1.3 * math.sin(a), hh)])


def hanging_plant(b, x, y, z=2.2, h=3.05, seed=2): b.tube(plain("#8a7a5a"), (x, y, h), (x, y, z + .12), .004, n=4); b.lathe(plaster("#d9d0c0", .1), x, y, [(0, z - .02), (.09, z), (.13, z + .13)], 18); r = random.Random(seed); lf = K.leaf("#4a8a3e"); [b.poly(lf, [(x + d * math.cos(a), y + d * math.sin(a), zz), (x + d * math.cos(a) + .03, y + d * math.sin(a), zz - .05), (x + d * math.cos(a), y + d * math.sin(a), zz - .11), (x + d * math.cos(a) - .03, y + d * math.sin(a), zz - .05)]) for a, d, zz in ((r.uniform(0, 6.28), r.uniform(.08, .2), z + .16 - r.random() ** 1.5 * .55) for _ in range(70))]


# ---------------------------------------------------------------- camera and render
def camera(focus=None):
    sc = bpy.context.scene; cam = bpy.data.cameras.new("c"); cam.type = "PERSP"; cam.sensor_fit = "HORIZONTAL"; w = WIDE / PPM; cam.angle = 2 * math.atan(w / 2 / D); hz = FEET - ZC * PPM; cam.shift_y = (hz - 320) / WIDE; o = bpy.data.objects.new("c", cam); sc.collection.objects.link(o); sc.camera = o; o.rotation_euler = (math.radians(90), 0, 0); o.location = ((X0 + WIDE / 2 - 390) / PPM, -D, ZC); cam.clip_end = 60


def world(level=.5, c="#fff2e2"):
    sc = bpy.context.scene; w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes.get("Background") or w.node_tree.nodes.new("ShaderNodeBackground"); bg.inputs[0].default_value = K.lin(c); bg.inputs[1].default_value = level


def render(path, scale=1.25, samples=40, exposure=0.0):
    sc = bpy.context.scene; camera(); sc.render.engine = "CYCLES"; c = sc.cycles; c.device = "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .05; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 7; c.diffuse_bounces = 4; c.glossy_bounces = 3; c.transparent_max_bounces = 12; c.sample_clamp_indirect = 3; c.caustics_reflective = False; c.caustics_refractive = False; c.use_light_tree = True
    K.render_device(c)
    sc.render.film_transparent = True; sc.render.resolution_x = round(WIDE * scale); sc.render.resolution_y = round(640 * scale); sc.render.resolution_percentage = 100; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = exposure; sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"; sc.render.filepath = path; bpy.ops.render.render(write_still=True)
