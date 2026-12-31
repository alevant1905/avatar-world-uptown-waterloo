"""street.py - dev tool (not part of the game). Bakes the realistic street into art/.

    pip install bpy pillow
    python scripts/street/street.py bake day                # every tile for one mood
    python scripts/street/street.py bake night 4 5 6        # only some tiles
    python scripts/street/street.py bake all                # all four moods
    python scripts/street/street.py look day 5400 6600 out.png [scale] [samples]
    python scripts/street/street.py sprites                 # cars, bus, project rewards
    python scripts/street/street.py skyline                 # the towers behind the street
    python scripts/street/sky.py                            # the clouds

moods: day, night, winter, winternight. Where things stand is decided in layout.py; the buildings
themselves are in uptown.py (from photographs, see SOURCES.md) and landmarks.py."""
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import kit as K
import parts as P
import landmarks as L
import uptown as U
import layout as A
from kit import Batch, paint, metal, brick, stone, plaster, wood, S
from layout import X, D

W, TILE = A.W, A.TILE
LEFT = -A.SHIFT        # the left end of the street in the 3D world (see layout.py)
SAMPLES = 26
ART = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "art"))
MODS = []
END = A.ROAD_END                                                   # the road stops where the park begins
KING_E, SOUTH, SQ0, SQ1 = X("lane_univ_e"), X("lane_south"), X("square"), X("s15")
LANES = [(x, w) for n, x, w in A.LANES if n != "lane_tracks"]      # side streets, each with a zebra crossing
OPEN = [("start", 478), ("bikes", 474), ("green", 484), ("trees1", 478), ("dawb", 486), ("gap0", 480), ("stop", 486), ("gap1", 486), ("gap2", 486), ("gap3", 484), ("gap4", 482), ("gap5", 480), ("gap6", 480), ("gap7", 484), ("gap8", 482), ("gap9", 482)]
LOW = ["mortys", "ethels", "caesar", "twin", "seven", "gtr", "tims", "h87", "square", "market", "station"]      # low roofs with treetops showing behind


def mod(x0, x1):
    def deco(f):
        MODS.append((x0, x1, f)); return f
    return deco


def block(name): return mod(X(name), X(name) + A.P[name][1])


# ------------------------------------------------------------------ ground
def street_edges(a, b):
    """Drainage, ironwork, patched edges and leaves along the gutter."""
    g = Batch()
    iron, slot = metal("#515050", .64, .48), K.plain("#111213", .93)
    rim = metal("#94887c", .52, .6)
    leaves = [K.plain(c) for c in ("#9e702f", "#b4a139", "#774731", "#80733a")]
    for i in range(math.floor(a / 355), math.ceil(min(b, END) / 355)):
        r = random.Random(201 + 941 * i)
        px = 355 * i + r.randrange(60, 295)
        if px >= END or any(x - 48 < px < x + w + 48 for x, w in LANES): continue
        x, y = px / S, K.depth(593)
        if i % 2 == 0:
            g.box(iron, x - .48, x + .48, y - .65, y, -.14, -.12)
            g.box(slot, x - .4, x + .4, y - .59, y, -.12, -.112)
            for j in range(9):
                u = x - .4 + j * .1
                g.box(iron, u - .018, u + .018, y - .61, y, -.112, -.10)
            g.box(slot, x - .42, x + .42, y - .012, y, -.12, -.034)
        else:
            cy = y - r.uniform(1.1, 1.7)
            for radius, z, mat in ((.46, -.124, slot), (.425, -.118, rim), (.4, -.109, iron)):
                g.tube(mat, (x, cy, -.14), (x, cy, z), radius, n=32)
            for j in range(-3, 4):
                u = x + j * .1
                g.box(slot, u, u + .026, cy - .23, cy + .23, -.11, -.10)
        if not K.WINTER:
            for j in range(35):
                u = x + r.gauss(0, 1.22)
                v = y + r.choice([-.13, .6, 1.4, 3.65]) + r.uniform(-.25, .25)
                z = -.125 if v < y else .014
                w = r.uniform(.02, .064)
                g.poly(r.choice(leaves), [(u-w,v,z), (u,v-w,z+.015), (u+w,v,z), (u,v+w,z+.027)])
    g.flush("ironwork")


def opposite_trees(a, b):
    """Canopies outside the shot cast soft branch shadows and appear in glass."""
    for i in range(math.floor(a / 740) - 2, math.ceil(b / 740) + 1):
        r = random.Random(i * 3217 + 81)
        x = (i * 740 + r.randint(60, 400)) / S
        loc = (x, -r.uniform(9.7, 11.8), 0)
        scale = r.uniform(1.18, 1.46)
        for mesh in P.tree_mesh("park", 1 + i % 2):
            if mesh:
                o = P.put(mesh, loc, i * 2.44, scale)
                o.visible_camera = False


def ground(a, b):
    a, b = max(a, LEFT - 400), min(b, W + 400)
    g = Batch(); d = K.depth

    def band(m, x0, x1, s0, s1, z=0.0, th=.3):
        x0, x1 = max(x0, a), min(x1, b)
        if x1 > x0: g.box(m, x0 / S, x1 / S, d(s1), d(s0) if s0 is not None else 11, z - th, z, skip="u")
    paved = [(X("dawb") + 568, X("dawb") + 708, 503, 551), (X("dawb") + 72, X("dawb") + 244, 511, 543)]
    for name, centre, sy in (("h81", 199, 545), ("h85", 77, 533), ("h87", 125, 521)):
        paved.append((X(name)+centre-29, X(name)+centre+29, sy, 551))
    walk = K.pavers(); curb = stone("#a39c90", (1.8, .3)); road = K.asphalt(); line = paint("#e9e4d6", .7, .7); unit = K.pavers("#6f6a66", (.22, .11), .5, .006, .16); bike = K.pavers("#77726c", (3, 3), 0, .004, .05); gn = paint("#4d9a5b", .8, .6)
    # Albert Street: lawns behind the sidewalk
    band(K.soil(), LEFT - 400, KING_E, None, 551); band(walk, LEFT - 400, KING_E, 551, 582); band(K.soil(), LEFT - 400, KING_E, 582, 589); band(curb, LEFT - 400, KING_E, 589, 593)
    for u, v, r, t in paved: band(K.pavers("#b8aea0", (.6, .6), 0, .008, .12), u, v, r, t, .012, .03)
    # King and Regina: concrete slabs, a strip of dark pavers, then the bike track along the curb
    cuts = sorted((x, x + w) for _, x, w in A.LANES); p = KING_E
    for x0, x1 in [*cuts, (END, END)]:
        if x0 > p: band(walk, p, x0, None, 571); band(unit, p, x0, 571, 577); band(bike, p, x0, 577, 588); band(curb, p, x0, 588, 593)
        p = x1
    for x0, w in LANES:      # the side streets
        band(road, x0, x0 + w, None, 593, .002); band(gn, x0 + 6, x0 + w - 6, 578, 587, .006, .01)
        for e in (x0 - 4, x0 + w - 3): band(curb, e, e + 7, None, 572, .05)
    band(road, LEFT - 400, END, 593, 700, -.14)
    band(K.pavers("#817a70", (2.4, .34), 0, .009, .18), LEFT - 400, END, 593, 597, -.13, .024)
    street_edges(a, b)
    x = LEFT - 310
    while x < END - 80: band(line, x, x + 62, 621, 624, -.135, .02) if not any(l - 70 < x < l + w + 10 for l, w in LANES) and not X("lane_tracks") - 70 < x < X("lane_tracks") + 90 else None; x += 150
    for x0, w in LANES: [band(line, x0 + 2 + i * 15, x0 + 10 + i * 15, 597, 639, -.135, .02) for i in range(int((w - 4) / 15) + 1)]
    # the public square and the station court: stone paving right back to the mall
    pl = K.pavers("#b3a690", (1.1, .55), .5, .008, .1); pl2 = K.pavers("#968a7a", (.55, .55), 0, .008, .12); st = X("station")
    band(pl, SQ0, st, None, 572, .004); band(pl, st, SQ1, 545, 572, .004); band(K.pavers("#7f7a72", (.5, .5), .5, .02, .15), st, SQ1, None, 545, .004)
    for x0 in range(SQ0 + 120, SQ1, 420): band(pl2, x0, x0 + 34, 545, 572, .008, .01)
    # Waterloo Park and Laurel Trail
    band(K.soil(), END, W + 400, None, 700); path = K.soil("#a8977a", "#c4b494", 2.2); band(path, END, W + 400, 553, 579, .012, .02)
    g.flush(); lx0, lw = A.P["lake"]; lc, lr = (lx0 + lw / 2) / S, (lw - 60) / 2 / S + .6; c0, c1 = (X("trail") + 40) / S, W / S
    for x0, x1, s0, s1, dn in ((LEFT, KING_E, 442, 551, 640), (LEFT, KING_E, 582, 589, 700), (END, W, 435, 553, 560), (END, W, 579, 648, 900)):
        x0, x1 = max(x0, a), min(x1, b)
        if x1 > x0:
            def skip(p):      # no grass in the lake or the creek
                in_lake = ((p[:, 0] - lc) / lr) ** 2 + ((p[:, 1] - (d(533) + d(470)) / 2) / ((d(470) - d(533)) / 1.75)) ** 2 < 1
                cx = (p[:, 0] - c0) / (c1 - c0); cy = np.array([d(616 + 9 * math.sin(t * 9) + 4 * math.sin(t * 23)) for t in cx]) if s0 == 579 else 0 * cx
                return in_lake | ((np.abs(p[:, 1] - cy) < .6) & (cx > 0) & (s0 == 579))
            lawn = lambda p: np.any([(p[:, 0] > u / S) & (p[:, 0] < v / S) & (p[:, 1] > d(t)) & (p[:, 1] < d(r)) for u, v, r, t in paved], 0)
            P.grass(x0, x1, s0, s1, dn, skip=skip if x1 > END else lawn, seed=int(s0))


def backdrop(a, b):
    """trees and rooftops behind the low places, so no gap opens onto nothing. Each stretch has its own seed, so stretches never disturb each other"""
    spans = [(X(n) - 20, X(n) + A.P[n][1] + 30, sy, 0) for n, sy in OPEN] + [(X(n), X(n) + A.P[n][1], 452, 1) for n in LOW] + [(END - 20, W + 200, 474, 0)]
    for x0, x1, sy, far in spans:
        r = random.Random(x0 + A.SHIFT if x0 < X("dawb") else x0); x = x0 + (40 if not far else 60)
        while x < x1:
            kd = r.choice(["maple", "park", "maple", "spruce"] if x > END else ["maple", "park", "maple"]); dy, h, sd, k = r.uniform(0, 22), r.uniform(6, 8.5), 1 + r.randrange(4), r.uniform(.8, 1.05)
            if a - 330 < x < b + 330:
                if kd == "spruce": P.spruce(x, sy - 50 - dy * .6, h, int(x))
                else: P.tree(x, sy - 50 - dy, kd, sd, k)
            x += r.uniform(120, 215)
    cols = ["#8a5a46", "#a08468", "#7d5a4a", "#9a8a70"]
    for i, (x0, w) in enumerate(LANES):          # houses closing the view down each side street
        if a - 200 < x0 < b + 200:
            q = Batch((x0 - 14) / S, 10.5); w2 = (w + 28) / S; c = cols[i % 4]; q.box(brick(c, K.shade(c, .8)), 0, w2, 0, .3, 0, 4.6); q.along_y(K.shingle("#4b4a4e"), [(-.2, 4.6), (w2 + .2, 4.6), (w2 / 2, 6.0)], -.2, .3); [K.sash(q, x, x + .55, z, z + 1.1, -.02, paint("#ece6d8")) for x in (.35, w2 - .9) for z in (.9, 3.0)]; q.flush(); P.tree(x0 + w * .5, 420, "maple", 1 + i % 4, .7)
    if a - 330 < X("conrad") + 175 + 330 and X("conrad") + 175 < b + 330: U.tower(X("conrad") + 175, 330)


# ------------------------------------------------------------------ the buildings
for _n in ("library", "carnegie", "h81", "h85", "h87", "dawb", "science", "mortys", "ethels", "caesar", "midnight", "rebel", "crown", "n52", "n50", "twin", "carryon", "seven", "longhaul", "theatre", "n14", "n10", "hotel2", "s2", "central", "letter", "s42", "s44", "words",
           "button", "gtr", "cityhall", "kci", "starbucks", "wears", "shops", "s15", "bank", "madras", "n13", "conrad", "n17", "n21", "n23", "cibc", "n31", "post", "kraft", "n47", "dald", "n55", "marsland", "huether", "n77", "roost", "n99", "tims", "macgregor", "plaza", "gallery", "perimeter", "lofts"):
    MODS.append((X(_n), X(_n) + A.P[_n][1], lambda n=_n: getattr(U, n)(*A.P[n])))
MODS.append((X("lane_tracks"), X("lane_tracks") + 90, lambda: U.tracks(*A.P["lane_tracks"])))


# ------------------------------------------------------------------ Albert Street
@mod(LEFT, X("carnegie"))
def _():
    P.tree(LEFT + 20, 474, "street", 1); P.street_sign(LEFT + 66, "Erb St W", 551); P.street_sign(LEFT + 560, "Albert St", 551); x = D("bike"); P.bike_rack(x, 550, 4, ("#1f7f86", "#c0392b", "#e0a733")); P.signpost(x, ["WILLIS WHEELS"], 540, 2.5, .52, 1.95, "#24508f", "#ffffff", "sans"); P.lamp(X("library") + 8, 549); P.tree(X("bikes") + 20, 474, "street", 4, .95); [P.bush(X("library") + o, 541, .3, seed=o) for o in (30, 66)]


@block("green")
def _():
    x = D("gazebo"); L.gazebo(x); P.lamp(X("green") + 14, 549); P.lamp(X("green") + 322, 549); P.tree(x - 122, 520, "young", 2, .95); P.tree(x + 128, 516, "young", 3, .9); P.signpost(x - 100, ["CARNEGIE GREEN"], 547, 1.5, .4, 1.0, "#24583d", posts="#6e4a2d"); P.bench(x + 112, 549)


@mod(X("h81"), X("dawb"))
def _():
    P.mailbox(X("h85") + 286, "85", 551); P.hydrant(X("h81") + 10, 552); littlelibrary(X("h85") + 14); P.tree(X("trees1") + 34, 538, "young", 3, .92); x = X("h85"); [P.bush(x + o, 541, r, seed=i, flowers=f) for i, (o, r, f) in enumerate(((172, .4, None), (205, .34, ["#f2f0ea"]), (236, .4, None)))]; P.spruce(x + 262, 536, 1.5, 7); P.bench(X("trees1") + 20, 551)


def littlelibrary(px):
    b = P.at(px, 549); w = wood("#7a5233", .6, axis=2); b.box(w, -.05, .05, -.05, .05, 0, 1.0); r = paint("#356a5c", .5); b.box(r, -.3, .3, -.2, .2, 1.0, 1.5); b.box(K.glass(reflect=.15), -.24, .24, -.215, -.21, 1.06, 1.45); b.box(K.plain("#2a2420"), -.26, .26, -.2, -.19, 1.03, 1.47)
    q = random.Random(2); x = -.23
    while x < .2: bw = q.uniform(.03, .05); b.box(K.plain(q.choice(K.GOODS), .6), x, x + bw * .9, -.209, -.2, 1.06, 1.06 + q.uniform(.24, .34)); x += bw
    b.along_y(K.shingle("#5d4a42"), [(-.4, 1.5), (.4, 1.5), (0, 1.78)], -.28, .28); K.text(b, "FREE BOOKS", 0, -.21, 1.52, .07, paint("#ffffff"), "sans", .5, .002); b.flush()


@block("dawb")
def _():
    x = X("dawb"); P.lamp(x + 254, 549); P.lamp(x + 1026, 549); P.bench(x + 392, 551); P.signpost(x + 38, ["WILFRID LAURIER", "UNIVERSITY"], 549, 1.7, .62, .95, "#4b2a78", "#f3d27a", "serif", posts="#3a2a52")
    [P.bush(x + o, 541, r, seed=o) for o, r in ((300, .34), (336, .3), (460, .34), (500, .3), (780, .32), (820, .34), (860, .3), (930, .32), (968, .34))]; U.ivywall(x + 158, 498, 3.9, 2.3)


@mod(X("science"), KING_E)
def _(): L.src(X("src") + 10, 150); x = X("science"); [P.bush(x + o, 540, .34, seed=o) for o in (26, 60, 250, 292, 334, 470, 516, 556)]; P.lamp(x + 214, 549); P.bench(X("src") + 60, 550)


# ------------------------------------------------------------------ street furniture along King and Regina
def bollard(px, sy=586):
    b = P.at(px, sy); b.tube(K.plain("#1b1d1f", .5), (0, 0, 0), (0, 0, .85), .05, n=10); [b.tube(K.plain("#f2efe6", .4), (0, 0, z), (0, 0, z + .09), .052, n=10) for z in (.55, .7)]; b.flush()


def bigplanter(px, seed=1, sy=549):
    """the square charcoal planters the city sets out, with grasses and asters"""
    b = P.at(px, sy); m = plaster("#4a4b4e", .3); b.box(m, -.42, .42, -.38, .38, 0, .72); b.box(K.soil("#3b2c20", "#4a3828"), -.37, .37, -.33, .33, .7, .73); b.flush()
    if not K.WINTER: P.flowers_at(b, (-.38, .38, -.32, .32, .72), ("#a44a9a", "#c05fb0", "#7a4a8c"), 260, seed, .2); q = P.at(px, sy); r = random.Random(seed); [q.tube(K.plain(r.choice(["#5a3a44", "#7a5a5a", "#6d6a45"]), .8), (r.uniform(-.1, .1), 0, .72), (r.uniform(-.4, .4), r.uniform(-.1, .1), r.uniform(1.15, 1.55)), .008, .002, 4, False) for _ in range(34)]; q.flush()


def treeguard(px, sy=546, seed=1, scale=.82):
    """a young street tree between the two white hoops that stand all along King Street"""
    P.tree(px, sy, "young", seed, scale); b = P.at(px, sy); m = paint("#e9ebec", .3, .1)
    for s in (-1, 1): pts = [(s * (.22 + .3 * (z / 2.3) ** 2.2), 0, z) for z in (0, .6, 1.2, 1.7, 2.05, 2.3)]; [b.tube(m, p, q, .032, n=8) for p, q in zip(pts, pts[1:])]
    b.flush()


@mod(KING_E, SOUTH + 90)
def _():
    P.traffic_light(X("lane_univ_e") + 84, 550); P.traffic_light(X("lane_erb_e") + 86, 550)
    for n, t in (("lane_univ_e", "University Ave"), ("lane_central_e", "Central St"), ("lane_princess_e", "Princess St E"), ("lane_dupont_e", "Dupont St E"), ("lane_erb_e", "Erb St E"), ("lane_william", "William St"), ("lane_south", "King St S")): P.street_sign(X(n) - 6, t, 550)
    x = D("bus"); P.bus_shelter(x, 548); kiosk(D("kiosk")); P.bench(x + 74, 549); P.tree(X("stop") + 312, 500, "street", 3, .95); [P.bush(X("stop") + o, 531, .4, seed=o) for o in range(20, 335, 38)]; P.tree(X("gap1") + 50, 506, "street", 2, .9); [P.bush(X("gap1") + o, 533, .36, seed=o) for o in (14, 46, 82)]
    for n, o, c in (("mortys", 6, "#7a1f2b"), ("ethels", 274, "#1f4d6b"), ("midnight", 4, "#24583d"), ("crown", 4, "#7a1f2b"), ("n50", 4, "#1f4d6b"), ("twin", 425, "#24583d"), ("seven", 266, "#7a1f2b"), ("theatre", 4, "#1f4d6b"), ("hotel2", 4, "#24583d"), ("central", 2, "#7a1f2b"), ("s42", 4, "#1f4d6b"), ("button", 4, "#24583d"), ("cityhall", 3, "#7a1f2b"), ("gap8", 60, None)): P.lamp(X(n) + o, 550, banner=c)
    [bigplanter(X(n) + o, i) for i, (n, o) in enumerate((("caesar", 90), ("crown", 250), ("n52", 196), ("carryon", 200), ("theatre", 160 - 118), ("n10", 14), ("s2", 14), ("s2", 300), ("s44", 178), ("words", 20)))]
    [treeguard(X(n) + o, 547, i % 4 + 1, .56 if n == "s44" else .82) for i, (n, o) in enumerate((("caesar", 12), ("midnight", 196), ("n52", 24), ("n50", 178), ("n14", 12), ("hotel2", 230), ("central", 214), ("letter", 176), ("s44", 236)))]
    [bollard(X(n) + o) for n, _, w in A.LANES if n.endswith("_e") or n in ("lane_william",) for o in (-22, -9, w + 9, w + 22)]; [P.bin_(X(n) + o, 548) for n, o in (("mortys", 330), ("twin", 14), ("letter", 6), ("gtr", 362))]; P.newsbox(X("midnight") + 22, "#8f2a22"); P.newsbox(X("midnight") + 48, "#25507a", "THE BELL"); P.hydrant(X("crown") + 26, 553); P.aframe(X("seven") + 135 + 58, "Sticky buns", "TODAY", 554); P.aframe(X("n10") + 172, "Latte art", "OPEN", 555); P.bike_rack(X("central") + 292, 551, 2, ("#2d7f86",)); P.bench(X("s2") + 372, 549); P.bench(X("gap7") + 50, 549); [P.bush(X("gap7") + o, 536, .34, seed=o) for o in (14, 84)]; P.tree(X("gap7") + 50, 512, "street", 1, .9); P.tree(X("gap8") + 40, 512, "street", 2, .9); P.bench(X("gtr") + 180, 551); P.bike_rack(X("button") + 262, 553, 2, ("#c0392b",))
    b = P.at(X("crown") + 294, 551); L.cat(X("caesar") + 252, 553) if not K.WINTER else None
    if K.WINTER: L.hut(D("snowcone"), "SNOW CONES"); P.string_lights([(x, 4.55 if i % 2 else 4.7) for i, x in enumerate(range(X("caesar"), X("lane_erb_e"), 230))], 12, .26, y=-.75)


def kiosk(px):
    b = P.at(px, 548); m = metal("#26302c", .45); b.box(m, -.45, .45, -.09, .09, 0, 2.5); b.box(paint("#24583d", .4, .1), -.4, .4, -.11, -.08, 2.08, 2.42); K.text(b, "KING ST N\nDIRECTORY", 0, -.115, 2.25, .16, paint("#ffffff"), "sans", .7, .002); b.box(K.plain("#ece7d9", .4), -.38, .38, -.105, -.09, .7, 2.02)
    for i, t in enumerate(("MORTY'S 272", "ETHEL'S 114", "CAESAR BAR 90", "REBEL REBEL 78", "CROWN 56", "PRINCESS TWIN 46", "CARRY-ON 32", "WATAMI 14", "< ACROSS THE ROAD >", "HUETHER 59 · ROOST 85")): K.text(b, t, 0, -.108, 1.92 - i * .125, .085, K.plain("#33424e"), "sans", .68, .001)
    b.along_x(m, [(-.2, 2.5), (.2, 2.5), (0, 2.68)], -.52, .52); b.flush()


@mod(SOUTH, END)
def _():
    P.traffic_light(X("lane_erb_w") + 86, 550); P.traffic_light(X("lane_univ_w") + 84, 550)
    for n, t in (("lane_willis", "Willis Way"), ("lane_erb_w", "Erb St W"), ("lane_dupont_w", "Dupont St W"), ("lane_princess_w", "Princess St W"), ("lane_central_w", "Central St"), ("lane_univ_w", "University Ave")): P.street_sign(X(n) - 6, t, 550)
    for n, o, c in (("starbucks", 4, "#24583d"), ("shops", 4, "#7a1f2b"), ("s15", 4, "#1f4d6b"), ("bank", 402, "#24583d"), ("conrad", 2, "#7a1f2b"), ("cibc", 2, "#1f4d6b"), ("post", 300, None), ("n47", 2, "#24583d"), ("marsland", 6, "#7a1f2b"), ("huether", 222, "#1f4d6b"), ("n77", 366, "#24583d"), ("tims", 4, "#7a1f2b"), ("macgregor", 474, "#1f4d6b")): P.lamp(X(n) + o, 550, banner=c)
    [bigplanter(X(n) + o, i + 20) for i, (n, o) in enumerate((("starbucks", 270), ("shops", 270), ("s15", 240), ("madras", 14), ("n13", 14), ("n21", 80), ("kraft", 14), ("n47", 238), ("huether", 24), ("n77", 14), ("plaza", 220)))]
    [treeguard(X(n) + o, 547, i % 4 + 1) for i, (n, o) in enumerate((("wears", 208), ("bank", 60), ("conrad", 150), ("n17", 150), ("n31", 12), ("n47", 120), ("dald", 14), ("n55", 214), ("huether", 415), ("n77", 230), ("tims", 252), ("plaza", 12)))]
    [bollard(X(n) + o) for n, _, w in A.LANES if n.endswith("_w") or n == "lane_willis" for o in (-22, -9, w + 9, w + 22)]; [P.bin_(X(n) + o, 548) for n, o in (("wears", 12), ("bank", 34), ("cibc", 222), ("marsland", 258), ("roost", 270))]; P.aframe(X("tims") + 214, "Coffee", "HOT & FRESH", 555); P.hydrant(X("n17") + 8, 553); P.bench(X("cibc") + 186, 549); P.bench(X("roost") + 40, 550); P.bike_rack(X("dald") + 180, 551, 2, ("#2d7f86",)); P.patio(X("n23") + 26, "#c9772d", "#f5ecd8", 551); P.tree(X("gap9") + 30, 508, "street", 3, .9); [P.bush(X("gap9") + o, 534, .34, seed=o) for o in (10, 46)]; L.cat(X("huether") + 352, 552) if not K.WINTER else None
    if K.WINTER: P.string_lights([(x, 4.55 if i % 2 else 4.7) for i, x in enumerate(range(X("n13"), X("lane_central_w"), 230))], 12, .26, y=-.75)


# ------------------------------------------------------------------ the public square, market and station
@block("square")
def _():
    x0, w = A.P["square"]; U.square_back(x0 - 10, w + 20); f = D("fountain"); L.fountain(f, 551); P.bench(D("marlowe") + 6, 551); P.patio(x0 + 60, "#a8322d", "#f2ead8", 547); P.planter(f - 106, 543); P.planter(f + 106, 543, seed=4); P.tree(x0 + 116, 488, "street", 1, .9); P.tree(f + 160, 486, "street", 2, .9)
    L.shade_leaf(x0 + 520, 545); L.shade_leaf(x0 + 690, 544); L.bookkiosk(D("books"), 548); L.busker(D("busker"), 547); L.bell(D("bell"), 548); P.bench(x0 + 480, 551); P.planter(x0 + 842, 550); P.planter(x0 + 1000, 550, seed=6); P.lamp(x0 + 446, 549); P.lamp(x0 + 1024, 549); P.bin_(x0 + 830, 551); P.patio(x0 + 684, "#c9772d", "#f5ecd8", 553)
    P.string_lights([(x0 + 446, 3.9), (x0 + 640, 4.0), (x0 + 830, 3.9), (x0 + 1024, 3.9)], 13, .45, y=-1.1)
    if K.WINTER: L.hut(D("holidayMarket"), "HOLIDAY MARKET", "#8f2a22", w=1.7); P.string_lights([(f - 210, 4.1), (f, 4.4), (f + 210, 4.1)], 16, .4, y=-1.0); evergreen(x0 + 190)


def evergreen(px):
    P.spruce(px, 505, 6.2, 9); b = P.at(px, 505); r = random.Random(1)
    for i in range(150):
        z = r.uniform(.5, 5.9); q = (6.2 - z) * .27 * 1.02; a = r.uniform(math.pi, 2 * math.pi); b.ball(K.glow(r.choice(["#ffd27a", "#ff5a4a", "#5ad08a", "#6ab8ff"]), 26 if K.NIGHT else 7), (q * math.cos(a), q * math.sin(a), z), .035, 6)
    b.ball(K.glow("#fff0c0", 30 if K.NIGHT else 6), (0, 0, 6.2), .11, 8); b.flush()


@block("market")
def _():
    x = D("market"); L.arch_sign(x, "UPTOWN FARMERS' MARKET", 9.4, 538, 4.75); L.stall(x - 155, "#a8322d", "#f4efe2", "veg", "PRODUCE"); L.stall(x, "#3f6b45", "#f4efe2", "bake", "BAKERY"); L.stall(x + 155, "#2c5790", "#f4efe2", "flora", "FLOWERS"); P.string_lights([(x - 235, 3.2), (x - 78, 3.35), (x + 78, 3.35), (x + 235, 3.2)], 11, .3, y=-1.5); P.lamp(X("market") + 492, 549); P.tree(X("market") + 20, 486, "maple", 2, .85); P.tree(X("market") + 470, 486, "park", 1, .85)


@block("station")
def _(): x0, w = A.P["station"]; L.parkade(x0 + 330, 300); U.station(x0 + 14, x0 + w - 14); L.triad(D("triad"), 557); P.tree(x0 + 110, 470, "maple", 1); P.tree(x0 + 230, 470, "park", 2, .85); P.lamp(x0 + w - 8, 549)


# ------------------------------------------------------------------ Waterloo Park, then the Laurel Trail
@mod(END, X("farm") + 420)
def _():
    P.signpost(END + 34, ["WATERLOO PARK"], 545, 2.3, .72, 1.45, "#24583d", "#f7efd8", "serif", "#6e4a2d"); L.hill(D("sled")); L.garden(D("cgarden")); P.lamp(X("hill") + 318, 549); P.tree(X("hill") + 466, 510, "maple", 2, .8); U.schoolhouse(*A.P["school"]); P.tree(X("school") + 20, 536, "young", 2, 1.0)
    x = X("farm"); P.lamp(x + 10, 549); L.barn(x + 25); L.split_rail(x - 24, x + 76, 552); L.split_rail(x + 266, x + 356, 552); L.cow(x + 40, 546) if not K.WINTER else None; L.hen(x + 288, 556); L.hen(x + 314, 552, "#e6e0d4", True); L.hay(x + 262, 549); P.tree(x + 384, 540, "young", 4, .8)


@mod(X("picnic"), X("mill") + 400)
def _():
    P.lamp(X("picnic") + 16, 549); L.picnic(D("picnicspot")); P.tree(X("picnic") + 150, 466, "park", 2, .9); L.dogpark(D("dogpark")); L.squirrel(X("dogpark") + 226, 552); P.lamp(X("dogpark") + 240, 549); L.splash(D("splash")); P.bench(X("splash") + 30, 549); P.tree(X("splash") + 296, 476, "maple", 1, .9)
    x = X("lake"); L.lake(x + 40, x + 720); L.boardwalk(x + 90, x + 650); [P.lamp(x + o, 549) for o in (24, 380, 736)]; P.tree(x + 6, 474, "maple", 4, .95); P.tree(x + 744, 476, "maple", 1, .9)
    if not K.WINTER: [L.duck(x + o, y, *q) for o, y, q in ((220, 520, ()), (270, 514, (False,)), (322, 523, (True, True)), (510, 508, (False, True)), (550, 516, ()))]
    else: L.snowman(x + 10, 556)
    m = X("mill"); L.mill(m + 22); P.planter(m + 30, 552); P.tree(m + 14, 545, "young", 3, .85)


@mod(X("trail") - 20, W)
def _():
    x = X("trail"); L.creek(x + 40, W); P.signpost(D("laureltrail"), ["LAUREL TRAIL"], 551, 1.9, .5, 2.25, "#24583d", posts="#6e4a2d", sub="8 KM · LAUREL CREEK"); m = D("mural"); L.muralwall(m - 135)
    [P.tree(x + o, sy, k, i % 4 + 1, z) for i, (o, sy, k, z) in enumerate(((30, 536, "young", 1.0), (200, 480, "park", .9), (330, 478, "maple", .95), (720, 474, "park", .9), (880, 480, "maple", .95), (1010, 474, "park", .9), (1130, 538, "maple", 1)))]; P.lamp(x + 190, 549); P.lamp(m + 170, 549); P.lamp(x + 930, 549); P.bench(x + 830, 551); L.cat(m + 54, 554); [P.bush(x + o, 582 + (o % 5), .22, seed=o, flowers=["#e8a33a", "#8e5fc0"]) for o in (150, 310, 560, 750, 930, 1080)]


# ------------------------------------------------------------------ rendering
def build(mood, a, b):
    K.mode("night" in mood, "winter" in mood); P._trees.clear(); K.reset(7)
    K.world(); K.reflections(a / S, b / S); ground(a - 420, b + 260); backdrop(a, b)
    opposite_trees(a, b)
    for x0, x1, f in MODS:
        if x1 > a - 420 and x0 < b + 260: K.R = random.Random(int(x0 + A.SHIFT if x0 < X("dawb") else x0) * 3 + 1); f()


def tiles(): return [(i, LEFT + i * TILE, min(W, LEFT + (i + 1) * TILE)) for i in range(math.ceil((W - LEFT) / TILE))]


def sprite_scene(mood):
    K.mode("night" in mood, "winter" in mood); P._trees.clear(); K.reset(7); K.world(); K.reflections(0, 20)


def catcher(sy0=480):
    b = Batch(); b.box(K.plain("#777777"), -10, 40, K.depth(700), K.depth(sy0), -.3, 0)
    for o in b.flush("floor"): o.is_shadow_catcher = True


SPRITES = {   # name: (world px x0, x1, y0, y1, builder). Each is drawn with its own shadow on nothing else
    "car-red": (0, 340, 520, 640, lambda: P.car(135, "sedan", "#7a1a1f", 612, True, True)), "car-silver": (0, 340, 510, 640, lambda: P.car(135, "suv", "#a9afb4", 612, True, True)),
    "car-blue": (0, 340, 520, 640, lambda: P.car(135, "hatch", "#1d4672", 612, lights=True)), "car-black": (0, 340, 520, 640, lambda: P.car(135, "sedan", "#17191c", 612, lights=True)), "car-green": (0, 340, 510, 640, lambda: P.car(135, "suv", "#2c4a3a", 612, True, True)),
    "bus": (0, 760, 440, 640, lambda: P.bus(310, 618, True)), "pigeon": (0, 40, 525, 565, lambda: L.pigeon(20, 558)),
    "proj-lights": (0, 760, 300, 420, lambda: P.string_lights([(4, 4.5), (190, 4.3), (380, 4.5), (570, 4.3), (756, 4.5)], 12, .5, y=-1.2)),
    "proj-trees": (0, 460, 250, 570, lambda: [(P.tree(x, 546, "young", i + 1, .95), P.planter(x, 549, 1.1, seed=i)) for i, x in enumerate((80, 230, 380))]),
    "proj-bandstand": (0, 240, 300, 570, lambda: L.bandstand(120)), "proj-fridge": (0, 160, 400, 570, lambda: L.fridge(80)),
}


SKY_W = 2600


def skyline(mood):
    """rooftops and towers a few blocks away; repeats every SKY_W px"""
    sprite_scene(mood); r = random.Random(12); b = Batch(); x = 0; P_ = SKY_W / S
    walls = [brick("#8f5a44", "#7a4a38"), brick("#a98c6a", "#94785a"), plaster("#b9b4a8"), plaster("#8e979e"), stone("#b8ad98", (1.2, .6)), plaster("#a7785a")]
    row = []
    while x < P_ - 2.5:
        w = min(r.uniform(3.2, 7.5), P_ - x); h = r.choice([4.2, 5.0, 5.8, 6.6, 7.5, 9.6, 11.8]) * r.uniform(.9, 1.1); row.append((x, w, h, r.randrange(6), r.random())); x += w + r.uniform(-.2, 1.6)
    trim = paint("#d4cfc1"); steel = metal("#525b65", .55, .4)
    glass = [K.plain(c, .25, .62) for c in ("#223446", "#3f5364", "#52616a", "#273744")]
    for x, w, h, m, q in row:
        for d in (-P_, 0, P_):
            if not -14 < x + d < P_ + 14: continue
            rr = random.Random(int(q * 1e6)); x0 = x + d
            b.box(walls[m], x0, x0 + w, 0, 2, -3, h)
            b.box(steel, x0 - .05, x0 + w + .05, -.12, 2, h, h + .1)
            # Set-back mechanical floors, louvres and rooftop stacks.
            u = x0 + w * (.12 + .34*q); top = h + .32 + .45*q
            b.box(walls[m], u, u + .35*w, .5, 1.5, h, top)
            b.box(trim, u-.05, u+.35*w+.05, .41, 1.55, top, top+.06)
            for z in (top-.14, top-.21, top-.28):
                b.box(steel, u+.08, u+.25*w, .44, .51, z, z+.04)
            for i in range(int(4*q)):
                vent = x0+.86*w-.21*i
                b.tube(steel, (vent,.16,h), (vent,.16,h+.46), .064)
                b.box(steel, vent-.1, vent+.1, .06,.26, h+.45,h+.51)
            n = max(2, int(w / .62)); f = int(h / .82)
            for i in range(n):
                cx = x0 + w * (i + .5) / n
                balcony = m in (0, 2, 3) and i in (0, n-1)
                half = .24 if balcony or m == 3 else .175
                for j in range(f):
                    z = h - .75 - j * .82
                    on = rr.random() < .36
                    pane = rr.choice(glass); light = rr.choice(["#ffbf77", "#fff2d6", "#ffd9a0"])
                    if K.NIGHT and on: pane = K.glow(light, 1.5)
                    b.box(pane, cx-half, cx+half, -.025, .1, z, z+.5)
                    b.box(steel, cx-.016, cx+.016, -.048, 0, z, z+.5)
                    b.box(trim, cx-half-.04, cx+half+.04, -.34 if balcony else -.09, .02, z-.056, z)
                    if balcony:
                        b.box(steel, cx-.28, cx+.28, -.34, -.31, z+.21, z+.25)
                        for dx in (-.26, 0, .26):
                            b.box(steel, cx+dx-.016, cx+dx+.016, -.34, -.31, z, z+.22)
    b.flush()
    for i in range(46):
        x = r.uniform(0, P_); k = r.uniform(.42, .7); sd = 1 + r.randrange(4)
        for d in (-P_, 0, P_):
            if -5 < x + d < P_ + 5: P.tree((x + d) * S, 545, "maple", sd, k)


def webp(png, out, q):
    from PIL import Image
    Image.open(png).save(out, "WEBP", quality=q, method=6, alpha_quality=80); os.remove(png)


def bake(mood, pick):
    """Share the geometry and lighting across neighbouring camera tiles."""
    from PIL import Image
    scale = 1.5
    group = 4
    cells = tiles()
    for start in range(0, len(cells), group):
        batch = cells[start:start + group]
        selected = [cell for cell in batch if not pick or cell[0] in pick]
        if not selected: continue
        a, b = batch[0][1], batch[-1][2]
        build(mood, a, b)
        tmp = os.path.join(ART, f"_{mood}-{start}.png")
        K.render(tmp, a, b, scale, SAMPLES)
        with Image.open(tmp) as strip:
            for i, x0, x1 in selected:
                cell = strip.crop((round((x0-a)*scale), 0, round((x1-a)*scale), strip.height))
                cell.save(os.path.join(ART, f"{mood}-{i}.webp"), "WEBP", quality=87, method=4, alpha_quality=90)
                print("tile", mood, i, flush=True)
        os.remove(tmp)


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "look":
        mood, a, b, out = sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
        build(mood, a, b); K.render(out, a, b, float(sys.argv[6]) if len(sys.argv) > 6 else 1, int(sys.argv[7]) if len(sys.argv) > 7 else 12)
    elif cmd == "skyline":
        import sky
        os.makedirs(ART, exist_ok=True)
        for mood, haze, k in (("day", (196, 214, 229), .38), ("winter", (208, 219, 228), .42), ("night", (28, 36, 66), .2)):
            if len(sys.argv) > 2 and mood not in sys.argv[2:]: continue
            tmp = os.path.join(ART, "_sky.png"); skyline(mood); K.render(tmp, 0, SKY_W, 1, 32, 0, 580); sky.skyline(tmp, os.path.join(ART, f"skyline-{mood}.webp"), haze, k); os.remove(tmp)
    elif cmd == "sprites":
        os.makedirs(ART, exist_ok=True)
        for mood in ("day", "night"):
            for name, (x0, x1, y0, y1, f) in SPRITES.items():
                if len(sys.argv) > 2 and name not in sys.argv[2:]: continue
                sprite_scene(mood); catcher(); f(); tmp = os.path.join(ART, f"_{name}.png"); K.render(tmp, x0, x1, 2, 64, y0, y1); webp(tmp, os.path.join(ART, f"{name}-{mood}.webp"), 84)
    elif cmd == "bake":
        mood = sys.argv[2]; pick = [int(v) for v in sys.argv[3:]]; os.makedirs(ART, exist_ok=True)
        for variant in (("day", "night", "winter", "winternight") if mood == "all" else (mood,)):
            bake(variant, pick)
