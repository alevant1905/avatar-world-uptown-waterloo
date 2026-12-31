"""rooms.py - dev tool. Every room in Uptown, modelled in 3D and saved to art/rooms/<name>.webp.

    python scripts/street/rooms.py                    # all of them
    python scripts/street/rooms.py seven hotel        # only some
    python scripts/street/rooms.py -look out.png seven [scale] [samples]

Things stand under their hotspots: px(x, y) takes the game's 0..780 position. What is in each room follows the notes
in the game's own text and scripts/street/SOURCES.md. Windows and glass doors are left see-through; the game draws the
sky, weather and season behind them."""
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import kit as K
import parts as P
import roomkit as RK
from roomkit import *

OUT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "art", "rooms"))
ROOMS = {}


def room(name, **kw):
    def deco(f): ROOMS[name] = (f, kw); return f
    return deco


B_ = YB                       # back wall


# ================================================================ cafes and bakeries
@room("seven", light=.8)
def _():
    r = Room("#e8dcc4", boards("#9a6f47", .14), wains=siding("#d9cba8", .16), wh=1.0); b = r.b
    door(r, 84, label="OPEN", frame="#5d4433"); table(b, -1.35, 1.6, .3, stuff=[(cup, 0, 0)]); chair(b, -1.9, 1.6, 1); chair(b, -0.8, 1.6, 3); window(r, px(195, B_), 1.75, .75, 2.4, 3, 2, "#6b4a32")
    # window seat with cushions
    x = px(180, B_); b.box(wood("#7a5538", .5), x - .75, x + .95, 2.25, 2.9, 0, .45); b.box(fabric("#8a6a4a"), x - .73, x + .93, 2.28, 2.88, .45, .53); [cushion(b, x + dx, 2.72, .69, c) for dx, c in ((-.45, "#c9743a"), (0, "#5a7a4a"), (.5, "#d9b04a"))]; hanging_plant(b, x - .4, 2.5, 2.25); hanging_plant(b, x + .75, 2.45, 2.35, seed=5)
    # The white support pier and chalk calendar next to the shared table.
    b.box(paint("#f8f6ee"), -2.12,-1.96,2.04,2.21,0,3.05)
    x = px(355,B_); chalk = plain("#e9e2cb")
    b.box(wood("#9a7149"), x-.49,x+.49,B_-.052,B_,1.81,2.63)
    b.box(plain("#27332f"),x-.45,x+.45,B_-.06,B_-.052,1.85,2.59)
    text(b,"seven shores",x,B_-.066,2.49,.11,chalk,"script",.78,.002)
    for i in range(8): b.box(chalk,x-.413+i*.118,x-.407+i*.118,B_-.063,B_-.06,1.89,2.4)
    for i in range(6): b.box(chalk,x-.413,x+.413,B_-.063,B_-.06,1.89+i*.102,1.896+i*.102)
    for i in (1,5,9,18,20,24,30):
        u=x-.356+i%7*.118
        b.ball(plain("#e9bd78"),(u,B_-.067,2.35-i//7*.102),.022,8)
    # community board, book swap, jukebox
    x = px(268, B_); b.box(wood("#6b4a32"), x - .06 - .42, x + .48, B_ - .04, B_, 1.35, 2.3); b.box(plain("#b98a58", .95), x - .44, x + .44, B_ - .05, B_ - .03, 1.39, 2.26); rr = random.Random(3); [b.box(plain(rr.choice(["#f7f3e6", "#ffe9a8", "#cfe4f0", "#f6cfd6", "#d6ecd0"]), .8), x + u, x + u + .15, B_ - .054, B_ - .05, z, z + .17) for u in (-.4, -.2, .02, .24) for z in (1.45, 1.7, 1.96)]; text(b, "UPTOWN NEWS", x, B_ - .056, 2.2, .07, plain("#4a3322"), "sans", .8, .001)
    shelf(b, px(330, B_) - .28, px(330, B_) + .32, 0, 1.5, 4, .3, "books", back=wood("#5d4230"), seed=3); text(b, "BOOK SWAP", px(330, B_) + .02, 2.59, 1.58, .09, plain("#f1e6cc"), "sans", .55, .002); b.box(wood("#5d4230"), px(330, B_) - .28, px(330, B_) + .32, 2.6, 2.63, 1.5, 1.66)
    x = px(520, 1.9); jukebox(b, x - .35, 2.45)
    # counter with coffee, sticky buns, menu
    c0, c1 = px(478, 1.35) + .28, 3.9; fm, tm = wood("#8a5f3c", .5, .12, 2), wood("#b98a5a", .3); q = px(585, 1.3); counter(b, c0, q - .46, 1.45, .6, 1.05, fm, tm); counter(b, q + .46, c1, 1.45, .6, 1.05, fm, tm); case(b, q - .45, q + .45, 1.42, .62, 0, 1.35, "pastry", base="#8a5f3c"); espresso(b, px(690, 1.6) + .1, 1.75); grinder(b, px(690, 1.6) + .62, 1.75); till(b, px(650, 1.5) - .02, 1.55)
    [b.lathe(clear(), px(625, 1.6) + dx, 1.62, [(.05, 1.05), (.055, 1.27), (.04, 1.3)], 16) for dx in (0,)]; b.ball(plain("#f6f1e6", .8), (px(625, 1.6), 1.62, 1.13), .045, 10); board(b, px(618, B_), 2.27, 1.7, .95, "MENU", [("Urban Farmer", "$14"), ("Pancakes", "$14"), ("Soup of the day", "$8 / $12"), ("Fresh rolls", "$16"), ("Sticky buns, baked in-house", "daily")]); shelf(b, 1.85, 3.7, 1.15, 1.72, 1, .24, "mugs", seed=9); shelf(b, 1.85, 3.7, 1.42, 1.45, 1, .24, "jars", seed=4, sides=False)
    table(b, px(395, .9) + .1, 1.35, .36, stuff=[(cup, -.1, 0), (plate, .14, .05)]); chair(b, px(395, .9) - .42, 1.4, 1); chair(b, px(395, .9) + .62, 1.4, 3); [picture(b, px(745, B_) + dx, z, .26, .26, c, seed=i) for i, (dx, z, c) in enumerate(((.0, 2.35, "#c9a06a"), (.34, 2.35, "#8fb0a0"), (.0, 1.98, "#d9a0a0"), (.34, 1.98, "#a0b8d0")))]
    # the long communal table and the kids' nook at the sides
    table(b, -3.2, .9, w=1.9, d=.8, top=wood("#a9794c", .35, .2), stuff=[(cup, -.5, 0), (plate, .3, .1)]); [chair(b, -3.9 + i * .7, 1.55, 0, ("#785237","#37574c","#674635")[i]) for i in range(3)]; [chair(b, -3.9 + i * .7, .3, 2, ("#3a5a56","#b78552","#73482a")[i], k=.96+i*.045) for i in range(3)]; plant(b, 4.15, 2.4, 1.6, seed=3); [pendant(b, x, 1.2, 2.25, "dome", "#5a7a52") for x in (-3.2, -1.2, .7, 2.6)]; r.close()


def jukebox(b, x, y):
    w = wood("#5a2f1c", .3); b.box(w, x - .34, x + .34, y - .28, y + .28, 0, .95); a = K.arch_top(x - .34, x + .34, .95, .42, 16); b.along_y(w, [(x - .34, .95), (x + .34, .95)] + a[1:-1], y - .28, y + .28); o = K.arch_top(x - .3, x + .3, .95, .37, 16); i = K.arch_top(x - .22, x + .22, .95, .28, 16)
    for k in range(15): b.poly(glow(["#ff9a4a", "#ffd23e", "#6ad0a0", "#5ab0e8", "#c98af0"][k // 3], 3.2), [K.top_y(o[k], y - .285), K.top_y(o[k + 1], y - .285), K.top_y(i[k + 1], y - .285), K.top_y(i[k], y - .285)])
    [b.box(glow(c, 3), x + s * .3 - .035, x + s * .3 + .035, y - .285, y - .28, .3, .95) for s, c in ((-1, "#ff9a4a"), (1, "#c98af0"))]; b.box(plain("#f3e6c8", .4), x - .2, x + .2, y - .284, y - .28, .78, 1.0); b.box(metal("#c9ccd0", .2), x - .24, x + .24, y - .29, y - .28, .3, .66); [b.box(plain("#2a1a14"), x - .2 + k * .06, x - .17 + k * .06, y - .295, y - .29, .34, .62) for k in range(7)]; light(b, "POINT", (x, y - .55, 1.0), 7, "#ffb070", .1)


# ================================================================ the Huether
@room("hotel", light=.8)
def _():
    pn = wood("#4a2a20", .4, .0); r = Room("#6e2430", tiles("#e4dbc6", "#3a2c28", .34), plaster("#e6d9bf", .1), hw=4.7, h=3.15, wains=pn, wh=1.15, base="#3d231b"); b = r.b
    door(r, 84, w=1.0, frame="#3d231b")
    # the brewery cavern: a vaulted stone arch beside the door
    x = px(20, B_) - .55; st = stone("#8d7f6c", (.34, .2), .95, .02, .6); o = K.arch_top(x - .75, x + .75, 1.1, .75, 18); i = K.arch_top(x - .5, x + .5, 1.1, .5, 18); [b.poly(st, [K.top_y(o[k], B_ - .12), K.top_y(o[k + 1], B_ - .12), K.top_y(i[k + 1], B_ - .12), K.top_y(i[k], B_ - .12)]) or b.poly(st, [K.top_y(o[k + 1], B_ - .12), K.top_y(o[k], B_ - .12), K.top_y(o[k], B_), K.top_y(o[k + 1], B_)]) for k in range(17)]; [b.box(st, a, c, B_ - .12, B_, 0, 1.1) for a, c in ((x - .75, x - .5), (x + .5, x + .75))]; b.poly(glow("#5a3413", .6), [(x - .5, B_ - .02, 0), (x + .5, B_ - .02, 0)] + [(a, B_ - .02, z) for a, z in i]); [b.tube(wood("#6b4a30", .6), (x - .28 + k * .3, B_ - .1, .22), (x - .28 + k * .3, B_ - .03, .22), .17, n=18) for k in range(2)]; board(b, x, 2.12, 1.25, .34, None, ["BREWERY CAVERN", "vaulted stone · uncovered 1961"], "wood"); light(b, "POINT", (x, B_ - .4, 1.0), 9, "#ff9a4a", .1)
    # red phone box
    x = px(196, 2.3); rd = paint("#a8201f", .35, .1); [b.box(rd, x + s * .4 - .04, x + s * .4 + .04, 1.95, 2.7, 0, 2.3) for s in (-1, 1)]; b.box(rd, x - .46, x + .46, 1.9, 2.75, 2.3, 2.5); b.box(plain("#fbf6e6", .5), x - .32, x + .32, 1.885, 1.9, 2.34, 2.46); text(b, "TELEPHONE", x, 1.88, 2.4, .085, plain("#1c1a18"), "roman", .56, .001); b.box(rd, x - .4, x + .4, 1.95, 1.98, 0, .3); b.box(plain("#3a1a18", .7), x - .4, x + .4, 2.65, 2.7, 0, 2.3); [b.box(rd, x - .4, x + .4, 1.95, 1.975, z, z + .03) for z in np.arange(.55, 2.3, .28)]; [b.box(rd, x + k * .2 - .012, x + k * .2 + .012, 1.95, 1.975, .3, 2.3) for k in (-1, 0, 1)]; b.box(plain("#17181a", .3), x - .16, x + .16, 2.5, 2.65, 1.1, 1.65); light(b, "POINT", (x, 2.2, 2.2), 7, "#ffe6b8", .08)
    board(b, px(262, B_) + .08, 2.32, .78, 1.0, "THE YEARS", ["1842 Rebscher's brewery", "1855 first hotel", "1870 main building", "1880 King St facade", "1934 Hotel Kent", "1987 Huether again", "1988 heritage designated"], "wood")
    # Cafe 1842 standing board
    x = px(250, 1.5); b.box(wood("#5a3a26"), x - .26, x + .26, 1.4, 1.44, .15, 1.15); board(b, x, .7, .42, .72, "CAFÉ 1842", ["espresso", "pastries", "soups & pizza"], "chalk", 1.4)
    # reception
    c0, c1 = px(285, 1.6), px(505, 1.6); mb = stone("#5a2f2a", (9, 9), .12, .001, .3); counter(b, c0, c1, 1.55, .6, 1.08, pn, mb, panel=.55, foot=True); m = metal("#c9a24e", .2); x = px(380, 1.7); b.lathe(m, x, 1.72, [(.0, 1.08), (.075, 1.08), (.07, 1.1), (.05, 1.14), (.012, 1.165), (.012, 1.18), (0, 1.185)], 20); b.lathe(m, c0 + .25, 1.8, [(.07, 1.08), (.02, 1.12), (.02, 1.4)], 14); b.lathe(cloth("#2f5a44"), c0 + .25, 1.8, [(.15, 1.38), (.08, 1.58)], 18); light(b, "POINT", (c0 + .25, 1.75, 1.36), 7, "#ffd9a0", .05); b.box(leather("#4a2018"), x + .3, x + .72, 1.62, 1.92, 1.08, 1.13)
    x = px(395, B_); b.box(pn, x - .62, x + .62, B_ - .1, B_, 1.35, 2.15); [(b.box(plain("#241410", .9), x - .56 + i * .19, x - .4 + i * .19, B_ - .11, B_ - .1, 1.42 + j * .23, 1.6 + j * .23), b.box(m, x - .485 + i * .19, x - .475 + i * .19, B_ - .12, B_ - .11, 1.46 + j * .23, 1.55 + j * .23)) for i in range(6) for j in range(3)]; b.box(m, x - .55, x + .55, B_ - .06, B_, 2.3, 2.52); text(b, "RECEPTION", x, B_ - .065, 2.41, .15, plain("#3a1a18"), "roman", 1.0, .003); text(b, "EST. 1855", x, B_ - .02, 2.68, .12, m, "roman", .8, .01)
    # The Jazz Room is reached directly off the main lobby.
    x = px(634,B_)
    b.box(pn,x-.29,x+.29,B_-.14,B_,0,2.2)
    b.box(plain("#201610"),x-.24,x+.24,B_-.15,B_-.13,.02,2.13)
    for i in range(3):
        b.box(glow("#b1613c",.68),x-.195+i*.14,x-.085+i*.14,B_-.16,B_-.15,1.1,1.94)
    text(b,"JAZZ",x,B_-.17,.89,.14,m,"roman",.46,.002)
    # the brass elevator and the pub door
    x = px(566, B_); b.box(m, x - .62, x + .62, B_ - .07, B_, 0, 2.38); b.box(plain("#2a1a12", .7), x - .5, x + .5, B_ - .075, B_ - .06, .02, 2.2); [b.box(m, a, a + .025, B_ - .1, B_ - .075, .02, 2.2) for a in np.arange(x - .5, x + .5, .085)]; [b.tube(m, (x - .5 + k * .17, B_ - .11, .1 + j * .55), (x - .33 + k * .17, B_ - .11, .1 + (j + 1) * .55 if k % 2 else .1 + (j - 0) * .55 + .275), .006, n=4) for k in range(6) for j in range(3)]; b.lathe(m, x, B_ - .08, [], 3); [b.box(m, x - .3, x + .3, B_ - .09, B_ - .07, 2.45, 2.62)]; text(b, "2 · 1 · B", x, B_ - .1, 2.535, .1, plain("#3a1a18"), "roman", .5, .002)
    x = px(712, B_); b.box(pn, x - .6, x + .6, B_ - .08, B_, 0, 2.42); b.box(wood("#5a3322", .4), x - .48, x + .48, B_ - .1, B_ - .06, .03, 2.12); o = [(x - .3, B_ - .105, 1.0), (x + .3, B_ - .105, 1.0)] + [(a, B_ - .105, z) for a, z in K.arch_top(x - .3, x + .3, 1.7, .22)]; b.poly(glow("#c9742a", 1.5), o); [b.box(wood("#4a281a"), x - .012 + d, x + .012 + d, B_ - .115, B_ - .1, 1.0, 1.9) for d in (-.15, 0, .15)]; b.box(paint("#1f3a2e", .4), x - .62, x + .62, B_ - .16, B_ - .08, 2.22, 2.52); text(b, "THE HUETHER PUB", x, B_ - .165, 2.37, .13, m, "slab", 1.1, .006)
    [sconce(b, px(q, B_), 2.0) for q in (330, 478)]; armchair(b, 3.95, 1.5, "#5a2a34"); plant(b, 4.2, 2.45, 1.5); rug(b, .2, .35, 5.2, 1.25, "#7a2430", "#d9b06a", "#3a1a20"); chandelier(b, -.05, 1.1, 2.55); chandelier(b, 3.0, 1.1, 2.6, .7); r.close()


def chandelier(b, x, y, z=2.5, k=1.0, h=3.15):
    m = metal("#c9a24e", .2); b.tube(m, (x, y, h), (x, y, z), .012, n=6); b.ball(m, (x, y, z), .07 * k, 12)
    for i in range(8): a = i * math.pi / 4; e = (x + .42 * k * math.cos(a), y + .42 * k * math.sin(a), z + .06); b.tube(m, (x, y, z - .02), (x + .25 * k * math.cos(a), y + .25 * k * math.sin(a), z - .09), .01, n=6); b.tube(m, (x + .25 * k * math.cos(a), y + .25 * k * math.sin(a), z - .09), e, .01, n=6); b.tube(plain("#f6f0e0"), e, (e[0], e[1], e[2] + .08), .011, n=8); b.ball(glow("#ffd9a0", 14), (e[0], e[1], e[2] + .1), .02, 8, (1, 1, 1.5))
    light(b, "POINT", (x, y, z - .15), 48 * k, "#ffd9a0", .25)


@room("jazzroom", light=.42, exposure=.15)
def _():
    ok = wood("#3a2418", .4); r = Room("#3a2430", terrazzo("#b9ad98"), tin("#8a8070"), hw=4.7, h=3.1, wains=ok, wh=1.5, base="#2a1810"); b = r.b; door(r, 84, frame="#2a1810", glassy=False, leaf=wood("#4a2c1c", .4), panels=True, label="HUETHER LOBBY"); table(b, 2.7, 2.35, .3, stuff=[(candle, 0, 0)]); chair(b, 2.15, 2.35, 1); chair(b, 3.25, 2.35, 3);
    [b.box(ok, x - .02, x + .02, B_ - .05, B_ - .03, .15, 1.45) for x in np.arange(-4.6, 4.7, .42)]
    s0, s1 = px(150, 1.6), px(425, 1.6); b.box(wood("#4a3020", .4, .12, 1), s0, s1, 1.25, B_, 0, .28); b.box(paint("#1c1210"), s0, s1, 1.23, 1.25, 0, .28)
    # backlit stained glass over the stage
    for i, c in enumerate(("#c23a2a", "#d9a23a", "#2f6fb0", "#2f9a6a", "#c9743a", "#7a4ab0")):
        x = s0 + .45 + i * (s1 - s0 - .9) / 5; w = .17; b.box(metal("#1a1614"), x - w - .02, x + w + .02, B_ - .05, B_, 1.75, 2.72); rr = random.Random(i); [b.box(glow(rr.choice([c, "#e8c86a", K.shade(c, .6), "#f0e2b8"]), 2.0), x - w + k * w * 2 / 3 + .004, x - w + (k + 1) * w * 2 / 3 - .004, B_ - .056, B_ - .05, 1.77 + j * .155 + .004, 1.77 + (j + 1) * .155 - .004) for k in range(3) for j in range(6)]
    piano(b, px(235, 1.9), 1.95, .28); drums(b, px(345, 2.2) + .05, 2.3, .28); m = metal("#2a2c2e", .35); x = px(290, 1.5) + .1; b.tube(m, (x, 1.5, .28), (x, 1.5, 1.72), .012, n=6); b.ball(metal("#8a8e92", .4), (x, 1.44, 1.76), .035, 10); b.lathe(m, x, 1.5, [(.14, .28), (.14, .3), (.02, .32)], 16); b.box(K.plain("#17181a"), s1 - .3, s1 - .02, 1.4, 1.75, .28, .95)
    [light(b, "SPOT", (x, .4, 3.0), 210, c, .05, (38, 0, 0), 46) for x, c in ((px(200, 1.6), "#ffb870"), (px(290, 1.6), "#ffe0b0"), (px(380, 1.6), "#b8a0ff"))]; [b.tube(m, (x, .45, 2.86), (x, .6, 2.72), .07, .08, 14) for x in (px(200, 1.6), px(290, 1.6), px(380, 1.6))]
    # posters and boards on the right
    board(b, px(512, B_), 2.12, 1.05, 1.2, "SEASON 16", ["DEC 4  Sonja Gustafson", "DEC 5  Roy Patterson Quartet", "DEC 10  Quisha Wint", "DEC 11  Rob Fekete Quintet", "DEC 12  Tom Reynolds Trio", "DEC 18  Tom Nagy's Christmas"], "black", tc="#ffd166"); board(b, px(622, B_), 2.12, .82, 1.2, "FREE JAZZ JAM", ["1st & 3rd Saturday", "2 - 4 PM", "all ages & abilities", "Real Book charts", "piano & drums provided"], "green"); board(b, px(716, B_), 2.12, .82, 1.2, "GRAND RIVER", ["JAZZ SOCIETY", "", "since 2011", "Fri & Sat 8 - 10:30", "volunteer-run charity"], "cream", fs=.07)
    for x, y in ((px(480, .9), 1.5), (px(565, .9), 1.75), (px(655, .9), 1.5), (px(745, .9), 1.75), (px(835, .9), 1.45)): table(b, x, y, .27, .72, wood("#3a2418", .3), stuff=[(candle, 0, 0), (glassy, .12, -.06)]); chair(b, x - .38, y + .02, 1, "#2a1a14"); chair(b, x + .38, y + .02, 3, "#2a1a14")
    [table(b, x, .9, .27, .72, wood("#3a2418", .3), stuff=[(candle, 0, 0)]) for x in (-3.75,)]; chair(b, -3.35, .9, 3, "#2a1a14"); chair(b, -4.15, .9, 1, "#2a1a14"); [sconce(b, px(q, B_), 1.95) for q in (452, 780)]; r.close()


def piano(b, x, y, z=0, c="#0f1012"):
    m = K.plain(c, .06, .9); n = 26; out = [(-.72, -.55), (.72, -.55), (.74, -.1)] + [(.74 - .55 * (1 - math.cos(t)) * .5 - .1 * math.sin(t), -.1 + 1.0 * t / math.pi) for t in np.linspace(.2, math.pi, 12)] + [(-.1, .95), (-.55, .95), (-.72, .75)]
    k = .92; pts = [(x + a * k, y + d * k * .62) for a, d in out]
    for z0, z1 in ((.66, .98),): b.poly(m, [(a, d, z + z1) for a, d in pts]); [b.poly(m, [(pa[0], pa[1], z + z0), (pb[0], pb[1], z + z0), (pb[0], pb[1], z + z1), (pa[0], pa[1], z + z1)]) for pa, pb in zip(pts, pts[1:] + pts[:1])]; b.poly(m, [(a, d, z + z0) for a, d in pts][::-1])
    b.poly(m, [(x - .66, y + .55, z + 1.0), (x + .6, y - .2, z + 1.0), (x + .5, y + .0, z + 1.72), (x - .62, y + .62, z + 1.62)]); b.tube(m, (x + .45, y - .1, z + .98), (x + .4, y + .05, z + 1.55), .01, n=6); kb = y - .34 - .03; b.box(m, x - .66, x + .66, kb - .2, kb, z + .62, z + .72); b.box(plain("#f7f3e8", .25), x - .6, x + .6, kb - .19, kb - .03, z + .72, z + .735); [b.box(plain("#111214", .3), x - .6 + i * 1.2 / 35 + .02, x - .6 + i * 1.2 / 35 + .04, kb - .12, kb - .03, z + .735, z + .75) for i in range(35) if i % 7 not in (2, 6)]; [b.box(m, x + a - .035, x + a + .035, y + d - .035, y + d + .035, z, z + .66) for a, d in ((-.56, -.24), (.56, -.24), (-.3, .45))]; b.box(m, x - .3, x + .3, kb - .55, kb - .28, z + .42, z + .48); [b.box(m, x + s * .26 - .02, x + s * .26 + .02, kb - .5, kb - .33, z, z + .42) for s in (-1, 1)]; b.box(plain("#f4efe0", .7), x - .2, x + .2, kb + .0, kb + .02, z + .98, z + 1.22)


def drums(b, x, y, z=0, c="#7a1f24"):
    ch = metal("#c9ccd0", .15); sh = plain(c, .15, .8); hd = plain("#f3f0e8", .5); br = metal("#d9b04a", .2); b.tube(sh, (x, y - .12, z + .3), (x, y + .2, z + .3), .29, n=28); b.tube(ch, (x, y - .14, z + .3), (x, y - .115, z + .3), .3, n=28); b.tube(hd, (x, y - .145, z + .3), (x, y - .14, z + .3), .27, n=28); text(b, "JAZZ ROOM", x, y - .15, z + .3, .08, plain("#2a1a14"), "deco", .4, .001)
    for dx, dy, h, rr in ((-.18, -.02, .66, .15), (.18, -.02, .66, .16), (-.48, -.2, .48, .17), (.5, -.15, .36, .2)): b.lathe(sh, x + dx, y + dy, [(rr, z + h - .16), (rr, z + h)], 22); b.lathe(ch, x + dx, y + dy, [(rr + .01, z + h - .015), (rr + .012, z + h + .008)], 22); b.lathe(hd, x + dx, y + dy, [(0, z + h + .002), (rr, z + h + .002)], 22)
    for dx, dy, h, rr in ((-.62, .05, 1.0, .2), (.6, .08, 1.12, .24), (-.74, -.22, .82, .16)): b.tube(ch, (x + dx, y + dy, z), (x + dx, y + dy, z + h), .009, n=5); b.lathe(br, x + dx, y + dy, [(0, z + h + .025), (.04, z + h + .02), (rr, z + h)], 26)


# ================================================================ Ethel's
@room("ethels", light=.95)
def _():
    r = Room("#d9a63a", tiles("#d9d2bd", "#3a4a44", .3), plaster("#e9dcc0", .15), wains=wood("#6b3f28", .5, .1, 2), wh=.95, base="#5a3322"); b = r.b; door(r, 84, frame="#4a2c20", label="KING ST N");
    jukebox(b, -4.05, 2.3); clock(b, -3.1, 2.5, r=.15); rack(b, -2.2, -1.2, 1.7, 13, h=1.3, m=wood("#6b3f28", .5)); table(b, 2.27, 1.7, .3, stuff=[(candle, 0, 0)]); chair(b, 1.72, 1.7, 1); chair(b, 2.82, 1.7, 3);
    board(b, px(172, B_) + .02, 2.0, .82, 1.1, "DAILY SPECIALS", [("MON  Burger", "$10"), ("TUE  Tacos", "$3.33"), ("WED  Wings", "$11/lb"), ("THU  Meatloaf", "$14/18"), ("FRI  Wildcard!", ""), ("SUN  Pork + trivia", "$11")])
    x = px(275, B_); [poster(b, x + dx, z, w, h, t, c, fg, art=a) for dx, z, w, h, t, c, fg, a in ((-.38, 2.42, .42, .56, ["STARLET"], "#e9d9b0", "#7a2a24", "#c98a70"), (.1, 2.5, .46, .4, ["THE BEE GEES", "+ CAT STEVENS"], "#2f3a5a", "#ffe0a0", None), (-.4, 1.62, .4, .5, ["DETROIT", "R&B"], "#7a2430", "#ffe6b8", None), (.12, 1.52, .44, .6, ["LIVE", "BLUES", "TONIGHT"], "#d9742e", "#2a1a14", None))]; [b.tube(plain("#14151a", .2), (x + .5, B_ - .02, z), (x + .5, B_, z), .14, n=24) or b.tube(plain(c), (x + .5, B_ - .022, z), (x + .5, B_ - .02, z), .05, n=16) for z, c in ((2.55, "#c23a2a"), (2.2, "#d9b04a"), (1.85, "#3a7ab0"))]; neon(b, "Ethel's", px(352, B_) + .06, 2.55, .34, "#ff4f86", w=.95, k=7); neon(b, "LOUNGE", px(352, B_) + .06, 2.3, .13, "#63d9ff", "deco", w=.6, k=6)
    # the wrap-around bar, plastered with stickers; taps, back bar, the carved macaw
    c0, c1 = px(330, 1.5), px(585, 1.5); fr = wood("#5a3222", .45, .16, 2); counter(b, c0, c1, 1.5, .6, 1.08, fr, wood("#8a4a2c", .25)); rr = random.Random(4); sticks = ["EAT BERTHA'S\nMUSSELS", "DETROIT", "R&B", "SOUL", "WINGS", "1994", "KEEP ON\nTRUCKIN'", "CKCO", "ETHEL'S", "BLUES", "TEXAS"]
    for i in range(22): a = c0 + .1 + (c1 - c0 - .5) * ((i * 7) % 22) / 22; z = .2 + (i % 4) * .19; w = rr.uniform(.22, .36); cc = rr.choice(["#c23a2a", "#f2e6c8", "#2f5a8a", "#e0b03a", "#2f7a5a", "#1c1d20"]); b.box(plain(cc, .6), a, a + w, 1.488, 1.492, z, z + .1); i % 2 and text(b, sticks[(i // 2) % len(sticks)], a + w / 2, 1.486, z + .05, .055, plain("#fdf6e4" if cc not in ("#f2e6c8", "#e0b03a") else "#2a1a14"), "sans", w * .85, .001)
    backbar(b, px(395, B_), px(565, B_), 1.22, 2, glowc="#ffcf7a"); taps(b, px(420, 1.7), px(500, 1.7), 1.78, 1.08, 5); macaw(b, px(385, 1.7) - .02, 1.85, 1.08); [stool(b, px(q, .95), .98, .74, "#a8322d", chrome=True) for q in (360, 425, 490, 555)]; plate(b, px(470, 1.6), 1.62, 1.08, "#c9843a", .14); plate(b, px(545, 1.6), 1.62, 1.08, "#a84a22", .13)
    board(b, px(632, B_) - .02, 2.05, .8, .98, "TRIVIA SUN 7-9", ["hosted by Randy", "", "LIVE MUSIC WED", "7:30 - 10:30", "wing night"], "black", tc="#ff8fb0"); [tv(b, px(748, B_) + dx, 2.62, .56, c=c, c2=c2) for dx, c, c2 in ((-.72, "#3a7ab0", "#3f8a4a"), (-.1, "#d9e6f0", "#c9d6e0"), (.52, "#7a3a8a", "#d9a23a"))]
    x = px(712, 2.4) + .28; pb = paint("#8a1f2a", .3); b.box(pb, x - .52, x + .52, 1.95, B_, 0, 2.15); b.box(plain("#17181a"), x - .36, x + .1, 1.94, 1.96, .55, 1.85); drape(b, cloth("#c9a24e"), x - .36, x - .1, 1.93, .5, 1.85); b.box(glow("#fff2d8", 2.5), x - .5, x + .5, 1.93, 1.95, 1.9, 2.1); text(b, "PHOTO BOOTH", x, 1.925, 2.0, .13, plain("#8a1f2a"), "tall", .9, .002); [b.box(plain(c, .5), x + .2, x + .42, 1.94, 1.95, z, z + .2) for z, c in ((1.5, "#d9c9a8"), (1.25, "#b8a890"), (1.0, "#d9b8a0"))]
    for x, y, c in ((px(640, .8), 1.05, "#c9322d"), (-3.5, 1.2, "#2f8a7a")): dinette(b, x, y, c)
    [pendant(b, x, 1.45, 2.3, "dome", "#a8322d") for x in (px(395, 1.4), px(520, 1.4))]; pendant(b, -3.5, 1.2, 2.3, "dome", "#2f7a6a"); r.close()


def dinette(b, x, y, c="#c9322d"): f = plain("#d9d4c4", .25); ch = metal("#c9ccd0", .12); b.box(f, x - .45, x + .45, y - .33, y + .33, .7, .735); b.box(ch, x - .46, x + .46, y - .34, y + .34, .7, .73); b.box(f, x - .44, x + .44, y - .32, y + .32, .731, .738); [b.tube(ch, (x + sx_ * .38, y + s * .26, .7), (x + sx_ * .42, y + s * .3, 0), .016, n=8) for sx_ in (-1, 1) for s in (-1, 1)]; chair(b, x - .68, y, 1, "#c9ccd0", c, style="metal"); chair(b, x + .68, y, 3, "#c9ccd0", c, style="metal"); [b.lathe(plain(q, .3), x + d, y, [(0, .738), (.022, .738), (.02, .84), (.008, .87), (0, .87)], 10) for d, q in ((-.06, "#b3231c"), (.02, "#e0b03a"))]


def macaw(b, x, y, z): rd = paint("#c22a20", .5, .3); b.box(wood("#6b4a30"), x - .09, x + .09, y - .09, y + .09, z, z + .08); b.tube(rd, (x, y, z + .1), (x + .02, y, z + .42), .075, .055, 14); b.ball(rd, (x + .03, y - .01, z + .48), .07, 14); b.ball(plain("#f4efe2"), (x + .07, y - .045, z + .485), .03, 8); b.ball(plain("#111111"), (x + .075, y - .07, z + .49), .009, 6); b.tube(plain("#1c1a18", .4), (x + .09, y - .02, z + .485), (x + .13, y - .03, z + .43), .028, .006, 10); b.tube(paint("#2f6fb0", .5), (x - .05, y - .02, z + .36), (x - .1, y, z + .06), .04, .015, 10); b.tube(paint("#e0b03a", .5), (x - .03, y - .06, z + .34), (x - .06, y - .05, z + .16), .03, .012, 10)


# ================================================================ shops
@room("shop", light=.75)
def _():
    r = Room("#efe3ee", boards("#c9a57a", .16), wains=None, base="#ffffff"); b = r.b; door(r, 84, frame="#5e2f86", label="WILLIS WAY"); m = metal("#c9a24e", .2)
    x = px(212, B_); n = 30; o = [(x + .42 * math.cos(t), 1.28 + .92 * math.sin(t)) for t in np.linspace(0, 6.283, n, endpoint=False)]; i = [(x + .36 * math.cos(t), 1.28 + .85 * math.sin(t)) for t in np.linspace(0, 6.283, n, endpoint=False)]; b.poly(mirror_mat(), [(a, B_ - .05, z) for a, z in i]); [b.poly(m, [(o[k][0], B_ - .06, o[k][1]), (o[(k + 1) % n][0], B_ - .06, o[(k + 1) % n][1]), (i[(k + 1) % n][0], B_ - .06, i[(k + 1) % n][1]), (i[k][0], B_ - .06, i[k][1])]) for k in range(n)]; rug(b, x, 1.9, 1.0, .9, "#d9c0dc", "#ffffff", "#b99ac0", True)
    rack(b, px(330, 1.8), px(450, 1.8), 1.75, seed=2); rack(b, px(322, 2.6), px(458, 2.6), 2.6, seed=5); board(b, px(385, B_), 2.45, 1.5, .4, "NEW DROP", ["uptown originals"], "pink"); mannequin(b, px(512, 1.6), 1.7, "#b04a70", True); mannequin(b, px(560, 2.3), 2.35, "#3a6a8a"); plinth(b, px(512, 1.6), 1.7)
    # folded knits, the collection wall and the till
    table(b, px(612, 1.2), 1.35, w=1.0, d=.6, top=wood("#d9b98a", .35)); goods(b, px(612, 1.2) - .45, px(612, 1.2) + .45, 1.1, 1.6, .74, "folded", 3); x0, x1 = px(640, B_), px(790, B_); b.box(paint("#ffffff", .4), x0 - .1, x1 + .1, B_ - .06, B_, 1.3, 2.7); [b.box(wood("#d9b98a", .4), x0, x1, B_ - .32, B_ - .05, z, z + .03) for z in (1.5, 2.0)]; text(b, "UPTOWN COLLECTION", (x0 + x1) / 2, B_ - .075, 2.52, .13, plain("#5e2f86"), "deco", 1.4, .003)
    counter(b, px(690, 1.5), 4.1, 1.45, .6, 1.02, paint("#f4eef4", .35), stone("#e9dfe6", (9, 9), .1, .001, .2), panel=.6); till(b, 3.2, 1.6, 1.02); b.lathe(fabric("#b04a70"), 3.75, 1.75, [(.0, 1.02), (.12, 1.02), (.12, 1.3), (.13, 1.31), (0, 1.33)], 18); curtain_booth(b, -3.5, 2.5, "#8a5aa0"); armchair(b, -3.3, 1.0, "#b99ac0"); plant(b, 4.25, 2.6, 1.5); track(b, -2.4, 2.8, 1.1, 6); chandelier(b, 0, 1.0, 2.5, .8, 3.05); r.close()


def rack(b, x0, x1, y, seed=1, h=1.45, m=None):
    m = m or metal("#c9a24e", .2); r = random.Random(seed); b.tube(m, (x0, y, h), (x1, y, h), .014, n=8); [b.tube(m, (x, y, 0), (x, y, h), .014, n=8) for x in (x0, x1)]; [b.tube(m, (x, y - .22, .02), (x, y + .22, .02), .014, n=8) for x in (x0, x1)]; x = x0 + .06
    while x < x1 - .05: c = fabric(r.choice(["#b04a70", "#3a5a7a", "#e6d9c4", "#2f3b45", "#8a9a6a", "#c97a4a", "#d9b0bc", "#6a4a7a", "#f0ebe0", "#4a6a5a"])); L = r.uniform(.6, .95); b.poly(c, [(x, y - .2, h - .1), (x, y + .2, h - .1), (x + .015, y + .17, h - L), (x + .015, y - .23, h - L)]); b.box(c, x - .012, x + .022, y - .2, y + .19, h - L, h - .09); b.tube(m, (x, y, h), (x, y, h - .09), .004, n=4); x += r.uniform(.045, .075)


def mannequin(b, x, y, c, hat=False):
    sk = plain("#efe6da", .35); f = fabric(c); b.tube(metal("#c9ccd0", .2), (x, y, 0), (x, y, .75), .018, n=8); b.lathe(metal("#c9ccd0", .2), x, y, [(.16, 0), (.16, .015), (.02, .03)], 20); b.lathe(f, x, y, [(.27, .52), (.2, .85), (.135, 1.08), (.17, 1.3), (.17, 1.4), (.06, 1.48)], 22); b.tube(sk, (x, y, 1.46), (x, y, 1.6), .045, n=10); b.ball(sk, (x, y, 1.7), .1, 16, (.85, .95, 1.2)); [b.tube(f, (x + s * .16, y, 1.39), (x + s * .24, y - .03, 1.12), .045, .038, 10) for s in (-1, 1)]; [b.tube(sk, (x + s * .24, y - .03, 1.12), (x + s * .22, y - .1, .9), .032, .024, 10) for s in (-1, 1)]; hat and b.lathe(fabric("#2f2a3a"), x, y, [(.19, 1.77), (.19, 1.785), (.1, 1.79), (.095, 1.88), (0, 1.89)], 22)


def plinth(b, x, y, h=.0): b.lathe(paint("#ffffff", .3), x, y, [(.0, .06), (.42, .06), (.42, 0)], 36)


def curtain_booth(b, x, y, c="#8a5aa0", w=1.0, sign="FITTING"): b.box(paint("#f7f2ea", .4), x - w / 2, x + w / 2, y - .02, y + .02, 2.12, 2.3); text(b, sign, x, y - .03, 2.21, .1, plain("#5a4a52"), "sans", w * .8, .002); drape(b, cloth(c), x - w / 2, x + w / 2, y, .08, 2.12, 16, .045); [b.box(paint("#f7f2ea", .4), a - .04, a + .04, y - .03, B_, 0, 2.3) for a in (x - w / 2, x + w / 2)]


@room("leeandme", light=.75)
def _():
    r = Room("#f6f0ea", boards("#c9b08a", .18), base="#ffffff"); b = r.b; door(r, 84, frame="#e9dfe2", label="WILLIS WAY"); x0, x1 = px(140, B_) + .05, px(248, B_) + .05; cols = ["#26364f", "#3a5678", "#5d7fa3", "#8fb0cc", "#1c2433"]
    shelf(b, x0, x1, .3, 2.6, 5, .34, None, wood("#d9b98a", .4), back=paint("#ffffff", .5)); [[b.box(fabric(cols[(i + j) % 5]), x0 + .05 + i * .28, x0 + .3 + i * .28, B_ - .32, B_ - .03, .33 + .46 * j + k * .045, .33 + .46 * j + k * .045 + .04) for k in range(5 + (i + j) % 3)] for i in range(int((x1 - x0 - .05) / .28)) for j in range(5)]
    rack(b, px(270, 1.7), px(385, 1.7), 1.7, 3); rack(b, px(262, 2.55), px(392, 2.55), 2.6, 8); board(b, px(325, B_), 2.45, 1.45, .42, "50+ BRANDS", ["Free People · Gentle Fawn · Dolce Vita"], "pink"); case(b, px(450, 1.4) - .55, px(450, 1.4) + .5, 1.45, .55, 0, 1.12, "jewel", frame="#c9a24e", base="#f4eee6", rows=1); till(b, px(450, 1.4) + .72, 1.6, 1.0); counter(b, px(450, 1.4) + .5, px(450, 1.4) + .98, 1.45, .55, 1.0, paint("#f4eee6", .4)); text(b, "PILGRIM JEWELLERY", px(450, B_), B_ - .01, 2.0, .12, metal("#c9a24e", .25), "deco", 1.2, .012)
    x = px(566, B_); [curtain_booth(b, x + d, 2.35, "#c98a9a", .8, s) for d, s in ((-.4, "FITTING"), (.42, "ROOMS"))]; x = px(692, 1.8); [b.box(wood("#b98a56", .6, .13), x - .35 + dx, x + .3 + dx, 1.7 + dy, 2.15 + dy, z, z + .38) for dx, dy, z in ((0, 0, 0), (.1, .1, .38))]; goods(b, x - .2, x + .34, 1.85, 2.2, .76, "folded", 5); board(b, px(712, B_) + .1, 2.2, .85, .72, "NEW STOCK", ["every week", "Waterloo · Burlington", "Hamilton"], "cream")
    fairy(b, [(-4.4, 2.8), (-2.2, 2.85), (0, 2.8), (2.2, 2.85), (4.4, 2.8)], 12); mannequin(b, -3.5, 1.9, "#c98a9a"); mannequin(b, 3.6, 1.6, "#5d7fa3", True); sofa(b, -3.6, 1.0, 1.3, "#d9b0b8"); plant(b, 4.2, 2.5, 1.6); track(b, -2, 3, 1.1, 6); r.close()


@room("rebel", light=.85)
def _():
    r = Room("#3a3548", boards("#6b4a34", .12), hw=4.4, base="#efe9dc", wains=None); b = r.b; door(r, 84, frame="#efe9dc", leaf=wood("#a4622f", .4), label="KING ST N"); wd = wood("#8a5f3c", .45); x = px(152, 1.7) + .12
    counter(b, x - .62, x + .5, 1.6, .5, .92, wd, wood("#b98a5a", .3)); turntable(b, x - .1, 1.85, .92); b.tube(plain("#1c1d20", .3), (x + .28, 1.7, .95), (x + .28, 1.74, 1.12), .055, n=14); b.tube(plain("#1c1d20", .3), (x + .28, 1.9, .95), (x + .28, 1.86, 1.12), .055, n=14); text(b, "LISTENING STATION", x - .05, 1.59, .62, .09, plain("#f1e6cc"), "tall", .95, .002)
    for i, t in enumerate(("JAZZ", "ROCK & PUNK", "SOUL & FOLK")):
        x = px(268 + i * 78, 1.5); b.box(wd, x - .36, x + .36, 1.5, 2.1, 0, .6); [b.box(wd, a, c, d, e, .6, .92) for a, c, d, e in ((x - .36, x + .36, 1.5, 1.53), (x - .36, x + .36, 2.07, 2.1), (x - .36, x - .33, 1.5, 2.1), (x + .33, x + .36, 1.5, 2.1), (x - .015, x + .015, 1.5, 2.1))]; rr = random.Random(i); [b.poly(plain(rr.choice(K.GOODS), .5), [(x + s * .175 - .15, 1.56 + k * .018, .62), (x + s * .175 + .15, 1.56 + k * .018, .62), (x + s * .175 + .15, 1.6 + k * .018, .98 + rr.uniform(-.02, .02)), (x + s * .175 - .15, 1.6 + k * .018, .98)]) for s in (-1, 1) for k in range(24)]; b.box(paint("#15161f", .5), x - .3, x + .3, 1.485, 1.5, .28, .48); text(b, t, x, 1.48, .38, .1, plain("#ffcf55"), "tall", .54, .002)
    [record_sleeve(b, px(q, B_), z, i) for i, (q, z) in enumerate(((262, 2.45), (312, 2.45), (362, 2.45), (412, 2.45), (262, 2.02), (312, 2.02), (362, 2.02), (412, 2.02)))]; board(b, px(492, B_), 2.15, .95, .95, "NEW ARRIVALS", ["Guaraldi", "punk classics", "jazz 45s", "used bins · CDs · DVDs"], "black"); rack(b, px(556, 1.7), px(650, 1.7), 1.75, 11, m=metal("#3a3a3e", .4)); neon(b, "REBEL REBEL", px(600, B_), 2.5, .3, "#ff5fa0", "tall", w=1.5)
    counter(b, px(672, 1.45), 3.95, 1.5, .55, 1.0, paint("#15161f", .5), wood("#b98a5a", .3)); till(b, px(720, 1.5), 1.6, 1.0); window(r, px(742, B_) + .12, 1.2, .95, 2.3, 2, 2, "#efe9dc", "#7a2430"); b.box(wd, -1.95, -1.45, 1.25, 1.75, 0, .42); goods(b, -1.9, -1.5, 1.3, 1.7, .42, "books", 8, .3); rug(b, -.1, .5, 3.6, 1.2, "#7a2f3a", "#d9b06a", "#2a1c30"); armchair(b, -3.4, 1.3, "#c9742e"); table(b, -2.6, 1.4, .24, .5, stuff=[(cup, 0, 0)]); plant(b, 3.95, 2.3, 1.4); poster(b, -3.72, 2.1, .7, 1.0, ["SOUL", "NIGHT"], "#d9a23a", "#2a1a14"); track(b, -2.2, 3.2, 1.0, 6, p=48); table(b, 0.1, 1.15, .3, stuff=[(candle, 0, 0)]); chair(b, -0.45, 1.15, 1); chair(b, 0.65, 1.15, 3); r.close()


def turntable(b, x, y, z): b.box(wood("#5a3322", .3), x - .22, x + .22, y - .17, y + .17, z, z + .07); b.lathe(metal("#c9ccd0", .15), x - .03, y, [(0, z + .08), (.15, z + .08), (.15, z + .07)], 32); b.lathe(plain("#111214", .15, .7), x - .03, y, [(0, z + .087), (.145, z + .087)], 32); b.lathe(plain("#d9a23a"), x - .03, y, [(0, z + .089), (.045, z + .089)], 20); b.tube(metal("#c9ccd0", .15), (x + .17, y + .12, z + .11), (x + .08, y - .05, z + .1), .006, n=6)


def record_sleeve(b, x, z, i): cs = ["#d9742e", "#2f6f8a", "#e9d9b0", "#7a2f6a", "#1f5a46", "#c23a2a", "#e0b03a", "#3a4a7a"]; c = cs[i % 8]; b.box(plain(c, .4), x - .17, x + .17, B_ - .025, B_, z - .17, z + .17); d = K.shade(cs[(i + 3) % 8], 1.1); k = i % 4; k == 0 and b.tube(plain(d), (x, B_ - .03, z), (x, B_ - .025, z), .1, n=24); k == 1 and [b.box(plain(d), x - .14 + j * .06, x - .11 + j * .06, B_ - .03, B_ - .025, z - .12, z - .02 + .03 * (j % 3)) for j in range(5)]; k == 2 and b.poly(plain(d), [(x - .12, B_ - .03, z - .12), (x + .12, B_ - .03, z - .12), (x, B_ - .03, z + .12)]); k == 3 and b.box(plain(d), x - .1, x + .1, B_ - .03, B_ - .025, z - .03, z + .1)


@room("books", light=.95)
def _():
    dk = wood("#5d4230", .5); r = Room("#d9c6a4", boards("#7a5638", .12), wains=None, base="#5d4230", hw=4.3); b = r.b; door(r, 84, frame="#5d4230", label="PUBLIC SQUARE"); shelf(b, px(140, B_) + .1, px(320, B_), 0, 2.5, 6, .32, "books", dk, back=wood("#4a3322")); shelf(b, px(345, B_), px(505, B_), 0, 2.5, 6, .32, "books", dk, back=wood("#4a3322"), seed=7); text(b, "CHAPTER & VERSE", px(320, B_), B_ - .34, 2.66, .22, paint("#6b2f26", .4), "serif", 2.4, .02)
    window(r, px(585, B_), 1.35, .95, 2.35, 2, 3, "#6b4a32", "#7a2f3a"); armchair(b, px(585, 1.7) + .1, 1.75, "#6a2f4a", cushions=((0, "#d9b04a"),)); L_cat(b, px(565, .8), .95, 0, k=1.35); table(b, px(432, 1.1), 1.25, w=.95, d=.6, top=wood("#8a5f3c", .4)); goods(b, px(432, 1.1) - .4, px(432, 1.1) + .4, 1.1, 1.36, .74, "books", 12); b.box(paint("#7a1f2b", .5), px(432, 1.1) - .28, px(432, 1.1) + .28, .93, .95, .8, .95); text(b, "STAFF PICKS", px(432, 1.1), .92, .875, .07, plain("#fff0d0"), "serif", .5, .001); shelf(b, px(660, B_), px(800, B_), 0, 2.5, 6, .32, "books", dk, back=wood("#4a3322"), seed=11)
    m = metal("#b08a4a", .3); x = px(530, 2.2); b.tube(m, (x, 2.3, 0), (x, 2.3, 1.65), .014, n=8); b.lathe(m, x, 2.3, [(.15, 0), (.15, .02), (.02, .04)], 20); b.lathe(cloth("#e9d3a0"), x, 2.3, [(.2, 1.58), (.11, 1.86)], 20); light(b, "POINT", (x, 2.25, 1.62), 14, "#ffd090", .08); w = wood("#8a6a48", .6); [b.tube(w, (px(700, 2.2) + d, 2.05, 0), (px(700, 2.2) + d, 2.55, 2.45), .022, n=8) for d in (-.2, .2)]; [b.tube(w, (px(700, 2.2) - .2, 2.05 + .5 * k / 8, 2.45 * k / 8), (px(700, 2.2) + .2, 2.05 + .5 * k / 8, 2.45 * k / 8), .015, n=6) for k in range(1, 8)]
    clock(b, -3.72, 2.7, r=.16); rug(b, .5, .7, 3.2, 1.3, "#7a2f3a", "#d9b06a", "#3a1f28"); shelf(b, -4.2, -3.25, 0, 1.2, 3, .3, "books", dk, seed=20); picture(b, -3.72, 1.95, .75, .56, "#8fa58a"); table(b, 3.4, 1.2, .35, stuff=[(cup, 0, 0), (candle, .28, -.22)]); chair(b, 2.85, 1.2, 1); chair(b, 3.95, 1.2, 3); [pendant(b, q, 1.1, 2.3, "globe") for q in (-1.8, .6, 2.8)]; r.close()


def L_cat(bb, x, y, z, c="#c9752e", k=1.0):
    b = Batch(x, y, z, k); x = y = z = 0
    m = fabric(c); b.ball(m, (x, y, z + .09), .2, 18, (1.2, .8, .5)); b.ball(m, (x + .19, y - .04, z + .15), .09, 16); [b.poly(m, [(x + .15 + d, y - .06, z + .2), (x + .19 + d, y - .06, z + .2), (x + .17 + d, y - .05, z + .27)]) for d in (-.02, .045)]; b.tube(m, (x - .2, y - .08, z + .05), (x + .06, y - .17, z + .04), .03, .02, 10); [b.ball(plain("#1b1b1d", .2), (x + .165 + d, y - .125, z + .165), .009, 6) for d in (0, .05)]; b.flush()


@room("wordsworth", light=.95)
def _():
    dk = wood("#6b4630", .45); r = Room("#efe4cc", boards("#a57a50", .14), wains=None, base="#ffffff"); b = r.b; door(r, 84, frame="#efeade", label="KING ST S"); x = px(172, B_); poster(b, x + .02, 1.95, .62, .95, ["40 YEARS", "1984 - 2024"], "#6e1d2a", "#f7efdd", face="book", art="#d9b04a"); x = px(236, 1.4); table(b, x, 1.45, w=1.15, d=.7, top=wood("#8a5f3c", .4)); rr = random.Random(5); [[b.box(plain(rr.choice(K.GOODS), .5), x - .48 + i * .26, x - .28 + i * .26, 1.2 + j * .28, 1.4 + j * .28, .74 + k * .035, .74 + k * .035 + .032) for k in range(rr.randrange(2, 6))] for i in range(4) for j in range(2)]; b.box(paint("#6e1d2a", .5), x - .35, x + .35, 1.08, 1.1, .5, .7); text(b, "NEW ARRIVALS", x, 1.07, .6, .08, plain("#f7efdd"), "book", .6, .001)
    shelf(b, px(290, B_), px(400, B_), 0, 2.35, 6, .32, "books", dk, back=wood("#4a3322"), seed=3); b.box(paint("#23302a", .5), px(290, B_), px(400, B_), B_ - .34, B_ - .3, 2.35, 2.6); text(b, "MYSTERY", px(345, B_), B_ - .35, 2.475, .17, plain("#e9c86a"), "book", 1.1, .002)
    x0, x1 = px(410, B_), px(500, B_); shelf(b, x0, x1, 0, 1.3, 3, .32, "books", paint("#4a9a8a", .5), seed=9); b.box(paint("#e8a33a", .5), x0, x1, B_ - .33, B_ - .3, 1.32, 1.58); text(b, "CHILDREN'S", (x0 + x1) / 2, B_ - .34, 1.45, .13, plain("#ffffff"), "round", .85, .002); rug(b, px(448, 1.5), 1.6, 1.1, 1.0, "#e8a33a", "#4a9ac0", "#c9583c", True); [b.ball(fabric(c), (px(448, 1.5) + d, 1.65, .16), .21, 16, (1, 1, .72)) for d, c in ((-.25, "#c9583c"), (.25, "#4a7ab0"))]
    # Children's nook. Keep the book bin under its existing hotspot.
    x = (x0+x1)/2; y = B_-.035; bark = paint("#715033")
    b.tube(bark,(x-.31,y,1.5),(x-.26,y,2.46),.072,.038,12)
    for i in range(6):
        u=x-.42+i*.17; z=2.45+.2*math.sin(i*.7)
        b.tube(bark,(x-.29,y,1.81+i*.061),(u,y,z),.034,.01,8)
        b.ball(paint(("#708344","#96ad63","#648168")[i%3]),(u,y,z),.17,12,(1,.1,.84))
    b.tube(bark,(x-.28,y,1.95),(x+.32,y,2.03),.023,.017,8)
    b.ball(plain("#b47244"),(x+.12,y,2.16),.118,18,(1,.21,1.29))
    for u in (x+.068,x+.172):
        b.ball(plain("#ffefce"),(u,y-.024,2.21),.049,14,(1,.22,1))
        b.ball(plain("#241915"),(u,y-.034,2.21),.023,12,(1,.25,1))
    fairy(b,[(x-.63,2.83),(x+.63,2.78)],12,sag=.18)
    for i in range(7):
        u=x+(i-3)*.146
        b.box(dk,u-.074,u+.074,2.05-.014*(i-3)**2,2.49,.06,.31)
    for i,c in enumerate(("#ba5435","#47838b","#d59932")): cushion(b,x+(i-1)*.28,2.3,.46,c,.25)

    x = px(548, 1.6); counter(b, x - .55, x + .55, 1.55, .55, 1.0, dk, wood("#b98a5a", .3), panel=.5); till(b, x + .2, 1.68, 1.0); goods(b, x - .5, x - .1, 1.7, 1.95, 1.0, "books", 4); board(b, px(548, B_), 2.1, .68, .7, "SPECIAL ORDERS", ["hard-to-find & out-of-print", "holds for pickup"], "wood"); board(b, px(632, B_), 1.95, .61, .95, "BOOK CLUBS", ["Blomkvist Wannabes", "2nd Thu · 7 pm", "", "Spec-Fics and Chill", "last Wed · 7 pm"], "cream"); shelf(b, px(676, B_), px(790, B_), 0, 2.35, 6, .32, "books", dk, back=wood("#4a3322"), seed=14); b.box(paint("#6e1d2a", .5), px(676, B_), px(790, B_), B_ - .34, B_ - .3, 2.35, 2.6); text(b, "STAFF PICKS", px(733, B_), B_ - .35, 2.475, .15, plain("#f7efdd"), "book", 1.1, .002)
    clock(b, -3.3, 2.72, r=.16); window(r, -3.72, 1.0, .8, 2.4, 2, 2, "#efeade"); shelf(b, 3.4, 4.5, 0, 2.35, 6, .32, "books", dk, back=wood("#4a3322"), seed=19); armchair(b, -3.5, 1.6, "#5a6a52", cushions=((0, "#d9b04a"),)); plant(b, -4.2, 2.2, 1.3); [pendant(b, q, 1.0, 2.35, "dome", "#6e1d2a") for q in (-2.4, -.4, 1.6, 3.4)]; table(b, 2.3, 0.85, .3, stuff=[(candle, 0, 0)]); chair(b, 1.75, 0.85, 1); chair(b, 2.85, 0.85, 3); r.close()


@room("carryon", light=.75)
def _():
    r = Room("#38567e", tiles("#8a8680", None, .4), hw=4.3, base="#e9e2d2"); b = r.b; door(r, 84, frame="#1f3b6b", label="KING ST N"); rr = random.Random(3); m = metal("#2a2c2e", .4); cov = ["#c9302a", "#e0b03a", "#2f6fb0", "#3f9a5a", "#7a3f9a", "#e8762e", "#17181c", "#d9d2c0"]
    def comic(x, y, z, w=.17, h=.26, i=0, tilt=.03): c = cov[i % 8]; b.poly(plain(c, .35), [(x - w / 2, y, z), (x + w / 2, y, z), (x + w / 2, y + tilt, z + h), (x - w / 2, y + tilt, z + h)]); d = cov[(i * 3 + 2) % 8]; b.poly(plain(d, .35), [(x - w * .42, y - .003 + tilt * .72, z + h * .72), (x + w * .42, y - .003 + tilt * .72, z + h * .72), (x + w * .42, y - .003 + tilt * .95, z + h * .95), (x - w * .42, y - .003 + tilt * .95, z + h * .95)]); b.ball(plain(cov[(i * 5 + 1) % 8], .4), (x + (i % 3 - 1) * .02, y + tilt * .35 - .004, z + h * .36), w * .27, 10, (1, .04, 1.3))
    x = px(192, 1.7); b.tube(m, (x, 1.8, 0), (x, 1.8, 1.8), .02, n=8); b.lathe(m, x, 1.8, [(.26, 0), (.26, .02), (.03, .05)], 20); [comic(x + dx, 1.62 + abs(dx) * .4, z, i=int(k * 3 + j)) for k, z in enumerate((.35, .68, 1.01, 1.34)) for j, dx in enumerate((-.21, 0, .21))]; b.box(paint("#c9302a", .5), x - .3, x + .3, 1.72, 1.76, 1.7, 1.9); text(b, "NEW THIS WEEK", x, 1.71, 1.8, .08, plain("#ffffff"), "tall", .52, .002)
    for i in range(3):       # long boxes
        x = px(282 + i * 34, 1.5); w = plain("#e4ddcc", .8); b.box(wood("#8a5f3c", .5), x - .2, x + .2, 1.4, 2.2, 0, .52) ; [b.box(w, a, c, d, e, .52, .78) for a, c, d, e in ((x - .17, x + .17, 1.42, 1.44), (x - .17, x + .17, 2.16, 2.18), (x - .17, x - .155, 1.42, 2.18), (x + .155, x + .17, 1.42, 2.18))]; [b.box(plain(rr.choice(cov), .5), x - .14, x + .14, 1.46 + k * .02, 1.474 + k * .02, .54, .8 + (.05 if k % 9 == 0 else 0)) for k in range(34)]
    x0, x1 = px(352, B_), px(462, B_); shelf(b, x0, x1, 0, 2.5, 5, .3, None, wood("#5d4230"), back=wood("#4a3322")); [comic(x0 + .14 + i * .195, B_ - .27, .04 + j * .5, .17, .3, i + j * 5, .06) for i in range(int((x1 - x0 - .06) / .195)) for j in range(5)]; text(b, "GRAPHIC NOVELS", (x0 + x1) / 2, B_ - .31, 2.6, .13, plain("#ffd84f"), "tall", 1.2, .004)
    x0, x1 = px(466, B_), px(540, B_); shelf(b, x0, x1, .4, 2.3, 4, .3, None, paint("#1d2026", .5), back=glow("#cfe0ff", .5)); [figure(b, x0 + .13 + i * .17, B_ - .16, .43 + j * .475, i + j * 4) for i in range(int((x1 - x0 - .08) / .17)) for j in range(4)]
    dogbed(b, px(578, 1.5), 1.75); poster(b, px(655, B_), 2.05, .72, 1.0, ["FREE COMIC", "BOOK DAY", "1ST SAT IN MAY"], "#c9302a", "#fff2c0", art="#e0b03a"); counter(b, px(690, 1.5), 3.9, 1.5, .55, 1.0, wood("#6b4a32", .5, .15, 2), wood("#b98a5a", .3)); b.box(plain("#f7f3e6", .8), px(730, 1.6) - .2, px(730, 1.6) + .16, 1.6, 1.85, 1.0, 1.03); b.box(plain("#2f5a8a", .5), px(730, 1.6) + .3, px(730, 1.6) + .58, 1.62, 1.88, 1.0, 1.08); board(b, 3.3, 2.1, .9, .6, "ORDER ANY COMIC", ["Andy's paper ledger"], "cream")
    fan(b, px(612, 2.2), 2.4); [comic(-4.05 + i * .36, B_ - .02, 1.75, .3, .46, i + 3, 0) for i in range(3)]; [comic(-4.05 + i * .36, B_ - .02, 1.2, .3, .46, i + 9, 0) for i in range(3)]; shelf(b, -4.25, -3.2, 0, .95, 2, .3, "books", wood("#5d4230"), seed=8); [panel_light(b, q, .9, 1.4, .3) for q in (-2.6, 0, 2.6)]; table(b, 0.7, 0.95, .3, stuff=[(candle, 0, 0)]); chair(b, 0.15, 0.95, 1); chair(b, 1.25, 0.95, 3); r.close()


def figure(b, x, y, z, i): c = ["#c9302a", "#2f6fb0", "#3f9a5a", "#e0b03a", "#7a3f9a", "#e8762e"][i % 6]; b.ball(plain(["#e8c0a0", "#c98f6a", "#8a5a3c"][i % 3], .5), (x, y, z + .17), .055, 12, (1.1, .95, .95)); b.lathe(plain(c, .5), x, y, [(.03, z + .02), (.035, z + .08), (.028, z + .12)], 10); b.ball(plain(["#2a1a14", "#c23a2a", "#17181c", "#d9b04a"][i % 4], .6), (x, y + .008, z + .19), .056, 12, (1.12, .95, .8)); [b.ball(plain("#111214", .2), (x + s * .02, y - .052, z + .168), .008, 6) for s in (-1, 1)]; [b.box(plain("#23262c"), x + s * .018 - .013, x + s * .018 + .013, y - .02, y + .015, z, z + .03) for s in (-1, 1)]


def dogbed(b, x, y, c="#6b4a34"):
    b.lathe(fabric("#4a5a7a"), x, y, [(0, .06), (.3, .06), (.34, .16), (.4, .14), (.42, .02), (.4, 0)], 28); m = fabric(c); d = fabric(K.shade(c, .7)); b.ball(m, (x, y, .22), .24, 18, (1.25, .85, .6)); b.ball(m, (x + .28, y - .1, .28), .12, 16, (1.05, .95, .9)); b.ball(m, (x + .39, y - .14, .25), .065, 12, (1.2, .9, .8)); b.ball(plain("#17181a", .3), (x + .46, y - .16, .265), .018, 8); [b.ball(d, (x + .24, y - .1 + s * .1, .3), .06, 10, (.6, .45, 1.2)) for s in (-1, 1)]; b.ball(plain("#17181a", .15), (x + .34, y - .2, .31), .012, 8); b.tube(m, (x - .26, y - .1, .2), (x - .1, y - .28, .14), .035, .02, 10); [b.tube(m, (x + .14, y - .2 - .04 * k, .12), (x + .36, y - .26 - .04 * k, .1), .034, .03, 10) for k in range(2)]


def fan(b, x, y): m = metal("#c9ccd0", .25); b.tube(m, (x, y, 0), (x, y, 1.1), .014, n=8); b.lathe(m, x, y, [(.17, 0), (.17, .02), (.02, .05)], 20); [b.tube(m, (x + .2 * math.cos(a), y - .06, 1.25 + .2 * math.sin(a)), (x + .2 * math.cos(a + .35), y - .06, 1.25 + .2 * math.sin(a + .35)), .006, n=4) for a in np.arange(0, 6.28, .35)]; [b.poly(plain("#5a8ab0", .3), [(x, y - .03, 1.25), (x + .17 * math.cos(a), y - .05, 1.25 + .17 * math.sin(a)), (x + .17 * math.cos(a + .8), y - .01, 1.25 + .17 * math.sin(a + .8))]) for a in (0, 2.1, 4.2)]; [b.tube(m, (x, y - .07, 1.25), (x + .2 * math.cos(a), y - .06, 1.25 + .2 * math.sin(a)), .003, n=3) for a in np.arange(0, 6.28, .52)]


# ================================================================ civic rooms
@room("library", light=.75)
def _():
    cb = brick("#b89a80", "#a68a70", "#c9b9a4"); wd = wood("#b98a56", .45); r = Room("#eee6d6", fabric("#777772"), panels_ceiling(), hw=4.9, h=3.2, base="#8a6a48"); b = r.b; gn = paint("#1f6f54", .4); door(r, 84, w=1.05, frame="#3a3d3e", label="ALBERT ST");
    table(b, -2.3, 1.5, square=True, w=1.1, d=.6, top=wood("#8a6a48", .4), stuff=[(cup, -.3, 0), (candle, .38, -.24)]); goods(b, -2.7, -1.9, 1.35, 1.65, .74, "books", 5, .22); chair(b, -2.95, 1.55, 1, "#8a6a48"); chair(b, -1.65, 1.55, 3, "#8a6a48"); clock(b, -1.6, 2.85, r=.16); table(b, 2.6, 1.15, square=True, w=1.0, d=.5, h=.8, top=wood("#8a6a48", .4)); goods(b, 2.2, 3.0, 1.0, 1.3, .8, "books", 6, .26); board(b, 3.45, 1.9, .95, .4, "NEW ARRIVALS", [], "green");
    
    x = px(146, 2.6); b.box(metal("#2a2d30", .4), x - .14, x + .14, 2.72, B_, 1.15, 1.75); b.box(plain("#111214", .3), x - .11, x - .04, 2.68, 2.72, 1.25, 1.66); [b.box(metal("#c9ccd0", .3), x + .0 + i * .035, x + .025 + i * .035, 2.7, 2.72, 1.42 + j * .05, 1.455 + j * .05) for i in range(3) for j in range(4)]; b.box(paint("#24508f", .4), x - .17, x + .17, 2.8, B_, 1.8, 1.98); text(b, "PHONE", x, 2.79, 1.89, .085, plain("#ffffff"), "sans", .3, .001)
    x0, x1 = px(205, 1.5), px(312, 1.5); counter(b, x0, x1, 1.55, .6, 1.02, wd, wood("#8a5f3c", .35), panel=.5); till(b, x1 - .3, 1.7, 1.02); goods(b, x0 + .1, x0 + .6, 1.75, 2.0, 1.02, "books", 3); board(b, px(239, B_), 2.3, .88, .56, "LIBRARY CARDS", ["fine-free"], "green")
    [shelf(b, px(q, B_) - .48, px(q, B_) + .48, 0, 2.25, 6, .34, "books", wd, back=wood("#8a6a48"), seed=q) for q in (344, 400)]; b.box(gn, px(344, B_) - .48, px(400, B_) + .48, B_ - .35, B_ - .32, 2.28, 2.5); text(b, "FICTION", px(372, B_), B_ - .36, 2.39, .16, plain("#ffffff"), "sans", 1.2, .002)
    x0, x1 = px(434, B_), px(508, B_); shelf(b, x0, x1, .9, 2.2, 4, .22, "records", wd, back=wood("#8a6a48"), seed=6); b.box(paint("#c9742e", .5), x0, x1, B_ - .24, B_ - .21, 2.22, 2.42); text(b, "CDs · DVDs · VINYL", (x0 + x1) / 2, B_ - .25, 2.32, .1, plain("#ffffff"), "sans", .8, .002); b.box(wd, x0 + .05, x1 - .05, 2.2, 2.6, 0, .72); goods(b, x0 + .1, x1 - .1, 2.25, 2.55, .72, "records", 9)
    x = px(572, 1.7); rug(b, x, 1.75, 1.5, 1.2, "#3f8fc4", "#ffd23e", "#c9423a", True); shelf(b, px(526, B_), px(622, B_), 0, 1.15, 3, .32, "books", paint("#e8a33a", .5), seed=15); [b.ball(fabric(c), (x + d, 1.7, .17), .23, 16, (1, 1, .7)) for d, c in ((-.38, "#c9423a"), (.38, "#4a9a5a"))]; bunting(b, px(520, B_), px(630, B_), 2.75); text(b, "CHILDREN'S", px(574, B_), B_ - .02, 2.2, .2, plain("#c9423a"), "round", 1.2, .015); teddy(b, x, 1.95, .0); [picture(b, px(550 + i * 48, B_), 1.65, .42, .5, c, seed=i, frame="#ffffff") for i, c in enumerate(("#e8b0a0", "#a0cbe0"))]
    x0, x1 = px(640, B_), px(716, B_); b.box(wood("#5d4230", .5), x0 - .05, x1 + .05, B_ - .05, B_, 0, 2.3); b.box(plain("#e9dcc0", .8), x0 + .06, x1 - .06, B_ - .055, B_ - .05, 1.1, 1.95); rr = random.Random(2); [b.tube(plain("#7a5a3a", .8), (rr.uniform(x0 + .1, x1 - .1), B_ - .06, rr.uniform(1.15, 1.9)), (rr.uniform(x0 + .1, x1 - .1), B_ - .06, rr.uniform(1.15, 1.9)), .004, n=4) for _ in range(12)]; text(b, "ELLIS W. LITTLE\nHISTORY ROOM", (x0 + x1) / 2, B_ - .07, 2.13, .10, plain("#f3e6cb"), "sans", .75, .002); table(b, (x0 + x1) / 2, 2.3, w=.8, d=.45, top=wood("#6b4630", .35)); goods(b, (x0 + x1) / 2 - .3, (x0 + x1) / 2 + .3, 2.2, 2.42, .74, "books", 4)
    for i in range(3): x = px(742, 2.0) + i * .66; b.box(wd, x - .32, x + .32, 1.75, 2.3, .7, .74); [b.box(wd, a, a + .03, 1.75, 2.3, 0, 1.15) for a in (x - .32, x + .29)]; monitor(b, x, 2.12, .74); chair(b, x, 1.45, 2, "#8a6a48")
    # Site photographs show the continuous lighting, piers and rear stair.
    pier = stone("#c0ae91",(.42,.2))
    for x in (-3.46,px(416,B_),4.32):
        b.box(pier,x-.11,x+.11,2.35,2.62,0,3.2)
    for x in (-2.55,0,2.55): panel_light(b,x,2.25,2.36,.16,3.2,33)
    x=px(416,B_)
    b.box(gn,x-.61,x+.61,2.23,2.32,2.53,2.77)
    text(b,"LOWER LEVEL",x,2.215,2.65,.127,plain("#ffffff"),"sans",1.02,.004)
    for i in range(7):
        x=-4.86+i*.235; z=.18*(i+1)
        b.box(wood("#936c48"),x,x+.24,1.98,2.89,0,z)
        b.tube(metal("#424c4d"),(x,1.98,z),(x,1.98,z+.88),.016,n=8)
    b.tube(wood("#75563f"),(-4.86,1.98,1.06),(-3.45,1.98,2.14),.038)
    bloom(b, -3.95, 2.3); sofa(b, -3.9, 1.3, 1.4, "#3f6b70"); [panel_light(b, q, .8, 1.5, .3, 3.2, 50) for q in (-3.3, -1.1, 1.1, 3.3)]; plant(b, 4.45, 2.6, 1.6); r.close()


def panels_ceiling(): return tiles("#efece2", None, .6, .008, .9)


def monitor(b, x, y, z, c="#4a8ac0"): b.box(plain("#17181a", .3), x - .22, x + .22, y - .02, y + .02, z + .12, z + .42); b.poly(glow(c, 1.6), [(x - .2, y - .024, z + .14), (x + .2, y - .024, z + .14), (x + .2, y - .024, z + .4), (x - .2, y - .024, z + .4)]); b.box(plain("#17181a"), x - .02, x + .02, y - .01, y + .03, z, z + .14); b.box(plain("#17181a"), x - .1, x + .1, y - .07, y + .07, z, z + .012); b.box(plain("#e6e4de", .5), x - .18, x + .18, y - .24, y - .12, z, z + .015)


def bunting(b, x0, x1, z, y=None, n=11): y = y or B_ - .06; f = lambda t: (x0 + (x1 - x0) * t, z - .12 * 4 * t * (1 - t)); [b.tube(plain("#8a7a5a"), (f(i / n)[0], y, f(i / n)[1]), (f((i + 1) / n)[0], y, f((i + 1) / n)[1]), .004, n=4) for i in range(n)]; [b.poly(cloth(["#c9423a", "#e8a33a", "#3f8fc4", "#4a9a5a", "#8a5aa0"][i % 5]), [(f((i + .12) / n)[0], y - .003, f((i + .12) / n)[1]), (f((i + .5) / n)[0], y - .003, f((i + .5) / n)[1] - .17), (f((i + .88) / n)[0], y - .003, f((i + .88) / n)[1])]) for i in range(n)]


def teddy(b, x, y, z, c="#a8703f"): m = fabric(c); b.ball(m, (x, y, z + .17), .14, 14, (1, .85, 1.1)); b.ball(m, (x, y, z + .38), .11, 14); [b.ball(m, (x + s * .09, y, z + .47), .04, 10) for s in (-1, 1)]; [b.ball(m, (x + s * .13, y - .08, z + .06), .06, 10, (1, 1.4, .9)) for s in (-1, 1)]; [b.ball(m, (x + s * .15, y - .04, z + .22), .05, 10, (.9, 1, 1.4)) for s in (-1, 1)]; b.ball(plain("#e0c090", .9), (x, y - .09, z + .355), .045, 10); [b.ball(plain("#17181a", .2), (x + s * .04, y - .1, z + .41), .01, 6) for s in (-1, 1)]


def bloom(b, x, y):
    """the ceramic flowers of the BLOOM installation"""
    rr = random.Random(6); m = metal("#7a8a7a", .4)
    for i in range(26): a = x + rr.uniform(-.7, .6); z = rr.uniform(1.35, 2.7); c = plain(rr.choice(["#e9742e", "#d9435a", "#f0c03a", "#f4efe4", "#7a5ab0", "#4a9ac0"]), .25); [b.ball(c, (a + .055 * math.cos(t), B_ - .06, z + .055 * math.sin(t)), .042, 8, (1, .4, 1)) for t in np.arange(0, 6.2, 1.05)]; b.ball(plain("#f0d060", .4), (a, B_ - .085, z), .03, 8)


# Waterloo Carnegie Library, historic first floor. Each view faces a different
# wall as needed to expose the connected spaces in a side-scrolling scene.
def historic_shell():
    oak = wood("#64432b", .39, .14, 2)
    r = Room("#e4d6b6", boards("#8a5434", .084), tin("#ede1c9"), hw=4.85,
             h=3.5, wains=oak, wh=1.03, base="#422c1d")
    return r, r.b, oak


def historic_window(r, x):
    window(r,x,1.14,.84,3.0,3,4,"#533324",rise=.55)
    b=r.b; oak=wood("#51321e"); z=2.45
    for i in range(18):
        a=i*math.pi/18; c=a+math.pi/18
        b.tube(oak,(x+.57*math.cos(a),B_-.025,z+.55*math.sin(a)),
               (x+.57*math.cos(c),B_-.025,z+.55*math.sin(c)),.052,n=8)
    for side in (-1,1):
        u=x+side*.58
        b.box(oak,u-.055,u+.055,B_-.08,B_,.8,2.46)
    b.box(oak,x-.61,x+.61,B_-.08,B_,2.4,2.47)


def historic_door(r, at, name):
    door(r,at,frame="#462d20",leaf="#704529",glassy=False,label=name,lw=1.32,panels=True)


def cards(b,x):
    oak=wood("#794626"); brass=metal("#d9b164",.26)
    b.box(oak,x-.39,x+.39,2.31,2.85,0,1.6)
    for i in range(4):
        for j in range(8):
            u=x-.36+i*.184; z=.16+j*.176
            b.box(wood("#9e6438"),u,u+.175,2.285,2.31,z,z+.165)
            b.box(brass,u+.04,u+.135,2.269,2.285,z+.055,z+.112)
            b.box(plain("#dbc49e"),u+.052,u+.124,2.26,2.27,z+.065,z+.102)


def reading_desk(b,x,y,w):
    table(b,x,y,w=w,d=.75,top=wood("#79482b",.34))
    brass=metal("#bd9146",.26)
    for d in (-.3*w,.3*w):
        b.lathe(brass,x+d,y,[(.083,.74),(.068,.77),(.014,.79),(.016,1.06)],18)
        b.along_x(plain("#15573a",.18,.8),[(y-.12,1.01),(y-.05,1.13),(y+.055,1.13),(y+.12,1.01)],x+d-.17,x+d+.17)
        light(b,"POINT",(x+d,y,.98),5,"#ffe5b3",.06)
        chair(b,x+d,y-.53,2,"#573622")
        for i in (-1,1):
            b.box(plain("#eee0c6"),x+d+.065*i-.06,x+d+.065*i+.06,y-.28,y-.09,.74,.755)


@room("carnegieEntry", light=.66)
def _():
    r,b,oak=historic_shell()
    door(r,84,frame="#4e3020",label="ALBERT ST",lw=1.14)
    historic_door(r,390,"DELIVERY LOBBY")
    historic_window(r,-3.85); historic_window(r,3.85)
    for i in range(3):
        depth=1.22+i*.34
        b.box(stone("#d5c0a2"),-1.02,1.02,depth,2.91,0,.13*(i+1))
        b.box(wood("#6b4128"),-1.05,1.05,depth-.025,depth+.33,.13*(i+1),.13*(i+1)+.03)
    for side in (-1,1):
        x=side*1.04
        for i in range(8):
            y=1.22+i*.21; z=.92+i*.061
            b.tube(oak,(x,y,0),(x,y,z),.043,n=10)
        b.tube(oak,(x,1.22,.92),(x,2.69,1.35),.055,n=10)
        b.ball(metal("#bf9350",.29),(x,1.22,.99),.08,12)
        sconce(b,side*1.04,2.72)
    board(b,px(240,B_),1.92,.84,.94,"CARNEGIE",["LIBRARY","1905"],"wood")
    board(b,px(690,B_),2,1.35,.97,"40 ALBERT ST",["WATERLOO"],"wood")
    rug(b,0,.6,3.82,.93,"#892f2a","#bda067")
    chandelier(b,0,1.21,2.71,.8,3.5)
    r.close()


@room("carnegieLobby", light=.69)
def _():
    r,b,oak = historic_shell()
    historic_door(r,84,"READING ROOM"); historic_door(r,696,"CHILDREN")
    for x in (-3.93,0,3.93): historic_window(r,x)
    for x in (-1.86,-.66,.69,1.34):
        shelf(b,x,x+.56,0,2.39,7,.3,"books",oak,back=wood("#422a1a"),seed=round(160+x*20))
    for x in (-1.27,1.31): sconce(b,x,2.51)
    cards(b,px(300,2.65))
    # The closed stacks stood behind the curved service desk.
    for i in range(22):
        a=(i-11)*.098; c=a+.098
        for z,h,rad,mat in ((0,.96,1.96,oak),(.05,.095,2.0,wood("#412817")),
                            (.82,.05,2.0,wood("#a16a40")),(.96,.082,2.04,wood("#815131",.26))):
            def pt(t,d): return (d*math.sin(t),3.02-d*math.cos(t))
            poly=[pt(a,rad),pt(c,rad),pt(c,1.63),pt(a,1.63)]
            b.poly(mat,[(x,y,z+h) for x,y in poly])
            for u,v in zip(poly,poly[1:]+poly[:1]):
                b.poly(mat,[(*u,z),(*v,z),(*v,z+h),(*u,z+h)])
        x,y=pt(a,1.98)
        b.tube(oak,(x,y,.13),(x,y,.84),.032,n=8)
    for x in (-.41,.42):
        b.lathe(metal("#b79148",.28),x,1.24,[(.09,1.04),(.03,1.1),(.02,1.26)],14)
        b.ball(glow("#fff0bc",1.62),(x,1.24,1.34),.085,16)
    chandelier(b,0,1.0,2.61,1.08,3.5)
    rug(b,0,.28,4.2,1.15,"#7b3328","#c5a46b","#422c1c")
    r.close()


@room("carnegieStacks", light=.64)
def _():
    r,b,oak = historic_shell(); historic_door(r,390,"DELIVERY LOBBY")
    for s in (-1,1):
        historic_window(r,s*1.51)
        for j in range(3):
            u=s*(2.05+j*.98)
            shelf(b,u-.45,u+.45,0,2.47,7,.32,"books",oak,y=1.24+.52*(2-j),back=wood("#44301e"),seed=55+s*(j+1))
        shelf(b,s*.96-.32,s*.96+.32,0,1.44,4,.34,"books",oak,seed=55+s)
        chandelier(b,s*1.46,.7,2.54,.84,3.5)
    r.close()


@room("carnegieKids", light=.85)
def _():
    r,b,oak=historic_shell()
    historic_door(r,84,"DELIVERY LOBBY"); historic_door(r,700,"LIBRARIAN")
    for x in (-3.9,-1.67,0,1.67,3.9): historic_window(r,x)
    for i in range(3):
        shelf(b,-2.14+i*1.43,-.76+i*1.43,0,1.06,3,.27,"books",oak,seed=22+i)
    rug(b,.5,1.13,3.6,1.98,"#8a3a34","#d9c08a")
    for x in (-1.85,.1):
        table(b,x,1.38,.46,.54,oak)
        for s in (-1,1): chair(b,x+s*.6,1.38,s+2,"#6b432d",k=.72)
        for i in range(3): b.box(plain(K.GOODS[i]),x-.16,x+.08,1.26,1.51,.54+i*.03,.57+i*.03)
    armchair(b,px(615,1.48),1.56,"#793435",.94,cushions=((0,"#d9b04a"),))
    chandelier(b,-.96,1.05,2.58,.92,3.5); chandelier(b,1.52,1.05,2.58,.92,3.5)
    r.close()


@room("carnegieOffice", light=.78)
def _():
    r,b,oak=historic_shell(); historic_door(r,84,"CHILDREN")
    historic_window(r,.3); historic_window(r,3.14)
    cards(b,-1.52); shelf(b,1.24,2.52,0,2.39,6,.33,"books",oak,seed=17)
    counter(b,-1.22,.93,1.21,.82,.77,oak,wood("#784628"),panel=.47)
    typewriter(b,-.3,1.58,.77)
    chair(b,-.16,2.38,0,"#492c1a"); chair(b,1.72,1.48,3,"#492c1a")
    clock(b,-1.56,2.4); plant(b,3.36,1.95,1.55)
    chandelier(b,0,1,2.68,1,3.5)
    r.close()


@room("carnegieReference", light=.74)
def _():
    r,b,oak=historic_shell(); historic_door(r,695,"READING ROOM")
    for x in (-3.82,-.84,.84): historic_window(r,x)
    for x in (-3.05,-2.27,3.53):
        shelf(b,x,x+.76,0,2.42,7,.31,"books",oak,seed=round(80+x*10))
    reading_desk(b,-.35,1.48,2.74)
    cards(b,1.50)
    chandelier(b,-.28,.8,2.58,.92,3.5)
    r.close()


@room("carnegie", light=.8)
def _():
    ok = wood("#6b4224", .4); r = Room("#d9c79a", boards("#7a4f30", .09), plaster("#efe4c8", .1), hw=4.8, h=3.3, wains=ok, wh=1.05, base="#4e2f1a"); b = r.b;
    historic_door(r,84,"DELIVERY LOBBY"); historic_door(r,700,"REFERENCE")
    historic_window(r,-3.98); historic_window(r,3.91)
    reading_desk(b,-1.44,1.57,2.16)
    for x in (-3.02,-1.94,-.88): chandelier(b,x,1.38,2.58,.52,3.3)
    chandelier(b,1.58,1.05,2.58,.85,3.3)
    table(b,px(142,1.05),1.05,.3,stuff=[(candle,0,0)])
    for x,t in ((98,1),(187,3)): chair(b,px(x,1.05),1.05,t,"#593922")
    for x in (-1.82,1.08):
        shelf(b,x,x+.89,0,2.09,6,.34,"books",ok,seed=round(x*10))
    # the stained glass
    x = px(422, B_); r.hole(x - .55, x + .55, .95, 2.75, .55); fr = ok; o = K.arch_top(x - .55, x + .55, 2.2, .55, 20); [b.poly(ok, [K.top_y((x + (p[0] - x) * 1.16, 2.2 + (p[1] - 2.2) * 1.16), B_ - .05), K.top_y((x + (q[0] - x) * 1.16, 2.2 + (q[1] - 2.2) * 1.16), B_ - .05), K.top_y(q, B_ - .05), K.top_y(p, B_ - .05)]) for p, q in zip(o, o[1:])]; [b.box(ok, a, c, B_ - .05, B_, .9, 2.2) for a, c in ((x - .64, x - .55), (x + .55, x + .64))]; b.box(ok, x - .7, x + .7, B_ - .1, B_, .85, .95); rr = random.Random(5); cols = ["#c9302a", "#e0a02a", "#2f5ab0", "#2f8a5a", "#7a3f9a", "#3f9ac0", "#e9c86a"]
    for i in range(8):
        for j in range(13):
            a, c = x - .55 + i * .1375, x - .55 + (i + 1) * .1375; z0, z1 = .95 + j * .1385, .95 + (j + 1) * .1385; mx = (a + c) / 2 - x; zt = 2.2 + .55 * math.sqrt(max(0, 1 - (mx / .55) ** 2))
            if z1 < zt + .02: d = ((mx) ** 2 + ((z0 + z1) / 2 - 1.75) ** 2) ** .5; b.box(glow(cols[int(d * 14) % 7] if d < .5 else rr.choice(cols), 1.9), a + .006, c - .006, B_ + .1, B_ + .11, z0 + .006, z1 - .006)
    b.box(plain("#17181a"), x - .55, x + .55, B_ + .112, B_ + .12, .95, 2.75); light(b, "AREA", (x, B_ - .25, 1.8), 26, "#ffd9a0", 1.0, (90, 0, 0))
    x=px(558,B_)
    b.box(ok,x-.405,x+.405,2.27,2.42,1.24,2.36)
    b.box(plain("#483223"),x-.36,x+.36,2.25,2.27,1.29,2.3)
    for z,words in ((2.07,"HONOUR ROLL"),(1.79,"IN MEMORIAM"),(1.51,"1914 - 1918")):
        text(b,words,x,2.238,z,.094,plain("#f8e0a8"),"sans",.655,.005)
    r.close()



# Public room layouts and furniture follow the sources in SOURCES.md.
@room("cityAtrium", light=.94, warm="#fff8ee")
def _():
    r = Room("#f2ece0", tiles("#beb5a6", None, .56), hw=5.4, h=5.6, back=brick("#bd906a","#a0795e"))
    b = r.b; rail = metal("#344446", .48); oak = wood("#825539")
    door(r, 84, w=1.25, frame=rail, label="CITY CENTRE", lw=1.42)
    window(r,-3.92,1.3,.25,4.88,3,5,"#344446")
    window(r,3.86,1.72,.25,4.88,4,5,"#344446")
    # Upper landing and the open stair crossing the atrium.
    for i in range(16):
        u = 3.87 - .19*i; z = .166*(i+1)
        b.box(stone("#dad1bd"),u-.19,u+.015,1.56,2.56,z-.16,z)
        b.tube(rail,(u,1.56,z),(u,1.56,z+.91),.017,n=8)
    b.tube(rail,(3.87,1.56,1.076),(.83,1.56,3.732),.034,n=10)
    b.box(stone("#d7cdb9"),-3.25,.83,1.56,2.91,2.5,2.66)
    for x in np.arange(-3.2,.83,.14): b.tube(rail,(x,1.56,2.66),(x,1.56,3.73),.014,n=6)
    b.tube(rail,(-3.25,1.56,3.73),(.83,1.56,3.73),.032,n=10)
    for x in (-3.26,-.48,4.26):
        b.box(stone("#ede7d8"),x-.115,x+.115,1.77,2.18,0,5.6)
    counter(b,-2.05,-.67,1.23,.66,1.03,oak,stone("#383c3c"),panel=.42)
    monitor(b,-1.52,1.6,1.03)
    board(b,-1.45,1.86,1.48,.8,"CITY HALL",["SERVICE COUNTERS"],"blue")
    x = px(421,B_)
    b.box(rail,x-.68,x+.68,2.68,2.91,0,2.35)
    for i in (-1,1):
        u=x+i*.305
        b.box(metal("#aba9a4",.46,.5),u-.296,u+.296,2.65,2.68,0,2.24)
    b.box(rail,x-.69,x+.69,2.54,2.67,2.25,2.49)
    text(b,"3   COUNCIL CHAMBERS",x,2.53,2.37,.103,glow("#fff3d4",.8),"sans",1.26,.004)
    plant(b,-3.65,1.55,1.67); plant(b,3.4,1.2,1.05)
    for x in (-3.6,-1.4,1.4,3.6): panel_light(b,x,.7,1.3,.45,4.1,85)
    r.close()


def meeting_screen(b, x, title):
    b.box(metal("#202528"), x-1.06,x+1.06,B_-.1,B_,1.23,2.5)
    b.box(glow("#284d59",.86),x-1.02,x+1.02,B_-.11,B_-.1,1.27,2.46)
    text(b,title,x,B_-.12,1.98,.19,glow("#faf4eb",1.3),"sans",1.8,.003)
    text(b,"Waterloo Public Library",x,B_-.12,1.68,.092,glow("#9dded7",1),"sans",1.65,.002)


@room("libraryBoard", light=.78, warm="#fff8f1")
def _():
    r = Room("#e7e3d9",fabric("#544f4d"),panels_ceiling(),base="#55504b")
    b=r.b
    door(r,84,frame="#634632",leaf="#986d4a",glassy=False,label="MAIN LEVEL",lw=1.1)
    door(r,695,frame="#634632",leaf="#986d4a",glassy=False,label="AUDITORIUM",lw=1.2)
    meeting_screen(b,0,"BOARD ROOM")
    table(b,0,1.36,w=3.26,d=1.12,top=wood("#a97750",.38,.22))
    for i in range(5):
        for y,t in ((.49,2),(2.2,0)):
            chair(b,(i-2)*.635,y,t,"#45494b","#33414a",style="metal")
    for i in (-1,1): chair(b,i*1.97,1.36,2+i,"#45494b","#33414a",style="metal")
    for x in (-2.9,0,2.9): panel_light(b,x,1,1.5,.32,p=55)
    clock(b,1.75,2.22)
    r.close()


@room("libraryHall", light=.8, warm="#fff8f1")
def _():
    r = Room("#e6e2d7",fabric("#585454"),panels_ceiling(),hw=5.5,h=3.35,base="#55504b")
    b=r.b
    door(r,84,frame="#634632",leaf="#986d4a",glassy=False,label="MAIN LEVEL",lw=1.1)
    door(r,695,frame="#634632",leaf="#986d4a",glassy=False,label="BOARD ROOM",lw=1.16)
    meeting_screen(b,0,"AUDITORIUM")
    # A workshop setup. The centre aisle stays clear of the screen.
    for y in (1.9,.73):
        for x in (-3.18,-1.29,1.29,3.18):
            table(b,x,y,w=1.58,d=.59,top=plain("#ccc2a5"))
            for dx in (-.48,0,.48): chair(b,x+dx,y-.44,2,"#484c4d","#394958",k=.86,style="metal")
    for x in (-3.6,-1.2,1.2,3.6): panel_light(b,x,1,1.65,.35,3.35,62)
    r.close()


@room("libraryStudy", light=.78)
def _():
    r = Room("#edece8",fabric("#706c61"),panels_ceiling(),base="#5a5750")
    b=r.b; metalwork = metal("#43474a")
    door(r,84,frame=metalwork,label="LIBRARY")
    window(r,.85,5.72,.34,2.62,5,2,"#4c5053")
    table(b,-.97,1.38,w=1.49,d=.92,top=plain("#f5f3ee"))
    for x in (-1.38,-.57):
        for y,t in ((.62,2),(2.13,0)): chair(b,x,y,t,"#858585","#f1b829",style="metal")
    for x in (.85,2.35): armchair(b,x,1.92,"#676965",.92)
    table(b,1.60,1.74,.27,.53,plain("#e2d6c9"))
    for x in (-3,0,3): panel_light(b,x,1.15,1.36,.28,p=52)
    r.close()


@room("cityhall", light=.85)
def _():
    ok = wood("#8a5f3c", .45, .5, 2); r = Room("#b98f62", fabric("#7a3a3a"), panels_ceiling(), hw=5.0, h=3.3, wains=ok, wh=2.2, base="#5d3f28"); b = r.b; door(r, 84, w=1.05, frame="#5d3f28", label="ATRIUM", glassy=False, leaf="#855836"); board(b, px(152, B_) + .06, 1.85, .74, .8, "SERVICE COUNTERS", ["Mon - Fri", "8:30 - 4:30", "519-886-1550"], "white"); x = px(196, 1.5); b.box(ok, x - .3, x + .3, 1.45, 1.85, 0, 1.1); b.along_x(wood("#6b4630", .35), [(1.36, 1.1), (1.9, 1.24), (1.9, 1.29), (1.36, 1.15)], x - .36, x + .36); b.tube(metal("#1c1d1f", .3), (x, 1.75, 1.22), (x, 1.5, 1.5), .008, n=6); b.ball(plain("#17181a"), (x, 1.49, 1.51), .025, 8); b.tube(metal("#c9a24e", .25), (x, 1.44, .7), (x, 1.45, .7), .15, n=28)
    flagstand(b, px(262, 2.5), 2.6, "ca"); flagstand(b, px(556, 2.5), 2.6, "on"); b.box(wood("#6b4630", .4, .14, 0), px(290, 1.9), px(530, 1.9), 1.75, B_, 0, .2); x0, x1 = px(305, 2.0), px(520, 2.0); cx = (x0 + x1) / 2
    n = 14
    for i in range(n): a, c = x0 + (x1 - x0) * i / n, x0 + (x1 - x0) * (i + 1) / n; f = lambda q: 1.95 - .28 * (1 - ((q - cx) / (x1 - x0) * 2) ** 2); b.poly(ok, [(a, f(a), .2), (c, f(c), .2), (c, f(c), .98), (a, f(a), .98)], True); b.poly(wood("#4e3322", .3), [(a, f(a) - .04, .98), (c, f(c) - .04, .98), (c, f(c) + .5, .98), (a, f(a) + .5, .98)]); b.poly(wood("#4e3322", .3), [(a, f(a) - .04, .93), (c, f(c) - .04, .93), (c, f(c) - .04, .98), (a, f(a) - .04, .98)])
    for i in range(5): x = x0 + (x1 - x0) * (i + .5) / 5; h = .22 if i == 2 else 0; b.box(leather("#1f3a5a"), x - .24, x + .24, 2.55, 2.68, .65, 1.35 + h); b.box(plain("#f4efe2"), x - .13, x + .13, f(x) - .03, f(x), 1.0, 1.08) if i != 2 else None; b.tube(plain("#17181a"), (x + .1, f(x) + .15, .98), (x + .06, f(x), 1.2), .005, n=5)
    bl = metal("#d9b04a", .2); b.lathe(bl, px(392, 1.7), f(cx) + .12, [(.075, .98), (.07, 1.02), (.04, 1.06), (.012, 1.085), (0, 1.1)], 20); b.tube(metal("#c9a24e", .3), (cx, B_ - .06, 2.05), (cx, B_, 2.05), .34, n=36); b.tube(paint("#1f3a6b", .4), (cx, B_ - .065, 2.05), (cx, B_ - .06, 2.05), .29, n=36); text(b, "W", cx, B_ - .072, 2.05, .4, metal("#e6c77a", .25), "roman", None, .006); b.box(metal("#c9a24e", .25), cx - 1.15, cx + 1.15, B_ - .04, B_, 2.55, 2.85); text(b, "CITY OF WATERLOO", cx, B_ - .05, 2.7, .17, plain("#3a2618"), "roman", 2.0, .004); clock(b, cx + 1.75, 2.72)
    [chair(b, -.51 + i * .5, 1.35, 3, "#6b4630", "#7a2f33") for i in range(4)]
    for j, y in enumerate((1.7, .95)): [chair(b, px(655, 1.2) + i * .52 + j * .1, y, 3, "#6b4630", "#7a2f33") for i in range(4)]
    b.box(wood("#6b4630"), px(618, 1.4), px(618, 1.4) + .05, .7, 2.1, .0, .85); board(b, px(735, B_), 1.95, 1.1, .85, "COUNCIL CHAMBERS", ["meets most Mondays", "open to everyone", "City Hall built 1987"], "wood"); window(r, -3.9, 1.2, .95, 2.6, 2, 3, "#5d3f28"); plant(b, -4.5, 2.2, 1.5); plant(b, 4.6, 2.6, 1.6); [panel_light(b, q, .8, 1.5, .4, 3.3, 55) for q in (-3, 0, 3)]; r.close()


def flagstand(b, x, y, kind):
    m = metal("#c9a24e", .25); b.tube(wood("#6b4630"), (x, y, 0), (x, y, 2.35), .018, n=8); b.lathe(m, x, y, [(.16, 0), (.16, .03), (.03, .07)], 20); b.lathe(m, x, y, [(.02, 2.35), (.035, 2.4), (0, 2.52)], 10); rd, wh, bl = cloth("#c8201f"), cloth("#f3f1ec"), cloth("#1f3a7a"); n = 12
    for i in range(n):
        t0, t1 = i / n, (i + 1) / n; w = .42; q = lambda t, z: (x + .02 + w * t * (.72 + .28 * (z - 1.0) / 1.3), y - .02 - .05 * math.sin(t * 9), z); c = (rd if t0 < .28 or t0 > .7 else wh) if kind == "ca" else rd
        b.poly(c, [q(t0, 1.05 + .1 * t0), q(t1, 1.05 + .1 * t1), q(t1, 2.3 - .12 * t1), q(t0, 2.3 - .12 * t0)], True)
    if kind == "ca": b.ball(rd, (x + .22, y - .1, 1.62), .09, 8, (1, .1, 1.2))
    else: b.box(bl, x + .03, x + .2, y - .11, y - .1, 1.85, 2.24); [b.box(wh, x + a, x + c, y - .115, y - .11, d, e) for a, c, d, e in ((.105, .125, 1.85, 2.24), (.03, .2, 2.03, 2.055))]; b.ball(paint("#d9b04a", .5), (x + .3, y - .1, 1.7), .07, 10, (1, .1, 1.2))


# ================================================================ Laurier: the Dr. Alvin Woods Building
PURPLE, GOLD = "#472a78", "#e8b53a"


def hoodie(b, x, z, c, tc, y=None, word="LAURIER"):
    m = fabric(c); y = y or B_ - .1; b.tube(metal("#c9ccd0", .25), (x, y, z + .3), (x, y, z + .36), .006, n=5); b.tube(metal("#c9ccd0", .25), (x - .14, y, z + .24), (x + .14, y, z + .24), .008, n=6)
    b.poly(m, [(x - .17, y - .03, z - .28), (x + .17, y - .03, z - .28), (x + .17, y - .03, z + .16), (x + .07, y - .03, z + .25), (x - .07, y - .03, z + .25), (x - .17, y - .03, z + .16)])
    for k in (-1, 1): q = [(x + k * .165, y - .025, z + .17), (x + k * .28, y - .025, z - .2), (x + k * .2, y - .025, z - .23), (x + k * .14, y - .025, z - .02)]; b.poly(m, q if k < 0 else q[::-1], True)
    b.lathe(m, x, y - .02, [(.04, z + .3), (.09, z + .25), (.08, z + .18)], 14); b.box(fabric(K.shade(c, .8)), x - .1, x + .1, y - .036, y - .031, z - .2, z - .07); text(b, word, x, y - .034, z + .06, .075, plain(tc, .7), "slab", .27, .002)


@room("dawb", light=.72, warm="#fff6e8")
def _():
    st = metal("#c6cacd", .22); dk = metal("#33363a", .4); pu = paint(PURPLE, .45, .05); r = Room("#ece9e2", terrazzo("#d3cec4"), panels_ceiling(), hw=5.0, h=3.25, base="#5b5e64"); b = r.b
    window(r, -4.0, 1.3, .5, 2.6, 2, 2, "#4a4540"); door(r, 84, w=1.1, h=2.2, frame="#4a4540", label="ALBERT ST")
    # the Faculty of Arts timeline wall
    x0, x1 = -1.92, -.58; mx = (x0 + x1) / 2; b.box(pu, x0, x1, B_ - .03, B_, .18, 2.95); text(b, "ARTS", mx, B_ - .034, .62, .62, plain("#5a3a92", .8), "sans", 1.22, .001); b.box(plain(GOLD, .6), x0, x1, B_ - .034, B_ - .03, 2.38, 2.4)
    text(b, "FACULTY OF ARTS", mx, B_ - .036, 2.7, .15, plain("#ffffff", .7), "sans", 1.2, .001)
    for i in range(6): b.ball(plain(GOLD, .5), (x0 + .1, B_ - .036, 2.2 - i * .24), .022, 10, (1, .2, 1))      # the game writes the years beside these dots
    b.box(plain(GOLD, .6), x0 + .095, x0 + .105, B_ - .033, B_ - .03, 1.0, 2.2)
    # the Hawk Shop, Laurier's campus store: a lit front with hoodies, hats and mugs in school colours
    x0, x1 = -.45, 1.08; mx = (x0 + x1) / 2; b.box(plain("#f3f0ea", .8), x0, x1, B_ - .02, B_, 0, 2.35); b.box(pu, x0 - .06, x1 + .06, B_ - .34, B_, 2.35, 2.72); text(b, "HAWK SHOP", mx, B_ - .347, 2.54, .2, glow("#fff3d0", 1.6), "sans", 1.2, .008)
    [b.box(dk, a, a + .05, B_ - .34, B_, 0, 2.35) for a in (x0 - .06, x1 + .01)]; b.box(glow("#fff4e0", 3), x0 + .05, x1 - .05, B_ - .3, B_ - .1, 2.33, 2.348); light(b, "AREA", (mx, B_ - .4, 2.3), 34, "#fff1dc", 1.2, (20, 0, 0))
    for i, (c, tc) in enumerate(((PURPLE, GOLD), ("#8b8f96", PURPLE), (GOLD, PURPLE))): hoodie(b, x0 + .3 + i * .47, 1.86, c, tc)
    oak = wood("#b08a5e", .4)
    for z in (.42, .9, 1.36): b.box(oak, x0 + .03, x1 - .03, B_ - .32, B_ - .02, z, z + .03)
    for j, (z, n) in enumerate(((.45, 5), (.93, 5))):
        for i in range(n):
            xx = x0 + .18 + i * (x1 - x0 - .36) / (n - 1)
            for k in range(3 + (i + j) % 2): b.box(fabric([PURPLE, GOLD, "#2b2d33", "#8b8f96", "#f3f0ea"][(i + j * 2) % 5]), xx - .11, xx + .11, B_ - .29, B_ - .06, z + k * .05, z + k * .05 + .045)
    [b.lathe(plain([PURPLE, "#f4f1e8", GOLD, "#2b2d33"][i % 4], .3), x0 + .12 + i * .15, B_ - .17, [(.03, 1.39), (.036, 1.4), (.036, 1.49), (.03, 1.49)], 14) for i in range(10)]
    # the elevator
    x = px(591, B_); w = 1.02; b.box(dk, x - w / 2 - .1, x + w / 2 + .1, B_ - .03, B_, 0, 2.28); [b.box(st, x + s * w / 4 - w / 4 + .004, x + s * w / 4 + w / 4 - .004, B_ - .045, B_ - .03, .02, 2.15) for s in (-1, 1)]; b.box(plain("#121315", .3), x - .2, x + .2, B_ - .05, B_, 2.34, 2.5); text(b, "1", x - .06, B_ - .055, 2.42, .12, glow("#ff9a3a", 5), "sans", None, .001); b.poly(glow("#ff9a3a", 5), [(x + .05, B_ - .055, 2.38), (x + .13, B_ - .055, 2.38), (x + .09, B_ - .055, 2.46)])
    b.box(st, x + w / 2 + .15, x + w / 2 + .27, B_ - .02, B_, .98, 1.3); [b.tube(glow("#ffe2a0", 2.5) if k else plain("#f4f2ec"), (x + w / 2 + .21, B_ - .03, z), (x + w / 2 + .21, B_ - .02, z), .025, n=14) for k, z in enumerate((1.07, 1.2))]
    # the directory
    board(b, px(735, B_), 1.78, 1.02, 1.35, "DAWB DIRECTORY", (), "white", tc=PURPLE)      # the game writes the rows; tv(b, 4.2, 2.1, 1.0, c="#4b2a86", c2="#e8b53a", label="GO HAWKS")
    # study tables and lounge chairs
    gp = wood("#8f8b86", .45, .14, 0); lp = plain("#1d1f22", .3)
    for sx, y, n in ((3.55, 1.25, 1), (-4.0, 1.0, 0)):
        if n: table(b, sx, y, w=1.5, d=.75, top=gp); [chair(b, sx + dx, y + dy, t, "#2b2d33", "#33363c", 1.0, "metal") for dx, dy, t in ((-.4, .6, 0), (.4, .6, 0), (-.4, -.62, 2), (.45, -.62, 2))]; b.box(lp, sx - .5, sx - .2, y - .05, y + .15, .74, .755); b.poly(glow("#a9c4ea", 1.2), [(sx - .5, y + .16, .76), (sx - .2, y + .16, .76), (sx - .2, y + .22, .95), (sx - .5, y + .22, .95)]); cup(b, sx + .3, y, .74, PURPLE)
        else: [armchair(b, sx + dx, 1.6, "#26282c", .82, leg="#8f9296") for dx in (-.45, .62)]; table(b, sx + .08, .75, .32, .42, gp)
    plant(b, 4.55, 2.45, 1.6); [panel_light(b, q, .7, 1.4, .35, 3.25, 50) for q in (-3.2, 0, 3.2)]; r.close()


def oldradio(b, x, y, z): w = wood("#7a4a2a", .3); b.box(w, x - .17, x + .17, y - .08, y + .08, z, z + .22); b.box(fabric("#c9b48a"), x - .15, x + .03, y - .085, y - .08, z + .03, z + .19); b.tube(plain("#f3e6c0", .4), (x + .1, y - .09, z + .13), (x + .1, y - .08, z + .13), .045, n=20); [b.tube(metal("#c9a24e", .3), (x + .07 + i * .06, y - .1, z + .045), (x + .07 + i * .06, y - .08, z + .045), .015, n=10) for i in range(2)]


def crt(b, x, y, z): b.box(wood("#6b4630", .35), x - .22, x + .22, y - .16, y + .16, z, z + .34); b.box(plain("#23262a", .4), x - .19, x + .09, y - .165, y - .16, z + .04, z + .3); b.box(glow("#9fc4cf", 1.1), x - .165, x + .065, y - .17, y - .165, z + .065, z + .275); [b.tube(metal("#c9ccd0", .25), (x + .15, y - .18, z + zz), (x + .15, y - .16, z + zz), .02, n=12) for zz in (.24, .17)]; [b.tube(metal("#c9ccd0", .2), (x, y, z + .34), (x + s * .16, y, z + .6), .004, n=5) for s in (-1, 1)]


def typewriter(b, x, y, z):
    m = paint("#2f5a52", .35); b.along_x(m, [(y - .16, z), (y + .14, z), (y + .14, z + .13), (y, z + .12), (y - .16, z + .04)], x - .17, x + .17); b.tube(plain("#17181a", .4), (x - .2, y + .06, z + .16), (x + .2, y + .06, z + .16), .025, n=12); b.box(plain("#f7f4ea", .8), x - .1, x + .1, y + .08, y + .085, z + .14, z + .33)
    [b.ball(plain("#f1ede2", .4), (x - .12 + i * .04, y - .12 + j * .04, z + .07 + j * .022), .012, 6, (1, 1, .5)) for i in range(7) for j in range(3)]


def filmcamera(b, x, y, z): k = plain("#1b1d20", .35); b.box(k, x - .1, x + .1, y - .05, y + .05, z, z + .14); b.tube(k, (x - .02, y - .13, z + .07), (x - .02, y - .05, z + .07), .045, n=18); b.tube(plain("#3a4a5a", .1, .8), (x - .02, y - .132, z + .07), (x - .02, y - .13, z + .07), .035, n=18); [b.tube(metal("#8a8f94", .3), (x - .04 + s * .07, y - .02, z + .2), (x - .04 + s * .07, y + .02, z + .2), .06, n=20) for s in (0, 1.6)]


def dialphone(b, x, y, z, c="#a8322d"): m = paint(c, .25); b.along_x(m, [(y - .1, z), (y + .09, z), (y + .06, z + .1), (y - .02, z + .1)], x - .09, x + .09); b.tube(plain("#f1ede2", .4), (x, y - .072, z + .045), (x, y - .05, z + .06), .045, n=20); b.tube(m, (x - .1, y + .03, z + .125), (x + .1, y + .03, z + .125), .018, n=10); [b.ball(m, (x + s * .1, y + .03, z + .115), .03, 10) for s in (-1, 1)]


@room("commstudies", light=.8, warm="#fff3e2")
def _():
    pu = paint(PURPLE, .5, .04); oak = wood("#b58f63", .4, .5, 2); r = Room("#efece5", fabric("#6a6d76"), panels_ceiling(), hw=4.7, h=3.1, base="#d9d5cc"); b = r.b; window(r, -3.72, 1.25, .95, 2.45, 2, 2, "#4a4540")
    door(r, 84, w=.95, h=2.15, frame="#8a8f94", leaf=paint("#a98660", .42, .15), glassy=False, label="ELEVATOR"); b.box(pu, px(84, B_) - .17, px(84, B_) + .17, B_ + .015, B_ + .03, 1.54, 1.7); text(b, "3-134", px(84, B_), B_ + .013, 1.62, .1, plain("#ffffff", .6), "sans", None, .001)
    # mail slots over a low cabinet
    x = px(200, B_); w = .92; b.box(oak, x - w / 2, x + w / 2, 2.42, 2.88, 0, .92); [b.box(wood("#a57e54", .4), x + s * w / 4 - w / 4 + .02, x + s * w / 4 + w / 4 - .02, 2.405, 2.42, .08, .86) for s in (-1, 1)]; b.box(plain("#f1eee6", .4), x - w / 2 - .02, x + w / 2 + .02, 2.38, 2.9, .92, .95); b.box(plain("#4a3a2a", .8), x - w / 2, x + w / 2, 2.86, 2.88, 1.12, 1.98); rr = random.Random(5)
    for i in range(6): b.box(oak, x - w / 2 + w * i / 5 - .008, x - w / 2 + w * i / 5 + .008, 2.6, 2.88, 1.12, 1.98)
    for j in range(6):
        z = 1.12 + j * .172; b.box(oak, x - w / 2, x + w / 2, 2.6, 2.88, z - .008, z + .008)
        if j < 5: [b.box(plain(rr.choice(["#fbfaf5", "#f3e9c9", "#dfe7f2", "#e9dff2"]), .8), x - w / 2 + w * i / 5 + .02, x - w / 2 + w * (i + 1) / 5 - .02, 2.63, 2.84, z + .01, z + .01 + rr.uniform(.01, .07)) for i in range(5) if rr.random() < .8]
    text(b, "FACULTY & STAFF MAIL", x, 2.59, 2.05, .055, plain("#3a2a20", .7), "sans", .85, .002); poster(b, x, 2.48, .8, .5, ["COMMUNICATIONS", "STUDENT", "ASSOCIATION"], PURPLE, "#ffffff", face="sans")
    # the purple wall and the front desk
    x0, x1 = -1.02, 1.36; mx = (x0 + x1) / 2; b.box(pu, x0, x1, B_ - .03, B_, .13, 2.95); text(b, "DEPARTMENT OF", mx, B_ - .038, 2.68, .1, plain(GOLD, .6), "sans", None, .004); text(b, "COMMUNICATION STUDIES", mx, B_ - .038, 2.44, .22, plain("#ffffff", .5), "sans", 2.15, .012); b.box(plain(GOLD, .6), mx - 1.07, mx + 1.07, B_ - .036, B_ - .03, 2.26, 2.275)
    d0, d1 = -.88, 1.22; counter(b, d0, d1, 1.42, .68, .98, wood("#a8845c", .4, .16, 0), plain("#f4f1ea", .3)); b.box(pu, d0 + .02, d1 - .02, 1.405, 1.42, .1, .3); b.box(plain(GOLD, .6), d0 + .02, d1 - .02, 1.403, 1.42, .3, .315)
    b.along_x(wood("#4a3020", .35), [(1.43, .98), (1.52, .98), (1.485, 1.09)], .17 - .3, .17 + .3); b.poly(plain("#f3ead2", .5), [(.17 - .285, 1.43, .985), (.17 + .285, 1.43, .985), (.17 + .285, 1.478, 1.083), (.17 - .285, 1.478, 1.083)])
    b.box(plain("#17181a", .35), .74, 1.14, 1.82, 1.85, 1.1, 1.36); b.box(plain("#2a2c30", .4), .91, .97, 1.84, 1.88, .99, 1.14); b.box(plain("#2a2c30", .4), .82, 1.06, 1.78, 1.94, .98, .992); dialphone(b, -.62, 1.7, .98, "#2b2d33"); [b.box(plain(c, .5), -.4, -.12, 1.62, 1.86, .985 + i * .05, .99 + i * .05) for i, c in enumerate(("#8a8f94", "#fbfaf5", "#8a8f94"))]
    b.lathe(paint(PURPLE, .3), .58, 1.62, [(.035, .98), (.038, 1.08), (.032, 1.08)], 16); [b.tube(plain(c, .5), (.58 + dx, 1.62, 1.0), (.58 + dx * 2.4, 1.62 + dy, 1.17), .005, n=5) for dx, dy, c in ((-.012, 0, "#e8b53a"), (.01, .01, "#2f6fb0"), (.0, -.01, "#c9302a"))]; b.lathe(clear(), -.78, 1.55, [(.04, .98), (.075, 1.0), (.085, 1.06), (.08, 1.06)], 20); [b.ball(plain(["#c9302a", "#e8b53a", "#3f9a5a", PURPLE][i % 4], .3), (-.78 + .035 * math.cos(i * 2.1), 1.55 + .035 * math.sin(i * 2.1), 1.02 + .012 * (i % 3)), .017, 8) for i in range(9)]
    clock(b, 1.62, 2.72)
    # what the department studies
    board(b, px(632, B_), 1.72, 1.2, 1.45, "WHAT WE STUDY", (), "white", tc=PURPLE)      # the game writes the six areas, so they stay sharp
    # a century of media, on one shelf
    x = 3.32; w = 1.0; bk = wood("#6b4a30", .45); [b.box(bk, x + s * w / 2 - .02, x + s * w / 2 + .02, 2.5, 2.88, 0, 1.92) for s in (-1, 1)]; b.box(plain("#e4ddf0", .8), x - w / 2, x + w / 2, 2.86, 2.88, 0, 1.92); [b.box(bk, x - w / 2, x + w / 2, 2.5, 2.88, z - .03, z) for z in (.12, .58, 1.03, 1.46, 1.94)]
    crt(b, x - .2, 2.7, .58); dialphone(b, x + .28, 2.68, .58); typewriter(b, x - .22, 2.7, 1.03); filmcamera(b, x + .26, 2.7, 1.03); oldradio(b, x - .24, 2.7, 1.46); goods(b, x + .02, x + .46, 2.6, 2.84, 1.46, "books", 7, .28); goods(b, x - .46, x + .46, 2.6, 2.84, .12, "books", 11, .3); text(b, "MEDIA THROUGH THE AGES", x, 2.49, 2.02, .06, plain(PURPLE, .6), "sans", .95, .002)
    # somewhere to wait
    [chair(b, q, 1.45, 0, "#2b2d33", "#4b2a78", 1.05, "metal") for q in (-3.95, -3.3)]; table(b, -3.62, .85, .3, .45, wood("#8f8b86", .45, .14, 0)); [b.box(plain(c, .5), -3.72 + i * .05, -3.52 + i * .05, .76 + i * .03, .92 + i * .03, .45 + i * .012, .462 + i * .012) for i, c in enumerate(("#c9402a", "#2f6fb0", "#e8b53a"))]; plant(b, 4.35, 2.2, 1.45); plant(b, -4.4, 2.5, 1.2, seed=3); picture(b, 4.25, 2.15, .55, .7, "#cdbfe0", seed=4)
    [panel_light(b, q, .8, 1.3, .35, 3.1, 48) for q in (-2.8, .2, 3.1)]; r.close()


@room("macgregor", light=.72)
def _():
    r = Room("#e9e2cc", tiles("#b9bfb4", "#c9cfc4", .3), panels_ceiling(), hw=4.9, h=3.2, wains=paint("#8fae9a", .5), wh=1.0, base="#5d7a6a"); b = r.b; door(r, 84, w=1.0, frame="#24506b", label="KING & CENTRAL");
    counter(b, -4.3, -3.1, 1.5, .6, .76, wood("#8a6a48", .5), wood("#a98a5e", .35)); goods(b, -4.2, -3.2, 1.55, 2.0, .76, "books", 7, .24); b.ball(plain("#c22a20", .35), (-3.5, 1.8, .81), .045, 12); chair(b, -3.7, 2.2, 0, "#5d7a6a"); picture(b, -3.6, 2.3, .8, .6, "#8fa58a", seed=9);
    m = metal("#c9a24e", .25); x = px(150, B_); b.box(wood("#6b4630"), x - .12, x + .12, B_ - .05, B_, 1.55, 1.85); b.tube(m, (x, B_ - .05, 1.8), (x, B_ - .28, 1.8), .012, n=6); b.lathe(m, x, B_ - .26, [(.12, 1.48), (.1, 1.55), (.075, 1.68), (.03, 1.78), (0, 1.8)], 22)
    x0, x1 = px(200, B_), px(362, B_); b.box(wood("#8a6a48", .5), x0 - .06, x1 + .06, B_ - .05, B_, 1.0, 2.5); b.box(plain("#24443a", .9), x0, x1, B_ - .06, B_ - .05, 1.06, 2.44); ck = plain("#f1efe4", .95); cx = (x0 + x1) / 2; text(b, "WELCOME TO GRADE 6 - 8!", cx, B_ - .065, 2.28, .13, ck, "round", 1.6, .001); text(b, "7 × 8 = 56", cx - .4, B_ - .065, 1.98, .13, ck, "round", None, .001); text(b, "Bonjour!", cx - .4, B_ - .065, 1.74, .13, plain("#ffd98a", .9), "script", None, .001); text(b, "field trip: the mill", cx - .32, B_ - .065, 1.5, .09, ck, "round", None, .001); [b.tube(ck, (cx + .5 + .22 * math.cos(a), B_ - .064, 1.65 + .22 * math.sin(a)), (cx + .5 + .22 * math.cos(a + .4), B_ - .064, 1.65 + .22 * math.sin(a + .4)), .006, n=4) for a in np.arange(0, 6.28, .4)]; [b.tube(ck, (cx + .5, B_ - .064, 1.65), (cx + .5 + .22 * math.cos(a), B_ - .064, 1.65 + .22 * math.sin(a)), .005, n=4) for a in np.arange(0, 6.28, .785)]; b.box(wood("#8a6a48"), x0, x1, B_ - .14, B_ - .05, .98, 1.02); [b.box(plain(c), cx + d, cx + d + .08, B_ - .12, B_ - .1, 1.02, 1.035) for d, c in ((-.3, "#ffffff"), (0, "#ffd23e"), (.2, "#e88aa0"))]; board(b, cx, 2.76, 1.7, .26, None, ["EST. 1820 ON ABRAHAM ERB'S FARM"], "cream")
    x = px(402, B_); shelf(b, x - .42, x + .42, 0, 1.1, 3, .32, "books", wood("#b98a56"), seed=6); poster(b, x, 1.95, .78, .95, ["BONJOUR !"], "#24508f", "#ffffff", face="round", art="#e9c86a"); bunting(b, x - .5, x + .5, 2.85)
    [desk(b, px(q, y), y) for q, y in ((478, 1.7), (566, 1.7), (440, .85), (528, .85), (616, .85))]; board(b, px(642, B_), 2.0, 1.0, 1.05, "ANNOUNCEMENTS", ["bus trip to the GRIST MILL!", "book fair Friday 1:10", "mcg.wrdsb.ca"], "cream"); b.box(plain("#d9d4c4", .6), px(642, B_) - .2, px(642, B_) + .2, B_ - .1, B_, 2.66, 2.92); [b.box(plain("#6a665a"), px(642, B_) - .16, px(642, B_) + .16, B_ - .102, B_ - .1, 2.7 + i * .035, 2.712 + i * .035) for i in range(6)]; shelf(b, px(690, B_), px(800, B_), 0, 1.8, 5, .32, "books", wood("#b98a56"), seed=13); globe(b, px(745, B_), B_ - .17, 1.83); clock(b, px(745, B_), 2.65); window(r, -3.85, 1.3, 1.05, 2.6, 3, 2, "#e2e1da"); [desk(b, a, 1.0) for a in (-3.9, -3.0)]; window(r, 4.15, 1.2, 1.05, 2.6, 3, 2, "#e2e1da"); [panel_light(b, q, .8, 1.5, .4, 3.2, 55) for q in (-3, 0, 3)]; r.close()


def desk(b, x, y): t = wood("#c9a06a", .35); m = metal("#8a9096", .35); b.box(t, x - .3, x + .3, y - .2, y + .2, .7, .73); b.box(m, x - .28, x + .28, y - .17, y + .18, .58, .7, skip="f"); [b.tube(m, (x + s * .27, y + t2 * .17, .6), (x + s * .27, y + t2 * .17, 0), .013, n=6) for s in (-1, 1) for t2 in (-1, 1)]; b.box(plain(R.choice(["#c9423a", "#3f8fc4", "#4a9a5a"]), .6), x - .2, x + .0, y - .1, y + .06, .73, .75); chair(b, x, y + .42, 0, "#8a9096", ["#c9423a", "#2f6fb0", "#3f8a5a", "#d9a23a"][int(abs(x * 7)) % 4], style="metal")


def globe(b, x, y, z): m = metal("#c9a24e", .3); b.lathe(m, x, y, [(.09, z), (.09, z + .015), (.015, z + .04), (.015, z + .08)], 16); b.ball(K.cached("globe", lambda n: (lambda s: s.out(s.pbr(s.ramp(s.noise(7, 4, .5), [(.46, "#3f7fb0"), (.5, "#7a9a4a"), (.62, "#c9b06a")]), .35), snow=False))(K.Nodes(n))), (x, y, z + .24), .16, 24)


@room("logschool", light=1.15, warm="#ffe6c0")
def _():
    lg = wood("#8a6a48", .85, 0, 0); ch = plaster("#b9ae98", .4); r = Room(ch, boards("#7a5c40", .24, .75), boards("#6b5038", .3, .8), hw=4.1, h=2.75, base="#5a4430", crown=False); b = r.b
    door(r, 84, h=1.95, frame="#5a4430", glassy=False, leaf=wood("#7a5c40", .8, .16, 2), handle="#3a3a3a");
    counter(b, 3.2, 4.0, 1.6, .5, .74, wood("#8a6a48", .6), wood("#a98a5e", .4)); goods(b, 3.3, 3.9, 1.65, 2.0, .74, "books", 8, .2); b.ball(plain("#c22a20", .35), (3.6, 1.85, .79), .04, 12); chair(b, 3.6, 2.25, 0, "#7a5c40"); clock(b, -3.9, 2.2, r=.14);
    ops = [(px(84, B_) - .56, px(84, B_) + .56, 0, 2.05), (px(462, B_) - .56, px(462, B_) + .56, .95, 2.1)]; window(r, px(462, B_), 1.0, 1.0, 2.05, 3, 2, "#6b5038")
    for i in range(8):
        z = i * .345; xs = [(-4.1, 4.1)]
        for o in ops:
            if o[2] < z + .22 and o[3] > z + .1: xs = [q for a, c in xs for q in ((a, min(c, o[0])), (max(a, o[1]), c)) if q[1] - q[0] > .02]
        [b.box(lg, a, c, B_ - .12 + .015 * math.sin(i * 3), B_, z + .03, z + .315) for a, c in xs]; [b.box(wood("#8a6a48", .85, 0, 1), *sorted((x, x + s * .12)), -5, B_, z + .03, z + .315) for x, s in ((-4.1, 1), (4.1, -1))]
    [b.box(wood("#5a4430", .8), x - .1, x + .1, -5, B_, 2.55, 2.75) for x in (-2.6, 0, 2.6)]; b.box(plain("#1d2320", .95), px(258, B_), px(366, B_), B_ - .17, B_ - .13, 1.15, 2.15); b.box(wood("#6b5038"), px(258, B_) - .05, px(366, B_) + .05, B_ - .16, B_ - .12, 1.1, 2.2); ck = plain("#f1efe4", .95); text(b, "A B C D E", px(312, B_), B_ - .178, 1.93, .16, ck, "serif", 1.1, .001); text(b, "est. 1820 · winter terms", px(312, B_), B_ - .178, 1.63, .08, ck, "serif", 1.1, .001); text(b, "first teacher: Jonathan Good", px(312, B_), B_ - .178, 1.42, .07, ck, "serif", 1.1, .001)
    # cast-iron stove, benches and slates, the panels
    ir = metal("#26272a", .6); x = px(212, 2.0); b.box(ir, x - .24, x + .24, 1.85, 2.4, .3, .85); [b.tube(ir, (x + a * .2, 2.12 + c * .22, .3), (x + a * .24, 2.12 + c * .26, 0), .025, n=6) for a in (-1, 1) for c in (-1, 1)]; b.tube(ir, (x, 2.2, .85), (x, 2.2, 2.75), .075, n=14); b.box(glow("#ff7a2a", 3), x - .12, x + .12, 1.845, 1.85, .42, .56); light(b, "POINT", (x, 1.6, .5), 12, "#ff8a3a", .1)
    for q, y in ((540, 1.55), (612, 1.0), (470, .95)): x = px(q, y); w = wood("#7a5a3a", .7); b.box(w, x - .45, x + .45, y - .16, y + .16, .66, .71); [b.box(w, x + s * .38 - .03, x + s * .38 + .03, y - .13, y + .13, 0, .66) for s in (-1, 1)]; b.box(w, x - .45, x + .45, y + .3, y + .52, .38, .42); [b.box(w, x + s * .38 - .03, x + s * .38 + .03, y + .32, y + .5, 0, .38) for s in (-1, 1)]; b.box(plain("#2a2c2e", .6), x - .3, x - .05, y - .1, y + .08, .71, .725); b.box(wood("#a8845a"), x + .1, x + .3, y - .08, y + .08, .71, .74)
    board(b, px(655, B_), 1.72, .9, 1.05, "LEVI CARROLL", ["freedom seeker · 1843", "", "the schoolhouse", "was his home"], "cream", y=B_ - .12, face="serif"); x = px(738, 1.9); b.box(wood("#5a4430"), x - .04, x + .04, 1.9, 1.98, 0, .9); b.box(paint("#1d3557", .4), x - .34, x + .34, 1.86, 1.9, .85, 1.5); b.box(metal("#d9b04a", .3), x - .36, x + .36, 1.87, 1.91, .83, 1.52); text(b, "ONTARIO HERITAGE\nLOG SCHOOLHOUSE\n1820", x, 1.85, 1.17, .1, metal("#f0d48a", .3), "roman", .56, .003); [b.lathe(metal("#8a6a3a", .4), q, 1.6, [(.07, 1.95), (.07, 1.97), (.02, 1.99)], 12) or b.lathe(glow("#ffc060", 4), q, 1.6, [(.04, 1.99), (.05, 2.08), (.02, 2.18)], 12) or b.tube(plain("#3a3a3a"), (q, 1.6, 2.75), (q, 1.6, 2.18), .006, n=4) or light(b, "POINT", (q, 1.6, 2.05), 26, "#ffc070", .08) for q in (-1.3, 1.5)]; shelf(b, -4.0, -3.2, .9, 1.7, 2, .25, "books", wood("#6b5038"), seed=4, y=B_ - .1); r.close()


@room("mill", light=1.0, warm="#ffe6c0")
def _():
    st = K.stone("#a39a88", (.42, .26), .95, .02, .7); bm = wood("#6e5138", .8); r = Room(st, boards("#7a5c40", .22, .7), boards("#6b5038", .24, .8), hw=4.8, h=3.1, side=st, base="#6e5138", crown=False); b = r.b; door(r, 84, h=2.05, frame="#6e5138", glassy=False, leaf=wood("#7a5c40", .8, .16, 2), handle="#3a3a3a", label="WATERLOO PARK"); [b.box(bm, x - .11, x + .11, -5, B_, 2.82, 3.1) for x in (-3.4, -1.1, 1.2, 3.5)]; [b.box(bm, x - .11, x + .11, B_ - .22, B_, 0, 3.1) for x in (px(130, B_) + .02, px(398, B_), px(640, B_))]
    # the great wheel, seen through the wall opening
    x = px(238, 2.6) + .1; wd = wood("#6a4e36", .8); n = 22; R_ = 1.12; zc = 1.28
    for y in (2.35, 2.75):
        for i in range(n): a0, a1 = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n; b.poly(wd, [(x + (R_ - .16) * math.cos(a0), y, zc + (R_ - .16) * math.sin(a0)), (x + R_ * math.cos(a0), y, zc + R_ * math.sin(a0)), (x + R_ * math.cos(a1), y, zc + R_ * math.sin(a1)), (x + (R_ - .16) * math.cos(a1), y, zc + (R_ - .16) * math.sin(a1))])
        [b.tube(wd, (x, y, zc), (x + (R_ - .1) * math.cos(a), y, zc + (R_ - .1) * math.sin(a)), .04, n=6) for a in np.arange(0, 6.28, math.pi / 4)]
    for i in range(n): a = 2 * math.pi * i / n; b.poly(wd, [(x + (R_ - .24) * math.cos(a), 2.35, zc + (R_ - .24) * math.sin(a)), (x + (R_ - .24) * math.cos(a), 2.75, zc + (R_ - .24) * math.sin(a)), (x + R_ * math.cos(a + .14), 2.75, zc + R_ * math.sin(a + .14)), (x + R_ * math.cos(a + .14), 2.35, zc + R_ * math.sin(a + .14))])
    b.tube(metal("#3a332c", .5), (x, 1.9, zc), (x, 2.88, zc), .08, n=14); b.box(st, x - 1.4, x + 1.35, 1.95, 2.2, 0, .3); b.poly(K.water("#3a5a5c"), [(x - 1.4, 2.2, .16), (x + 1.35, 2.2, .16), (x + 1.35, 2.88, .16), (x - 1.4, 2.88, .16)]); b.box(wood("#5a4430"), x - 1.35, x + .2, 2.4, 2.7, 2.46, 2.54)
    # millstones on their hursting, the hopper and chute
    x = px(474, 1.7); w = wood("#7a5a3a", .7, axis=2); [b.box(w, x + s * .55 - .07, x + s * .55 + .07, y - .07, y + .07, 0, .72) for s in (-1, 1) for y in (1.45, 2.15)]; b.box(w, x - .72, x + .72, 1.35, 2.25, .66, .76); gs = K.stone("#b9b0a0", (9, 9), .95, .001, .8); b.lathe(gs, x, 1.8, [(0, .96), (.5, .96), (.5, .76)], 40); b.lathe(gs, x, 1.8, [(.07, 1.2), (.47, 1.2), (.49, 1.17), (.49, .99), (0, .99)], 40); [b.tube(plain("#7a7264", .95), (x + .1 * math.cos(a), 1.8 + .1 * math.sin(a), 1.202), (x + .44 * math.cos(a + .35), 1.8 + .44 * math.sin(a + .35), 1.202), .007, n=4) for a in np.arange(0, 6.28, .52)]; h = wood("#8a6a48", .7); T = [(x - .42, 1.4, 2.05), (x + .42, 1.4, 2.05), (x + .42, 2.2, 2.05), (x - .42, 2.2, 2.05)]; Q = [(x - .1, 1.7, 1.42), (x + .1, 1.7, 1.42), (x + .1, 1.9, 1.42), (x - .1, 1.9, 1.42)]; [b.poly(h, [Q[i], Q[(i + 1) % 4], T[(i + 1) % 4], T[i]]) for i in range(4)]; b.poly(plain("#d9b870", .9), [(p[0] * .98 + x * .02, p[1], 1.98) for p in T]); [b.tube(w, (x + s * .6, y, .76), (x + s * .46, y, 2.05), .03, n=6) for s in (-1, 1) for y in (1.45, 2.15)]
    x = px(580, 1.6); [sack(b, x + dx, 1.75 + dy, z, q) for dx, dy, z, q in ((-.24, 0, 0, 1), (.22, .05, 0, 2), (0, .15, .48, 3))]; x = px(702, 1.9); [barrel(b, x + dx, y, .0, k) for dx, y, k in ((-.36, 1.9, 1), (.32, 1.95, 1), (0, 1.4, .82))]; b.lathe(plain("#f0e9d8", .95), x - .36, 1.9, [(0, .84), (.22, .8)], 20); [b.tube(wood("#7a5a3a"), (3.75 + d, 2.3, 0), (3.75 + d, 2.8, 2.9), .03, n=6) for d in (-.2, .2)]; [b.tube(wood("#7a5a3a"), (3.55, 2.3 + .5 * k / 9, 2.9 * k / 9), (3.95, 2.3 + .5 * k / 9, 2.9 * k / 9), .02, n=6) for k in range(1, 9)]
    board(b, px(322, B_) + .1, 2.52, 1.35, .5, "THE ORIGINAL MILL · 1816", ["on King St, north of the Square"], "wood", y=B_ - .02); board(b, px(570, B_), 2.42, 1.4, .72, "THE REPLICA · 1997", ["hand-hewn elm, cherry & maple", "field stones · donated beams"], "wood", y=B_ - .02); window(r, -3.95, 1.0, 1.0, 2.1, 2, 2, "#6e5138"); [barrel(b, -4.2 + i * .7, 1.5 + (i % 2) * .4, 0, .95) for i in range(2)]; [b.lathe(glow("#ffc060", 5), q, 1.4, [(.05, 2.05), (.06, 2.15), (.02, 2.26)], 12) or b.lathe(metal("#3a332c", .5), q, 1.4, [(.08, 2.0), (.08, 2.04), (.0, 2.05)], 12) or b.lathe(metal("#3a332c", .5), q, 1.4, [(.07, 2.27), (.0, 2.36)], 12) or b.tube(plain("#2a2622"), (q, 1.4, 2.36), (q, 1.4, 2.85), .006, n=4) or light(b, "POINT", (q, 1.35, 2.1), 34, "#ffc070", .08) for q in (-2.0, 0, 2.2)]; r.close()


def sack(b, x, y, z, seed): m = fabric("#c9b48c"); b.lathe(m, x, y, [(0, z), (.22, z + .02), (.25, z + .2), (.22, z + .42), (.09, z + .5), (.13, z + .57), (0, z + .56)], 18); b.lathe(plain("#7a5a3a"), x, y, [(.095, z + .485), (.1, z + .5), (.095, z + .515)], 14); text(b, "FLOUR", x, y - .253, z + .24, .09, plain("#5a3a22"), "slab", .3, .001)


def barrel(b, x, y, z, k=1.0): w = wood("#8a5f3c", .6, axis=2); b.lathe(w, x, y, [(0, z), (.24 * k, z), (.3 * k, z + .42 * k), (.25 * k, z + .84 * k), (.22 * k, z + .84 * k), (.22 * k, z + .78 * k), (0, z + .78 * k)], 26); [b.lathe(metal("#4a4540", .5), x, y, [(r * k, z + h * k), (r2 * k, z + (h + .05) * k)], 26) for r, r2, h in ((.262, .272, .1), (.3, .297, .3), (.297, .302, .55 - .05), (.27, .26, .72))]


# ================================================================ the cinema
@room("princessTwin", light=.6)
def _():
    wn = "#6a1f2a"; gd = metal("#c9a24e", .22); r = Room(wn, K.cached("carpet", lambda n: (lambda s: s.out(s.pbr(s.ramp(s.noise(3.2, 5, .6), [(.4, "#3a1220"), (.52, "#6a1f2e"), (.62, "#a8742e")]), .98, spec=.05), snow=False))(K.Nodes(n))), plaster("#3a2226", .1), hw=4.8, h=3.15, wains=wood("#3a1f18", .4), wh=1.0, base="#c9a24e"); b = r.b; door(r, 84, w=1.0, frame="#2a2d30", label="KING ST N");
    chair(b, 3.1, 1.15, 3, "#8e1d22", "#8e1d22"); chair(b, 3.7, 1.15, 3, "#8e1d22", "#8e1d22"); poster(b, 3.8, 2.15, .6, .85, ["PRINCESS", "TWIN"], "#d9a23a", "#2a1a14");
    x = px(170, 1.7); bw = wood("#4a2418", .35); b.box(bw, x - .48, x + .48, 1.7, 2.5, 0, 1.05); b.box(gd, x - .52, x + .52, 1.66, 2.52, 1.05, 1.1); [b.box(gd, a - .025, a + .025, 1.7, 1.75, 1.1, 2.15) for a in (x - .47, x + .47)]; b.poly(clear(), [(x - .45, 1.72, 1.1), (x + .45, 1.72, 1.1), (x + .45, 1.72, 2.12), (x - .45, 1.72, 2.12)]); b.box(paint("#8e1d22", .4), x - .52, x + .52, 1.62, 2.52, 2.12, 2.45); text(b, "BOX OFFICE", x, 1.61, 2.285, .16, glow("#ffe2a0", 2.5), "deco", .88, .004); light(b, "POINT", (x, 2.1, 2.0), 12, "#ffdca0", .1)
    # the lit listings board: the game writes tonight's films on it
    x = px(284, B_); b.box(gd, x - .53, x + .53, B_ - .06, B_, 1.42, 2.72); b.box(plain("#17121a", .6), x - .49, x + .49, B_ - .065, B_ - .06, 1.47, 2.67); text(b, "TONIGHT", x, B_ - .07, 2.55, .13, glow("#ffd98a", 2), "deco", .9, .002); [b.ball(glow("#ffd27a", 9), (x - .53 + 1.06 * i / 12, B_ - .07, z), .016, 6) for i in range(13) for z in (1.42, 2.72)]
    x = px(398, B_); b.box(gd, x - .53, x + .53, B_ - .05, B_, 0, 2.2); [b.box(leather("#7a1f28"), x + s * .27 - .25, x + s * .27 + .25, B_ - .08, B_ - .05, .03, 2.1) for s in (-1, 1)]; [b.tube(plain("#1a1214", .3), (x + s * .27, B_ - .09, 1.55), (x + s * .27, B_ - .08, 1.55), .13, n=24) for s in (-1, 1)]; [b.tube(gd, (x + s * .06, B_ - .13, .9), (x + s * .06, B_ - .13, 1.25), .014, n=8) for s in (-1, 1)]; b.box(plain("#17121a"), x - .5, x + .5, B_ - .06, B_, 2.28, 2.5); text(b, "THEATRE 1", x, B_ - .066, 2.39, .13, glow("#ffd98a", 2.2), "deco", .85, .002)
    [postercase(b, px(q, B_), 1.75, c, gd, i) for i, (q, c) in enumerate(((458, "#2f4a7a"), (522, "#7a3a2a")))]; text(b, "ODEON GALLERY", px(490, B_), B_ - .02, 2.68, .13, gd, "deco", 1.4, .01)
    x0, x1 = px(560, 1.5), px(760, 1.5); counter(b, x0, x1, 1.5, .6, 1.08, leather("#7a1f28"), stone("#2a2226", (9, 9), .12, .001, .2), foot=True); popcorn(b, px(604, 1.7), 1.8, 1.08); espresso(b, px(692, 1.7), 1.8, 1.08); till(b, px(648, 1.6), 1.6, 1.08); [cupstack(b, px(740, 1.7) + i * .12, 1.75, 1.08, c) for i, c in enumerate(("#c9302a", "#f4efe2", "#c9302a"))]; board(b, px(660, B_), 2.3, 1.9, .62, "PRINCESS CAFE", [("Popcorn", ""), ("Lattes & teas", ""), ("Local ice cream", "")], "black", tc="#ffd166")
    neon(b, "PRINCESS TWIN", 3.0, 2.86, .2, "#ff6a5a", "deco", w=2.4, k=5)
    p = [px(q, .55) for q in (300, 380, 460)]; [b.lathe(gd, q, .75, [(.14, 0), (.14, .02), (.025, .05), (.025, .92), (.05, .95), (.0, 1.0)], 18) for q in p]; [[b.tube(cloth("#8e1d22"), (a + (c - a) * k / 10, .75, .88 - .2 * 4 * (k / 10) * (1 - k / 10)), (a + (c - a) * (k + 1) / 10, .75, .88 - .2 * 4 * ((k + 1) / 10) * (1 - (k + 1) / 10)), .025, n=8) for k in range(10)] for a, c in zip(p, p[1:])]
    [seat(b, -4.2 + i * .62, 1.7) for i in range(2)]; [postercase(b, -3.75, 1.85, "#3a5a4a", gd, 5)]; plant(b, 4.45, 2.4, 1.5); fairy(b, [(-4.6, 2.98), (-2.3, 3.02), (0, 2.98), (2.3, 3.02), (4.6, 2.98)], 16, y=1.5, sag=.12); [sconce(b, px(q, B_), 1.95) for q in (232, 560)]; r.close()


def postercase(b, x, z, c, m, i=0): b.box(m, x - .33, x + .33, B_ - .05, B_, z - .47, z + .47); b.box(glow(K.shade(c, 1.1), .9), x - .29, x + .29, B_ - .055, B_ - .05, z - .43, z + .43); q = plain(K.shade(c, 1.7), .6); b.ball(q, (x + .06 * (i % 3 - 1), B_ - .056, z + .12), .16, 18, (1, .03, 1)); b.poly(plain(K.shade(c, .5), .6), [(x - .29, B_ - .06, z - .43), (x + .29, B_ - .06, z - .43), (x + .29, B_ - .06, z - .1), (x + .05, B_ - .06, z + .02), (x - .29, B_ - .06, z - .16)]); b.box(plain("#f4ecd8", .6), x - .2, x + .2, B_ - .064, B_ - .06, z - .32, z - .24)


def popcorn(b, x, y, z):
    rd = paint("#b3202c", .3); g = metal("#d9b04a", .2); b.box(rd, x - .24, x + .24, y - .2, y + .2, z, z + .16); [b.box(g, x + s * .23 - .012, x + s * .23 + .012, y + t * .19 - .012, y + t * .19 + .012, z + .16, z + .68) for s in (-1, 1) for t in (-1, 1)]; b.box(rd, x - .26, x + .26, y - .22, y + .22, z + .68, z + .8); text(b, "POPCORN", x, y - .23, z + .74, .08, plain("#ffe9b0"), "slab", .42, .002); r = random.Random(1); m = plain("#f4e2a8", .8); [b.ball(m, (x + r.uniform(-.2, .2), y + r.uniform(-.16, .16), z + .18 + r.uniform(0, .16)), r.uniform(.018, .028), 6) for _ in range(260)]; b.lathe(metal("#c9ccd0", .2), x, y, [(.02, z + .66), (.02, z + .56), (.09, z + .55), (.09, z + .44), (0, z + .43)], 18); light(b, "POINT", (x, y - .05, z + .6), 6, "#ffd98a", .06); [b.poly(clear(), q) for q in ([(x - .22, y - .195, z + .16), (x + .22, y - .195, z + .16), (x + .22, y - .195, z + .68), (x - .22, y - .195, z + .68)],)]


def cupstack(b, x, y, z, c): [b.lathe(plain(c, .5), x, y, [(.03, z + .03 * k), (.042, z + .1 + .03 * k)], 12) for k in range(6)]


def seat(b, x, y, c="#8e1d22"): f = fabric(c); b.box(f, x - .24, x + .24, y - .25, y + .2, .4, .52); b.box(f, x - .24, x + .24, y + .16, y + .3, .45, 1.05); [b.box(wood("#4a2418"), x + s * .28 - .03, x + s * .28 + .03, y - .25, y + .3, 0, .68) for s in (-1, 1)]


# ================================================================ coffee and sweets
def cafe_counter(b, x0, x1, fm, tm, cx=None, kind="pastry", cw=.9, y=1.45, h=1.05, base=None):
    """a counter with a display case let into it"""
    if cx is None: counter(b, x0, x1, y, .6, h, fm, tm); return
    counter(b, x0, cx - cw / 2 - .01, y, .6, h, fm, tm) if cx - cw / 2 - x0 > .1 else None; counter(b, cx + cw / 2 + .01, x1, y, .6, h, fm, tm) if x1 - cx - cw / 2 > .1 else None; case(b, cx - cw / 2, cx + cw / 2, y - .03, .63, 0, 1.36, kind, base=base or fm)


@room("timhortons", light=.8)
def _():
    r = Room("#e3cfae", tiles("#b9a488", None, .45), hw=4.8, wains=wood("#7a4f34", .45), wh=1.0, base="#4a2a20"); b = r.b; door(r, 84, frame="#4a2a20", label="KING ST N"); table(b, 0.1, .75, .35, stuff=[(cup, 0, 0)]); chair(b, -0.45, .75, 1); chair(b, 0.65, .75, 3);
    counter(b, -3.6, -2.7, 1.5, .45, .9, wood("#6b4028", .45), stone("#3a3230", (9, 9), .15, .001, .2)); goods(b, -3.5, -2.8, 1.55, 1.9, .9, "boxes", 3, .16); b.lathe(metal("#8a8f94", .35), -2.45, 1.5, [(0, 0), (.11, 0), (.12, .5), (.11, .52), (0, .52)], 16); clock(b, -1.05, 2.35, r=.16); table(b, -1.5, 1.75, .38, stuff=[(cup, -.1, 0)]); chair(b, -2.05, 1.8, 1, "#4a2a20", "#96191f"); chair(b, -0.95, 1.8, 3, "#4a2a20", "#96191f");
    window(r, -3.75, 1.35, .9, 2.45, 2, 1, "#4a2a20"); bl = wood("#6b4028", .45); x0 = px(478, 1.45); cafe_counter(b, x0, 4.1, bl, stone("#3a3230", (9, 9), .15, .001, .2), px(560, 1.4), "donut", 1.25)
    x = px(302, 1.7); counter(b, x - .55, px(445, 1.7), 1.65, .5, .95, bl, stone("#3a3230", (9, 9), .15, .001, .2)); [b.lathe(metal("#2a2c2e", .3), x + d, 1.9, [(.0, .95), (.17, .95), (.18, 1.2), (.17, 1.22)], 22) or b.lathe(plain(c, .35), x + d, 1.9, [(0, 1.2), (.165, 1.2)], 22) for d, c in ((-.25, "#c9742e"), (.17, "#d9c890"))]; q = px(402, 1.7); [b.lathe(fabric("#f4efe2"), q - .2 + k * .18, 1.85, [(0, .97), (.05, .97), (.05, 1.1), (0, 1.1)], 12) for k in range(3)]; b.poly(clear(), [(x - .5, 1.66, 1.0), (px(440, 1.7), 1.66, 1.0), (px(440, 1.7), 1.72, 1.42), (x - .5, 1.72, 1.42)]); q = px(502, 2.2); b.box(metal("#c9ccd0", .2), q - .2, q + .2, 1.85, 2.05, 1.05, 1.62); b.box(paint("#5a2f1c", .3), q - .17, q + .17, 1.83, 1.85, 1.3, 1.58); glassy(b, q, 1.75, 1.05, "#c9a070", .2); [b.lathe(clear(), px(640, 1.7) + k * .22, 1.85, [(.075, 1.05), (.08, 1.25), (.05, 1.3)], 18) or b.lathe(plain("#3a2016", .2), px(640, 1.7) + k * .22, 1.85, [(0, 1.055), (.07, 1.055), (.072, 1.2), (0, 1.2)], 18) for k in range(2)]; till(b, px(622, 1.5), 1.55)
    rd = paint("#96191f", .35); b.box(rd, px(462, B_), 4.3, B_ - .1, B_, 2.62, 2.98); text(b, "Tim Hortons", (px(462, B_) + 4.3) / 2, B_ - .12, 2.79, .3, plain("#ffffff"), "script", 2.6, .02); board(b, px(530, B_), 2.12, 1.35, .85, None, [("Brewed coffee", "$1.83"), ("Original Iced Capp", "$3.99"), ("Farmer's Wrap", "$4.29+"), ("Dozen donuts", "$14.49")], "black"); board(b, px(692, B_), 2.12, 1.35, .85, None, ["Soup of the day", "Timbits", "Hot chocolate · tea", "5 AM - 11 PM"], "black"); [poster(b, px(q, B_), 2.1, .55, .75, t, c, "#fff4e0", face="round", art=a) for q, t, c, a in ((300, ["SOUP"], "#96191f", "#e0a040"), (382, ["WRAPS"], "#5a3a26", "#d9a85a"))]
    table(b, -3.6, 1.7, .36, stuff=[(cup, -.1, 0), (plate, .12, .05)]); chair(b, -4.12, 1.7, 1, "#4a2a20", "#96191f"); chair(b, -3.08, 1.7, 3, "#4a2a20", "#96191f"); [pendant(b, q, 1.2, 2.3, "cone", "#96191f") for q in (-3.6, 1.1, 2.6)]; r.close()


@room("starbucks", light=.7)
def _():
    r = Room("#d9ccb4", K.pavers("#6f655a", (.9, .9), 0, .004, .06), plaster("#4a443e", .1), hw=4.8, h=3.15, base="#2a2420", crown=False, back=boards("#a57a50", .16, .6)); b = r.b; gn = paint("#1a4d3c", .4); door(r, 84, frame="#1c2422", label="KING & WILLIS");
    clock(b, -0.3, 2.5, r=.16); counter(b, -0.9, -0.1, 1.6, .45, .92, wood("#3a2a20", .4), wood("#b98a56", .3)); goods(b, -0.8, -0.2, 1.65, 2.0, .92, "boxes", 4, .15); table(b, 0.9, 1.15, .4, stuff=[(cup, 0, 0)]); chair(b, 0.35, 1.2, 1, "#3a2a20"); chair(b, 1.45, 1.2, 3, "#3a2a20"); plant(b, -4.35, 2.4, 1.25, seed=6);
    window(r, -3.8, 1.3, .9, 2.5, 2, 1, "#1c2422"); x = px(188, B_) + .05; booth(b, x, 1.7, 1.05, "#2f4a3c", "#3a2a20"); board(b, x, 2.05, .9, .6, "REWARDS", ["stars for every sip"], "green")
    dk = wood("#3a2a20", .4); x0 = px(415, 1.45); cafe_counter(b, x0, 4.2, dk, wood("#b98a56", .3), px(478, 1.4), "pastry", 1.05); x = px(354, 2.0); b.box(dk, x - .4, x + .4, 1.75, 2.25, 0, 1.0); b.box(wood("#b98a56", .3), x - .43, x + .43, 1.72, 2.28, 1.0, 1.05); m = metal("#c9ccd0", .15); b.tube(m, (x, 2.0, 1.05), (x, 2.0, 1.55), .035, n=14); b.tube(m, (x - .18, 2.0, 1.55), (x + .18, 2.0, 1.55), .035, n=14); [b.box(plain(c, .3), x + d - .025, x + d + .025, 1.95, 1.98, 1.58, 1.78) for d, c in ((-.12, "#17181a"), (.12, "#1a4d3c"))]; glassy(b, x - .12, 1.86, 1.05, "#3a1c10", .19); text(b, "NITRO COLD BREW", x, 1.74, .6, .09, plain("#e9dfc8"), "sans", .7, .002)
    espresso(b, px(628, 1.7), 1.75); espresso(b, px(692, 1.7) + .12, 1.75); grinder(b, px(662, 1.7) + .02, 1.8); till(b, px(566, 1.5), 1.55); board(b, px(560, B_), 2.42, 1.4, .72, "DRINKS", ["Caffè Latte · Flat White", "Brewed Coffee · Americano", "Nitro · Cold Brew"], "black", tc="#ffffff"); board(b, px(716, B_), 2.42, 1.2, .72, "BITES", ["croissants · muffins", "oven-warmed food"], "black", tc="#ffffff"); shelf(b, px(500, B_), 3.6, 1.35, 1.75, 1, .28, "mugs", dk, seed=5); shelf(b, 3.75, 4.6, .9, 2.2, 3, .3, "jars", dk, seed=9); text(b, "STARBUCKS", px(352, B_), B_ - .03, 2.55, .24, paint("#f6f1e4", .4, 0), "sans", 1.5, .03)
    armchair(b, -3.5, 1.4, "#5a6a4a"); table(b, -2.75, 1.25, .24, .5, stuff=[(cup, 0, 0)]); [pendant(b, q, 1.0, 2.2, "dome", "#1c2422", h=3.15) for q in (-3.2, .7, 1.7, 2.7)]; track(b, -2, 3.5, 1.7, 6, 3.15); plant(b, 4.4, 1.0, 1.2); table(b, 2.3, 0.8, .3, stuff=[(candle, 0, 0)]); chair(b, 1.75, 0.8, 1); chair(b, 2.85, 0.8, 3); r.close()


@room("secondcup", light=.8)
def _():
    r = Room("#e6dac4", boards("#8a6242", .14), hw=4.7, wains=None, base="#3a2a24"); b = r.b; door(r, 84, frame="#26292c", label="KING ST N"); table(b, -1.3, .85, .3, stuff=[(cup, 0, 0)]); chair(b, -1.85, .85, 1); chair(b, -0.75, .85, 3); fm, tm = tiles("#2a2220", None, .12, .006), wood("#b98a5a", .3); x0 = px(120, 1.45); x1 = px(388, 1.45); cafe_counter(b, x0, x1, fm, tm, px(322, 1.4), "pastry", 1.05); espresso(b, px(172, 1.7), 1.75); grinder(b, px(172, 1.7) + .52, 1.8); till(b, px(246, 1.5), 1.55); board(b, px(300, B_), 2.35, 2.3, .95, "MENU", [("Vanilla Bean Latte", "$6.55"), ("Caramel Corretto", "$6.55"), ("Cappuccino · Latte · Flat White", "$5.75"), ("London Fog · Matcha", "$5.95"), ("Flash Cold Brew", "$5.35"), ("Brewed Coffee", "$3.25")], "black", tc="#ffd08a"); shelf(b, px(205, B_), px(395, B_), 1.38, 1.72, 1, .26, "mugs", wood("#8a5f3c"), seed=3)
    window(r, px(505, B_), 1.25, .9, 2.45, 2, 1, "#26292c"); sofa(b, px(568, 1.7), 1.75, 1.75, "#5a2f7a", cushions=((-.45, "#d9b04a"), (.45, "#e6dac4"))); table(b, px(548, .95), 1.0, .32, .45, stuff=[(cup, -.08, 0), (cup, .12, .06)]); rug(b, px(560, 1.1), 1.15, 2.4, 1.3, "#c9a06a", "#7a4a2f", "#4a2f22"); m = metal("#26292c", .4); x = px(462, 2.2); b.tube(m, (x, 2.3, 0), (x, 2.3, 1.6), .012, n=8); b.lathe(m, x, 2.3, [(.15, 0), (.15, .02), (.02, .04)], 18); b.lathe(cloth("#f0dcae"), x, 2.3, [(.2, 1.55), (.12, 1.85)], 20); light(b, "POINT", (x, 2.2, 1.6), 14, "#ffd090", .08); poster(b, px(682, B_), 2.0, .8, 1.05, ["JOIN", "THE CLUB"], "#d9a23a", "#2a2220", face="sans", art="#f6ecd6"); [picture(b, px(610, B_) + d, 2.1, .4, .5, c, seed=i) for i, (d, c) in enumerate(((-.25, "#b98a6a"), (.25, "#8a9a8a")))]
    shelf(b, 3.3, 4.4, .3, 2.2, 4, .3, ["jars", "mugs", "books", "boxes"], wood("#8a5f3c"), seed=12); [table(b, -3.7, y, .3, stuff=[(cup, 0, 0)]) for y in (1.7,)]; chair(b, -4.2, 1.7, 1, "#3a2a24"); chair(b, -3.2, 1.7, 3, "#3a2a24"); plant(b, 4.3, 1.4, 1.3); [pendant(b, q, 1.2, 2.25, "globe") for q in (-1.9, -.9, .1)]; pendant(b, 1.5, 1.2, 2.3, "rattan"); r.close()


@room("midnightrun", light=.62)
def _():
    r = Room("#2f3a5c", boards("#5d4230", .13), plaster("#26304c", .1), hw=4.4, base="#1b2036", wains=wood("#3a2a24", .5, .12, 2), wh=.95); b = r.b; door(r, 84, frame="#1b2036", label="KING ST N"); table(b, -1.9, .85, .3, stuff=[(cup, 0, 0), (candle, .1, .05)]); chair(b, -2.45, .85, 1); chair(b, -1.35, .85, 3); fm, tm = wood("#4a3020", .5, .12, 2), wood("#a9794c", .3); x0 = px(130, 1.45); x1 = px(500, 1.45); cafe_counter(b, x0, x1, fm, tm, px(446, 1.4), "pastry", .95); espresso(b, px(192, 1.7), 1.75); grinder(b, px(192, 1.7) + .52, 1.8); till(b, px(268, 1.5), 1.55); x = px(326, 1.6); b.lathe(wood("#8a5f3c"), x, 1.72, [(.0, 1.05), (.28, 1.05), (.32, 1.16), (.3, 1.16), (.26, 1.08)], 24); [b.lathe(plain(c, .5), x + .17 * math.cos(a), 1.72 + .15 * math.sin(a), [(.02, z + .03), (.035, z), (.065, z + .005), (.075, z + .03), (.05, z + .06), (.02, z + .042)], 16) for a, z, c in ((0, 1.08, "#b9793a"), (1.3, 1.08, "#c98d4e"), (2.5, 1.08, "#a8662c"), (3.8, 1.08, "#c98d4e"), (5.1, 1.08, "#d3a060"), (.7, 1.14, "#b9793a"), (2.9, 1.14, "#c98d4e"))]; board(b, px(318, B_), 2.25, 1.5, .8, "BAGELS", ["smoked salmon & cream cheese", "sesame · whole wheat", "matcha cookie · choc chip"], "chalk"); shelf(b, px(142, B_), px(236, B_), 1.4, 2.2, 2, .26, ["mugs", "jars"], wood("#6b4630"), seed=4)
    x = px(562, 1.7); shelf(b, px(522, B_), px(604, B_), 0, 1.9, 5, .3, "books", wood("#6b4630"), seed=8); armchair(b, x, 1.55, "#7a4a2a", cushions=((0, "#c9a85a"),)); table(b, x + .62, 1.3, .2, .5, stuff=[(candle, 0, 0)]); board(b, px(648, B_), 2.1, .85, 1.05, "THIS WEEK", ["Poetry open mic", "Silent book club", "Chill nights", "live music"], "chalk"); window(r, px(742, B_), 1.2, .85, 2.35, 2, 2, "#e9e4d8"); m = metal("#17181a", .4); [b.tube(m, (3.9, 1.3, 0), (3.9, 1.3, 1.45), .012, n=6), b.ball(metal("#8a8e92"), (3.86, 1.26, 1.48), .035, 10)]; stool(b, 3.55, 1.45, .62, "#4a3020"); b.box(wood("#c98a4a", .3), 3.98, 4.05, 1.9, 2.25, .1, .55); b.tube(wood("#5a3a26", .4), (4.02, 2.08, .5), (4.05, 2.12, 1.15), .022, n=8)
    [table(b, -3.6, 1.6, .3, stuff=[(cup, -.08, 0), (candle, .1, 0)])]; chair(b, -4.05, 1.6, 1); chair(b, -3.15, 1.6, 3); fairy(b, [(-4.3, 2.75), (-2.1, 2.85), (0, 2.75), (2.1, 2.85), (4.3, 2.75)], 11, y=1.6, sag=.2); moon(b, px(455, B_), 2.45); [pendant(b, q, 1.3, 2.25, "bulb") for q in (-2.0, -1.0, 0, 1.0)]; r.close()


def moon(b, x, z, r=.24): b.tube(glow("#ffeec0", 2.6), (x, B_ - .05, z), (x, B_ - .045, z), r, n=30); b.tube(plaster("#2f3a5c", .12), (x + .1, B_ - .06, z + .06), (x + .1, B_ - .05, z + .06), r * .92, n=30); light(b, "POINT", (x, B_ - .4, z), 7, "#ffe6b0", .2)


@room("oldfirehall", light=.5)
def _():
    r = Room("#f3dfe0", tiles("#ffffff", "#e6b8c0", .34), hw=4.5, h=3.2, wains=subway("#f6f2ea"), wh=1.15, base="#a3282b", back=brick("#a86450", "#94543f", "#c9b0a0")); b = r.b; rd = paint("#a3282b", .35); door(r, 84, frame="#a3282b", label="KING ST N"); table(b, 3.0, 2.1, .3, stuff=[(cup, 0, 0)]); chair(b, 2.45, 2.1, 1); chair(b, 3.55, 2.1, 3); fm, tm = subway("#f6f2ea"), stone("#efe9e0", (9, 9), .12, .001, .2); x0 = px(140, 1.45); x1 = px(520, 1.45); cafe_counter(b, x0, x1, fm, tm, px(206, 1.4), "gelato", 1.15); x = px(342, B_); b.box(paint("#ffffff", .4), x - .62, x + .62, B_ - .06, B_, 1.3, 2.4); text(b, "COOKIE SANDWICHES", x, B_ - .07, 2.28, .11, plain("#a3282b"), "round", 1.1, .002)
    [(b.box(wood("#c99a6a"), x - .58, x + .58, B_ - .24, B_ - .06, z, z + .025), [(b.lathe(plain("#b5743a", .7), x - .42 + k * .28, B_ - .15, [(0, z + .03), (.09, z + .03), (.09, z + .055), (0, z + .055)], 18), b.lathe(plain(["#f7f0e0", "#e8a0b8", "#7a4a30", "#9fd0b0"][(k + int(z * 9)) % 4], .5), x - .42 + k * .28, B_ - .15, [(0, z + .055), (.085, z + .055), (.085, z + .1), (0, z + .1)], 18), b.lathe(plain("#b5743a", .7), x - .42 + k * .28, B_ - .15, [(0, z + .1), (.09, z + .1), (.085, z + .125), (0, z + .13)], 18)) for k in range(4)]) for z in (1.4, 1.68, 1.96)]
    x = px(462, 1.7); m = metal("#c9ccd0", .15); [(b.box(m, x + d - .07, x + d + .07, 1.8, 1.95, 1.05, 1.5), b.tube(m, (x + d, 1.76, 1.45), (x + d, 1.76, 1.2), .012, n=6), b.lathe(m, x + d, 1.76, [(.035, 1.07), (.05, 1.24)], 16)) for d in (-.22, .0)]; shake(b, x + .3, 1.6, 1.05); shake(b, x - .42, 1.6, 1.05, "#7a4a30"); board(b, px(462, B_), 2.35, 1.2, .55, "SIGNATURE SHAKES", ["The Unicorn · Tall, Dark & Handsome"], "red"); x = px(592, 1.5); counter(b, x - .6, x + .62, 1.5, .5, 1.0, fm, tm); [b.lathe(clear(), x - .48 + k * .19, 1.72, [(.07, 1.0), (.075, 1.2)], 16) or b.lathe(plain(c, .6), x - .48 + k * .19, 1.72, [(0, 1.005), (.065, 1.005), (.068, 1.14), (0, 1.15)], 16) for k, c in enumerate(("#c23a4a", "#3a2016", "#e0b03a", "#5a9a5a", "#7a4ab0", "#f0e6d0"))]; board(b, px(596, B_), 2.1, 1.05, .5, "TOPPINGS BAR", ["$0.89 each"], "pink"); board(b, px(722, B_), 2.05, 1.05, 1.15, "MENU", [("Gelato cup", "$6.50"), ("Waffle cone", "$7.50"), ("Belgian cone", "$7.99"), ("Sandwiches", "$10.99"), ("Shakes", "$7.99")], "red")
    b.tube(metal("#d9b04a", .15), (3.95, 1.7, 0), (3.95, 1.7, 3.2), .045, n=18); helmet(b, -3.6, 1.95); [picture(b, -3.6 + d, 2.4, .42, .5, c, seed=i, frame="#a3282b") for i, (d, c) in enumerate(((-.27, "#c98a6a"), (.27, "#8a9ab0")))]; table(b, -3.6, 1.6, .33, stuff=[(shake, 0, 0)], top=plain("#f6f2ea", .2)); [stool(b, a, 1.6, .55, "#a3282b", chrome=True) for a in (-4.1, -3.1)]; [stool(b, px(q, .95), 1.0, .72, "#a3282b", chrome=True) for q in (262, 330, 398)]; [pendant(b, q, 1.2, 2.35, "dome", "#a3282b", h=3.2) for q in (-1.4, 0, 1.4, 2.7)]; r.close()


def shake(b, x, y, z, c="#e8a0c0"): b.lathe(plain(c, .4), x, y, [(0, z + .005), (.03, z + .005), (.045, z + .17), (0, z + .18)], 16); b.lathe(clear(), x, y, [(.035, z), (.05, z + .19)], 16); [b.ball(plain("#fdfaf2", .7), (x, y, z + .19 + k * .025), .045 - k * .012, 10) for k in range(3)]; b.ball(plain("#c9202a", .2), (x, y, z + .275), .014, 8); b.tube(plain("#d9303a", .4), (x + .015, y, z + .15), (x + .04, y, z + .32), .005, n=6)


def helmet(b, x, z): m = paint("#b3202c", .25); b.lathe(m, x, B_ - .16, [(.2, z), (.13, z + .02), (.12, z + .1), (.07, z + .17), (0, z + .19)], 20); b.box(metal("#d9b04a", .2), x - .05, x + .05, B_ - .3, B_ - .28, z + .03, z + .14); b.box(wood("#6b4630"), x - .28, x + .28, B_ - .32, B_, z - .03, z)


@room("fourall", light=.5)
def _():
    r = Room("#f7e6e4", tiles("#f4efe6", None, .5), hw=4.6, wains=tiles("#e9a9b4", None, .1, .008), wh=1.1, base="#ffffff"); b = r.b; tl = paint("#1f8a80", .4); door(r, 84, frame="#1f8a80", label="WILLIS WAY");
    board(b, -3.5, 2.1, 1.3, .8, "SCOOPED TO ORDER", ["the eight flavours on the wall"], "pink"); table(b, -1.4, 1.7, .4, top=plain("#ffffff", .2), stuff=[(cup, 0, 0)]); stool(b, -1.95, 1.75, .5, "#e08a9a"); stool(b, -0.85, 1.75, .5, "#1f8a80"); plant(b, -4.35, 2.5, 1.2, seed=7); b.lathe(plain("#d9a05a", .8), 3.7, 1.55, [(0, 1.05), (.09, 1.05), (.1, 1.1), (.05, 1.32), (0, 1.33)], 16);
    fm, tm = tiles("#f4efe6", None, .1, .006), wood("#d9b07a", .3); x0 = px(370, 1.45); cafe_counter(b, x0, 4.1, fm, tm, px(462, 1.4), "gelato", 1.5); fl = [("Vanilla Bean", "#f3e6c8"), ("Chocolate Milk", "#7b4a2d"), ("Cookies & Cream", "#cfc4b8"), ("Birthday Cake", "#f6bccd"), ("Salted Caramel", "#d9973f"), ("Mint Fudge", "#9fd8b4"), ("Cookie Dough", "#e0c088"), ("Hokey Pokey", "#f3d98b")]
    for i, (n, c) in enumerate(fl): x = px(190, B_) + (i % 4) * .46; z = 2.45 - (i // 4) * .72; b.ball(plain(c, .6), (x, B_ - .1, z), .15, 18, (1, .6, 1)); b.poly(plain("#d9a05a", .8), [(x - .12, B_ - .12, z - .08), (x + .12, B_ - .12, z - .08), (x, B_ - .08, z - .34)]); text(b, n, x, B_ - .02, z - .43, .07, plain("#6b3a4a"), "round", .44, .001)
    x = px(642, 1.7); [b.lathe(clear(), x - .3 + k * .17, 1.75, [(.065, 1.05), (.07, 1.28), (.05, 1.32)], 16) or b.lathe(plain(c, .6), x - .3 + k * .17, 1.75, [(0, 1.055), (.06, 1.055), (.062, 1.2), (0, 1.21)], 16) for k, c in enumerate(("#c23a4a", "#3a2016", "#e0b03a", "#8fc46a", "#f0e6d0"))]; board(b, px(650, B_), 2.35, 1.25, .5, "TOPPINGS BAR", ["build a combo"], "pink"); till(b, px(716, 1.5), 1.55); [b.lathe(plain("#d9a05a", .8), px(742, 1.7) + .15, 1.8, [(.055, 1.05 + k * .05), (.07, 1.12 + k * .05)], 14) for k in range(6)]; text(b, "FOUR ALL", px(505, B_), B_ - .03, 2.62, .28, tl, "round", 1.8, .03); board(b, px(505, B_), 2.1, 1.7, .55, None, ["CLASSIC · VEGAN · CHILDHOOD · FOODIE", "four new flavours every month"], "white", fs=.085); board(b, 3.45, 2.1, .95, .6, "VOTED BEST", ["in Waterloo Region"], "pink")
    bunting(b, -4.4, 4.4, 2.95, y=2.4, n=26); table(b, -3.65, 1.6, .35, top=plain("#ffffff", .2)); [stool(b, a, 1.6, .5, "#1f8a80") for a in (-4.15, -3.15)]; [stool(b, px(q, .95), 1.0, .7, "#e08a9a") for q in (430, 500)]; fridge(b, 4.15, .7, 1.95, c="#f4efe6", kind="boxes"); [pendant(b, q, 1.2, 2.3, "globe") for q in (.2, 1.2, 2.2, 3.2)]; table(b, 2.2, 0.8, .3, stuff=[(candle, 0, 0)]); chair(b, 1.65, 0.8, 1); chair(b, 2.75, 0.8, 3); r.close()


@room("poppy", light=.75, warm="#ffecd2")
def _():
    r = Room("#efdfc4", tiles("#d9c9ac", "#8a5a3a", .3), hw=4.5, h=3.2, wains=wood("#8a5f3c", .5, .12, 2), wh=1.05, base="#5d3a2a", back=brick("#b3785c", "#a0684c", "#d9c4b0")); b = r.b; door(r, 84, frame="#5d3a2a", label="KING ST N"); table(b, -0.3, .85, .3, stuff=[(cup, 0, 0)]); chair(b, -0.85, .85, 1); chair(b, 0.25, .85, 3); x = px(192, 2.2); st = metal("#8a8f94", .3); b.box(st, x - .55, x + .55, 2.05, B_, .35, 1.7); [(b.box(plain("#1d1a18", .4), x - .46, x + .46, 2.03, 2.05, z, z + .3), b.box(glow("#ff9a3a", 2.4), x - .4, x + .4, 2.025, 2.03, z + .05, z + .25), b.box(metal("#c9ccd0", .2), x - .42, x + .42, 1.98, 2.0, z + .33, z + .36)) for z in (.55, 1.05)]; [b.box(st, x + s * .5 - .04, x + s * .5 + .04, 2.1, 2.2, 0, .35) for s in (-1, 1)]; b.box(st, x - .7, x + .7, 1.95, B_, 2.3, 2.75); text(b, "OVEN-TO-TABLE", x, 1.94, 2.53, .15, plain("#5d3a2a"), "slab", 1.2, .003); light(b, "POINT", (x, 1.7, .95), 16, "#ff9a4a", .1); [b.lathe(plain(c, .5), x - .3 + k * .2, 2.0, [(.02, .88), (.03, .86), (.055, .865), (.065, .89), (.04, .915), (.02, .9)], 14) for k, c in enumerate(("#c98d4e", "#b9793a", "#c98d4e", "#d3a060"))]
    x0, x1 = px(268, B_), px(352, B_); shelf(b, x0, x1, 1.25, 2.45, 3, .26, "jars", wood("#8a5f3c"), seed=6); text(b, "THE SCHMEAR WALL", (x0 + x1) / 2, B_ - .27, 2.56, .13, plain("#5d3a2a"), "script", 1.0, .003); fm, tm = wood("#8a5f3c", .5, .12, 2), wood("#c99a62", .3); cafe_counter(b, px(270, 1.45), px(625, 1.45), fm, tm, px(424, 1.4), "bagel", 1.35); till(b, px(540, 1.5) + .1, 1.55); sandwich(b, px(498, 1.6), 1.6, 1.05); sandwich(b, px(498, 1.6) + .28, 1.62, 1.05); board(b, px(412, B_), 2.1, .95, 1.15, "FEATURE BAGEL", [("MON", "dill cheddar"), ("TUE", "pretzel"), ("WED", "onion rosemary"), ("THU", "apple pie"), ("FRI", "jalapeno")], "chalk", fs=.062); board(b, px(506, B_), 2.1, .72, .95, "THE LOX", ["WAKE & BAKE", "The Kyrie", "The Mama"], "chalk")
    x = px(588, B_); r.hole(x - .38, x + .38, 1.05, 2.25); fr = paint("#5d3a2a", .4); [b.box(fr, a, c, B_ - .05, B_ + .05, z0, z1) for a, c, z0, z1 in ((x - .46, x - .38, .97, 2.33), (x + .38, x + .46, .97, 2.33), (x - .46, x + .46, 2.25, 2.36), (x - .5, x + .5, .97, 1.05))]; neon(b, "LATE", x, 2.52, .2, "#ffb03a", "tall", k=4); board(b, px(675, B_), 2.0, .85, 1.0, "SECOND COUNTER", ["Conestoga Mall", "550 King St N", "mall hours"], "green"); board(b, px(770, B_), 2.0, .9, 1.0, "THE KYRIE", ["TOQUE's favourite", "family-run"], "cream", tc="#a3282b"); [table(b, a, 1.5, .33, stuff=[(cup, -.1, 0), (plate, .12, .03)]) for a in (2.75, -3.6)]; [chair(b, a, 1.5, t, "#5d3a2a") for a, t in ((2.25, 1), (3.25, 3), (-4.1, 1), (-3.1, 3))]; [sack(b, 3.75 + d, 2.3, 0, 1) for d in (0, .5)]; [pendant(b, q, 1.2, 2.3, "rattan", h=3.2) for q in (-1.3, .1, 1.4, 3.0)]; r.close()


def sandwich(b, x, y, z): b.lathe(plain("#f4f1e8", .3), x, y, [(0, z), (.13, z), (.14, z + .012)], 22); b.lathe(plain("#b9793a", .5), x, y, [(.02, z + .02), (.08, z + .015), (.085, z + .035), (.02, z + .04)], 18); b.lathe(plain("#f7f3ea", .6), x, y, [(.02, z + .04), (.09, z + .04), (.09, z + .052), (.02, z + .055)], 18); b.lathe(plain("#e8804a", .4), x, y, [(.02, z + .052), (.095, z + .05), (.092, z + .066), (.02, z + .07)], 18); b.lathe(plain("#c98d4e", .5), x, y, [(.02, z + .07), (.085, z + .068), (.08, z + .1), (.05, z + .118), (.02, z + .1)], 18)


@room("longhaul", light=.75)
def _():
    r = Room("#3f5a4c", tiles("#efe9da", "#2a2c2a", .32), hw=4.3, h=2.95, wains=wood("#5a3a26", .45, .12, 2), wh=1.05, base="#e6dcc4"); b = r.b; door(r, 84, frame="#e6dcc4", leaf="#2f5c50", label="REGINA ST N"); x = px(192, B_) + .08; mirror(b, x, 1.7, .85, 1.15); b.box(wood("#5a3a26", .4), x - .55, x + .55, B_ - .32, B_, .88, .95); goods(b, x - .5, x + .5, B_ - .28, B_ - .08, .95, "bottles", 4, .2); [sconce(b, x + s * .6, 1.9) for s in (-1, 1)]; barberchair(b, px(205, 1.4), 1.45); x0, x1 = px(268, B_) + .1, px(372, B_) + .05; shelf(b, x0, x1, .0, 2.35, 5, .32, ["boxes", "jars", "bottles", "jars", "boxes"], wood("#5a3a26", .45), back=wood("#4a2f1e"), seed=7); text(b, "CAPTAIN FAWCETT", (x0 + x1) / 2, B_ - .33, 2.46, .13, metal("#e0c070", .3), "roman", 1.05, .006)
    x = px(452, 1.8); counter(b, x - .55, x + .55, 1.75, .55, 1.0, wood("#5a3a26", .45, .14, 2), stone("#d9d2c4", (9, 9), .12, .001, .2)); espresso(b, x - .05, 2.0, 1.0); cup(b, x + .4, 1.9, 1.0); board(b, px(452, B_), 2.2, 1.0, .55, "ON THE HOUSE", ["espresso & soft drinks"], "green"); x = px(566, B_); mirror(b, x, 1.75, .75, 1.0); b.box(wood("#5a3a26", .4), x - .5, x + .5, B_ - .32, B_, .88, .95); b.lathe(metal("#c9ccd0", .15), x - .25, B_ - .18, [(.0, .95), (.05, .95), (.07, 1.02), (.065, 1.02)], 16); [b.box(fabric("#f4f0e6"), x + .05, x + .4, B_ - .27, B_ - .06, .95 + k * .045, .95 + k * .045 + .04) for k in range(4)]; barberchair(b, px(585, 1.4), 1.45); board(b, px(700, B_), 1.95, .95, 1.1, "HOUSE RULES", ["same chair, same hands", "take a break from the day", "an experience, not a chore"], "green"); clock(b, px(640, B_) + .02, 2.6); sofa(b, 3.35, 1.5, 1.35, "#6a3f22", chester=True); plant(b, 4.0, 2.6, 1.3); bp(b, -3.35, 2.6); [chair(b, a, 1.4, 1, "#5a3a26", "#6a3f22") for a in (-3.9,)]; [pendant(b, q, 1.1, 2.15, "dome", "#17301f", h=2.95) for q in (-1.6, .3, 1.6)]; r.close()


def bp(b, x, y): b.tube(metal("#c9ccd0", .2), (x, y, 1.0), (x, y, 1.1), .1, n=20); b.tube(paint("#f4f1ea", .2), (x, y, 1.1), (x, y, 1.75), .085, n=20); [b.poly(paint("#b3202c" if i % 2 else "#24508f", .2), [(x - .088, y - .088, 1.1 + i * .11), (x + .088, y - .088, 1.16 + i * .11), (x + .088, y - .088, 1.2 + i * .11), (x - .088, y - .088, 1.14 + i * .11)]) for i in range(6) if i < 5]; b.lathe(metal("#c9ccd0", .2), x, y, [(.1, 1.75), (.1, 1.82), (0, 1.92)], 20)


def barberchair(b, x, y, c="#6a1f1f"):
    l = leather(c); m = metal("#c9ccd0", .12); w = paint("#f2ede2", .2); b.lathe(m, x, y, [(.3, 0), (.3, .04), (.1, .08), (.07, .42)], 26); b.box(l, x - .28, x + .28, y - .28, y + .24, .5, .64); b.box(w, x - .3, x + .3, y - .26, y + .26, .44, .5); b.box(l, x - .26, x + .26, y + .18, y + .32, .64, 1.18); b.box(l, x - .14, x + .14, y + .22, y + .32, 1.22, 1.4); b.tube(m, (x, y + .27, 1.18), (x, y + .27, 1.24), .02, n=8)
    for s in (-1, 1): b.box(l, x + s * .34 - .05, x + s * .34 + .05, y - .22, y + .22, .8, .86); b.box(m, x + s * .34 - .03, x + s * .34 + .03, y - .05, y + .05, .5, .8)
    b.box(m, x - .2, x + .2, y - .55, y - .5, .12, .3); [b.tube(m, (x + s * .18, y - .26, .46), (x + s * .18, y - .52, .2), .014, n=8) for s in (-1, 1)]


# ================================================================ restaurants and bars
@room("watami", light=.72)
def _():
    hin = wood("#b98a56", .4); r = Room("#26324e", boards("#6b4a32", .14), hw=4.4, base="#1b2436", back=plaster("#2a385a", .1)); b = r.b; door(r, 84, frame="#8a5f3c", label="KING ST N");
    clock(b, 1.7, 2.45, r=.14); picture(b, -1.2, 2.0, .5, .66, "#3a5a8a", seed=4); table(b, -1.3, 1.6, .42, stuff=[(cup, -.12, 0), (plate, .15, .04)]); chair(b, -1.95, 1.65, 1, "#4a3322"); chair(b, -0.65, 1.65, 3, "#4a3322"); table(b, 2.5, 1.05, .3, stuff=[(candle, 0, 0)]); chair(b, 1.95, 1.05, 1, "#4a3322"); chair(b, 3.05, 1.05, 3, "#4a3322"); plant(b, -4.15, 2.35, 1.3, seed=8); pendant(b, -1.3, 1.0, 2.3, "lantern"); pendant(b, 2.6, 1.0, 2.35, "lantern");
    x = px(84, B_); [drape(b, cloth("#1d2f52"), x - .52 + k * .35, x - .19 + k * .35, B_ - .1, 1.72, 2.2, 3, .012) for k in range(3)]; [b.tube(plain("#f3efe2", .9), (x - .355 + k * .35, B_ - .125, 1.96), (x - .355 + k * .35, B_ - .12, 1.96), .08, n=22) or b.tube(plain("#1d2f52", .9), (x - .355 + k * .35, B_ - .13, 1.96), (x - .355 + k * .35, B_ - .125, 1.96), .06, n=22) for k in range(3)]
    x0, x1 = px(236, 1.5), 3.95; counter(b, x0, x1, 1.55, .6, 1.02, wood("#8a5f3c", .4, .1, 2), wood("#d9b07a", .25)); b.box(hin, x0, x1, 2.1, 2.2, 1.02, 1.22); case(b, px(560, 1.6) - .75, px(560, 1.6) + .75, 1.66, .42, 1.02, .34, "sushi", base="#d9b07a", rows=1); [stool(b, px(q, .95), 1.0, .68, "#a5302a", "#8a5f3c") for q in (262, 330, 398, 466)]; x = px(430, 1.8); b.box(wood("#d9b98a", .5), x - .32, x + .32, 1.66, 1.95, 1.02, 1.06); b.box(metal("#d9dde0", .1), x + .05, x + .27, 1.72, 1.745, 1.062, 1.07); [b.lathe(plain("#1c2a1e", .5), x - .2 + k * .075, 1.8, [(.0, 1.06), (.03, 1.06), (.03, 1.1), (0, 1.1)], 14) or b.lathe(plain("#f7f3ea", .7), x - .2 + k * .075, 1.8, [(0, 1.101), (.026, 1.101)], 12) for k in range(3)]; x = px(320, 1.8); b.lathe(hin, x, 1.82, [(0, 1.02), (.2, 1.02), (.22, 1.2), (.2, 1.2), (.19, 1.12)], 24); b.lathe(plain("#f7f3ea", .9), x, 1.82, [(0, 1.18), (.19, 1.15)], 20)
    x = px(660, 1.7); b.lathe(metal("#2a2c2e", .3), x, 1.85, [(0, 1.02), (.15, 1.02), (.16, 1.26), (.14, 1.28)], 22); [b.lathe(plain("#7a1f24", .2), x + .3 + k * .13, 1.75, [(.02, 1.02), (.05, 1.05), (.055, 1.09), (.045, 1.09)], 16) for k in range(2)]; x = px(722, 1.7) + .1; case(b, x - .3, x + .3, 1.62, .42, 1.02, .4, "cake", base="#d9b07a", rows=1); board(b, px(420, B_), 2.3, 1.75, .95, "WATAMI ROLLS", [("California Roll", "10"), ("Rice Paper · Jade · Futo", "12"), ("Mango Tango", "16"), ("Ginger Wasabi", "18"), ("Specialty rolls", "19")], "wood"); [b.box(hin, px(560, B_), px(700, B_), B_ - .26, B_, z, z + .03) or goods(b, px(560, B_), px(700, B_), B_ - .24, B_ - .03, z + .03, k, 5, .28) for z, k in ((1.75, "bottles"), (2.2, "jars"))]
    enso = plain("#f3efe2", .8); cx = -3.55; b.box(hin, cx - .55, cx + .55, B_ - .03, B_, 1.35, 2.45); b.box(plain("#f6f1e4", .9), cx - .5, cx + .5, B_ - .036, B_ - .03, 1.4, 2.4); [b.tube(plain("#1c1d20", .9), (cx + .32 * math.cos(a), B_ - .04, 1.9 + .32 * math.sin(a)), (cx + .32 * math.cos(a + .22), B_ - .04, 1.9 + .32 * math.sin(a + .22)), .045 - .005 * a, max(.01, .043 - .005 * a), n=8) for a in np.arange(.4, 6.1, .2)]; table(b, -3.5, 1.5, w=1.1, d=.7, top=hin, stuff=[(plate, -.25, 0), (cup, .25, .05)]); booth(b, -3.5, 1.7, 1.3, "#26324e", "#8a5f3c", False); [pendant(b, q, 1.4, 2.2, "lantern", low=False) for q in (-2.0, 1.95)]; [pendant(b, q, 1.4, 2.35, "rattan") for q in (-.7, .6, 3.1)]; bamboo(b, 4.0, 2.55); r.close()


def bamboo(b, x, y): r = random.Random(4); m = plain("#7a9a4a", .5); [b.tube(m, (x + a, y + c, 0), (x + a + r.uniform(-.05, .05), y + c, 2.5), .022, n=8) for a, c in ((r.uniform(-.3, .3), r.uniform(-.12, .12)) for _ in range(9))]; lf = K.leaf("#5a8a3a"); [b.poly(lf, [(a, c, z), (a + .1, c - .03, z + .03), (a + .24, c, z - .06), (a + .1, c + .03, z)]) for a, c, z in ((x + r.uniform(-.4, .25), y + r.uniform(-.15, .15), r.uniform(1.2, 2.6)) for _ in range(70))]


@room("daldongnae", light=.85, warm="#ffe8c8")
def _():
    wd = wood("#6b4630", .5); r = Room("#5a3a2c", tiles("#6f6a62", None, .4), plaster("#2f2a28", .1), hw=4.5, wains=wood("#4a2f22", .5, .14, 2), wh=1.1, base="#33211a", back=brick("#8a5a46", "#754a38", "#a08a78")); b = r.b; door(r, 84, frame="#241815", label="KING ST N");
    shelf(b, -4.3, -2.75, .95, 1.85, 3, .3, "jars", wd, seed=5); board(b, -3.5, 2.2, 1.3, .55, "BANCHAN", ["small plates, included with every table"], "chalk"); fairy(b, [(-4.3, 2.7), (0, 2.8), (4.3, 2.7)], 12, y=2.3); plant(b, 4.2, 2.45, 1.4, seed=9); cup(b, 1.2, 2.05, .92); cup(b, 1.35, 2.1, .92);
    grilltable(b, px(385, 1.4), 1.45, 1.5); board(b, px(215, B_), 2.12, 1.25, 1.1, "TODAY'S GRILL", [("Pork belly", "20.99"), ("Thin sliced", "20.99"), ("Short rib", "30.99"), ("Wagyu cuts", "55.99+"), ("Chicken thigh", "21.99"), ("Vegan set", "20.99")], "wood"); neon(b, "DALDONGNAE", px(486, B_), 2.6, .22, "#ffb03a", "cond", w=1.3, k=5)
    x0, x1 = px(520, 2.0), px(745, 2.0); counter(b, x0, x1, 1.9, .55, .92, wd, wood("#8a5f3c", .35)); cs = ["#c9402a", "#5a8a3a", "#e8d9a8", "#d98a2a", "#f0ebdc", "#7a2a22", "#8aa04a"]; [b.lathe(plain("#f4f1e8", .25), x0 + .25 + (k % 5) * .24, 2.05 + (k // 5) * .22, [(.03, .92), (.09, .95), (.095, .985), (.08, .985)], 18) or b.ball(plain(cs[k % 7], .6), (x0 + .25 + (k % 5) * .24, 2.05 + (k // 5) * .22, .97), .068, 10, (1, 1, .45)) for k in range(10)]; x = px(655, 2.0); b.lathe(plain("#2a2422", .5), x, 2.15, [(.0, .92), (.13, .92), (.16, 1.02), (.15, 1.05), (.13, 1.04)], 24); b.lathe(plain("#b3401f", .3), x, 2.15, [(0, 1.02), (.14, 1.03)], 20); shelf(b, px(520, B_), px(640, B_), 1.45, 2.3, 2, .26, ["bottles", "jars"], wd, seed=8); poster(b, px(706, B_), 2.0, .85, 1.05, ["KOREAN", "BBQ"], "#e9dcc0", "#8a2a1f", face="cond", art="#c9402a")
    [grilltable(b, a, 1.7, 1.05) for a in (-3.6, 3.75)]; [stool(b, px(q, .75), .78, .46, "#7a2324") for q in (320, 390, 450)]; [pendant(b, q, 1.2, 2.3, "dome", "#b87a3a") for q in (-2.2, 2.0)]; table(b, 2.45, 1.15, .3, stuff=[(candle, 0, 0)]); chair(b, 1.9, 1.15, 1); chair(b, 3.0, 1.15, 3); r.close()


def grilltable(b, x, y, w=1.4):
    t = wood("#8a5f3c", .35); m = metal("#8a8f94", .25); b.box(t, x - w / 2, x + w / 2, y - .38, y + .38, .7, .75); b.box(metal("#2a2c2e", .4), x - w / 2 + .1, x + w / 2 - .1, y - .28, y + .28, 0, .7); b.lathe(metal("#2a2c2e", .4), x, y, [(.24, .75), (.24, .775), (.2, .775)], 28); b.lathe(glow("#ff5a1a", 3.5), x, y, [(0, .755), (.2, .755)], 24); [b.box(metal("#17181a", .4), x - .19, x + .19, y + k * .04 - .004, y + k * .04 + .004, .772, .782) for k in range(-4, 5)]; [b.box(plain(c, .4), x + dx - .06, x + dx + .06, y + dy - .025, y + dy + .025, .782, .8) for dx, dy, c in ((-.08, -.06, "#8a3a2a"), (.07, -.08, "#a84a35"), (-.06, .05, "#9a4a30"), (.09, .04, "#c98a6a"), (0, .0, "#7a2f22"))]; light(b, "POINT", (x, y - .02, .95), 5, "#ff8a4a", .08)
    b.lathe(m, x, y, [(.24, 1.55), (.2, 1.68), (.09, 1.76), (.09, 3.05)], 24); [plate(b, x + s * w * .34, y - .12, .75, c, .09) for s, c in ((-1, "#5a8a3a"), (1, "#c9402a"))]; [b.lathe(plain("#f4f1e8", .25), x + s * w * .36, y + .15, [(.03, .75), (.055, .78), (.05, .78)], 14) for s in (-1, 1)]; [b.tube(metal("#c9ccd0", .2), (x + s * w * .22, y - .3, .76), (x + s * w * .22 + .02, y - .1, .76), .004, n=4) for s in (-1, 1)]


@room("madras", light=.62, warm="#ffe4c0")
def _():
    r = Room("#c9702e", tiles("#e6d3b0", "#1f5f62", .3), plaster("#e9d9b8", .1), hw=4.6, wains=wood("#5a3322", .45, .14, 2), wh=1.05, base="#3a1f1a"); b = r.b; br = metal("#d9a648", .2); door(r, 84, frame="#1f5f62", label="ERB ST W"); fm, tm = wood("#5a3322", .45, .12, 2), stone("#3a2f2a", (9, 9), .12, .001, .2); x = px(170, 1.6); counter(b, x - .75, x + .62, 1.55, .6, .98, tiles("#1f5f62", None, .1, .008), tm); b.lathe(plain("#1c1d1f", .3), x, 1.85, [(0, 1.02), (.3, 1.02), (.3, .98)], 32); b.lathe(plain("#d9a85a", .6), x, 1.85, [(0, 1.032), (.23, 1.03), (.24, 1.022)], 30); [b.lathe(br, x + d, 1.75, [(.03, .98), (.06, 1.02), (.055, 1.1), (.05, 1.1)], 16) for d in (-.55, -.4, .45)]; b.lathe(metal("#8a8f94", .3), x, 1.95, [(.45, 2.15), (.3, 2.45), (.16, 2.55), (.16, 3.05)], 28)
    board(b, px(300, B_), 2.12, 1.35, 1.05, "TIFFIN", [("Mysore Masala Dosa", "$16.50"), ("Filter Kaapi Tiramisu", "$8.50"), ("Biryani on banana leaf", ""), ("dosa · idli · vada", "")], "green"); x = px(430, 1.3); table(b, x, 1.35, .46, .74, br, stuff=[]); lf = plain("#3f7a35", .4); b.poly(lf, [(x - .4, 1.3, .755), (x - .2, 1.15, .755), (x + .3, 1.18, .755), (x + .42, 1.34, .755), (x + .25, 1.52, .755), (x - .25, 1.52, .755)]); b.ball(plain("#e0a040", .8), (x, 1.35, .78), .16, 16, (1.2, .8, .45)); rr = random.Random(2); [b.ball(plain(rr.choice(["#c9702e", "#f4e6c0", "#5a8a3a", "#8a3a1a"]), .7), (x + rr.uniform(-.15, .15), 1.35 + rr.uniform(-.1, .1), .84 + rr.uniform(-.02, .02)), .018, 6) for _ in range(40)]; chair(b, x - .62, 1.4, 1, "#5a3322", "#1f5f62"); chair(b, x + .62, 1.4, 3, "#5a3322", "#1f5f62"); [(b.tube(br, (px(q, B_), B_ - .03, z), (px(q, B_), B_, z), k, n=32), b.tube(metal("#b8832f", .25), (px(q, B_), B_ - .035, z), (px(q, B_), B_ - .03, z), k * .72, n=32)) for q, z, k in ((506, 2.45, .22), (548, 2.05, .3), (590, 2.5, .2), (596, 1.72, .17), (500, 1.72, .16))]; [candle(b, px(540, 1.9) + d, 2.0, .86) for d in (-.3, 0, .3)]; b.box(wood("#5a3322"), px(540, 1.9) - .6, px(540, 1.9) + .6, 1.85, 2.25, .8, .86); [b.box(wood("#5a3322"), px(540, 1.9) + s * .55 - .03, px(540, 1.9) + s * .55 + .03, 1.88, 2.22, 0, .8) for s in (-1, 1)]
    x0, x1 = px(618, 1.45), 4.05; counter(b, x0, x1, 1.5, .6, 1.08, fm, tm, foot=True); backbar(b, px(628, B_), px(760, B_), 1.3, 3, glowc="#ffb35c"); [stool(b, px(q, .95), 1.0, .74, "#1f5f62", "#b8832f") for q in (640, 700, 760)]; till(b, x1 - .3, 1.6, 1.08); [glassy(b, x0 + .5 + k * .16, 1.65, 1.08, c) for k, c in enumerate(("#e07a2a", "#c9304a", "#e9c04a"))]; [pendant(b, q, 1.2, 2.3, "dome", "#d9a648") for q in (-1.2, .5, 2.3, 3.3)]; garland(b, -4.5, 4.5, 2.88); booth(b, -3.6, 1.7, 1.35, "#1f5f62", "#5a3322"); plant(b, 4.2, 2.6, 1.7); table(b, -1.7, 0.7, .3, stuff=[(candle, 0, 0)]); chair(b, -2.25, 0.7, 1); chair(b, -1.15, 0.7, 3); r.close()


def garland(b, x0, x1, z, n=90): [b.ball(plain("#e8932a" if i % 3 else "#d9502a", .8), (x0 + (x1 - x0) * i / n, B_ - .08, z - .14 * abs(math.sin(i / n * math.pi * 6))), .035, 8) for i in range(n + 1)]


@room("crown", light=.45, exposure=.2)
def _():
    r = Room("#2a2238", tiles("#2c2a30", None, .6), plaster("#17151c", .1), hw=4.8, h=3.3, wains=wood("#241a20", .4, .3, 2), wh=1.1, base="#c9a24e", back=brick("#4a4048", "#3c343c", "#6a5f64")); b = r.b; gd = metal("#d9b04a", .2); door(r, 84, frame="#17191b", label="KING ST N"); x0, x1 = px(130, 1.45), px(262, 1.45); counter(b, x0, x1, 1.5, .6, 1.1, leather("#2f2440"), stone("#1c1a20", (9, 9), .08, .001, .1), foot=True); backbar(b, px(145, B_) + .05, px(262, B_), 1.3, 3, glowc="#b06aff"); taps(b, px(196, 1.6) - .2, px(196, 1.6) + .3, 1.75, 1.1, 4, "#d9b04a"); [stool(b, px(q, .95), 1.0, .76, "#5a2f7a", "#d9b04a") for q in (150, 205, 260)]
    cs = ["#ff3a8a", "#3a8aff", "#a04aff", "#ffb03a", "#3affc0"]; fx0, fx1 = px(290, 1.4), px(425, 1.4); n = 6; [b.box(glow(cs[(i * 2 + j * 3) % 5], 1.5 if (i + j) % 2 else .35), fx0 + (fx1 - fx0) * i / n + .01, fx0 + (fx1 - fx0) * (i + 1) / n - .01, .55 + j * .33 + .01, .55 + (j + 1) * .33 - .01, .0, .03) for i in range(n) for j in range(6)]; cx = (fx0 + fx1) / 2; b.tube(plain("#17181a"), (cx, 1.5, 3.3), (cx, 1.5, 2.88), .008, n=5); disco(b, cx, 1.5, 2.66, .22); [light(b, "SPOT", (cx + dx, 1.2, 3.2), 160, c, .05, (0, dx * 22, 0), 44) for dx, c in ((-.9, "#ff3a8a"), (0, "#3a8aff"), (.9, "#ffb03a"))]
    [tv(b, px(q, B_), 2.45, 1.05, c=c, c2=c2) for q, c, c2 in ((488, "#2f6fb0", "#3f8a4a"), (572, "#7a3a8a", "#2f3a5a"))]; x = px(462, 1.6); booth(b, x, 1.7, 1.25, "#4a2a6a", "#1c1620", tuft=True); x = px(580, 1.7); b.box(leather("#1c1a22"), x - .62, x + .62, 1.6, 2.2, 0, 1.0); b.box(plain("#111216", .3), x - .6, x + .6, 1.62, 2.15, 1.0, 1.07); [b.lathe(metal("#c9ccd0", .15), x + s * .34, 1.88, [(0, 1.085), (.17, 1.085), (.17, 1.07)], 28) for s in (-1, 1)]; [b.box(glow(cs[k % 5], 3), x - .1 + k * .045, x - .075 + k * .045, 1.8, 1.96, 1.072, 1.08) for k in range(5)]; text(b, "THE DECKS", x, 1.59, .55, .17, glow("#ff6ad0", 3), "tall", .9, .004); [b.box(plain("#121316"), x + s * .95 - .22, x + s * .95 + .22, 2.2, 2.6, 0, 1.5) or [b.tube(plain("#3a3b40"), (x + s * .95, 2.19, z), (x + s * .95, 2.2, z), q, n=24) for z, q in ((.45, .17), (.95, .17), (1.3, .08))] for s in (-1, 1)]; neon(b, "CROWN", px(345, B_), 2.55, .42, "#ffd23e", "roman", w=1.4, k=6)
    x = px(712, 2.4); [b.box(wood("#2a1f24", .4), x - .5, x + .6, 2.0 + k * .22, 2.24 + k * .22, 0, .2 * (k + 1)) for k in range(4)]; [b.tube(gd, (x - .5, 2.0 + k * .22, .2 * (k + 1)), (x - .5, 2.0 + k * .22, .2 * (k + 1) + .85), .012, n=6) for k in range(4)]; b.tube(gd, (x - .5, 1.95, 1.02), (x - .5, 2.75, 1.72), .022, n=8); b.box(paint("#17131f", .4), x - .5, x + .7, B_ - .06, B_, 2.3, 2.75); text(b, "EMPIRE LOUNGE", x + .1, B_ - .07, 2.58, .15, glow("#ffd23e", 2.5), "roman", 1.05, .003); text(b, "upstairs", x + .1, B_ - .07, 2.4, .09, plain("#f0ead8"), "sans", None, .002); booth(b, -3.75, 1.7, 1.5, "#4a2a6a", "#1c1620", tuft=True); [candle(b, a, 1.88, .74) for a in (-3.95, -3.5, px(462, 1.6))]; [pendant(b, q, 1.2, 2.3, "bulb", h=3.3) for q in (-3.9, -3.3, -2.0, -1.5, 3.6)]; table(b, 3.0, 0.9, .3, stuff=[(candle, 0, 0)]); chair(b, 2.45, 0.9, 1); chair(b, 3.55, 0.9, 3); r.close()


def disco(b, x, y, z, r=.22):
    m = K.plain("#e6eaee", .04, 1.0); mm = metal("#e6eaee", .05, 1.0)
    for i in range(10):
        a0, a1 = -math.pi / 2 + math.pi * i / 10, -math.pi / 2 + math.pi * (i + 1) / 10; n = max(4, int(24 * math.cos((a0 + a1) / 2)))
        for j in range(n): t0, t1 = 2 * math.pi * j / n, 2 * math.pi * (j + 1) / n; b.poly(mm if (i + j) % 3 else m, [(x + r * math.cos(a) * math.cos(t), y + r * math.cos(a) * math.sin(t), z + r * math.sin(a)) for a, t in ((a0, t0), (a0, t1), (a1, t1), (a1, t0))])


@room("rosies", light=.6)
def _():
    r = Room("#f0dcb6", tiles("#f4eee2", "#b8382a", .3), hw=4.5, wains=subway("#f7f3ea"), wh=1.15, base="#b8382a"); b = r.b; door(r, 84, frame="#23282b", label="KING ST S"); st = metal("#c9ccd0", .22); fm = subway("#f7f3ea"); tm = stone("#d9d5cc", (9, 9), .12, .001, .2); x0, x1 = px(140, 1.45), px(625, 1.45); counter(b, x0, x1, 1.5, .55, 1.0, fm, tm); x = px(186, 2.0); b.box(st, x - .55, x + .55, 2.2, 2.8, 0, .98); b.box(plain("#2a2c2e", .25), x - .53, x + .53, 2.2, 2.75, .98, 1.02); [b.lathe(plain("#5a2a18", .7), x - .36 + k * .24, 2.4, [(0, 1.02), (.09, 1.02), (.09, 1.045), (0, 1.05)], 16) for k in range(4)]; hoodv(b, x + .55, 2.3, 2.4); x = px(312, 2.0); b.box(st, x - .42, x + .42, 2.2, 2.75, 0, 1.0); [b.box(metal("#8a8f94", .3), x + s * .2 - .15, x + s * .2 + .15, 2.25, 2.65, 1.0, 1.14) or [b.box(plain("#e0b04a", .7), x + s * .2 - .13 + k * .035, x + s * .2 - .11 + k * .035, 2.28, 2.6, 1.1, 1.17 + (k % 3) * .012) for k in range(8)] for s in (-1, 1)]
    burger(b, px(236, 1.6), 1.68, 1.0); burger(b, px(236, 1.6) + .3, 1.7, 1.0); fries(b, px(330, 1.6), 1.68, 1.0); [shake(b, px(442, 1.6) + d, 1.68, 1.0, c) for d, c in ((-.14, "#e8a0b8"), (.06, "#7a4a30"), (.24, "#f3e6c8"))]; till(b, px(392, 1.5) - .05, 1.58, 1.0); case(b, px(560, 1.6) - .42, px(560, 1.6) + .42, 1.55, .45, 1.0, .5, "cake", base="#f0dcb6", rows=1); board(b, px(300, B_), 2.42, 2.4, .85, "JUST THE CLASSICS", [("Singles of all four", "$9"), ("Chicken Sando", "$12"), ("Popcorn Chicken", "$10"), ("Poutine · Banana Pudding", "$9"), ("Handspun Shakes", "$7")], "red"); board(b, px(555, B_), 2.2, 1.0, .75, "SWEETS", ["Dad's banana pudding", "sea-salt cookie"], "cream", tc="#b8382a"); booth(b, px(692, 1.6), 1.7, 1.3, "#b8382a", "#6b4630", tuft=False); burger(b, px(692, 1.6) - .2, 1.85, .74); booth(b, 4.0, 1.7, .95, "#b8382a", "#6b4630"); text(b, "Rosie's", px(692, B_), B_ - .06, 2.35, .46, paint("#c4271c", .35, 0), "script", 1.4, .03); poster(b, -3.65, 2.1, .85, 1.05, ["FAMILY", "FIRST"], "#b8382a", "#fff2d8", face="round", art="#f3d7a8"); table(b, -3.65, 1.5, .34, top=plain("#f4efe4", .2), stuff=[(plate, 0, 0)]); [stool(b, a, 1.5, .5, "#b8382a", chrome=True) for a in (-4.15, -3.15)]; [stool(b, px(q, .95), 1.0, .72, "#b8382a", chrome=True) for q in (330, 400, 470)]; [pendant(b, q, 1.2, 2.3, "dome", "#b8382a") for q in (-1.8, -.6, .6, 2.3)]; table(b, 2.8, 0.75, .3, stuff=[(candle, 0, 0)]); chair(b, 2.25, 0.75, 1); chair(b, 3.35, 0.75, 3); r.close()


def hoodv(b, x, y, w): st = metal("#b9bdc0", .25); b.box(st, x - w / 2, x + w / 2, y - .2, YB, 1.92, 2.0)


def burger(b, x, y, z): b.lathe(plain("#f4f1e8", .3), x, y, [(0, z), (.12, z), (.13, z + .01)], 20); bn = plain("#c9833a", .4); b.lathe(bn, x, y, [(0, z + .012), (.07, z + .012), (.075, z + .035), (0, z + .036)], 18); b.lathe(plain("#5a2a18", .7), x, y, [(0, z + .036), (.08, z + .036), (.08, z + .058), (0, z + .06)], 18); b.box(plain("#f0b03a", .4), x - .068, x + .068, y - .068, y + .068, z + .058, z + .064); b.lathe(plain("#7aa84a", .6), x, y, [(0, z + .064), (.086, z + .066), (.08, z + .075)], 14); b.lathe(bn, x, y, [(.078, z + .075), (.076, z + .1), (.05, z + .125), (0, z + .132)], 18)


def fries(b, x, y, z): b.lathe(plain("#b8382a", .5), x, y, [(.03, z), (.05, z + .09)], 12); r = random.Random(1); [b.tube(plain("#e8b84a", .7), (x + r.uniform(-.025, .025), y + r.uniform(-.02, .02), z + .05), (x + r.uniform(-.055, .055), y + r.uniform(-.03, .03), z + r.uniform(.12, .17)), .0055, n=4) for _ in range(22)]


@room("plutus", light=.72)
def _():
    r = Room("#f1f1ec", tiles("#e9e4d8", None, .4), hw=4.6, wains=tiles("#2a68ae", "#f4f4f0", .1, .006), wh=1.0, base="#175a9c"); b = r.b; bl = paint("#175a9c", .4); door(r, 84, frame="#175a9c", label="KING ST N"); st = metal("#c9ccd0", .22); fm, tm = tiles("#f4f4f0", "#2a68ae", .1, .006), stone("#e9e6de", (9, 9), .1, .001, .2); x0, x1 = px(135, 1.45), px(605, 1.45); q = px(500, 1.4); counter(b, x0, q - .72, 1.5, .55, 1.0, fm, tm); case(b, q - .7, q + .7, 1.47, .6, 0, 1.32, "mix", base=fm, rows=1); [b.lathe(plain("#f4f1e8", .25), q - .52 + k * .26, 1.75, [(.05, .62), (.11, .68), (.115, .71)], 18) or b.ball(plain(c, .7), (q - .52 + k * .26, 1.75, .69), .095, 10, (1, 1, .4)) for k, c in enumerate(("#5a9a3a", "#c9402a", "#e8e2d0", "#7a3a6a", "#d9a040"))]
    x = px(192, 1.8); [b.lathe(plain("#e0c08a", .8), x - .25 + (k % 3) * .06, 1.75, [(0, 1.0 + k * .02), (.13, 1.0 + k * .02), (.13, 1.015 + k * .02), (0, 1.018 + k * .02)], 22) for k in range(7)]; b.box(st, x - .45, x + .45, 2.25, B_, 0, 1.35); b.box(glow("#ff8a3a", 2), x - .32, x + .32, 2.24, 2.25, .85, 1.08); b.box(plain("#f4f1ea", .9), x + .15, x + .5, 1.6, 1.9, 1.0, 1.03); [b.ball(plain("#efe0c0", .8), (x + .24 + k * .12, 1.75, 1.05), .05, 10, (1, 1, .7)) for k in range(2)]; x = px(318, 2.0); b.box(st, x - .5, x + .5, 2.2, B_, 0, .98); [b.tube(plain("#2a2c2e", .4), (x - .45, 2.25 + k * .06, 1.0), (x + .45, 2.25 + k * .06, 1.0), .01, n=5) for k in range(8)]; [b.tube(plain(["#8a4a2a", "#a86038"][k % 2], .7), (x - .35 + k * .2, 2.3, 1.03), (x - .35 + k * .2, 2.6, 1.03), .032, n=8) for k in range(4)]; gyro(b, x + .75, 2.45, 1.0); b.box(st, x + .5, x + 1.05, 2.2, B_, 0, .98); board(b, px(300, B_), 2.42, 2.3, .8, "SMALL BATCH, ALL DAY", [("Gyro Plate · Souvlaki Plate", "$21.88"), ("Spanakopita Plate", "$18.88"), ("Pita Wraps", "$18.88")], "blue"); board(b, px(500, B_), 2.3, 1.2, .55, "SALADS & BOWLS", ["Kalamata · feta"], "white", tc="#175a9c")
    fridge(b, px(662, 2.6), .85, 2.05, c="#175a9c", kind="bottles"); board(b, px(745, B_) + .12, 2.05, .85, 1.0, "PLATTER", ["Plutus", "Souvlaki Platter"], "blue"); [b.lathe(plain("#f2f2ee", .6), a, 2.55, [(.2, 0), (.2, .08), (.15, .1), (.14, 1.95), (.2, 2.0), (.2, 2.1)], 20) for a in (-3.05, 4.25)]; [picture(b, -3.75, z, .75, .5, c, seed=i, frame="#ffffff") for i, (z, c) in enumerate(((2.3, "#5a9ad0"), (1.7, "#7ab0d8")))]; table(b, -3.75, 1.4, .34, top=plain("#ffffff", .2), stuff=[(plate, 0, 0)]); chair(b, -4.25, 1.4, 1, "#175a9c"); chair(b, -3.25, 1.4, 3, "#175a9c"); table(b, 3.4, 1.35, .34, top=plain("#ffffff", .2), stuff=[(cup, 0, 0)]); chair(b, 2.9, 1.35, 1, "#175a9c"); chair(b, 3.9, 1.35, 3, "#175a9c"); till(b, px(425, 1.5) - .05, 1.58, 1.0); [pendant(b, q, 1.2, 2.3, "dome", "#175a9c") for q in (-1.6, -.4, .8, 3.4)]; hanging_plant(b, 2.0, 2.4, 2.3); table(b, 0.6, 0.7, .3, stuff=[(candle, 0, 0)]); chair(b, 0.05, 0.7, 1); chair(b, 1.15, 0.7, 3); r.close()


def gyro(b, x, y, z): b.tube(metal("#c9ccd0", .2), (x, y, z), (x, y, z + .85), .01, n=6); b.lathe(plain("#8a4a28", .75), x, y, [(.05, z + .1), (.1, z + .18), (.15, z + .45), (.14, z + .62), (.05, z + .7)], 22); b.box(metal("#8a8f94", .3), x - .2, x + .2, y + .2, y + .26, z, z + .85); b.box(glow("#ff6a2a", 3), x - .16, x + .16, y + .195, y + .2, z + .12, z + .7); light(b, "POINT", (x, y - .1, z + .4), 5, "#ff8a4a", .06)


@room("loloan", light=.72, warm="#ffe2bc")
def _():
    r = Room("#1f4a3e", K.cached("herring", lambda n: K.wood("#6b4630", .3, .11, 0)), plaster("#17342c", .1), hw=4.7, h=3.15, wains=wood("#3a2418", .4, .3, 2), wh=1.1, base="#c9a24e", back=palmwall()); b = r.b; gd = metal("#d9b04a", .2); door(r, 84, frame="#3a2418", label="PRINCESS ST W"); x0, x1 = px(130, 1.45), px(272, 1.45); mb = stone("#e6ddd0", (9, 9), .08, .001, .6); counter(b, x0, x1, 1.5, .6, 1.1, tiles("#1f6b5a", None, .1, .008), mb, foot=True); backbar(b, px(150, B_), px(272, B_), 1.3, 3, m=gd, glowc="#ffc987"); [stool(b, px(q, .95), 1.0, .76, "#c98a5a", "#d9b04a", back=True) for q in (155, 212, 268)]; [glassy(b, px(200, 1.6) + k * .16, 1.65, 1.1, c) for k, c in enumerate(("#6a5ad0", "#d9742e", "#e9c86a"))]
    board(b, px(340, B_), 2.05, 1.3, 1.15, "SIGNATURES", [("Pho Thoi Trang", "$18"), ("Mona Lisa", "$20"), ("Butterfly Pea Martini", "$18"), ("Pegu Club", "$16"), ("Straits Sling", "$16"), ("Classics", "$16")], "green"); booth(b, px(452, 1.6), 1.7, 1.55, "#8a3a2a", "#3a2418", tuft=True, h=1.25); x = px(566, B_); b.box(gd, x - .62, x + .62, B_ - .08, B_, 1.0, 2.0); b.box(glow("#ffe6c0", 1.1), x - .55, x + .55, B_ - .085, B_ - .08, 1.08, 1.92); [b.box(metal("#8a8f94", .3), x - .5 + k * .26, x - .3 + k * .26, B_ - .095, B_ - .085, 1.5, 1.7) for k in range(4)]; b.box(wood("#3a2418"), x - .7, x + .7, B_ - .4, B_ - .08, .98, 1.04); [plate(b, x + d, B_ - .24, 1.04, c, .11) for d, c in ((-.35, "#5a8a3a"), (.05, "#c98a4a"), (.4, "#b3502a"))]; [b.lathe(gd, x + d, B_ - .24, [(.09, 1.78), (.03, 1.92)], 16) or light(b, "POINT", (x + d, B_ - .28, 1.74), 5, "#ffb060", .04) for d in (-.35, .05, .4)]
    x = px(698, 1.8); counter(b, x - .5, x + .5, 1.7, .5, .98, tiles("#1f6b5a", None, .1, .008), mb); b.box(plain("#dfe9ec", .3), x - .42, x + .42, 1.72, 2.12, .98, 1.06); rr = random.Random(1); [b.ball(plain("#eef4f6", .15), (x + rr.uniform(-.38, .38), 1.92 + rr.uniform(-.16, .16), 1.07), .03, 6) for _ in range(70)]; [b.ball(plain("#8a8578", .5), (x - .32 + (k % 5) * .16, 1.83 + (k // 5) * .17, 1.1), .055, 10, (1.2, .8, .35)) or b.ball(plain("#e9e2d2", .25), (x - .32 + (k % 5) * .16, 1.825 + (k // 5) * .17, 1.115), .038, 8, (1.2, .8, .3)) for k in range(10)]; board(b, px(700, B_), 2.1, 1.05, .75, "OYSTER SUNDAY", [("a dozen + prosecco", "$75"), ("Early Bird", "$63")], "green"); booth(b, -3.7, 1.7, 1.5, "#8a3a2a", "#3a2418", tuft=True, h=1.25); armchair(b, 3.75, 1.6, "#1f6b5a"); [candle(b, a, 1.88, .74) for a in (-3.9, -3.45, px(452, 1.6) - .2, px(452, 1.6) + .3)]; [plant(b, a, 2.5, 2.1, seed=int(a * 5) + 40, kind="spike", pot="#b08a4a") for a in (-4.4, 4.35, 2.95)]; [pendant(b, q, 1.2, 2.3, "rattan", h=3.15) for q in (-3.7, -1.5, .5, 2.4)]; fan2(b, -.4, .9, 3.15); table(b, 1.3, 0.8, .3, stuff=[(candle, 0, 0)]); chair(b, 0.75, 0.8, 1); chair(b, 1.85, 0.8, 3); r.close()


def palmwall():
    def f(name):
        n = K.Nodes(name); v = n.n("TexVoronoi", Vector=n.flat(), Scale=1.6); wv = n.n("TexWave", Vector=n.flat(), Scale=2.6, Distortion=9.0, Detail=2.0); col = n.ramp(wv.outputs["Fac"] if "Fac" in wv.outputs else wv.outputs[1], [(.35, "#17382f"), (.55, "#1f4f40"), (.72, "#2f6b50"), (.85, "#4a8a62")]); return n.out(n.pbr(col, .8, spec=.2), snow=False)
    return K.cached("palmwall", f)


def fan2(b, x, y, h): m = metal("#8a6a3a", .35); b.tube(m, (x, y, h), (x, y, h - .3), .014, n=6); b.lathe(m, x, y, [(.0, h - .3), (.09, h - .32), (.09, h - .4), (0, h - .42)], 18); w = wood("#5a3a26", .5); [b.poly(w, [(x + math.cos(a + d) * r_, y + math.sin(a + d) * r_, h - .36 + d * .1) for r_, d in ((.1, -.2), (.75, -.09), (.75, .09), (.1, .2))]) for a in np.arange(.3, 6.5, 2 * math.pi / 5)]


@room("abeerb", light=.75, warm="#ffe8cc")
def _():
    r = Room("#7a5a44", K.pavers("#8a8278", (1.5, 1.5), 0, .004, .05), plaster("#2f2d2b", .1), hw=4.9, h=3.3, base="#23211f", crown=False, back=brick("#9a5a44", "#844a38", "#b39c8c"), side=brick("#9a5a44", "#844a38", "#b39c8c")); b = r.b; door(r, 84, frame="#23282b", label="KING ST S"); table(b, 2.3, 2.3, .3, stuff=[(glassy, 0, 0)]); chair(b, 1.75, 2.3, 1); chair(b, 2.85, 2.3, 3); wd = wood("#6b4630", .4, .16, 0); x0, x1 = px(125, 1.45), px(255, 1.45); counter(b, x0, x1, 1.5, .6, 1.1, wd, wood("#c9945a", .25), foot=True); taps(b, px(140, 1.7), px(232, 1.7), 1.8, 1.1, 6, "#c9864a"); [glassy(b, px(180, 1.6) + k * .12, 1.62, 1.1, c, .16) for k, c in enumerate(("#e9c04a", "#d9862a", "#a8501f", "#3a1c10"))]; [stool(b, px(q, .95), 1.0, .76, "#8a5f3c", "#2a2c2e") for q in (145, 200, 255)]
    [brewtank(b, a, 2.45, .33) for a in (-4.45, -3.75)]; x = px(292, 1.8); sofa(b, x, 1.85, 1.35, "#6a3f22", chester=True, cushions=((0, "#22402f"),)); [b.tube(metal("#8a6a3a", .4), (x + d, B_ - .02, 2.2), (x + d, B_, 2.2), .2, n=26) or b.tube(wood("#a87a4a"), (x + d, B_ - .05, 2.2), (x + d, B_ - .02, 2.2), .19, n=26) for d in (-.35, .35)]; pool(b, px(425, 1.45), 1.45); dart(b, px(428, B_), 1.98); x0, x1 = px(500, 2.1), px(612, 2.1); counter(b, x0, x1, 1.95, .5, 1.0, wd, metal("#c9ccd0", .25)); burger(b, px(530, 2.1), 2.1, 1.0); fries(b, px(530, 2.1) + .22, 2.1, 1.0); burger(b, px(530, 2.1) + .5, 2.12, 1.0); board(b, px(545, B_), 2.35, 1.2, .8, "THE BIG ABE", [("double smash", "$23.95"), ("pretzels", "$14.95"), ("wings", "$19.95")], "chalk"); [b.lathe(metal("#c9864a", .2), px(q, 2.2), 2.15, [(.11, 1.72), (.03, 1.88)], 16) or light(b, "POINT", (px(q, 2.2), 2.1, 1.68), 5, "#ffb060", .04) for q in (522, 560, 598)]
    board(b, px(656, B_), 2.05, .92, 1.15, "WHAT'S ON", ["Trivia Thursdays 8 pm", "", "Happy hour", "weekdays 3 - 5", "& after 9 pm"], "green"); window(r, px(752, B_), 1.25, .85, 2.55, 2, 2, "#23282b"); table(b, 3.55, 1.45, w=1.5, d=.7, top=wood("#a9794c", .3, .2), stuff=[(glassy, -.3, 0), (plate, .2, 0)]); [stool(b, 3.2 + k * .55, .85, .48, "#8a5f3c") for k in range(2)]; [b.tube(metal("#8a8f94", .35), (-4.9, q, 3.12), (4.9, q, 3.12), .06, n=12) for q in (1.4,)]; fairy(b, [(-3.0, 2.95), (-1.0, 3.0), (1.0, 2.95), (3.0, 3.0), (4.7, 2.95)], 9, y=1.6, sag=.12); [pendant(b, q, 1.2, 2.3, "cone", "#c9864a", h=3.3) for q in (-1.9, -1.2, 3.1, 3.9)]; pendant(b, px(425, 1.45) - .3, 1.45, 1.95, "dome", "#22402f", h=3.3, low=True); pendant(b, px(425, 1.45) + .3, 1.45, 1.95, "dome", "#22402f", h=3.3, low=True); r.close()


def brewtank(b, x, y, k=.33): m = metal("#d9dcde", .14); b.lathe(m, x, y, [(.02, .45), (k, .75), (k, 1.95), (k * .8, 2.2), (.08, 2.32), (.05, 2.5)], 30); [b.tube(m, (x + k * .75 * math.cos(a), y + k * .75 * math.sin(a), 0), (x + k * .75 * math.cos(a), y + k * .75 * math.sin(a), .8), .025, n=8) for a in (.6, 2.5, 3.8, 5.6)]; b.tube(m, (x, y - k - .02, 1.35), (x, y - k + .02, 1.35), .13, n=24); [b.lathe(metal("#b9bdc0", .2), x, y, [(k + .004, z), (k + .008, z + .03)], 30) for z in (.95, 1.75)]; b.tube(m, (x, y, 2.5), (x, y, 3.2), .03, n=8)


def pool(b, x, y, w=1.55, d=.82, felt="#1f6b4a"):
    wd = wood("#5a3322", .35); b.box(wd, x - w / 2, x + w / 2, y - d / 2, y + d / 2, .62, .8); b.box(fabric(felt), x - w / 2 + .09, x + w / 2 - .09, y - d / 2 + .09, y + d / 2 - .09, .75, .803); [b.box(wd, a, c, e, f, .8, .84) for a, c, e, f in ((x - w / 2, x + w / 2, y - d / 2, y - d / 2 + .09), (x - w / 2, x + w / 2, y + d / 2 - .09, y + d / 2), (x - w / 2, x - w / 2 + .09, y - d / 2, y + d / 2), (x + w / 2 - .09, x + w / 2, y - d / 2, y + d / 2))]; [b.box(wd, x + s * (w / 2 - .14) - .07, x + s * (w / 2 - .14) + .07, y + t * (d / 2 - .14) - .07, y + t * (d / 2 - .14) + .07, 0, .62) for s in (-1, 1) for t in (-1, 1)]; cs = ["#e0b03a", "#2f4a9a", "#c9302a", "#5a2f7a", "#e07a2a", "#1f6b4a", "#7a1f24", "#17181a", "#f4f1e8"]; r = random.Random(7); [b.ball(plain(c, .1), (x + r.uniform(-.55, .55), y + r.uniform(-.22, .22), .83), .029, 12) for c in cs]; b.tube(wood("#c99a5a", .3), (x - .5, y - .5, .86), (x + .25, y + .05, .86), .009, .006, 6)


def dart(b, x, z, r=.24): [b.tube(plain(c, .7), (x, B_ - .05 - .002 * i, z), (x, B_ - .0, z), q, n=40) for i, (q, c) in enumerate(((r, "#17181a"), (r * .82, "#c9302a"), (r * .77, "#e9dfc4"), (r * .5, "#2f7a4a"), (r * .45, "#e9dfc4"), (r * .09, "#2f7a4a"), (r * .045, "#c9302a")))]; [b.poly(plain("#1c1d1f", .7), [(x, B_ - .062, z), (x + r * .76 * math.cos(a), B_ - .062, z + r * .76 * math.sin(a)), (x + r * .76 * math.cos(a + .314), B_ - .062, z + r * .76 * math.sin(a + .314))]) for a in np.arange(.157, 6.4, .628)]


@room("mortys", light=.82, warm="#ffe6c6")
def _():
    wd = wood("#5a3322", .42, .14, 2); r = Room("#7a2f26", boards("#6b4630", .12), hw=4.7, wains=wd, wh=1.15, base="#33201a"); b = r.b; door(r, 84, frame="#24282a", label="KING ST N"); st = metal("#c9ccd0", .22); x = px(170, 2.0); counter(b, x - .62, x + .62, 1.7, .5, 1.0, wd, st); [b.lathe(st, x - .28 + k * .4, 1.95, [(.05, 1.0), (.17, 1.06), (.18, 1.12), (.165, 1.12)], 22) or [b.ball(plain(["#b3501f", "#8a3a18", "#c9702e"][q % 3], .35), (x - .28 + k * .4 + .1 * math.cos(q * 1.3), 1.95 + .08 * math.sin(q * 1.3), 1.11 + (q % 2) * .03), .042, 8, (1.4, .8, .8)) for q in range(7)] for k in range(2)]; b.box(plain("#1d1a18"), x - .6, x + .6, B_ - .02, B_, 1.35, 2.0); b.box(glow("#ffd9a0", .9), x - .56, x + .56, B_ - .03, B_ - .02, 1.4, 1.95); board(b, x, 2.4, 1.25, .5, "FAMOUS WINGS", ["from $15.99 · since 1981"], "red")
    x = px(292, B_); b.box(wood("#4a2c1c"), x - .5, x + .5, B_ - .05, B_, 1.3, 2.62); text(b, "THE 12 SAUCES", x, B_ - .06, 2.5, .11, plain("#ffd166"), "slab", .9, .002); cs = ["#c9302a", "#e07a2a", "#8a3a18", "#e0b03a", "#5a2a18", "#d9502a", "#a84a1f", "#f0d9a0", "#7a1f1a", "#c98a2a", "#3f6b2a", "#b3401f"]; [b.lathe(plain(cs[i], .3), x - .36 + (i % 4) * .24, B_ - .13, [(0, z), (.05, z), (.055, z + .16), (.025, z + .2), (.025, z + .23), (0, z + .23)], 14) for i in range(12) for z in (1.42 + (i // 4) * .33,)]; [b.box(wood("#6b4630"), x - .48, x + .48, B_ - .22, B_ - .04, 1.4 + k * .33, 1.42 + k * .33) for k in range(3)]; booth(b, px(362, 1.6), 1.7, 1.1, "#7a2a24", "#4a2c1c"); [b.lathe(plain("#7a4a2a", .6), px(362, 1.6) + .05, 1.88, [(.06, .74), (.13, .8), (.125, .8)], 18), [b.ball(plain("#b3501f", .35), (px(362, 1.6) + .05 + .06 * math.cos(q), 1.88 + .05 * math.sin(q), .81), .035, 8, (1.4, .8, .8)) for q in range(6)]]
    neon(b,"Morty's",px(654,B_),2.79,.24,"#ff6355","script",w=1.12,k=3.4,p=6)
    for u in (px(594,B_),px(717,B_)):
        sconce(b,u,2.26,c="#8e673f",p=9)
    [tv(b, px(q, B_), 2.52, .85, c=c, c2=c2, label=t) for q, c, c2, t in ((408, "#8ac0e0", "#dfe9f2", "GAME"), (490, "#5a9a4a", "#3f7a3a", "GAME"))]; x0, x1 = px(412, 1.7), px(545, 1.7); counter(b, x0, x1, 1.75, .55, 1.08, wd, wood("#8a5a34", .25), foot=True); taps(b, px(448, 1.9), px(510, 1.9), 2.0, 1.08, 4); [stool(b, px(q, 1.2), 1.25, .74, "#7a2a24") for q in (425, 475, 525)]; [jersey(b, px(q, B_), 1.85, c, n) for q, c, n in ((420, "#2f4a9a", "99"), (478, "#c9302a", "12"), (532, "#f4f1e8", "7"))]; x = px(592, 1.5); table(b, x, 1.5, .34, stuff=[(plate, -.1, 0), (cup, .15, .06)]); b.lathe(plain("#8a2a1a", .4), x - .1, 1.5, [(0, .8), (.07, .8)], 14); chair(b, x - .5, 1.55, 1, "#4a2c1c"); chair(b, x + .5, 1.55, 3, "#4a2c1c"); board(b, px(655, B_), 2.05, .95, 1.1, "EAT-IN SPECIALS", [("MON & THU", "wings"), ("TUE", "nachos"), ("WED", "foot-long"), ("SUN", "burgers")], "chalk"); window(r, px(748, B_), 1.2, .85, 2.35, 2, 2, "#24282a"); neon(b, "DRAFT", -3.75, 2.45, .24, "#ff5a3a", "tall", w=.9, k=5); booth(b, -3.8, 1.7, 1.4, "#7a2a24", "#4a2c1c"); [pendant(b, q, 1.2, 2.3, "dome", "#1f3d2f") for q in (-3.8, -1.9, -.4, .8, 2.2)]; r.close()


def jersey(b, x, z, c, n): m = fabric(c); q = plain("#ffffff" if c != "#f4f1e8" else "#1f3a6b", .8); b.poly(m, [(x - .17, B_ - .035, z - .27), (x + .17, B_ - .035, z - .27), (x + .16, B_ - .035, z + .08), (x + .29, B_ - .035, z - .02), (x + .31, B_ - .035, z + .1), (x + .12, B_ - .035, z + .25), (x - .12, B_ - .035, z + .25), (x - .31, B_ - .035, z + .1), (x - .29, B_ - .035, z - .02), (x - .16, B_ - .035, z + .08)]); text(b, n, x, B_ - .042, z - .04, .2, q, "slab", .26, .002)


@room("caesar1858", light=.85)
def _():
    r = Room("#5a1f26", tiles("#efe9dc", "#1c1d1f", .3), plaster("#1c1a1b", .1), hw=4.8, h=3.2, wains=wood("#2a1c1a", .45, .14, 2), wh=1.1, base="#17181a", back=subway("#7a2a30", .2, .1, "#4a1a1f")); b = r.b; door(r, 84, frame="#1f2225", label="KING ST N"); wd = wood("#3a2420", .42, .16, 2); tm = stone("#e6e0d4", (9, 9), .1, .001, .4); x0, x1 = px(130, 1.45), px(380, 1.45); counter(b, x0, x1, 1.5, .6, 1.1, wd, tm, foot=True); x = px(192, 1.7); [caesarglass(b, x - .3 + k * .2, 1.64, 1.1, k) for k in range(3)]; [b.lathe(plain(c, .6), x - .4 + k * .2, 1.92, [(0, 1.1), (.075, 1.1), (.08, 1.13), (0, 1.135)], 16) for k, c in enumerate(("#c9702e", "#f4efe4", "#8a2a1a", "#d9c06a", "#3f6b2a"))]; backbar(b, px(150, B_) + .05, px(262, B_), 1.32, 3); text(b, "BUILD YOUR OWN", x, 1.49, .62, .15, plain("#f0d9a8"), "tall", 1.1, .002)
    x0, x1 = px(276, B_), px(372, B_); [b.box(wood("#2a1c1a"), x0, x1, B_ - .22, B_, z, z + .03) or [caesarglass(b, x0 + .1 + k * .165, B_ - .12, z + .03, k + int(z * 10), .85) for k in range(int((x1 - x0 - .1) / .165))] for z in (1.35, 1.75, 2.15)]; text(b, "48 SIGNATURE CAESARS", (x0 + x1) / 2, B_ - .02, 2.65, .14, metal("#e0b767", .25), "round", x1 - x0, .01); light(b, "AREA", ((x0 + x1) / 2, 2.2, 2.6), 14, "#ffe0b0", .8, (50, 0, 0)); bigone(b, px(418, 1.5), 1.6); x = px(502, 2.1); counter(b, x - .55, x + .55, 1.95, .5, 1.0, wd, metal("#c9ccd0", .25)); fries(b, x - .32, 2.1, 1.0); fries(b, x - .18, 2.12, 1.0); [plate(b, x + d, 2.12, 1.0, c, .13) for d, c in ((.05, "#e0a040"), (.35, "#c9602a"))]; board(b, x, 2.42, 1.0, .5, "KITCHEN PASS", ["famous dill fries"], "red"); [b.lathe(metal("#c9864a", .2), x + d, 2.12, [(.1, 1.72), (.03, 1.88)], 16) or light(b, "POINT", (x + d, 2.08, 1.68), 5, "#ffb060", .04) for d in (-.3, .3)]
    board(b, px(584, B_), 2.05, .85, 1.15, "HAPPY HOUR", ["4:30 - 6:30 & 8 - close", "$5 Caesars", "$6 pints", "½ off apps"], "chalk"); board(b, px(664, B_), 2.05, .85, 1.15, "EVENTS", ["Trivia Wed 7 pm", "Leafs nights", "DJ & live music", "9 pm weekends"], "black", tc="#7fc4ec"); shelf(b, px(705, B_), px(800, B_), 0, 2.3, 5, .32, ["bottles", "jars", "boxes", "folded", "jars"], wood("#2a1c1a"), seed=7); text(b, "TAKE 1858 HOME", px(752, B_), B_ - .33, 2.42, .12, plain("#f0d9a8"), "tall", 1.0, .003); booth(b, px(625, 1.6), 1.7, 1.2, "#7a2a30", "#2a1c1a"); table(b, 2.9, 1.5, .3, stuff=[(candle, 0, 0)]); chair(b, 2.35, 1.5, 1); chair(b, 3.45, 1.5, 3); [stool(b, px(q, .95), 1.0, .76, "#7a2a30", "#17181a") for q in (160, 220, 280, 340)]; booth(b, -3.85, 1.7, 1.45, "#7a2a30", "#2a1c1a"); neon(b, "1858", -3.85, 2.35, .5, "#ff5a5a", "round", w=1.1, k=6); tv(b, 4.2, 2.55, .8, c="#2f5ab0", c2="#dfe9f2"); [pendant(b, q, 1.2, 2.3, "cone", "#17181a", h=3.2) for q in (-3.85, -1.9, -1.0, -.1, 2.1)]; r.close()


def caesarglass(b, x, y, z, i=0, k=1.0): rim = ["#8a2a1a", "#c9702e", "#e9e2d0", "#3f6b2a"][i % 4]; b.lathe(plain("#b3321f", .15), x, y, [(0, z + .005), (.032 * k, z + .005), (.036 * k, z + .13 * k), (0, z + .132 * k)], 14); b.lathe(clear(), x, y, [(.035 * k, z), (.04 * k, z + .15 * k)], 14); b.lathe(plain(rim, .9), x, y, [(.037 * k, z + .143 * k), (.043 * k, z + .15 * k), (.037 * k, z + .156 * k)], 14); b.tube(plain("#7aa84a", .6), (x + .01, y, z + .06 * k), (x + .03 * k, y, z + .26 * k), .007 * k, n=6); b.ball(plain("#5a7a2a", .3), (x - .02 * k, y - .02, z + .165 * k), .014 * k, 8)


def bigone(b, x, y):
    b.box(wood("#2a1c1a", .4), x - .32, x + .32, y - .3, y + .3, 0, .85); b.box(metal("#d9b04a", .2), x - .34, x + .34, y - .32, y + .32, .85, .89); z = .89; b.lathe(plain("#a82a1c", .12), x, y, [(0, z + .01), (.16, z + .01), (.18, z + .42), (0, z + .43)], 26); b.lathe(clear(), x, y, [(.17, z), (.195, z + .47)], 26); b.lathe(plain("#8a2a1a", .9), x, y, [(.185, z + .455), (.2, z + .47), (.185, z + .485)], 24); [b.tube(clear(), (x + .19, y, z + .1 + k * .02), (x + .3, y, z + .14 + k * .02), .02, n=8) for k in (0, 12)]; b.tube(clear(), (x + .3, y, z + .12), (x + .3, y, z + .4), .02, n=8); o = plain("#d9502a", .35); [b.tube(o, (x + a * .3, y - .05, z + .45), (x + a, y - .1, z + .62 + abs(a) * .5), .022, .012, 8) or b.tube(o, (x + a, y - .1, z + .62 + abs(a) * .5), (x + a * 1.3, y - .12, z + .5), .013, .006, 8) for a in (-.3, -.2, .2, .3)]; b.lathe(plain("#b9793a", .5), x, y - .08, [(.05, z + .6), (.09, z + .56), (.13, z + .6), (.09, z + .65)], 18); [b.ball(plain("#b3501f", .35), (x + a, y - .02, z + .53), .045, 8, (1.4, .8, .8)) for a in (-.1, .02, .12)]; b.tube(plain("#7aa84a", .6), (x + .05, y + .05, z + .4), (x + .12, y + .05, z + .9), .014, n=6); [b.tube(glow("#ffe9a0", 12), (x - .05, y, z + .82), (x - .05 + .13 * math.cos(a), y - .02, z + .86 + .13 * math.sin(a)), .003, n=3) for a in np.arange(0, 6.28, .42)]; b.tube(metal("#c9ccd0", .3), (x - .05, y, z + .5), (x - .05, y, z + .82), .004, n=4); light(b, "POINT", (x - .05, y - .15, z + .86), 7, "#ffe0a0", .03); board(b, x, .45, .5, .4, "THE BIG ONE", ["$120"], "black", y=y - .3)


@room("roost", light=.95, warm="#ffe6c6")
def _():
    r = Room("#24443c", boards("#6b4a34", .13), plaster("#2a2624", .1), hw=4.3, h=2.9, wains=wood("#33241a", .42, .14, 2), wh=1.05, base="#2a1c14", side=K.stone("#8d8478", (.4, .24), .95, .02, .7)); b = r.b; door(r, 84, frame="#22120e", label="KING ST N"); table(b, -1.95, 1.9, .3, stuff=[(cup, 0, 0)]); chair(b, -2.5, 1.9, 1); chair(b, -1.4, 1.9, 3); br = metal("#c9a24e", .25); x = px(158, B_) + .05; b.box(br, x - .22, x + .22, B_ - .03, B_, 1.55, 1.95); text(b, "EST. 1871\nBANKED HOUSE", x, B_ - .035, 1.75, .07, plain("#3a2614"), "roman", .38, .003); board(b, px(240, B_), 1.98, .95, 1.2, "SIGNATURES", [("Old Fashioned", "$12"), ("Espresso Martini", "$14"), ("Negroni", "$13"), ("Aperol Spritz", "$11"), ("Whiskey Sour", "$13")], "black", tc="#ffd166"); x0, x1 = px(292, 1.45), px(492, 1.45); counter(b, x0, x1, 1.5, .6, 1.1, wood("#4a3020", .4, .16, 0), wood("#a9794c", .25), foot=True); backbar(b, px(305, B_), px(475, B_), 1.3, 3, glowc="#ffc987"); taps(b, px(440, 1.7), px(486, 1.7), 1.8, 1.1, 3, "#c9a24e"); [glassy(b, px(345, 1.6) + k * .18, 1.64, 1.1, c, .11) for k, c in enumerate(("#c9702a", "#3a1c10", "#c9302a", "#e08a3a"))]; [stool(b, px(q, .95), 1.0, .76, "#8a5f3c", "#2a2c2e", back=True) for q in (310, 368, 426, 484)]
    board(b, px(545, B_), 1.98, 1.0, 1.2, "THE HOUSE ON THE HILL", ["1871 a private residence", "1998 Fáilte Irish Pub", "2017 Becky's Apartment", "2019 Dive Bar", "2025 ROOST opens"], "cream", tc="#24443c", face="serif"); window(r, px(655, B_), 1.15, .95, 2.25, 2, 2, "#ddd8cc"); booth(b, px(610, 1.6), 1.7, 1.25, "#5a3a26", "#33241a"); board(b, px(752, B_) + .05, 1.98, .92, 1.1, "WHAT'S ON", ["Trivia 8 pm", "Live music Thursday", "DJ nights", "7 pm - 2 am"], "chalk"); x = 3.7; b.box(wood("#4a2f1e"), x - .4, x + .4, 1.6, 2.2, 0, .12); [b.box(plain("#17181a"), x + s * .22 - .2, x + s * .22 + .2, 1.75, 2.15, .12, .62) for s in (-1, 1)]; turntable(b, x, 1.95, .62); booth(b, -3.65, 1.7, 1.15, "#5a3a26", "#33241a"); [picture(b, -3.65 + d, 2.1, .42, .52, c, seed=i, frame="#c9a24e") for i, (d, c) in enumerate(((-.26, "#5a7a6a"), (.26, "#a8845a")))]; [candle(b, a, 1.88, .74) for a in (-3.65, px(610, 1.6))]; [b.box(wood("#4a3020", .7), a - .09, a + .09, -5, B_, 2.68, 2.9) for a in (-2.9, -.95, 1.0, 2.95)]; [pendant(b, q, 1.2, 2.1, "bulb", h=2.9) for q in (-3.6, -1.6, -.7, .2, 2.0)]; rug(b, -.2, .3, 4.4, 1.1, "#5a2f2a", "#c9a06a", "#2a1c14"); r.close()


# ================================================================ 85 Albert Street
OAK, TRIM = "#8a5a34", "#f3eee2"
LAYER = {}       # what the main floor is made of: see build_home


def homefloor(i): return [boards("#a87a4e", .1), tiles("#c9cdd4", None, .42), fabric("#a53e34"), tiles("#efe7d6", "#8f8a9a", .42)][i]


def home_room(floor=0):
    r = Room("#ffffff", homefloor(floor), plaster("#f6f2e8", .05), base=TRIM); b = r.b; ok = wood(OAK, .45); wt = paint("#f4f0e6", .4)
    door(r, 84, frame=TRIM, leaf="#f4f1ea", label="85"); window(r, px(505, B_), 1.0, .95, 2.35, 2, 3, TRIM, "#c9853a"); door(r, 392, w=.8, frame=TRIM, leaf="#4a6a5a")
    # kitchen along the left end
    cb = paint("#dfe6e0", .45); ct = stone("#efece4", (9, 9), .12, .001, .3); counter(b, -4.55, -3.85, 2.3, .6, .92, cb, ct, panel=.35); b.box(metal("#c9ccd0", .25), -3.84, -3.2, 2.28, 2.9, 0, .93); b.box(plain("#1d1f21", .15), -3.8, -3.24, 2.3, 2.85, .93, .945); b.box(plain("#17181a", .2), -3.78, -3.26, 2.27, 2.28, .22, .62); b.box(metal("#9aa0a4", .2), -3.76, -3.28, 2.22, 2.24, .7, .725); [b.lathe(plain("#c9ccd0", .3), -3.72 + k * .13, 2.27, [(.0, .84), (.022, .84)], 10) for k in range(4)]; b.lathe(paint("#c23a2a", .25), -3.62, 2.6, [(0, .95), (.13, .95), (.14, 1.08), (.05, 1.12), (0, 1.12)], 22); b.box(cb, -4.55, -3.85, 2.55, 2.9, 1.5, 2.3); [b.box(cb, a, a + .33, 2.535, 2.55, 1.53, 2.27) for a in (-4.53, -4.19)]; b.box(metal("#c9ccd0", .25), -3.84, -3.2, 2.45, 2.9, 1.75, 1.95); b.box(subway(), -4.55, -3.2, 2.89, 2.9, .92, 1.5); m = metal("#c9ccd0", .15); b.tube(m, (-4.2, 2.75, .92), (-4.2, 2.75, 1.2), .012, n=8); b.tube(m, (-4.2, 2.75, 1.2), (-4.2, 2.58, 1.2), .012, n=8); goods(b, -4.5, -4.3, 2.5, 2.75, .92, "jars", 3, .2)
    # mirror over the console, coats on their hooks
    x = px(236, B_); b.box(ok, x - .42, x + .42, 2.55, 2.88, .74, .78); [b.box(ok, x + a * .38 - .025, x + a * .38 + .025, 2.57, 2.62, 0, .74) for a in (-1, 1)]; b.box(ok, x - .4, x + .4, 2.57, 2.86, .3, .33); goods(b, x - .36, x + .1, 2.6, 2.84, .33, "folded", 4); mirror(b, x, 1.65, .5, .78, "#b08a4a"); x = px(160, B_) + .06; b.box(ok, x - .2, x + .24, B_ - .03, B_, 1.62, 1.72); [b.tube(metal("#8a6a3a", .4), (x + d, B_ - .03, 1.67), (x + d, B_ - .1, 1.7), .01, n=6) for d in (-.12, .04, .18)]; [drape(b, fabric(c), x + d - .1, x + d + .1, B_ - .1, z, 1.68, 4, .03) for d, c, z in ((-.1, "#2f5a7a", .85), (.14, "#b04a3a", 1.0))]
    x = px(311, 2.5); fr = paint("#eef0f0", .25); b.box(fr, x - .36, x + .36, 2.2, 2.88, .04, 1.85); b.box(plain("#8a9094"), x - .36, x + .36, 2.195, 2.2, 1.22, 1.235); [b.box(metal("#9aa0a4", .2), x - .3, x - .27, 2.14, 2.17, z0, z1) for z0, z1 in ((.75, 1.15), (1.32, 1.65))]; [b.box(plain(c, .7), x + d, x + d + .11, 2.192, 2.196, z, z + .13) for d, z, c in ((.0, 1.5, "#ffe9a0"), (.14, 1.42, "#f6cfd6"), (-.05, .95, "#cfe4f0"))]
    # basement door and the stairs up
    door(r, 640, w=.76, h=2.05, frame=TRIM, leaf="#f4f1ea", glassy=False, panels=True); x0 = px(692, 2.3); n = 10; run, rise = (4.6 - x0) / n, 2.55 / 13
    for i in range(n): a = x0 + i * run; b.box(ok, a - .03, a + run + .01, 1.95, 2.89, rise * (i + 1) - .035, rise * (i + 1)); b.box(wt, a, a + run, 1.99, 2.89, rise * i, rise * (i + 1) - .035); b.box(wt, a, a + run, 1.98, 2.02, 0, rise * (i + 1) - .035); [b.box(wt, a + t * run - .013, a + t * run + .013, 1.99, 2.015, rise * (i + 1), rise * (i + 1) + .78 + rise * t) for t in (.25, .75)]
    b.box(ok, x0 - .1, x0 + .0, 1.94, 2.04, 0, 1.12); b.ball(ok, (x0 - .05, 1.99, 1.17), .06, 12); b.along_y(ok, [(x0 - .05, rise + .8), (4.62, 2.55 / 13 * n + .98), (4.62, 2.55 / 13 * n + 1.05), (x0 - .05, rise + .87)], 1.96, 2.04)
    # the dining nook, shelf and ceiling light
    table(b, -3.75, .75, w=1.2, d=.75, top=ok, stuff=[(cup, -.3, 0)]); [chair(b, a, 1.32, 0, OAK) for a in (-4.05, -3.45)]; [chair(b, a, .22, 2, OAK) for a in (-4.05, -3.45)]; b.lathe(paint("#3f7a8a", .3), -3.6, .8, [(0, .74), (.1, .74), (.15, .84), (.14, .84)], 22); [b.ball(plain(c, .5), (-3.6 + d, .78, .85), .045, 10) for d, c in ((-.05, "#c9302a"), (.04, "#e0a02a"), (0, "#7aa84a"))]; pendant(b, -3.75, .8, 2.0, "dome", "#c9853a", low=True); b.box(ok, px(505, B_) - .62, px(505, B_) + .62, B_ - .16, B_, 2.62, 2.65); goods(b, px(505, B_) - .58, px(505, B_) + .58, B_ - .15, B_ - .02, 2.65, "books", 6, .22); b.lathe(plain("#fbf3e0", .5), .5, .6, [(.0, 2.86), (.2, 2.9), (.24, 3.04), (0, 3.05)], 28); light(b, "POINT", (.5, .6, 2.75), 30, "#ffe6c0", .15); b.box(fabric("#6b5a48"), px(84, 1.6) - .45, px(84, 1.6) + .45, 1.55, 2.1, 0, .012)
    return r


def home_item(k):
    """one piece the player can add or that a quest unlocks"""
    b = Batch(); ok = wood(OAK, .45)
    if k == "rug": rug(b, px(480, .5), .55, 2.7, 1.15, "#c98a3a", "#f3e2c0", "#8a4a2a")
    elif k == "sofa": sofa(b, px(478, 1.55), 1.75, 1.75, "#3f8aa8", cushions=((-.45, "#e0b04a"), (.45, "#f3e6d0")))
    elif k == "tv": x = px(742, .8) + .1; b.box(ok, x - .62, x + .62, .75, 1.12, .12, .5); [b.box(ok, x + s * .55 - .02, x + s * .55 + .02, .78, 1.1, 0, .12) for s in (-1, 1)]; tv(b, x, .9, 1.05, y=1.05, c="#4aa0d0", c2="#5aa05a", glowing=1.6); b.box(plain("#17181a"), x - .12, x + .12, .9, 1.02, .5, .62)
    elif k == "lamp": m = metal("#b08a4a", .3); x = px(384, 1.5); b.tube(m, (x, 1.7, 0), (x, 1.7, 1.55), .013, n=8); b.lathe(m, x, 1.7, [(.15, 0), (.15, .02), (.02, .04)], 20); b.lathe(cloth("#f3dca0"), x, 1.7, [(.21, 1.48), (.13, 1.8)], 24); b.lathe(glow("#ffe2a0", 1.4), x, 1.7, [(.2, 1.5), (.125, 1.79)], 24); light(b, "POINT", (x, 1.6, 1.5), 16, "#ffd090", .1)
    elif k == "plant": plant(b, px(600, 1.3), 1.75, 1.35, seed=4, pot="clay")
    elif k == "art": picture(b, px(592, B_) - .02, 2.58, .58, .42, "#e9c890", seed=3, frame="#6b4630"); b.ball(plain("#c9402a", .6), (px(592, B_) - .02, B_ - .046, 2.58), .1, 12, (1, .04, 1.05))
    elif k == "records": turntable(b, px(236, B_) + .1, 2.72, .78)
    elif k == "fishtank": x = px(158, 1.9); b.box(ok, x - .28, x + .28, 1.75, 2.1, 0, .62); w = K.plain("#7fc4dc", .05, .8); b.box(plain("#2a2c2e"), x - .27, x + .27, 1.77, 2.08, .62, .65); b.box(glow("#8fd0e6", .8), x - .255, x + .255, 2.05, 2.06, .65, .95); b.box(clear(), x - .26, x + .26, 1.78, 2.07, .65, .98); b.box(plain("#d9c08a", .9), x - .25, x + .25, 1.79, 2.05, .65, .69); [b.ball(plain(c, .3), (x + dx, 1.86, z), .032, 10, (1.6, .6, 1)) for dx, z, c in ((-.12, .8, "#e8702a"), (.08, .87, "#f0c03a"), (.14, .75, "#e8702a"))]; [b.tube(K.leaf("#3f8a4a"), (x + dx, 1.95, .69), (x + dx + .02, 1.95, .69 + h), .012, .004, 6) for dx, h in ((-.2, .2), (-.17, .15), (.2, .22), (.17, .14))]; b.box(plain("#2a2c2e"), x - .27, x + .27, 1.77, 2.08, .98, 1.02)
    elif k == "portrait": x = px(676, B_); b.box(wood("#7a5230", .4), x - .2, x + .2, B_ - .04, B_, 2.36, 2.86); b.box(plain("#f6f1e4", .7), x - .17, x + .17, B_ - .044, B_ - .04, 2.39, 2.83); [b.ball(plain(sk, .6), (x + dx, B_ - .046, z), rr, 12, (1, .05, 1.1)) or b.box(plain(c, .7), x + dx - rr * 1.1, x + dx + rr * 1.1, B_ - .047, B_ - .044, 2.42, z - rr * .9) for dx, z, rr, sk, c in ((-.08, 2.68, .036, "#e0b090", "#3a5a7a"), (.07, 2.66, .034, "#d9a583", "#b04a6a"), (-.11, 2.55, .026, "#e0b090", "#e0b04a"), (0, 2.54, .026, "#d9a583", "#4a8a6a"), (.11, 2.55, .026, "#e0b090", "#7a5aa0"))]
    elif k in ("tree", "treelit"):
        x, y = px(566, 1.1), 1.2; b.tube(wood("#5a3f2a"), (x, y, 0), (x, y, .3), .05, n=10); b.lathe(paint("#a8322d", .4), x, y, [(.0, .0), (.2, .0), (.24, .26), (.0, .26)], 24); r = random.Random(3); g = K.leaf("#2f5a34"); H = 2.05
        for i in range(5200): z = .28 + (H - .28) * r.random() ** 1.25; q = (H - z) * .36 * (.35 + .65 * r.random() ** .4) + .02; a = r.uniform(0, 6.283); p = np.array([x + q * math.cos(a), y + q * math.sin(a), z]); d = np.array([math.cos(a), math.sin(a), -.45]) * r.uniform(.05, .1); u = np.array([-math.sin(a), math.cos(a), 0]) * .008; b.poly(g, [tuple(p - u), tuple(p + u), tuple(p + d)])
        if k == "treelit":
            for i in range(46): z = .45 + (H - .6) * i / 46; q = (H - z) * .36 * .97; a = i * 2.4; b.ball(glow(["#ffd98a", "#ff6a5a", "#6ad0a0", "#7ab8ff"][i % 4], 9), (x + q * math.cos(a), y + q * math.sin(a), z), .016, 6)
            for i in range(20): z = .5 + (H - .75) * i / 20; q = (H - z) * .36; a = i * 2.0 + .7; b.ball(metal(["#d9b04a", "#c9302a", "#c9ccd0"][i % 3], .12), (x + q * math.cos(a), y + q * math.sin(a), z), .04, 12)
            star = [(x + (.12 if i % 2 == 0 else .05) * math.sin(i * math.pi / 5), y, H + .08 + (.12 if i % 2 == 0 else .05) * math.cos(i * math.pi / 5)) for i in range(10)]; b.poly(glow("#ffe08a", 5), star[::-1]); light(b, "POINT", (x, y - .5, 1.2), 9, "#ffd9a0", .3); [b.box(plain(c, .4), x + d - .1, x + d + .1, y - .5, y - .3, 0, h) or b.box(plain("#f3e6c8", .4), x + d - .015, x + d + .015, y - .502, y - .3, 0, h + .002) for d, c, h in ((-.3, "#c9302a", .2), (.05, "#2f6fb0", .15), (.32, "#3f8a5a", .24))]
    return b.flush("item")


HOME_ITEMS = ["rug", "sofa", "tv", "lamp", "plant", "art", "records", "fishtank", "portrait", "tree", "treelit"]


def build_home(part):
    """home-f0..f3: bare white room with each floor. home-base: trim, kitchen, stairs. home-<item>: one piece, with its own shadow"""
    K.mode(False, False); K.reset(7); RK.world(.5); RK.fill(.72, "#fff0dc"); r = home_room(int(part[1]) if part[0] == "f" and part[1:].isdigit() else 0); r.close()
    if part[0] == "f" and part[1:].isdigit():
        for o in r.rest: o.visible_camera = False
    elif part == "base":
        for o in r.shell: o.is_holdout = True
    else:
        for o in r.shell + r.rest: o.is_holdout = True
        fl = Batch(); fl.poly(plain("#b0a090"), [(-4.6, -5.5, .004), (4.6, -5.5, .004), (4.6, YB, .004), (-4.6, YB, .004)])
        for o in fl.flush("catch"): o.is_shadow_catcher = True
        for o in r.rest: o.visible_shadow = o.visible_diffuse = False         # their shadows are already on home-f0..f3
        home_item(part)


def upstairs(wall, floor=None, hw=4.3, **k): return Room(wall, floor or boards("#b58a5c", .1), base=TRIM, hw=hw, **k)


def stairwell(b, x, up=True):
    ok = wood(OAK, .45); wt = paint("#f4f0e6", .4); n = 9
    if up: [b.box(ok, x + i * .17 - .02, 4.3, 1.95, 2.89, .19 * (i + 1) - .035, .19 * (i + 1)) or b.box(wt, x + i * .17, 4.3, 1.98, 2.89, .19 * i, .19 * (i + 1) - .035) for i in range(n)]
    b.box(ok, x - .1, x, 1.92, 2.02, 0, 1.15); b.ball(ok, (x - .05, 1.97, 1.2), .06, 12); picket_(b, wt, ok, x, 4.3, 1.95)


def picket_(b, wt, ok, x0, x1, y): b.box(ok, x0, x1, y - .03, y + .04, .95, 1.01); [b.box(wt, a - .014, a + .014, y - .01, y + .018, 0, .95) for a in np.arange(x0 + .06, x1, .12)]


@room("up2", light=.75)
def _():
    r = upstairs("#f6e4e6"); b = r.b; door(r, 78, w=.6, frame=TRIM, leaf="#f4f1ea", glassy=False, panels=True, label="OUTSIDE", lw=.62, fp=.05); [door(r, q, w=w_, h=2.05, frame=TRIM, leaf=c, glassy=False, panels=True, label=n, lw=w_ + .06) for q, n, c, w_ in ((166, "EMY", "#7fc4bc", .7), (298, "VILDA", "#b09ad4", .78), (438, "ATHENA", "#8ab0d8", .78), (562, "WASHROOM", "#cfe0e6", .64), (656, "LAUNDRY", "#e4d6bc", .6))]; stairwell(b, px(708, 2.2)); x = px(232, 1.3); b.lathe(wood("#b98a56", .8), x, 1.5, [(0, 0), (.2, 0), (.26, .32), (.24, .32)], 22); dragon(b, x - .06, 1.5, .26); b.ball(plain("#c9302a", .3), (x + .14, 1.4, .36), .08, 14); [b.box(plain(c, .5), x + d, x + d + .09, 1.36, 1.45, .32, .41) for d, c in ((-.2, "#2f6fb0"), (.02, "#e0b03a"))]; q = px(690, 1.6); b.box(fabric("#c94a5a"), q - .16, q + .16, 1.7, 1.88, 0, .4); b.box(fabric("#e0b04a"), q - .1, q + .1, 1.67, 1.7, .06, .22); b.tube(fabric("#a8384a"), (q - .05, 1.79, .4), (q + .05, 1.79, .46), .012, n=6); table(b, px(380, 1.2), 1.35, .3, .5, wood("#b98a56", .4)); chess(b, px(380, 1.2), 1.35, .5); [b.ball(fabric(c), (px(380, 1.2) + d, 1.25, .1), .2, 14, (1, 1, .5)) for d, c in ((-.5, "#3f9a8a"), (.5, "#e0b04a"))]; rug(b, -.1, .4, 4.2, .95, "#d98aa0", "#f6e6d0", "#a84a6a"); [picture(b, px(q, B_), 1.75, .38, .48, c, seed=i, frame="#f4f1ea") for i, (q, c) in enumerate(((233, "#e8b0a0"), (368, "#a0cbe0"), (500, "#c9d6a0")))]; window(r, -3.72, .75, 1.0, 2.35, 2, 2, TRIM, "#e8a0b0"); plant(b, -3.75, 2.2, 1.0, pot="#b04a80"); pendant(b, 0, .6, 2.3, "globe"); r.close()


def dragon(b, x, y, z, c="#4a9a5a"):
    m = fabric(c); w = fabric("#e0a03a"); b.ball(m, (x, y, z + .12), .12, 14, (1, .85, 1.15)); b.ball(m, (x, y - .03, z + .3), .09, 14, (1, 1.05, .9)); b.ball(m, (x, y - .11, z + .28), .05, 10, (1, 1.1, .7)); b.ball(w, (x, y - .09, z + .1), .07, 10, (1, .5, 1.2)); [b.poly(w, [(x + s * .08, y + .05, z + .16), (x + s * .27, y + .07, z + .33), (x + s * .24, y + .06, z + .14)][::s]) for s in (-1, 1)]; [b.ball(plain("#17181a", .2), (x + s * .04, y - .1, z + .335), .012, 8) for s in (-1, 1)]; [b.poly(w, [(x - .02, y + .02 + k * .03, z + .38 - k * .05), (x + .02, y + .02 + k * .03, z + .38 - k * .05), (x, y + .03 + k * .03, z + .44 - k * .05)]) for k in range(4)]; [b.tube(w, (x + s * .05, y, z + .36), (x + s * .07, y + .02, z + .43), .012, .003, 6) for s in (-1, 1)]


def chess(b, x, y, z): [b.box(plain("#2a2422" if (i + j) % 2 else "#efe4cc", .4), x - .16 + i * .04, x - .12 + i * .04, y - .16 + j * .04, y - .12 + j * .04, z, z + .012) for i in range(8) for j in range(8)]; r = random.Random(2); [b.lathe(plain(c, .3), x - .14 + i * .04, y - .14 + j * .04, [(.013, z + .012), (.007, z + .03), (.01, z + .045 + h), (0, z + .055 + h)], 8) for i, j, h, c in ((r.randrange(8), r.randrange(8), r.uniform(0, .02), r.choice(["#17181a", "#f4efe2"])) for _ in range(16))]


@room("up3", light=.75)
def _():
    r = upstairs("#eee6d4"); b = r.b; door(r, 78, w=.6, frame=TRIM, leaf="#f4f1ea", glassy=False, panels=True, label="OUTSIDE", lw=.62, fp=.05); [door(r, q, w=.72, h=2.05, frame=TRIM, leaf=c, glassy=False, panels=True, label=n) for q, n, c in ((170, "OUR ROOM", "#dba8b8"), (308, "ALEX", "#92b0cf"), (438, "STELLA", "#dc9cba"), (572, "BATHROOM", "#cfe0e6"))]; stairwell(b, px(708, 2.2), False); ok = wood(OAK, .45); x = px(224, 1.2); armchair(b, x + .05, 1.55, "#7a5c8a", .8, cushions=((0, "#e0b04a"),)); m = metal("#b08a4a", .3); b.tube(m, (x + .55, 1.9, 0), (x + .55, 1.9, 1.5), .012, n=8); b.lathe(m, x + .55, 1.9, [(.13, 0), (.13, .02), (.02, .04)], 18); b.lathe(glow("#ffe2a0", 1.3), x + .55, 1.9, [(.18, 1.42), (.11, 1.7)], 22); light(b, "POINT", (x + .55, 1.8, 1.45), 13, "#ffd090", .1); shelf(b, px(352, B_), px(396, B_), 0, 1.5, 4, .28, "books", ok, seed=4); rug(b, .1, .45, 4.0, .9, "#8a5a7a", "#e9d2c0", "#5a3a52"); window(r, -3.72, .75, 1.0, 2.35, 2, 2, TRIM); b.box(ok, -4.05, -3.35, 2.45, 2.85, 0, .7); goods(b, -4.0, -3.4, 2.5, 2.8, .7, "books", 9); plant(b, px(505, 2.0), 2.45, 1.1, pot="clay", seed=6); picture(b, px(505, B_), 1.95, .5, .4, "#c9b48a", seed=2); pendant(b, 0, .6, 2.3, "globe"); r.close()


@room("basement", light=1.6, warm="#ffe6c8")
def _():
    r = Room("#a39ab0", boards("#8a6244", .13), plaster("#d9d2c4", .1), hw=4.6, h=2.6, wains=wood("#6b4630", .5, .12, 2), wh=1.0, base="#4a3226"); b = r.b; [b.box(wood("#5a4030", .6), a - .09, a + .09, -5, B_, 2.42, 2.6) for a in (-3.2, -1, 1.2, 3.4)]; door(r, 84, h=2.0, w=.85, frame="#4a3226", leaf="#f4f1ea", glassy=False, panels=True, label="UPSTAIRS"); sofa(b, px(128, 1.0) - .55, 1.2, 2.0, "#4a5a72", cushions=((-.5, "#e0b04a"), (.4, "#c9502a"))); b.box(plain("#17181c", .5), -4.55, -3.35, B_ - .05, B_, 1.35, 2.1); b.box(glow("#4a6ab0", 1.2), -4.5, -3.4, B_ - .055, B_ - .05, 1.4, 2.05); pool(b, px(300, 1.3), 1.55, 1.75, .95); b.box(plain("#f4f1e6", .8), px(300, B_) - .75, px(300, B_) + .75, B_ - .03, B_, 1.3, 2.15); b.box(plain("#17181a"), px(300, B_) - .8, px(300, B_) + .8, B_ - .06, B_, 2.15, 2.22); pendant(b, px(300, 1.3), 1.55, 1.75, "cone", "#1f6b4a", h=2.6, low=True); fridge(b, px(448, 2.6), .55, 1.25, c="#dfe6e8"); [b.box(plain(c, .4), px(448, 2.6) - .2 + k * .14, px(448, 2.6) - .09 + k * .14, 2.4, 2.6, 1.25, 1.42) for k, c in enumerate(("#c9302a", "#e0b03a", "#2f6fb0"))]
    x = px(528, 2.2); cb = paint("#2f4fb0", .3); b.box(cb, x - .33, x + .33, 2.1, 2.85, 0, .95); b.along_x(cb, [(2.0, .95), (2.25, 1.05), (2.4, 1.05), (2.5, 1.8), (2.3, 1.95), (2.85, 1.95), (2.85, .95)], x - .36, x + .36); b.poly(glow("#5ad0ff", 1.8), [(x - .28, 2.405, 1.1), (x + .28, 2.405, 1.1), (x + .28, 2.49, 1.72), (x - .28, 2.49, 1.72)]); [b.box(glow(c, 3), x - .2 + k * .11, x - .15 + k * .11, 2.42, 2.43, 1.25 + (k % 3) * .12, 1.3 + (k % 3) * .12) for k, c in enumerate(("#ff5a5a", "#ffd23e", "#5aff8a", "#ff8aff"))]; b.box(glow("#ffd23e", 2), x - .33, x + .33, 2.29, 2.3, 1.8, 1.94); text(b, "ARCADE", x, 2.28, 1.87, .1, plain("#2a1a5a"), "tall", .5, .002); [b.ball(plain(c, .2), (x + d, 2.08, 1.03), .025, 8) for d, c in ((.05, "#ff3a3a"), (.13, "#ffd23e"), (.21, "#3aff7a"))]; b.tube(metal("#c9ccd0", .2), (x - .15, 2.12, 1.0), (x - .15, 2.12, 1.1), .008, n=6); b.ball(plain("#c9202a", .2), (x - .15, 2.12, 1.12), .03, 10)
    x = px(660, 1.4); table(b, x, 1.6, .42, .72, wood("#8a5f3c", .4)); [b.box(plain(c, .5), x - .22 + d, x + .1 + d, 1.45 + e, 1.68 + e, .72 + h, .76 + h) for d, e, h, c in ((0, 0, 0, "#c9302a"), (.02, .02, .042, "#2f6fb0"), (-.01, .01, .084, "#3f8a4a"))]; chair(b, x - .62, 1.6, 1); shelf(b, px(622, B_), px(708, B_), 1.25, 2.05, 2, .28, "boxes", wood("#5a4030"), seed=7); stairwell(b, px(736, 2.2) + .1); poster(b, px(585, B_) + .02, 1.8, .4, .58, ["MOVIE", "NIGHT"], "#c9502a", "#fff2d8", art="#ffd98a"); bag = fabric("#c94a5a"); b.ball(bag, (px(590, .9), 1.1, .2), .3, 16, (1, 1, .68)); fairy(b, [(-4.4, 2.38), (-2.2, 2.4), (0, 2.38), (2.2, 2.4), (4.4, 2.38)], 13, y=1.7, sag=.1); rug(b, -2.9, .35, 2.4, 1.0, "#4a5a72", "#d9c08a", "#2a3444"); r.close()


def bed(b, x, y, w, quilt, frame=OAK, head=True, pill=("#ffffff",), pat=None):
    """a made bed seen from its side, headboard at the left"""
    ok = wood(frame, .45); L = 1.95; b.box(ok, x - L / 2, x + L / 2, y - w / 2, y + w / 2, .18, .34); [b.box(ok, x + s * (L / 2 - .04) - .04, x + s * (L / 2 - .04) + .04, y + t * (w / 2 - .04) - .04, y + t * (w / 2 - .04) + .04, 0, .3) for s in (-1, 1) for t in (-1, 1)]; b.box(fabric("#f4efe6"), x - L / 2 + .03, x + L / 2 - .03, y - w / 2 + .02, y + w / 2 - .02, .34, .54); q = fabric(quilt); b.box(q, x - L / 2 + .52, x + L / 2 - .0, y - w / 2 - .02, y + w / 2 + .02, .24, .585); b.box(fabric(K.shade(quilt, 1.25)), x - L / 2 + .42, x - L / 2 + .6, y - w / 2 - .025, y + w / 2 + .025, .3, .6)
    if head: b.box(ok, x - L / 2 - .06, x - L / 2, y - w / 2 - .03, y + w / 2 + .03, 0, 1.05); b.box(ok, x + L / 2, x + L / 2 + .05, y - w / 2 - .03, y + w / 2 + .03, 0, .66)
    for i, c in enumerate(pill): cushion(b, x - L / 2 + .25 + i * .06, y - .16 + i * .32, .7, c, .4)
    if pat: r = random.Random(1); [b.box(fabric(r.choice(pat)), x - .4 + i * .23, x - .2 + i * .23, y - w / 2 - .028, y - w / 2 - .02, .27 + j * .15, .4 + j * .15) for i in range(6) for j in range(2)]


@room("emy", light=.78)
def _():
    r = upstairs("#d3ebe6"); b = r.b; door(r, 84, w=.82, frame=TRIM, leaf="#7fc4bc", glassy=False, panels=True); window(r, -3.6, 1.0, .95, 2.35, 2, 2, TRIM, "#e8a33a"); w = wood("#b98a56", .5); x = px(250, 1.6); [b.tube(w, (x + s * .42, 1.65, 0), (x + s * .06, 1.85, 1.9), .02, n=8) for s in (-1, 1)]; b.tube(w, (x, 2.35, 0), (x, 1.88, 1.85), .02, n=8); b.box(w, x - .4, x + .4, 1.66, 1.74, .72, .76); b.box(plain("#fbf7ec", .8), x - .36, x + .36, 1.72, 1.75, .77, 1.42); [b.box(plain(c, .8), x - .33, x + .33, 1.715, 1.72, .8 + k * .1, .9 + k * .1) for k, c in enumerate(("#5a9a4a", "#7ab85a", "#e8a86a", "#f0c07a", "#f3d9a0"))]; b.ball(plain("#ffd23e", .7), (x + .12, 1.715, 1.22), .07, 14, (1, .05, 1))
    x = px(352, 1.8); b.box(w, x - .32, x + .32, 1.9, 2.25, 0, .55); [b.lathe(clear(), x - .2 + k * .2, 2.05, [(.05, .55), (.055, .7)], 14) for k in range(3)]; rr = random.Random(2); [b.tube(wood("#c9a06a", .5), (x - .2 + (k % 3) * .2, 2.05, .57), (x - .2 + (k % 3) * .2 + rr.uniform(-.06, .06), 2.05, .9 + rr.uniform(-.05, .08)), .006, n=5) or b.ball(plain(rr.choice(["#c9302a", "#2f6fb0", "#e0b03a", "#3f8a5a", "#7a3f9a"]), .4), (x - .2 + (k % 3) * .2 + rr.uniform(-.05, .05), 2.05, .92 + rr.uniform(-.02, .05)), .016, 6) for k in range(12)]; bed(b, px(508, 1.6), 2.0, 1.0, "#4aa89a", pill=("#ffffff", "#e8a33a"), pat=["#e8a33a", "#d9607a", "#f3e6c8", "#3f7ab0"]); y = B_ - .02
    for k, c in enumerate(("#d9503a", "#e8a33a", "#f0d04a", "#5aa85a", "#4a8ac0", "#7a5ab0")): o = K.arch_top(px(508, B_) - .85 + k * .08, px(508, B_) + .85 - k * .08, 1.45, .95 - k * .08, 30); i_ = K.arch_top(px(508, B_) - .85 + (k + 1) * .08, px(508, B_) + .85 - (k + 1) * .08, 1.45, .95 - (k + 1) * .08, 30); [b.poly(plain(c, .8), [K.top_y(o[q], y), K.top_y(o[q + 1], y), K.top_y(i_[q + 1], y), K.top_y(i_[q], y)]) for q in range(29)]
    [picture(b, px(q, B_), z, .36, .44, c, seed=i, frame="#f4f1ea") for i, (q, z, c) in enumerate(((205, 2.2, "#e8c890"), (300, 2.25, "#a0cbe0"), (345, 2.0, "#e8a0b0"), (668, 2.2, "#c9d6a0"), (712, 1.9, "#e0b0d0"), (668, 1.65, "#f0d080")))]; shelf(b, px(690, B_), 3.7, 0, 1.2, 3, .3, ["books", "boxes", "folded"], w, seed=5); rug(b, .1, .7, 2.6, 1.3, "#4aa89a", "#f6ecd8", "#2f7a70", True); plant(b, 4.0, 2.3, 1.2, seed=5); pendant(b, 0, .6, 2.3, "globe"); r.close()


@room("vilda", light=.76)
def _():
    r = upstairs("#e3d6ee"); b = r.b; door(r, 84, w=.82, frame=TRIM, leaf="#b09ad4", glassy=False, panels=True); bed(b, px(205, 1.7) - .1, 2.15, .95, "#8a6ac0", pill=("#ffffff", "#e0b04a")); x = px(322, 1.4); m = metal("#2a2c2e", .4); [b.tube(m, (x + s * .15, 1.55, 0), (x, 1.75, .55), .012, n=6) for s in (-1, 1)]; b.tube(m, (x, 2.0, 0), (x, 1.75, .6), .012, n=6); guitar(b, x, 1.62, .28); keyboard(b, px(520, 1.6), 1.8); b.box(wood("#5a3a26"), px(520, 1.6) - .3, px(520, 1.6) + .3, 1.15, 1.42, .44, .5); [b.tube(m, (px(520, 1.6) + s * .25, 1.28 + t * .1, .44), (px(520, 1.6) + s * .25, 1.28 + t * .1, 0), .014, n=6) for s in (-1, 1) for t in (-1, 1)]; window(r, px(652, B_), 1.1, .95, 2.35, 2, 2, TRIM, "#8a6ac0"); [record_sleeve(b, px(q, B_), z, i) for i, (q, z) in enumerate(((405, 2.3), (450, 2.3), (495, 2.3), (540, 2.3), (428, 1.9), (472, 1.9), (517, 1.9)))]; poster(b, px(300, B_), 2.1, .62, .86, ["VILDA", "LIVE"], "#5a3a8a", "#ffe6b0", art="#e0b04a"); b.box(plain("#1c1d20"), 3.0, 3.5, 2.2, 2.6, 0, .75); b.tube(plain("#3a3b40"), (3.25, 2.19, .32), (3.25, 2.2, .32), .17, n=22); shelf(b, 3.65, 4.25, 0, 1.6, 4, .3, ["records", "books"], wood(OAK), seed=5); mic = [b.tube(m, (2.35 + .0, 1.0, 0), (2.35, 1.0, 1.4), .011, n=6), b.ball(metal("#8a8e92"), (2.35, .97, 1.44), .035, 10), b.lathe(m, 2.35, 1.0, [(.14, 0), (.14, .02), (.02, .04)], 18)]; rug(b, .1, .7, 3.0, 1.2, "#6a4aa0", "#e9d6b0", "#3f2a6a"); fairy(b, [(-4.2, 2.75), (-1.4, 2.8), (1.4, 2.75), (4.2, 2.8)], 14); plant(b, -3.85, 2.3, 1.1, seed=8); pendant(b, 0, .6, 2.3, "globe"); r.close()


def guitar(b, x, y, z):
    w = wood("#c9863a", .25); d = plain("#2a1a12", .4)
    for cz, rr in ((z + .2, .2), (z + .5, .155)): b.tube(w, (x, y, cz), (x, y + .1, cz), rr, n=30)
    b.box(w, x - .12, x + .12, y, y + .1, z + .26, z + .46); b.tube(d, (x, y - .004, z + .42), (x, y, z + .42), .058, n=24); b.box(d, x - .07, x + .07, y - .012, y, z + .13, z + .16); b.box(wood("#4a2c1c", .4), x - .026, x + .026, y - .012, y + .02, z + .42, z + 1.05); b.box(wood("#6b4028", .4), x - .04, x + .04, y - .005, y + .02, z + 1.05, z + 1.2); [b.tube(metal("#e6e8ea", .2), (x - .015 + k * .006, y - .016, z + .15), (x - .015 + k * .006, y - .016, z + 1.08), .0012, n=3) for k in range(6)]


def keyboard(b, x, y): m = metal("#2a2c2e", .4); b.box(plain("#1d1f23", .35), x - .62, x + .62, y - .14, y + .16, .74, .82); b.box(plain("#f7f4ea", .25), x - .58, x + .58, y - .135, y + .02, .82, .835); [b.box(plain("#111214", .3), x - .58 + (i + .7) * 1.16 / 36, x - .58 + (i + 1.25) * 1.16 / 36, y - .07, y + .02, .835, .85) for i in range(36) if i % 7 not in (2, 6)]; [b.tube(m, (x - s * .42, y, 0), (x + s * .42, y, .74), .016, n=8) for s in (-1, 1)]; b.box(plain("#f4efe0", .8), x - .2, x + .2, y + .13, y + .15, .85, 1.12)


@room("athena", light=.78)
def _():
    r = upstairs("#d5e3f1"); b = r.b; ok = wood("#8a5f3c", .5); door(r, 84, w=.82, frame=TRIM, leaf="#8ab0d8", glassy=False, panels=True); shelf(b, px(146, B_), px(258, B_), 0, 2.35, 6, .32, "books", ok, back=wood("#6b4630"), seed=3); shelf(b, -4.25, -3.2, 0, 2.35, 6, .32, "books", ok, back=wood("#6b4630"), seed=9); window(r, px(352, B_), 1.15, .95, 2.35, 2, 2, TRIM, "#4a7ab0"); b.box(ok, px(352, B_) - .62, px(352, B_) + .62, 2.35, 2.88, 0, .45); b.box(fabric("#4a7ab0"), px(352, B_) - .6, px(352, B_) + .6, 2.37, 2.86, .45, .53); [cushion(b, px(352, B_) + d, 2.72, .7, c) for d, c in ((-.38, "#e0b04a"), (.38, "#f3e6d0"))]; ball(b, px(330, .6), .75, .14); [b.box(plain("#2a4a7a", .5), px(330, .6) + s * .45 - .06, px(330, .6) + s * .45 + .06, .95, 1.22, 0, .1) for s in (-1, 1)]; bed(b, px(600, 1.7) + .1, 2.1, 1.0, "#3f6fa8", pill=("#ffffff", "#e0b04a")); b.poly(plain("#f4f1e6", .8), [(px(560, B_), B_ - .02, 1.75), (px(690, B_), B_ - .02, 1.95), (px(690, B_) - .12, B_ - .02, 2.1), (px(690, B_), B_ - .02, 2.25), (px(560, B_), B_ - .02, 2.35)]); text(b, "READ MORE BOOKS", px(622, B_) - .05, B_ - .03, 2.05, .13, plain("#2f5a8a"), "serif", .9, .001); table(b, px(470, 1.7), 1.95, w=.95, d=.5, top=ok); globe(b, px(470, 1.7) + .3, 1.95, .74); goods(b, px(470, 1.7) - .4, px(470, 1.7) + .05, 1.8, 2.1, .74, "books", 12); chair(b, px(470, 1.7) - .1, 1.4, 2, "#8a5f3c"); shelf(b, 3.55, 4.25, 0, 1.7, 4, .3, "books", ok, seed=17); rug(b, .1, .5, 3.0, 1.2, "#3f6fa8", "#f3e6c8", "#24446a"); picture(b, px(470, B_) + .02, 2.2, .5, .4, "#c9b48a", seed=5); pendant(b, 0, .6, 2.3, "globe"); r.close()


def ball(b, x, y, r): b.ball(plain("#f6f3ea", .35), (x, y, r), r, 20); g = (1 + 5 ** .5) / 2; pts = [np.array(p, float) for p in ((0, 1, g), (0, -1, g), (0, 1, -g), (0, -1, -g), (1, g, 0), (-1, g, 0), (1, -g, 0), (-1, -g, 0), (g, 0, 1), (g, 0, -1), (-g, 0, 1), (-g, 0, -1))]; k = plain("#1c1d20", .35); [b.tube(k, tuple(np.array((x, y, r)) + p / np.linalg.norm(p) * r * .955), tuple(np.array((x, y, r)) + p / np.linalg.norm(p) * r * 1.004), r * .3, r * .27, 5) for p in pts]


def bathroom(r, accent):
    b = r.b; ch = metal("#d9dde0", .1); return b, ch, paint("#fbfaf6", .15), fabric(accent)


def shower(b, x, ch, w=1.0):
    t = subway("#e9f1f0", .15, .15); b.box(paint("#f4f4f0", .3), x - w / 2, x + w / 2, 2.0, 2.88, 0, .08); b.box(t, x - w / 2, x + w / 2, 2.87, 2.89, .08, 2.4); b.tube(ch, (x, 2.86, .95), (x, 2.86, 2.1), .012, n=8); b.tube(ch, (x, 2.86, 2.1), (x, 2.55, 2.15), .012, n=8); b.lathe(ch, x, 2.52, [(.0, 2.15), (.12, 2.13), (.12, 2.11)], 24); b.lathe(ch, x, 2.84, [(.0, 1.05), (.05, 1.05), (.05, 1.12)], 14); g = glass("#dfeeee", .1); b.poly(g, [(x - w / 2, 2.0, .08), (x + w / 2, 2.0, .08), (x + w / 2, 2.0, 2.15), (x - w / 2, 2.0, 2.15)]); [b.box(ch, a - .012, a + .012, 1.99, 2.01, .08, 2.17) for a in (x - w / 2, x + .02, x + w / 2)]; b.box(ch, x - w / 2, x + w / 2, 1.99, 2.01, 2.15, 2.18); b.box(ch, x + .08, x + .11, 1.94, 1.98, 1.0, 1.35)


def vanity(b, x, ch, w=1.1, c="#8aa8a0", y0=2.35): b.box(paint(c, .4), x - w / 2, x + w / 2, y0, 2.88, .1, .8); [b.box(paint(K.shade(c, 1.06), .4), x + s * w / 4 - w / 4 + .03, x + s * w / 4 + w / 4 - .03, y0 - .015, y0, .16, .74) for s in (-1, 1)]; b.box(stone("#f1eee6", (9, 9), .08, .001, .2), x - w / 2 - .03, x + w / 2 + .03, y0 - .04, 2.89, .8, .85); b.lathe(paint("#ffffff", .08), x, y0 + .28, [(.0, .855), (.12, .855), (.21, .95), (.2, .96), (.11, .88)], 28); b.tube(ch, (x, 2.8, .85), (x, 2.8, 1.1), .014, n=8); b.tube(ch, (x, 2.8, 1.1), (x, 2.66, 1.08), .012, n=8); mirror(b, x, 1.65, w * .8, .85, "#c9ccd0"); [sconce(b, x + s * (w * .4 + .16), 1.75, c="#c9ccd0") for s in (-1, 1)]; b.lathe(plain("#4a9a8a", .2), x + w * .34, y0 + .25, [(0, .85), (.035, .85), (.035, .97), (.01, 1.0), (.01, 1.04), (0, 1.04)], 14)


def toilet(b, x, y=2.4): w = paint("#fbfaf6", .08); b.box(w, x - .2, x + .2, y + .25, y + .45, .4, .8); b.box(w, x - .22, x + .22, y + .24, y + .46, .8, .84); b.lathe(w, x, y, [(.0, 0), (.13, 0), (.12, .2), (.2, .38), (.2, .42), (.15, .42)], 26); b.lathe(w, x, y, [(.0, .44), (.2, .44), (.2, .42)], 26)


@room("bath2", light=.5, warm="#fff6ea")
def _():
    r = upstairs("#e2eef0", tiles("#f1f1ec", "#9fb8c0", .22), wains=subway(), wh=1.2); b, ch, wt, ac = bathroom(r, "#c94a5a"); door(r, 84, w=.82, frame=TRIM, leaf="#cfe0e6", glassy=False, panels=True); shower(b, px(196, 2.4), ch, .95); n = 40; x, y = px(425, 1.7), 1.95; ang = np.linspace(0, 2 * math.pi, n, endpoint=False)
    for (ra, rb, za), (rc, rd_, zb) in zip([(.6, .3, .12), (.78, .38, .3), (.86, .42, .56), (.88, .44, .6), (.8, .37, .59), (.7, .32, .3)], [(.78, .38, .3), (.86, .42, .56), (.88, .44, .6), (.8, .37, .59), (.7, .32, .3), (.6, .28, .2)]): [b.poly(wt, [(x + ra * math.cos(a), y + rb * math.sin(a), za), (x + ra * math.cos(c), y + rb * math.sin(c), za), (x + rc * math.cos(c), y + rd_ * math.sin(c), zb), (x + rc * math.cos(a), y + rd_ * math.sin(a), zb)], True) for a, c in zip(ang, np.roll(ang, -1))]
    b.poly(plain("#9fd0e0", .05, .8), [(x + .77 * math.cos(a), y + .355 * math.sin(a), .5) for a in ang]); rr = random.Random(3); [b.ball(plain("#ffffff", .3), (x + .7 * math.cos(t) * q, y + .31 * math.sin(t) * q, .52 + rr.uniform(0, .05)), rr.uniform(.03, .07), 8) for t, q in ((rr.uniform(0, 6.28), rr.random() ** .5) for _ in range(90))]; [b.ball(metal("#c9a24e", .25), (x + a * .6, y + c * .26, .06), .07, 10) for a in (-1, 1) for c in (-1, 1)]; b.tube(ch, (x + .55, 2.5, 0), (x + .55, 2.5, .85), .016, n=8); b.tube(ch, (x + .55, 2.5, .85), (x + .55, 2.25, .85), .016, n=8); d = plain("#ffd23e", .3); b.ball(d, (x - .35, y - .1, .58), .055, 12, (1.3, 1, .9)); b.ball(d, (x - .29, y - .1, .65), .035, 10); b.ball(plain("#e8702a", .3), (x - .25, y - .1, .645), .014, 6, (1.6, 1, .6)); window(r, px(425, B_), .9, 1.4, 2.35, 2, 1, TRIM); vanity(b, px(610, B_), ch); toilet(b, px(735, 2.4) + .1); [b.box(fabric(c), 3.7, 4.05, B_ - .06, B_ - .02, z, z + .5) for z, c in ((1.45, "#c94a5a"), (.85, "#4a9ac0"))]; b.tube(ch, (3.65, B_ - .05, 1.96), (4.1, B_ - .05, 1.96), .01, n=6); rug(b, px(425, 1.0), 1.1, 1.3, .6, "#c94a5a", "#f6ecd8", "#a8384a"); plant(b, -3.8, 2.4, 1.1, seed=3); pendant(b, 0, .6, 2.3, "globe"); r.close()


@room("bath3", light=.5, warm="#fff6ea")
def _():
    r = upstairs("#dfe9e0", tiles("#e9e6dc", None, .3), wains=subway(), wh=1.2); b, ch, wt, ac = bathroom(r, "#4a7a5f"); door(r, 84, w=.82, frame=TRIM, leaf="#cfe0e6", glassy=False, panels=True); shower(b, px(204, 2.4), ch, 1.0); b.tube(ch, (px(204, 2.4) - .35, 2.8, 1.3), (px(204, 2.4) - .35, 2.8, 1.6), .008, n=6); vanity(b, px(392, B_), ch, 1.5, "#4a7a5f"); toilet(b, px(560, 2.4)); window(r, px(628, B_), .85, 1.35, 2.35, 2, 1, TRIM); x = px(716, 1.8); stool(b, x, 1.95, .5, wood("#b98a56", .4), "#8a6a48"); [b.box(fabric(c), x - .2, x + .2, 1.78, 2.1, .52 + k * .07, .58 + k * .07) for k, c in enumerate(("#c94a5a", "#e0b04a", "#f4f0e6", "#4a9a8a"))]; picture(b, px(728, B_) + .05, 1.95, .5, .62, "#cfe0c8", art=lambda a, e, g, k, y: [b.poly(plain("#4a7a5f", .7), [((a + e) / 2 + s * .02, y, g + .05 + q * .1), ((a + e) / 2 + s * .15, y, g + .13 + q * .1), ((a + e) / 2 + s * .03, y, g + .12 + q * .1)][::s]) for s in (-1, 1) for q in range(4)], frame="#9fc8b4"); [b.box(fabric(c), 3.65, 4.0, B_ - .06, B_ - .02, z, z + .5) for z, c in ((1.45, "#c94a5a"), (.85, "#4a9ac0"))]; b.tube(ch, (3.6, B_ - .05, 1.96), (4.05, B_ - .05, 1.96), .01, n=6); rug(b, px(204, 1.2), 1.35, 1.1, .55, "#8ab0c4", "#ffffff", "#6a93a8"); rug(b, px(392, 1.2), 1.4, 1.4, .6, "#4a7a5f", "#f3ecd8", "#2f5a44"); plant(b, -3.8, 2.4, 1.2, seed=6); hanging_plant(b, px(628, B_), 2.5, 2.35); pendant(b, 0, .6, 2.3, "globe"); r.close()


@room("laundry", light=.58, warm="#fff4e4")
def _():
    r = upstairs("#efe6d2", tiles("#e6e2d6", "#b9c4c4", .3)); b = r.b; door(r, 84, w=.82, frame=TRIM, leaf="#e4d6bc", glassy=False, panels=True); wt = paint("#f6f6f2", .2); x = px(160, 2.4)
    for z, c in ((0, "#6a8a9a"), (.92, "#8a7a6a")): b.box(wt, x - .35, x + .35, 2.25, 2.88, z + .02, z + .9); b.tube(metal("#c9ccd0", .2), (x, 2.2, z + .42), (x, 2.25, z + .42), .24, n=32); b.tube(plain(c, .08, .8), (x, 2.19, z + .42), (x, 2.2, z + .42), .19, n=32); [b.ball(fabric(q), (x + d, 2.185, z + .36 + e), .06, 8, (1, .1, 1)) for d, e, q in ((-.07, 0, "#c94a5a"), (.06, .02, "#e0b04a"), (0, .08, "#4a8ac0"))]; b.box(plain("#2a2c2e", .3), x - .3, x + .02, 2.24, 2.25, z + .76, z + .85); b.tube(metal("#c9ccd0", .2), (x + .2, 2.22, z + .8), (x + .2, 2.25, z + .8), .045, n=18)
    window(r, px(270, B_), .85, .95, 2.35, 2, 2, TRIM); ok = wood("#b98a56", .45); x = px(412, 1.7); counter(b, x - .85, x + .85, 1.8, .7, .9, paint("#dfe6da", .45), ok, panel=.55); rr = random.Random(3); [[b.box(fabric(rr.choice(["#7fb8cc", "#e0b04a", "#f4f0e6", "#c94a5a", "#6aa88a"])), x - .75 + k * .4, x - .43 + k * .4, 1.95, 2.3, .9 + j * .055, .95 + j * .055) for j in range(rr.randrange(3, 7))] for k in range(4)]; b.box(ok, x - .95, x + .95, B_ - .28, B_, 1.75, 1.78); goods(b, x - .9, x + .9, B_ - .26, B_ - .03, 1.78, "jars", 5); b.lathe(wood("#b98a56", .8), px(535, 1.5), 1.75, [(0, 0), (.22, 0), (.29, .5), (.27, .5)], 24); [b.ball(fabric(c), (px(535, 1.5) + d, 1.75, .5), .12, 10) for d, c in ((-.1, "#f4f0e6"), (.08, "#4a8ac0"), (0, "#c94a5a"))]
    m = metal("#d9dde0", .2); x = px(622, 1.5); [b.tube(m, (x + s * .5, 1.45, 0), (x - s * .5 * .2, 1.75, 1.25), .013, n=6) or b.tube(m, (x + s * .5, 2.05, 0), (x - s * .5 * .2, 1.75, 1.25), .013, n=6) for s in (-1, 1)]; [b.tube(m, (x - .55, 1.55 + k * .1, 1.2), (x + .55, 1.55 + k * .1, 1.2), .008, n=5) for k in range(5)]; [drape(b, fabric(c), x + d - .13, x + d + .13, 1.55 + k * .1, z, 1.21, 4, .02) for d, c, k, z in ((-.38, "#7fb8cc", 0, .7), (-.08, "#f4f0e6", 0, .8), (.24, "#c94a5a", 0, .72), (.42, "#e0b04a", 1, .85))]; [b.box(fabric(c), x + d, x + d + .07, 1.52, 1.54, 1.0, 1.2) for d, c in ((.46, "#3f6a4a"),)]; b.tube(wood("#b98a56"), (3.8, 2.8, 0), (3.95, 2.85, 1.5), .015, n=6); b.lathe(plain("#d9b04a", .9), 3.8, 2.78, [(.14, 0), (.05, .25)], 14); shelf(b, -4.2, -3.25, 0, 2.0, 4, .32, "folded", ok, seed=4); rug(b, .1, .6, 2.6, .8, "#c9b48a", "#f4ecd8", "#8a7a5a"); pendant(b, 0, .6, 2.3, "dome", "#6a8a7a"); r.close()


@room("bedroom", light=.7)
def _():
    r = upstairs("#eedfe0"); b = r.b; ok = wood(OAK, .42); door(r, 84, w=.82, frame=TRIM, leaf="#dba8b8", glassy=False, panels=True); bed(b, px(240, 1.7), 2.05, 1.5, "#b06a84", pill=("#ffffff", "#f3dfe0")); window(r, px(388, B_), 1.35, .9, 2.4, 2, 3, TRIM, "#b06a84"); x = px(560, 2.4) + .3; b.box(ok, x - .65, x + .65, 2.4, 2.88, .1, .95); [b.box(wood("#9a6a40", .4), x + s * .32 - .28, x + s * .32 + .28, 2.385, 2.4, .16 + k * .27, .4 + k * .27) or b.ball(metal("#c9a24e", .25), (x + s * .32, 2.37, .28 + k * .27), .02, 8) for s in (-1, 1) for k in range(3)]; mirror(b, x, 1.55, .8, .9, "#b08a4a"); goods(b, x - .55, x + .1, 2.5, 2.8, .95, "mix", 4, .18); m = metal("#b08a4a", .3); b.lathe(m, x + .45, 2.62, [(.08, .95), (.02, .98), (.02, 1.2)], 14); b.lathe(glow("#ffe2a0", 1.3), x + .45, 2.62, [(.14, 1.18), (.08, 1.4)], 20); light(b, "POINT", (x + .45, 2.5, 1.2), 11, "#ffd090", .08); [picture(b, px(q, B_), 2.1, .36, .42, c, seed=i) for i, (q, c) in enumerate(((472, "#e0b0a0"), (512, "#a0b8c8")))]; wardrobe(b, 3.65, 2.5, ok); armchair(b, 3.5, 1.2, "#8a6a8a"); rug(b, .1, .65, 3.6, 1.2, "#b06a84", "#f3e2d0", "#7a3f58"); plant(b, -3.85, 2.3, 1.3, seed=9); picture(b, px(212, B_), 2.25, .8, .5, "#c9b08a", seed=8); pendant(b, 0, .6, 2.3, "globe"); r.close()


def wardrobe(b, x, y, m): b.box(m, x - .55, x + .55, y - .2, 2.88, 0, 2.15); [b.box(wood("#9a6a40", .4), x + s * .27 - .24, x + s * .27 + .24, y - .22, y - .2, .1, 2.05) for s in (-1, 1)]; [b.ball(metal("#c9a24e", .25), (x + s * .05, y - .24, 1.05), .022, 8) for s in (-1, 1)]; b.box(m, x - .6, x + .6, y - .25, 2.89, 2.15, 2.23)


def office(accent, col, wall, extra):
    r = upstairs(wall); b = r.b; ok = wood("#a8794a", .4); door(r, 84, w=.82, frame=TRIM, leaf=accent, glassy=False, panels=True); x = px(212, 1.7); table(b, x, 1.95, w=1.5, d=.65, top=ok); officechair(b, x + .02, 1.3, col); extra(b, x); shelf(b, px(400, B_), px(520, B_), 0, 2.3, 6, .32, "books", ok, back=wood("#8a6a48"), seed=len(accent) + ord(accent[2])); window(r, px(628, B_), 1.25, .9, 2.4, 2, 2, TRIM); armchair(b, px(620, 1.4), 1.65, col, cushions=((0, "#f3e6d0"),)); table(b, px(620, 1.4) + .68, 1.5, .22, .5, stuff=[(cup, 0, 0)]); rug(b, .2, .6, 3.4, 1.2, col, "#f0e2c8", K.shade(col, .6)); shelf(b, 3.3, 4.2, .9, 1.9, 2, .28, "books", ok, seed=22); plant(b, 3.9, 2.2, .8, seed=12); plant(b, -3.8, 2.3, 1.4, seed=2); pendant(b, 0, .6, 2.3, "globe"); r.close()


def officechair(b, x, y, c): f = fabric(c); m = metal("#2a2c2e", .4); b.box(f, x - .24, x + .24, y - .22, y + .24, .44, .54); b.box(f, x - .22, x + .22, y - .28, y - .2, .6, 1.1); b.tube(m, (x, y, .1), (x, y, .44), .03, n=10); [b.tube(m, (x, y, .12), (x + .28 * math.cos(a), y + .28 * math.sin(a), .05), .018, n=6) for a in np.arange(0, 6.2, 1.257)]; b.tube(m, (x, y - .22, .5), (x, y - .25, .7), .02, n=6)


@room("alex", light=.75)
def _():
    def desk_(b, x): [monitor(b, x + d, 2.05, .74, "#2f6fb0") for d in (-.05,)]; cup(b, x + .45, 1.85, .74); goods(b, x - .68, x - .4, 1.9, 2.15, .74, "books", 3); b.box(plain("#ffe9a0", .8), x + .55, x + .66, 1.75, 1.86, .74, .745); board(b, px(300, B_), 2.0, .85, .7, "TO DO", ["1. coffee", "2. rescue the coffee", "3. more coffee"], "white", tc="#2f6fb0"); picture(b, px(198, B_), 2.05, .7, .5, "#8fb0c9", seed=4)
    office("#92b0cf", "#4a6a8a", "#e3e6dc", desk_)


@room("stella", light=.75)
def _():
    def desk_(b, x): b.box(metal("#c9ccd0", .25), x - .2, x + .2, 1.78, 2.05, .74, .755); b.along_x(metal("#c9ccd0", .25), [(2.05, .755), (2.14, 1.0), (2.15, 1.0), (2.06, .75)], x - .2, x + .2); b.poly(glow("#f3c9d6", 1.4), [(x - .185, 2.046, .77), (x + .185, 2.046, .77), (x + .185, 2.132, .985), (x - .185, 2.132, .985)]); cup(b, x + .42, 1.85, .74, "#dc9cba"); goods(b, x - .68, x - .32, 1.9, 2.15, .74, "books", 8); b.lathe(plain("#e9dfe2", .3), x + .6, 2.05, [(0, .74), (.05, .74), (.06, .9), (.045, .92)], 16); [b.ball(plain(c, .6), (x + .6 + d, 2.05 + e, 1.08 + h), .045, 8) for d, e, h, c in ((-.07, 0, 0, "#d9607a"), (.05, .02, .04, "#e8a0b8"), (0, -.03, .09, "#f0c0d0"))]; [b.tube(K.leaf("#4a8a4a"), (x + .6, 2.05, .9), (x + .6 + d, 2.05, 1.06), .005, n=4) for d in (-.06, 0, .05)]; board(b, px(300, B_), 2.0, .85, .7, "UPTOWN IDEAS", ["#45  #46  #47"], "pink"); picture(b, px(198, B_), 2.05, .7, .5, "#e0b0c0", seed=6)
    office("#dc9cba", "#b06a8a", "#efe4e2", desk_)


# ================================================================ the ION, and the backyard
@room("ion", light=.62, warm="#f4f6ff", amb=.7)
def _():
    b = Batch(); wt = plain("#eef0f1", .35); gy = plain("#c9cdd1", .4); dk = plain("#3a3f45", .6); yl = paint("#f0b51c", .3); hw, h, y = 6.2, 2.45, 1.55; ws = [(-4.75, -3.35), (-2.85, -1.35), (.0 - .72, .72), (1.35, 2.85), (3.35, 4.75)]; holes = [(a, c, .95, 2.02) for a, c in ws]
    K.wall(b, wt, -hw, hw, 0, h, holes, y=y, reveal=.1, rev=plain("#2a2e33", .4)); b.poly(K.cached("tramfloor", lambda n: (lambda s: s.out(s.pbr(s.ramp(s.noise(60, 3, .7), [(.4, "#4a4f55"), (.6, "#5d636a")]), .5), snow=False))(K.Nodes(n))), [(-hw, -5.5, 0), (hw, -5.5, 0), (hw, y, 0), (-hw, y, 0)]); b.poly(wt, [(-hw, y, h), (hw, y, h), (hw, -5.5, h), (-hw, -5.5, h)]); b.along_x(wt, [(y, 2.1), (y - .28, 2.32), (y - .28, h), (y, h)], -hw, hw)
    for yy in (.55, -.35): b.box(glow("#fbfcff", 3.2), -hw, hw, yy - .07, yy + .07, h - .02, h - .008); light(b, "AREA", (0, yy, h - .05), 70, "#f6f8ff", 5.0, (0, 0, 0))
    b.box(gy, -hw, hw, y - .02, y, 0, .5); b.box(plain("#1f5fa8", .4), -hw, hw, y - .285, y - .28, 2.36, 2.4)
    sf = K.cached("seatblue", lambda n: (lambda s: s.out(s.pbr(s.ramp(s.math("FRACT", s.math("DIVIDE", s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"]).outputs[0], .05)), [(.3, "#1c3fa0"), (.5, "#2a57c4"), (.7, "#16337f")]), .9, spec=.1), snow=False))(K.Nodes(n)))
    for x in (-4.45, -3.65, -2.1, -.45, .45, 2.1, 3.65, 4.45):       # high-backed blue seats with pale shells
        b.box(gy, x - .3, x + .3, y - .62, y - .02, .1, .42); b.box(sf, x - .28, x + .28, y - .66, y - .16, .42, .52); b.box(sf, x - .28, x + .28, y - .2, y - .1, .52, 1.18); b.box(wt, x - .31, x + .31, y - .1, y - .02, .4, 1.22); [b.tube(yl, (x + s * .33, y - .5, .55), (x + s * .33, y - .12, .72), .016, n=8) for s in (-1, 1)]
    for x in (-3.1, -1.1, 1.1, 3.1): b.tube(yl, (x, y - .75, 0), (x, y - .75, h), .021, n=14); b.lathe(plain("#5a6066", .5), x, y - .75, [(.05, h - .12), (.06, h)], 16)
    b.tube(yl, (-hw, .35, 2.2), (hw, .35, 2.2), .018, n=10); [b.tube(plain("#3a3f45"), (x, .35, 2.2), (x, .35, 1.98), .01, n=6) or [b.tube(plain("#3a3f45", .4), (x + .055 * math.cos(a), .35, 1.92 + .055 * math.sin(a)), (x + .055 * math.cos(a + .52), .35, 1.92 + .055 * math.sin(a + .52)), .01, n=6) for a in np.arange(0, 6.28, .52)] for x in (-3.9, -2.4, -.6, .6, 2.0, 3.8)]
    b.box(plain("#121418", .3), -1.0, 1.0, y - .33, y - .29, 2.14, 2.33); text(b, "NEXT STOP: EVERYWHERE", 0, y - .336, 2.235, .11, glow("#ffb04a", 3), "sans", 1.85, .001); [b.box(paint("#f7f8f8", .4), a, a + 1.3, y - .3, y - .29, 2.14, 2.32) for a in (-2.6, 1.3)]; [b.tube(plain("#1f5fa8"), (a + .1, y - .305, 2.23), (a + 1.2, y - .305, 2.23), .008, n=5) for a in (-2.6, 1.3)]; [b.ball(plain("#ffffff" if k != 3 else "#f0b51c", .3), (a + .12 + k * .15, y - .31, 2.23), .02, 8) for a in (-2.6, 1.3) for k in range(8)]
    b.flush()


def backyard():
    WH = paint("#f4f0e6", .45); b = Batch(); r = random.Random(5); wh = paint("#efeade", .55, .4); g = K.soil(); b.poly(g, [(-9, -5.6, 0), (9, -5.6, 0), (9, 16, 0), (-9, 16, 0)])
    # the back of the house: orange-red brick, steps and the porch lamp
    rb = brick("#b2532f", "#9c4627", "#a8694f", .23, .078, .25); K.wall(b, rb, -7, px(160, 2.4), 0, 4.6, [(px(100, 2.4) - .45, px(100, 2.4) + .45, .32, 2.45), (-5.4, -4.2, 1.2, 2.4)], y=2.4, reveal=.15); b.poly(rb, [(px(160, 2.4), 2.4, 0), (px(160, 2.4), 7, 0), (px(160, 2.4), 7, 4.6), (px(160, 2.4), 2.4, 4.6)]); K.sash(b, -5.4, -4.2, 1.2, 2.4, 2.52, WH, cols=2, rows=2, lit=True, sill=stone("#a99f90")); x = px(100, 2.4); q = Batch(0, 0, .32); K.door(q, x - .45, x + .45, 2.13, 2.52, WH, paint("#4a6a5a", .4), transom=0, glassy=True); q.flush(); K.room(b, x - .4, x + .4, .4, 2.4, 2.6, True); K.lintel(b, stone("#a99f90"), x - .45, x + .45, 2.45, y=2.4); st = plaster("#b9b4a8", .4); [b.box(st, x - .7, x + .7, 2.4 - .3 * (k + 1), 2.4, 0, .32 - .11 * k) for k in range(3)]; K.wall_lamp(b, x + .7, 1.9, 2.4); b.box(wood("#8a7a68", .7, .14, 0), px(160, 2.4) - 2.3, px(160, 2.4) + .05, 2.28, 2.42, 4.5, 4.75)
    # picket fence with the gate into the park
    fy = 4.4
    for a in np.arange(px(170, fy), 8, .17):
        if not px(515, fy) < a < px(572, fy): b.along_y(wh, [(a, 0), (a + .1, 0), (a + .1, 1.0), (a + .05, 1.09), (a, 1.0)], fy, fy + .025)
    [b.box(wh, p, q_, fy + .025, fy + .06, z, z + .08) for z in (.28, .78) for p, q_ in ((px(170, fy), px(515, fy)), (px(572, fy), 8))]; [b.box(wh, a - .06, a + .06, fy - .04, fy + .08, 0, 1.25) for a in (px(515, fy), px(572, fy))]; [b.along_y(wh, [(a, .1), (a + .09, .1), (a + .09, .95), (a + .045, 1.03), (a, .95)], fy + .45, fy + .47) for a in np.arange(px(520, fy), px(566, fy), .14)]; P_ = K.soil("#a8977a", "#c4b494", 2.2); b.poly(P_, [(px(500, 0), -1, .008), (px(585, 0), -1, .008), (px(566, 12), 12, .008), (px(520, 12), 12, .008)]); b.box(paint("#24583d", .4), px(543, fy) - .55, px(543, fy) + .55, fy - .02, fy + .02, 1.55, 1.85); [b.box(wh, px(543, fy) + d - .03, px(543, fy) + d + .03, fy - .02, fy + .02, 0, 1.9) for d in (-.6, .6)]; text(b, "WATERLOO PARK", px(543, fy), fy - .03, 1.7, .14, paint("#ffffff"), "sans", .95, .003)
    # kidney pool, swing, birdbath, clothesline
    n = 40; cx, cy = px(330, .4), .55; ang = np.linspace(0, 2 * math.pi, n, endpoint=False); f = lambda a, k: (cx + k * (1.05 + .18 * math.cos(2 * a)) * math.cos(a), cy + k * (.62 + .14 * math.cos(a)) * math.sin(a) + k * .16 * math.cos(2 * a)); b.poly(K.water("#3f9ab8") if not K.WINTER else P.snow(), [(*f(a, 1), .03) for a in ang]); [b.poly(stone("#d9d0bd", (.3, .3)), [(*f(a, 1), .05), (*f(c, 1), .05), (*f(c, 1.13), .05), (*f(a, 1.13), .05)]) for a, c in zip(ang, np.roll(ang, -1))]
    m = paint("#2f5fae", .4); sx_ = px(452, 1.6); [b.tube(m, (sx_ + s_ * .75, yy, 0), (sx_ + s_ * .62, 1.8, 2.05), .035, n=10) for s_ in (-1, 1) for yy in (1.25, 2.35)]; b.tube(m, (sx_ - .66, 1.8, 2.05), (sx_ + .66, 1.8, 2.05), .04, n=12); [b.tube(metal("#8a8f94", .4), (sx_ + d, 1.8, 2.03), (sx_ + d, 1.78, .5), .008, n=5) for d in (-.2, .2)]; b.box(paint("#c9402a", .4), sx_ - .24, sx_ + .24, 1.68, 1.88, .47, .5); x = px(562, 1.6); sn = stone("#a8a398", (4, 4)); b.lathe(sn, x, 1.8, [(.2, 0), (.18, .06), (.08, .12), (.07, .65), (.12, .72), (.3, .8), (.32, .86), (.27, .84)], 26); b.lathe(K.water("#4a8a9a"), x, 1.8, [(0, .83), (.27, .83)], 26); bd = plain("#7a5a3a", .8); [b.ball(bd, (x + d, 1.72, .91), .045, 10, (1.4, .9, .9)) or b.ball(bd, (x + d + .05, 1.71, .95), .028, 8) for d in (-.18, .14)]; [b.tube(wh, (a, 2.0, 0), (a, 2.0, 1.75), .03, n=8) or b.box(wh, a - .3, a + .3, 1.97, 2.03, 1.7, 1.76) for a in (px(612, 2.0), px(745, 2.0))]; b.tube(plain("#d9d4c8"), (px(612, 2), 1.99, 1.74), (px(745, 2), 1.99, 1.7), .005, n=4); [drape(b, fabric(c), px(q_, 2) - .17, px(q_, 2) + .17, 1.98, z, 1.72, 5, .03) for q_, c, z in ((636, "#e0b04a", 1.0), (666, "#c94a5a", 1.15), (696, "#f4f0e6", .95), (722, "#4a8ac0", 1.1))]
    b.box(wood("#8d6540", .7, .15), px(195, 1.6), px(305, 1.6), 1.45, 2.25, 0, .3); b.box(K.soil("#3b2c20", "#4a3828"), px(195, 1.6) + .05, px(305, 1.6) - .05, 1.5, 2.2, .28, .31); b.flush()
    P.string_lights([(a * 50, z) for a, z in ((px(160, 2.2), 2.95), (px(420, 2.2), 2.5), (px(700, 2.2), 2.75), (px(860, 2.2), 2.6))], 11, .16, y=2.2)
    for x_, y_, kd, sd, k in ((px(250, 8), 8, "maple", 1, .95), (px(420, 11), 11, "park", 2, .9), (px(660, 9), 9, "maple", 3, .95), (px(800, 7.5), 7.5, "park", 1, .95), (px(30, 12), 12, "maple", 4, 1), (px(930, 10), 10, "maple", 2, .9)):
        P.tree(x_ * 50, K.BASE - y_ * K.S * math.sin(K.TILT), kd, sd, k)
    for i, a in enumerate((px(190, 4), px(355, 4), px(450, 4), px(610, 4), px(690, 4), px(780, 4))): P.bush(a * 50, K.BASE - 4.0 * K.S * math.sin(K.TILT), .4, seed=i, flowers=["#d8345f", "#f2c14e"] if i % 2 else None)
    P.grass(-7 * 50, 7 * 50, K.BASE - 6 * K.S * math.sin(K.TILT), K.BASE + 4.2 * K.S * math.sin(K.TILT), 1500, .035, skip=lambda p: ((p[:, 0] - cx) / 1.35) ** 2 + ((p[:, 1] - cy) / .95) ** 2 < 1)


def garden_layer(ripe):
    b = Batch(); r = random.Random(4); lf = K.leaf("#4f8a3a"); x0, x1 = px(195, 1.6) + .12, px(305, 1.6) - .12
    for i in range(16 if ripe else 14):
        x, y = x0 + (x1 - x0) * (i % 8 + .5) / 8, 1.65 + (i // 8) * .35; h = r.uniform(.28, .5) if ripe else r.uniform(.08, .14)
        for k in range(14 if ripe else 5): a = r.uniform(0, 6.28); q = r.uniform(.04, .13) * (1 if ripe else .5); b.poly(lf, [(x, y, .3), (x + q * math.cos(a) - .012, y + q * math.sin(a), .3 + h * r.uniform(.5, 1)), (x + q * 1.4 * math.cos(a), y + q * 1.4 * math.sin(a), .3 + h * r.uniform(.6, 1.05))])
        if ripe and i % 3 == 0: b.ball(plain("#c9302a", .3), (x + .04, y - .08, .3 + h * .5), .035, 10); b.ball(plain("#c9302a", .3), (x - .05, y - .07, .3 + h * .3), .03, 10)
        if ripe and i % 3 == 1: b.tube(plain("#e8802a", .6), (x, y - .05, .24), (x, y - .05, .36), .01, .032, 10)
    if ripe:
        for x in (x0 + .1, (x0 + x1) / 2, x1 - .1): b.tube(plain("#4a7a34", .8), (x, 2.1, .3), (x, 2.1, 1.35), .014, n=6); [b.poly(plain("#f0b92a", .7), [(x + .05 * math.cos(a), 2.05, 1.4 + .05 * math.sin(a)), (x + .15 * math.cos(a - .16), 2.05, 1.4 + .15 * math.sin(a - .16)), (x + .15 * math.cos(a + .16), 2.05, 1.4 + .15 * math.sin(a + .16))]) for a in np.arange(0, 6.28, .4)]; b.ball(plain("#5a3420", .9), (x, 2.05, 1.4), .06, 12, (1, .4, 1)); [b.poly(lf, [(x, 2.1, z), (x + s * .16, 2.08, z + .05), (x + s * .1, 2.1, z - .05)][::s]) for z, s in ((.7, 1), (.9, -1), (1.1, 1))]
    return b.flush()


# ---------------------------------------------------------------- rendering
EXTRA = {}        # pictures that are not a plain room: name -> builder


def _yard(mood, layer=None):
    K.mode("night" in mood, "winter" in mood); P._trees.clear(); K.reset(7); K.world(); n0 = set(o.name for o in bpy_objects()); backyard()
    if layer:
        for o in bpy_objects():
            if o.name not in n0: o.is_holdout = True
        garden_layer(layer == "ripe")
    return dict(exposure=.35 if "night" not in mood else .75)


def bpy_objects(): return list(K.bpy.data.objects)


for _i in range(4): EXTRA[f"home-f{_i}"] = lambda i=_i: build_home(f"f{i}")
EXTRA["home-base"] = lambda: build_home("base")
for _k in HOME_ITEMS: EXTRA["home-" + _k] = lambda k=_k: build_home(k)
for _m in ("day", "night", "winter", "winternight"): EXTRA["backyard-" + _m] = lambda m=_m: _yard(m)
EXTRA["backyard-garden"] = lambda: _yard("day", "young"); EXTRA["backyard-harvest"] = lambda: _yard("day", "ripe")


def build(name):
    if name in EXTRA: return EXTRA[name]() or {}
    f, kw = ROOMS[name]; K.mode(False, False); K.reset(7); RK.world(kw.get("amb", .5)); RK.fill(kw.get("light", 1.0), kw.get("warm", "#fff0dc")); f(); return kw


if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "-look": kw = build(a[2]); RK.render(a[1], float(a[3]) if len(a) > 3 else .8, int(a[4]) if len(a) > 4 else 12, kw.get("exposure", .25))
    else:
        from PIL import Image
        os.makedirs(OUT, exist_ok=True)
        for n in a or [*ROOMS, *EXTRA]: kw = build(n); t = os.path.join(OUT, f"_{n}.png"); RK.render(t, 1.25, 28, kw.get("exposure", .25)); Image.open(t).save(os.path.join(OUT, n + ".webp"), "WEBP", quality=87, method=4, alpha_quality=90); os.remove(t); print("room", n, flush=True)
