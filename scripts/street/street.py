"""street.py - dev tool (not part of the game). Bakes the realistic street into art/.

    pip install bpy pillow
    python scripts/street/street.py bake day                # every tile for one mood
    python scripts/street/street.py bake night 4 5 6        # only some tiles
    python scripts/street/street.py look day 2300 3700 out.png [scale] [samples]
    python scripts/street/street.py sprites                 # cars, bus, project rewards
    python scripts/street/street.py skyline                 # the towers behind the street
    python scripts/street/sky.py                            # the clouds

moods: day, night, winter, winternight. x positions here are world px and must match
STREET_KNOTS and the spot positions in src/world/01-core.js."""
import os, sys, math, random, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit as K
import parts as P
import landmarks as L
from kit import Batch, paint, metal, brick, stone, siding, plaster, cloth, wood, S

W = 15600
TILE = 1040
SAMPLES = 22      # plenty with the denoiser
ART = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "art"))

A, KG, SQ, MK, PK, TR = 2300, 7445, 7445, 10900, 12120, 14500      # where each district begins
MODS = []
CROSS = (2242, 3806, 7362)      # crosswalks, at the laneways


def mod(x0, x1):
    def deco(f):
        MODS.append((x0, x1, f)); return f
    return deco


# ------------------------------------------------------------------ ground
def ground(a, b):
    a, b = max(a, -400), min(b, W + 400)
    g = Batch(); d = K.depth

    def band(m, x0, x1, s0, s1, z=0.0, th=.3):
        x0, x1 = max(x0, a), min(x1, b)
        if x1 > x0: g.box(m, x0 / S, x1 / S, d(s1), d(s0) if s0 is not None else 11, z - th, z, skip="u")
    walk = K.pavers(); curb = stone("#a39c90", (1.8, .3)); road = K.asphalt(); line = paint("#e9e4d6", .7, .7); unit = K.pavers("#8c5c49", (.22, .11), .5, .006, .16)
    # Albert Street: lawns behind the sidewalk
    band(K.soil(), -400, 2245, None, 551); band(walk, -400, 2245, 551, 582); band(K.soil(), -400, 2245, 582, 589); band(curb, -400, 2245, 589, 593)
    # side streets run back between the blocks
    for x0, x1 in ((2245, 2325), (3812, 3888), (7366, 7442)):
        band(K.pavers("#b08a72", (.24, .12), .5, .008, .16), x0, x1, None, 588, .002); band(curb, x0, x1, 588, 593)
    # King Street: concrete slabs with a brick strip along the curb
    for x0, x1 in ((2325, 3812), (3888, 7366)): band(walk, x0, x1, None, 577); band(unit, x0, x1, 577, 588); band(curb, x0, x1, 588, 593)
    band(road, -400, 7600, 593, 700, -.14)
    x = -300
    while x < 7300: band(line, x, x + 62, 621, 624, -.135, .02) if not any(abs(x + 30 - c - 40) < 95 for c in CROSS) else None; x += 150
    for x0 in CROSS: [band(line, x0 + i * 15, x0 + i * 15 + 8, 597, 639, -.135, .02) for i in range(6)]
    # Public Square and the market: stone paving all the way
    pl = K.pavers("#b3a690", (1.1, .55), .5, .008, .1); pl2 = K.pavers("#968a7a", (.55, .55), 0, .008, .12)
    band(pl, 7442, 10180, None, 700); band(pl, 10180, 10860, 545, 700); band(K.pavers("#7f7a72", (.5, .5), .5, .02, .15), 10180, 10860, None, 545); band(pl, 10860, 12130, None, 700)
    for x0 in range(7600, 12100, 420): band(pl2, x0, x0 + 34, 545, 700, .002, .01)
    band(pl2, 7442, 12130, 600, 606, .004, .01)
    # Waterloo Park and Laurel Trail
    band(K.soil(), 12130, W + 400, None, 700); path = K.soil("#a8977a", "#c4b494", 2.2); band(path, 12130, W + 400, 553, 579, .012, .02)
    g.flush()
    for x0, x1, s0, s1, dn in ((0, 2245, 442, 551, 640), (0, 2245, 582, 589, 700), (12130, W, 435, 553, 560), (12130, W, 579, 648, 900)):
        x0, x1 = max(x0, a), min(x1, b)
        if x1 > x0:
            def skip(p):      # no grass in the lake or the creek
                import numpy as np
                in_lake = ((p[:, 0] - 255) / 7.1) ** 2 + ((p[:, 1] - (d(533) + d(470)) / 2) / ((d(470) - d(533)) / 1.75)) ** 2 < 1
                cx = (p[:, 0] - 290.4) / (312 - 290.4); cy = np.array([d(616 + 9 * math.sin(t * 9) + 4 * math.sin(t * 23)) for t in cx]) if s0 == 579 else 0 * cx
                in_creek = (np.abs(p[:, 1] - cy) < .6) & (cx > 0) & (s0 == 579)
                return in_lake | in_creek
            P.grass(x0, x1, s0, s1, dn, skip=skip if x1 > 12130 else None, seed=int(s0))
    P.grass  # noqa


def backdrop(a, b):
    """trees and rooftops behind the low places, so no gap opens onto nothing"""
    r = random.Random(31)
    spans = [(-200, 780, 478), (690, 800, 474), (1040, 1140, 478), (1430, 1660, 480), (2000, 2330, 488), (2510, 2740, 492), (3600, 3625, 500), (8060, 8450, 496), (9530, 9900, 492), (11230, 12100, 492), (12100, W + 200, 474)]
    for x0, x1, sy in spans:
        x = x0 + 40
        while x < x1:      # choose first, then skip: every tile must grow exactly the same trees
            kd = r.choice(["maple", "park", "maple", "spruce"] if x > 8000 else ["maple", "park", "maple"]); dy, h, sd, k = r.uniform(0, 22), r.uniform(6, 8.5), 1 + r.randrange(4), r.uniform(.8, 1.05)
            if a - 330 < x < b + 330:
                if kd == "spruce": P.spruce(x, sy - 50 - dy * .6, h, int(x))
                else: P.tree(x, sy - 50 - dy, kd, sd, k)
            x += r.uniform(120, 215)
    for x0, c in ((2235, "#8a5a46"), (3800, "#a08468"), (7350, "#7d5a4a")):          # houses closing the view down each side street
        if a - 200 < x0 < b + 200:
            q = Batch(x0 / S, 10.5); q.box(brick(c, K.shade(c, .8)), 0, 2.1, 0, .3, 0, 4.6); q.along_y(K.shingle("#4b4a4e"), [(-.2, 4.6), (2.3, 4.6), (1.05, 6.0)], -.2, .3); [K.sash(q, x, x + .55, z, z + 1.1, -.02, paint("#ece6d8")) for x in (.35, 1.2) for z in (.9, 3.0)]; q.flush()


# ------------------------------------------------------------------ Albert Street
@mod(0, 760)
def _(): L.science(); L.src(); P.signpost(92, ["WILFRID", "LAURIER", "UNIVERSITY"], 541, 1.55, 1.2, 1.05, "#1b1b1d", "#e3b11f", "sans", "#5a5a5c", sub="75 UNIVERSITY AVE W"); P.tree(22, 538, "young", 2); P.tree(726, 538, "young", 3, .92); [P.bush(x, 540, .34, seed=i) for i, x in enumerate((190, 236, 440, 486, 520, 580, 632, 676))]; P.lamp(140, 549); P.bench(610, 548)


@mod(740, 1120)
def _(): L.house85(); [P.bush(x, 541, .36, seed=i, flowers=f) for i, (x, f) in enumerate(((796, ["#f2f0ea"]), (836, None), (1002, ["#d8345f"]), (1034, None)))]; P.mailbox(1062, "85", 551); P.hydrant(752, 552); littlelibrary(1098)


def littlelibrary(px):
    b = P.at(px, 549); w = wood("#7a5233", .6, axis=2); b.box(w, -.05, .05, -.05, .05, 0, 1.0); r = paint("#356a5c", .5); b.box(r, -.3, .3, -.2, .2, 1.0, 1.5); b.box(K.glass(reflect=.15), -.24, .24, -.215, -.21, 1.06, 1.45); b.box(K.plain("#2a2420"), -.26, .26, -.2, -.19, 1.03, 1.47)
    q = random.Random(2); x = -.23
    while x < .2: bw = q.uniform(.03, .05); b.box(K.plain(q.choice(K.GOODS), .6), x, x + bw * .9, -.209, -.2, 1.06, 1.06 + q.uniform(.24, .34)); x += bw
    b.along_y(K.shingle("#5d4a42"), [(-.4, 1.5), (.4, 1.5), (0, 1.78)], -.28, .28); K.text(b, "FREE BOOKS", 0, -.21, 1.52, .07, paint("#ffffff"), "sans", .5, .002); b.flush()


@mod(1120, 1640)
def _(): L.library(); P.lamp(1450, 549); P.bike_rack(1520, 550, 4, ("#1f7f86", "#c0392b", "#e0a733")); P.signpost(1520, ["WILLIS WHEELS"], 540, 2.5, .52, 1.95, "#24508f", "#ffffff", "sans", sub=None); P.bench(1608, 549); P.tree(1470, 474, "street", 4, .95)


@mod(1640, 2245)
def _(): L.carnegie(); L.gazebo(); [P.bush(x, 540, .36, seed=i, flowers=f) for i, (x, f) in enumerate(((1670, None), (1712, ["#d8345f", "#ffffff"]), (1944, ["#d8345f", "#ffffff"]), (1988, None)))]; P.lamp(2008, 549); P.tree(2036, 520, "young", 2, .95); P.signpost(2052, ["CARNEGIE GREEN"], 547, 1.5, .4, 1.0, "#24583d", posts="#6e4a2d"); P.street_sign(2238, "Albert St", 551)


# ------------------------------------------------------------------ King Street
def shop(x0, w, o): MODS.append((x0, x0 + w, lambda: K.commercial(x0, w + 3.4, o())))


ivory, black, green, cream = "#e9e2d2", "#1d2023", "#1f3b34", "#f4eedf"


@mod(2330, 2515)
def _(): K.commercial(2340, 170, dict(wall=brick("#7a6049", "#64503c", "#a3967f"), trim=stone("#b3a68f"), frame=metal("#2a2622", .45), up=3, floor=2.75, wh=1.9, ww=1.0, bays=2, cols=2, rows=2, lintel="flat", top="flat", parapet=1.6, belt=True, shops=[dict(name="LOLOAN", sub="LOBBY BAR · 14 PRINCESS ST W", sign=paint("#12352b", .4), fg=metal("#e8c872", .3), face="deco", style="bar", wallc="#2f5a4a", lamp="#ffc987", door=.98, tile=stone("#3d3027"))]))


@mod(2515, 2735)
def _(): kiosk(2545); P.bus_shelter(2650, 548); P.tree(2590, 500, "street", 2); P.tree(2690, 496, "street", 3, .95); [P.bush(x, 531, .4, seed=x) for x in range(2540, 2735, 38)]; P.street_sign(2336, "Princess St W", 549)


def kiosk(px):
    b = P.at(px, 548); m = metal("#26302c", .45); b.box(m, -.45, .45, -.09, .09, 0, 2.5); b.box(paint("#24583d", .4, .1), -.4, .4, -.11, -.08, 2.08, 2.42); K.text(b, "KING ST N\nDIRECTORY", 0, -.115, 2.25, .16, paint("#ffffff"), "sans", .7, .002); b.box(K.plain("#ece7d9", .4), -.38, .38, -.105, -.09, .7, 2.02)
    for i, t in enumerate(("MORTY'S 272", "ETHEL'S 114", "CAESAR BAR 90", "ROOST 85", "HUETHER 59", "DALDONGNAE 51", "PRINCESS TWIN 46", "POST OFFICE 35", "WATAMI 14", "PUBLIC SQUARE  >")): K.text(b, t, 0, -.108, 1.92 - i * .125, .085, K.plain("#33424e"), "sans", .68, .001)
    b.along_x(m, [(-.2, 2.5), (.2, 2.5), (0, 2.68)], -.52, .52); b.flush()


shop(2740, 220, lambda: dict(wall=brick("#8a4632", "#6f3626"), trim=paint("#e3d8c0"), frame=paint("#22332c", .4), up=1, floor=3.0, rise=.3, lintel="arch", lintelm=brick("#a5583f", "#8a432f"), bays=3, brackets=5, shops=[dict(name="Morty's Pub", sub="272 KING ST N", sign=paint("#1f3d2f", .4), fg=paint("#f3d27a", .4), face="slab", style="bar", wallc="#8a5a3a", door=.5, awning=cloth("#274f3b"))]))


@mod(2966, 3300)
def _():      # the plaza shared by Second Cup (255) and Plutus (247)
    pn = plaster("#d9cfbd", .35); K.commercial(2966, 334, dict(wall=pn, trim=metal("#3b4044", .45), frame=metal("#26292c", .4), up=0, parapet=1.9, ground=3.9, pier=.35, pierm=stone("#a89a84", (.6, .28)), top="flat", bays=1, ground_cornice=False, shops=[dict(name="SECOND CUP", sub="CAFÉ · 255 KING ST N", sign=paint("#2a2220", .4), fg=paint("#f2e8d5", .4), face="sans", style="cafe", wallc="#b98f63", door=.98, a=0, b=.5, bulk=.2), dict(name="Plutus Greek", sub="247 KING ST N · UNIT 1A", sign=paint("#175a9c", .4), fg=paint("#ffffff", .4), face="serif", style="cafe", wallc="#dfe8ee", door=.02, a=.5, b=1, bulk=.2, awning=cloth("#1f64a8", "#f4f1e8"))]))


@mod(3300, 3615)
def _(): L.macgregor(); P.tree(3318, 470, "street", 1); P.tree(3604, 474, "street", 2); [P.bush(x, 533, .3, seed=x) for x in (3360, 3400, 3520, 3566)]


shop(3622, 188, lambda: dict(wall=brick("#4c3b45", "#3a2d36", "#80727a", painted=True), trim=paint("#b24a72", .5), frame=paint("#17141c", .4), up=1, floor=3.0, wh=1.6, bays=2, ww=1.15, lintel="flat", top="brick", cap=paint("#1c1820"), shops=[dict(name="ETHEL'S LOUNGE", sub="114 KING ST N", sign=paint("#17121d", .4), fg=K.glow("#ff6fa5", 3.0), face="script", style="bar", wallc="#6a3040", lamp="#ff9fb8", door=.98, size=.42)]))


@mod(3812, 3888)
def _(): P.lamp(3800, 551); P.street_sign(3893, "King St N", 551)


shop(3890, 220, lambda: dict(wall=stone("#b99f7c", (.5, .22), .9), trim=paint("#e6dcc6"), frame=paint("#4a2418", .4), up=1, floor=3.0, bays=3, lintel="hood", brackets=4, shops=[dict(name="Tim Hortons", sub="109 KING ST N", sign=paint("#96191f", .35), fg=paint("#ffffff", .35), face="round", style="bakery", wallc="#a87a4d", door=.5)]))
shop(4113, 185, lambda: dict(wall=brick("#c4a06c", "#ab8550", "#cbbd9f"), trim=stone("#cbbfa6"), frame=paint(green, .4), up=2, floor=2.75, wh=1.65, bays=3, ww=.72, lintel="hood", top="brick", shops=[dict(name="1858 Caesar Bar", sub="90 KING ST N", sign=paint("#6f1a26", .4), fg=paint("#f7ead0", .4), face="roman", style="bar", wallc="#6b3b30", door=.98)]))
shop(4301, 185, lambda: dict(wall=plaster("#3b4763", .5), trim=paint("#c9d2e0", .5), frame=paint("#14182a", .4), up=1, floor=3.0, bays=2, ww=1.0, cols=2, rows=2, lintel="flat", top="cornice", brackets=4, shops=[dict(name="Midnight Run", sub="CAFÉ · 84 KING ST N", sign=paint("#141a30", .4), fg=paint("#f0d68a", .4), face="deco", style="cafe", wallc="#5a628a", door=.02)]))
shop(4489, 190, lambda: dict(wall=brick("#96452f", "#7b3524"), trim=stone("#c9bca2"), frame=paint("#2b2320", .4), up=2, floor=2.75, wh=1.7, bays=2, ww=.9, rise=.26, lintel="arch", key=stone("#c9bca2"), top="cornice", brackets=5, shops=[dict(name="ROOST", sub="85 KING ST N", sign=paint("#5a2340", .4), fg=paint("#f6e3c4", .4), face="tall", style="bar", wallc="#8a5a48", door=.5, awning=cloth("#5a2340"))]))
shop(4682, 180, lambda: dict(wall=plaster("#2b2b41", .5), trim=paint("#e0b84e", .5), frame=paint("#0f1018", .4), up=1, floor=2.9, bays=2, ww=1.05, rows=2, lintel="flat", top="gable", cap=paint("#e0b84e", .5), shops=[dict(name="REBEL REBEL", sub="VINYL · VINTAGE · 78 KING ST N", sign=paint("#0f1018", .4), fg=paint("#ffcf55", .4), face="tall", style="books", wallc="#6a4a7a", door=.5)]))
MODS.append((4866, 5286, lambda: L.huether()))
shop(5290, 180, lambda: dict(wall=brick("#5a4a44", "#473a35", "#8d8178", painted=True), trim=paint("#d5b25e", .5), frame=paint("#17131f", .4), up=2, floor=2.75, wh=1.65, bays=2, ww=.95, lintel="hood", top="cornice", brackets=4, shops=[dict(name="CROWN", sub="BAR & SOCIAL · 56 KING ST N", sign=paint("#1f1a33", .4), fg=metal("#e6c062", .3), face="roman", style="bar", wallc="#4a3a5e", door=.98)]))
shop(5473, 185, lambda: dict(wall=siding("#d8c9e2"), trim=paint("#fbf7ee"), frame=paint("#4a2a6a", .4), up=1, floor=3.0, bays=3, ww=.72, cols=1, rows=2, lintel="flat", top="gable", shops=[dict(name="Willis Way Wears", sub="53 KING ST N", sign=paint("#5e2f86", .4), fg=paint("#ffffff", .4), face="script", style="clothes", wallc="#efe6f2", door=.02, awning=cloth("#6f3a9a", "#f7f1fa"))]))
shop(5661, 195, lambda: dict(wall=brick("#7a3230", "#622625", "#9d8478"), trim=paint("#3a2723", .5), frame=paint("#241815", .4), up=1, floor=3.0, bays=2, ww=1.2, cols=3, rows=2, lintel="flat", lintelm=paint("#3a2723", .5), top="flat", shops=[dict(name="DALDONGNAE", sub="KOREAN BBQ · 51 KING ST N", sign=paint("#2b1d1a", .4), fg=paint("#ffcf62", .4), face="cond", style="bar", wallc="#9a5a3a", lamp="#ffb765", door=.98)]))
MODS.append((5859, 6109, lambda: L.princess())); MODS.append((6112, 6442, lambda: L.postoffice()))
shop(6445, 185, lambda: dict(wall=brick("#a8895f", "#8f7149", "#c0b294"), trim=paint("#27405e", .5), frame=paint("#1f3350", .4), up=1, floor=3.0, bays=3, ww=.72, rise=.24, lintel="arch", lintelm=stone("#cbbfa6"), brackets=4, shops=[dict(name="CARRY-ON COMICS", sub="& BOOKS · 32 KING ST N", sign=paint("#1f3b6b", .4), fg=paint("#ffd84f", .4), face="tall", style="books", wallc="#d9c8a0", door=.5)]))
shop(6633, 205, lambda: dict(wall=siding("#dde6d6"), trim=paint("#fbf8ee"), frame=paint("#4a6b48", .45), up=1, floor=3.0, bays=3, ww=.8, cols=2, rows=2, lintel="flat", top="gable", shops=[dict(name="Seven Shores", sub="COMMUNITY CAFE · 10 REGINA ST N", sign=paint("#4a6b48", .45), fg=paint("#fbf7ea", .4), face="serif", style="bakery", wallc="#d9b98a", door=.02, awning=cloth("#557a52", "#f4efe0"))]))
shop(6841, 185, lambda: dict(wall=plaster("#2a3a5a", .45), trim=paint("#54709c", .5), frame=paint("#141d33", .4), up=1, floor=3.0, bays=3, ww=.72, rows=2, lintel="flat", top="cornice", cornm=paint("#1b2740", .5), brackets=3, shops=[dict(name="Watami Sushi", sub="14 KING ST N", sign=paint("#0e1930", .4), fg=paint("#ffdca8", .4), face="round", style="bar", wallc="#c9a06a", door=.98, awning=cloth("#a5302a"))]))
shop(7029, 170, lambda: dict(wall=brick("#b06a4a", "#955539", "#c7b7a0"), trim=paint("#f0e6d0"), frame=paint("#5a3322", .4), up=1, floor=3.0, bays=2, ww=.95, cols=2, rows=2, lintel="flat", top="brick", shops=[dict(name="King St. Café", sub="LATTE ART DAILY", sign=paint("#5b3a26", .4), fg=paint("#f7e7c6", .4), face="script", style="cafe", wallc="#c99a68", door=.5)]))
shop(7202, 160, lambda: dict(wall=stone("#a39a8a", (.55, .24), .9), trim=paint("#e6dfcd"), frame=paint("#17301f", .4), up=1, floor=2.8, bays=2, ww=.8, lintel="hood", top="cornice", brackets=3, shops=[dict(name="The Long Haul", sub="BARBER CO. · 26 REGINA ST N", sign=paint("#17301f", .4), fg=metal("#e8c872", .3), face="slab", style="barber", wallc="#d8d2c2", door=.98)]))


@mod(2740, 7366)
def _():
    for x, bn in ((2962, "#7a1f2b"), (4296, "#1f4d6b"), (4864, "#7a1f2b"), (5656, "#24583d"), (6110, "#7a1f2b"), (6836, "#1f4d6b"), (7200, "#24583d")): P.lamp(x, 551, banner=bn)
    [P.planter(x, 548, .62, seed=i) for i, x in enumerate((3626, 4108, 4486, 5288, 5470, 6444, 6632, 7028))]; [P.bin_(x, 548) for x in (3295, 5858, 7195)]; P.newsbox(4302 + 4, "#8f2a22"); P.newsbox(4330, "#25507a", "THE BELL")
    P.aframe(4000 + 78, "Coffee", "HOT & FRESH"); P.aframe(6800, "Sticky buns", "TODAY"); P.aframe(7060, "Latte art", "OPEN"); P.bike_rack(5660, 551, 2, ("#2d7f86",)); P.hydrant(4880, 553); L.cat(5140, 551) if not K.WINTER else None; 
    b = P.at(7362, 548); b.tube(paint("#f4f1ea", .3), (0, 0, 1.4), (0, 0, 2.2), .09, n=16); [b.tube(paint(c, .3), (-.095 * math.cos(t), -.095 * math.sin(t), 1.42 + i * .13), (.095 * math.cos(t), -.095, 1.5 + i * .13), .022, n=5) for i, (c, t) in enumerate([("#b3202c", .4), ("#24508f", .4)] * 3)]; [b.lathe(metal("#c9ccd0", .2), 0, 0, [(.0, z), (.12, z), (.12, z + .1), (0, z + .14)], 14) for z in (1.3, 2.2)]; b.flush()
    P.traffic_light(7440, 550)
    if K.WINTER:
        L.hut(4298, "SNOW CONES"); P.string_lights([(x, 4.55 if i % 2 else 4.7) for i, x in enumerate(range(3890, 7366, 230))], 12, .26, y=-.55)
    P.string_lights([(6112, 4.0), (6277, 4.15), (6442, 4.0)], 11, .22, y=-.5) if not K.WINTER else None


# ------------------------------------------------------------------ Public Square
MODS.append((7445, 7865, lambda: L.loft()))
shop(7870, 200, lambda: dict(wall=plaster("#3a2a52", .5), trim=paint("#e0b45a", .5), frame=paint("#1c1430", .4), up=1, floor=3.0, bays=3, ww=.75, rise=.38, lintel="arch", lintelm=paint("#e0b45a", .5), top="cornice", brackets=5, shops=[dict(name="Madras Social", sub="8 ERB ST W", sign=paint("#1c1230", .4), fg=paint("#ffcf62", .4), face="fat", style="bar", wallc="#b5652f", lamp="#ffb35c", door=.5)]))


@mod(8060, 8450)
def _():
    L.fountain(8290, 551); P.bench(8140, 552); [P.patio(x, "#a8322d", "#f2ead8", 547) for x in (8092,)]; P.tree(8110, 468, "street", 1); P.tree(8440, 470, "street", 2, .95); P.planter(8196, 543); P.planter(8386, 543, seed=4); P.street_sign(8078, "Willis Way", 541)
    if K.WINTER: L.hut(8462, "HOLIDAY MARKET", "#8f2a22", w=1.7); P.string_lights([(8080, 4.1), (8290, 4.4), (8500, 4.1)], 16, .4, y=-1.0); evergreen(8112)


def evergreen(px):
    P.spruce(px, 505, 6.2, 9); b = P.at(px, 505); r = random.Random(1)
    for i in range(150):
        z = r.uniform(.5, 5.9); q = (6.2 - z) * .27 * 1.02; a = r.uniform(math.pi, 2 * math.pi); b.ball(K.glow(r.choice(["#ffd27a", "#ff5a4a", "#5ad08a", "#6ab8ff"]), 26 if K.NIGHT else 7), (q * math.cos(a), q * math.sin(a), z), .035, 6)
    b.ball(K.glow("#fff0c0", 30 if K.NIGHT else 6), (0, 0, 6.2), .11, 8); b.flush()


MODS.append((8445, 8800, lambda: (L.townsquare(), P.planter(8622, 549, seed=2), P.patio(8520, "#1f8a80", "#fff7ea", 552))))
MODS.append((8805, 9125, lambda: (L.cityhall(), P.bush(8850, 540, .3, flowers=["#d8345f"]), P.bush(9040, 540, .3, flowers=["#f2f0ea"]), P.lamp(9122, 550, banner="#24583d"))))
shop(9129, 190, lambda: dict(wall=brick("#8c4a35", "#733a29"), trim=paint("#e9dcc0"), frame=paint("#3e2f23", .4), up=1, floor=3.0, bays=3, ww=.76, rise=.26, lintel="arch", lintelm=stone("#cbbfa6"), brackets=5, shops=[dict(name="Words Worth", sub="BOOKS · 96 KING ST S", sign=paint("#3e2f23", .4), fg=metal("#e0b95e", .3), face="book", style="books", wallc="#c9a877", door=.98)]))
shop(9322, 210, lambda: dict(wall=brick("#7f7468", "#6a6056", "#a59b8e"), trim=metal("#23282a", .5), frame=metal("#1c2422", .45), up=1, floor=2.9, bays=2, ww=1.35, cols=3, rows=1, lintel="flat", lintelm=metal("#23282a", .5), top="flat", shops=[dict(name="STARBUCKS", sub="95 KING ST S", sign=paint("#1a4d3c", .4), fg=paint("#ffffff", .4), face="sans", style="cafe", wallc="#8a6242", door=.5, bulk=.2)]))


@mod(9530, 10180)
def _():
    L.gallery(9945, 250); L.shade_leaf(9610, 545); L.shade_leaf(9760, 544); L.bookkiosk(9670, 548); L.busker(9865, 547); L.bell(10010, 548); P.bench(9560, 551); P.planter(9945, 550); P.planter(10085, 550, seed=6); P.lamp(9540, 549); P.lamp(10130, 549); P.bin_(9930, 551); P.patio(9760, "#c9772d", "#f5ecd8", 553)
    P.string_lights([(9540, 3.9), (9720, 4.0), (9900, 3.9), (10130, 3.9)], 13, .45, y=-1.1)


@mod(10160, 10890)
def _(): L.parkade(); L.station(); L.triad(10420, 556); P.lamp(10868, 549); P.tree(10450, 470, "maple", 1); P.tree(10330, 470, "park", 2, .85); P.street_sign(10880, "Charles St W", 548)


# ------------------------------------------------------------------ market
@mod(10890, 11240)
def _(): L.kci(); [P.bush(x, 540, .32, seed=x) for x in (10950, 10994, 11160, 11204)]; P.bench(11080 + 80, 550, 1.2)


@mod(11240, 11760)
def _():
    L.arch_sign(11450, "UPTOWN FARMERS' MARKET", 9.6, 538, 4.75); L.stall(11275 + 20, "#a8322d", "#f4efe2", "veg", "PRODUCE"); L.stall(11450, "#3f6b45", "#f4efe2", "bake", "BAKERY"); L.stall(11605, "#2c5790", "#f4efe2", "flora", "FLOWERS")
    P.string_lights([(11215, 3.2), (11372, 3.35), (11528, 3.35), (11690, 3.2)], 11, .3, y=-1.5); P.lamp(11712, 549)
    if K.WINTER: [L.wreath if False else None]


@mod(11760, 12130)
def _(): L.hill(); L.garden(); P.lamp(11930, 549); P.tree(11770, 510, "maple", 2, .8)


# ------------------------------------------------------------------ Waterloo Park and Laurel Trail
@mod(12120, 13120)
def _():
    L.splash(); L.lake(); L.boardwalk(); P.signpost(12330, ["WATERLOO PARK"], 545, 2.7, .72, 1.45, "#24583d", "#f7efd8", "serif", "#6e4a2d"); P.street_sign(12142, "Park St", 549); P.lamp(12160, 549); P.lamp(12410, 549); P.lamp(12742, 549); P.lamp(13066, 549);
    if not K.WINTER: L.duck(12600, 520); L.duck(12650, 514, False); L.duck(12702, 523, True, True); L.duck(12890, 508, False, True); L.duck(12930, 516)
    else: L.snowman(12390, 556)
    P.tree(12392, 474, "maple", 4, .95); P.tree(13085, 476, "maple", 1, .9)


@mod(13120, 13840)
def _(): P.lamp(13612, 549); P.lamp(13806, 549); L.dogpark(); L.mill(); L.picnic(); P.tree(13262, 545, "young", 3, .85); P.tree(13740, 466, "park", 2, .9); L.squirrel(13240, 552); P.planter(13290, 552)


@mod(13840, 14240)
def _():
    P.lamp(14192, 549); L.barn(); L.split_rail(13815, 13915, 552); L.split_rail(14090, 14180, 552); L.cow(13868, 546) if not K.WINTER else None; L.hen(14112, 556); L.hen(14138, 552, "#e6e0d4", True); L.hay(14085, 549); P.tree(14205, 540, "young", 4, .8)


@mod(14150, 14640)
def _():
    L.schoolhouse(); P.tree(14478, 536, "young", 2, 1.1); P.signpost(14565, ["LAUREL TRAIL"], 551, 1.9, .5, 2.25, "#24583d", posts="#6e4a2d", sub="8 KM · LAUREL CREEK"); b = P.at(14565, 550); m = paint("#3f7a45", .5); b.poly(m, [(-1.35, -.14, 1.3), (-.1, -.14, 1.3), (-.1, -.14, 1.62), (-1.35, -.14, 1.62), (-1.55, -.14, 1.46)][::1]); b.poly(m, [(.1, -.14, 1.3), (1.2, -.14, 1.3), (1.4, -.14, 1.46), (1.2, -.14, 1.62), (.1, -.14, 1.62)]); K.text(b, "Carnegie Green", -.75, -.15, 1.46, .16, paint("#ffffff"), "sans", 1.1, .003); K.text(b, "Laurel Trail", .68, -.15, 1.46, .16, paint("#ffffff"), "sans", .95, .003); b.flush()


@mod(14500, W)
def _():
    L.creek(14520, W); L.factory(); L.muralwall(); P.tree(14632, 480, "park", 1, .85); P.tree(15000, 478, "maple", 1, .95); P.tree(15400, 474, "park", 3, .9); P.tree(15556, 538, "maple", 2); L.cat(15236, 554); P.bench(15450, 551); P.lamp(14920, 549); P.lamp(15345, 549); [P.bush(x, 582 + (x % 5), .22, seed=x, flowers=["#e8a33a", "#8e5fc0"]) for x in (14700, 14860, 15110, 15300, 15480)]


# ------------------------------------------------------------------ rendering
def build(mood, a, b):
    K.mode("night" in mood, "winter" in mood); P._trees.clear(); K.reset(7)
    K.world(); K.reflections(a / S, b / S); ground(a - 420, b + 260); backdrop(a, b)
    for x0, x1, f in MODS:
        if x1 > a - 420 and x0 < b + 260: K.R = random.Random(int(x0) * 3 + 1); f()


def tiles(): return [(i, i * TILE, min(W, (i + 1) * TILE)) for i in range(math.ceil(W / TILE))]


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
    for x, w, h, m, q in row:
        for d in (-P_, 0, P_):
            if not -14 < x + d < P_ + 14: continue
            rr = random.Random(int(q * 1e6)); x0 = x + d; b.box(walls[m], x0, x0 + w, 0, 2, -3, h); b.box(paint("#5a5c5e"), x0 - .05, x0 + w + .05, -.08, 2, h, h + .15); b.box(walls[m], x0 + w * .3, x0 + w * .55, .5, 1.5, h, h + .7)
            n = max(2, int(w / .62)); f = int(h / .82)
            for i in range(n):
                for j in range(f):
                    on = K.NIGHT and rr.random() < .42; b.box(K.glow(rr.choice(["#ffcf8a", "#ffe3b5", "#ffd9a0"]), 1.5) if on else K.plain("#39454f", .15, .8), x0 + w * (i + .5) / n - .17, x0 + w * (i + .5) / n + .17, -.02, .1, h - .75 - j * .82, h - .27 - j * .82)
    b.flush()
    for i in range(46):
        x = r.uniform(0, P_); k = r.uniform(.42, .7); sd = 1 + r.randrange(4)
        for d in (-P_, 0, P_):
            if -5 < x + d < P_ + 5: P.tree((x + d) * S, 545, "maple", sd, k)


def webp(png, out, q):
    from PIL import Image
    Image.open(png).save(out, "WEBP", quality=q, method=6, alpha_quality=80); os.remove(png)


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
        for i, a, b in tiles():
            if pick and i not in pick: continue
            build(mood, a, b); tmp = os.path.join(ART, f"_{mood}-{i}.png"); K.render(tmp, a, b, 1.5, SAMPLES); webp(tmp, os.path.join(ART, f"{mood}-{i}.webp"), 78); print("tile", mood, i, flush=True)
