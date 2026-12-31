"""kit.py - dev tool (not part of the game).
A small procedural building kit for Blender's Cycles renderer. street.py uses it
to model Uptown and bake the tiles in art/. 1 Blender unit = 1 metre = 50 world px.
X runs along the street, Z is up, facades stand at y = 0 and the road is at y < 0."""
import bpy, math, os, random, urllib.request, re
import numpy as np

S = 50.0                      # world px per metre
TILT = math.radians(13)       # the camera looks down a little, so the sidewalk has depth
BASE = 538                    # screen y of the foot of the facades (y = 0, z = 0)
NIGHT = False
WINTER = False
JIT = .0005
R = random.Random(7)


def mode(night, winter):
    global NIGHT, WINTER
    NIGHT, WINTER = night, winter


def depth(sy):
    """ground depth (metres, negative = toward the viewer) for a screen y"""
    return -(sy - BASE) / (S * math.sin(TILT))


def reset(seed=7):
    global R
    R = random.Random(seed)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear(); _fonts.clear()


# ---------------------------------------------------------------- colour + nodes
def lin(h, a=1.0):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in c) + (a,)


def shade(h, k):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    return "#" + "".join(f"{max(0, min(255, int(v * k))):02x}" for v in c)


_mats = {}


class Nodes:
    def __init__(s, name):
        s.mat = bpy.data.materials.new(name)
        s.mat.use_nodes = True
        s.t = s.mat.node_tree
        s.t.nodes.clear()

    def n(s, kind, props=None, **inp):
        nd = s.t.nodes.new("ShaderNode" + kind)
        for k, v in (props or {}).items():
            setattr(nd, k, v)
        for k, v in inp.items():
            key = int(k[1:]) if re.fullmatch(r"_\d+", k) else k.replace("_", " ")
            s.set(nd, key, v)
        return nd

    def set(s, nd, key, v):
        sock = nd.inputs[key]
        if isinstance(v, bpy.types.NodeSocket):
            s.t.links.new(v, sock)
        else:
            sock.default_value = v

    def ramp(s, fac, stops):
        nd = s.t.nodes.new("ShaderNodeValToRGB")
        cr = nd.color_ramp
        while len(cr.elements) < len(stops):
            cr.elements.new(0.5)
        for e, (p, c) in zip(cr.elements, stops):
            e.position = p
            e.color = c if isinstance(c, tuple) else lin(c)
        s.t.links.new(fac, nd.inputs[0])
        return nd.outputs[0]

    def math(s, op, a, b=0.0, clamp=False):
        nd = s.t.nodes.new("ShaderNodeMath")
        nd.operation = op; nd.use_clamp = clamp
        s.set(nd, 0, a); s.set(nd, 1, b)
        return nd.outputs[0]

    def mix(s, fac, a, b, blend="MIX"):
        nd = s.t.nodes.new("ShaderNodeMix")
        nd.data_type = "RGBA"; nd.blend_type = blend; nd.clamp_factor = True
        s.set(nd, 0, fac); s.set(nd, 6, a); s.set(nd, 7, b)
        return nd.outputs[2]

    def flat(s):
        """2D coordinates that follow whichever way the face points"""
        g = s.n("NewGeometry")
        p = s.n("SeparateXYZ", _0=g.outputs["Position"])
        nn = s.n("SeparateXYZ", _0=g.outputs["True Normal"])
        ax = s.math("GREATER_THAN", s.math("ABSOLUTE", nn.outputs[0]), 0.6)
        az = s.math("GREATER_THAN", s.math("ABSOLUTE", nn.outputs[2]), 0.6)
        u = s.math("ADD", s.math("MULTIPLY", p.outputs[0], s.math("SUBTRACT", 1.0, ax)), s.math("MULTIPLY", p.outputs[1], ax))
        v = s.math("ADD", s.math("MULTIPLY", p.outputs[2], s.math("SUBTRACT", 1.0, az)), s.math("MULTIPLY", p.outputs[1], az))
        return s.n("CombineXYZ", _0=u, _1=v).outputs[0]

    def noise(s, scale, detail=4.0, rough=0.55, vec=None, stretch=None):
        if vec is None:
            vec = s.n("NewGeometry").outputs["Position"]
        if stretch:
            m = s.n("Mapping"); s.set(m, "Vector", vec); m.inputs["Scale"].default_value = stretch
            vec = m.outputs[0]
        nd = s.n("TexNoise", Vector=vec, Scale=scale, Detail=detail, Roughness=rough)
        return nd.outputs[0]

    def bump(s, height, strength=0.4, dist=0.01, normal=None):
        nd = s.n("Bump", Height=height, Strength=strength, Distance=dist)
        if normal is not None:
            s.set(nd, "Normal", normal)
        return nd.outputs[0]

    def pbr(s, color, rough=0.8, normal=None, metal=0.0, spec=0.35, **kw):
        b = s.n("BsdfPrincipled")
        s.set(b, "Base Color", color); s.set(b, "Roughness", rough); s.set(b, "Metallic", metal)
        s.set(b, "Specular IOR Level", spec)
        if normal is not None:
            s.set(b, "Normal", normal)
        for k, v in kw.items():
            s.set(b, k.replace("_", " "), v)
        return b.outputs[0]

    def out(s, shader, snow=True, lo=0.45, hi=0.8, patch=0.0):
        """finish the material; in winter anything facing up collects snow"""
        if WINTER and snow:
            g = s.n("NewGeometry")
            nz = s.n("SeparateXYZ", _0=g.outputs["True Normal"]).outputs[2]
            nse = s.noise(3.0, 5)
            k = s.math("ADD", nz, s.math("MULTIPLY", s.math("SUBTRACT", nse, 0.5), 0.5))
            m = s.n("MapRange", Value=k, From_Min=lo, From_Max=hi)
            fac = m.outputs[0]
            if patch:
                worn = s.n("MapRange", Value=s.noise(0.8, 6, 0.65, stretch=(0.5, 1.6, 1)), From_Min=0.5 - patch, From_Max=0.62 - patch)
                fac = s.math("MULTIPLY", fac, s.math("SUBTRACT", 1.0, worn.outputs[0]))
            sn = s.n("BsdfPrincipled")
            s.set(sn, "Base Color", (0.86, 0.90, 0.96, 1)); s.set(sn, "Roughness", 0.55)
            s.set(sn, "Normal", s.bump(s.noise(9, 6, 0.6), 0.35, 0.05))
            mx = s.n("MixShader", _0=fac, _1=shader, _2=sn.outputs[0])
            shader = mx.outputs[0]
        o = s.n("OutputMaterial"); s.t.links.new(shader, o.inputs[0])
        return s.mat


def cached(key, fn):
    if key not in _mats:
        _mats[key] = fn(str(key)[:60])
    return _mats[key]


# ---------------------------------------------------------------- materials
def masonry(s, col, wear):
    """Rain streaks, mineral bloom and splashback, continuous across wall sections."""
    z = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"]).outputs[2]
    damp = s.n("MapRange", Value=z, From_Min=.04, From_Max=.85, To_Min=1., To_Max=0.).outputs[0]
    wash = s.noise(1.6, 5, .62, stretch=(3., 3., .32))
    grime = s.ramp(wash, [(.28, "#675749"), (.5, "#e2d8cd"), (.63, "#ffffff")])
    col = s.mix(.15 + .38 * wear, col, grime, "MULTIPLY")
    col = s.mix(s.math("MULTIPLY", damp, .72), col, lin("#68594a"), "MULTIPLY")
    grain = s.ramp(s.noise(14, 4), [(.33, "#756257"), (.59, "#ffffff")])
    return s.mix(.25, col, grain, "MULTIPLY")


def brick(c1="#8f4a35", c2="#6d3526", mortar="#a89a88", w=0.24, h=0.082, wear=0.5, painted=False):
    def f(name):
        s = Nodes(name)
        v = s.flat()
        # Slightly irregular bed joints keep long walls from reading like a grid.
        chip = s.math("MULTIPLY", s.math("SUBTRACT", s.noise(10, 3), .5), .024)
        v = s.n("VectorMath", {"operation": "ADD"}, _0=v, _1=s.n("CombineXYZ", _0=chip, _1=chip).outputs[0]).outputs[0]
        b = s.n("TexBrick", Vector=v, Color1=lin(shade(c1, 1.13)), Color2=lin(shade(c2, .75)), Mortar=lin(mortar), Scale=1.0, Mortar_Size=0.006,
                Mortar_Smooth=0.68, Bias=0.0, Brick_Width=w, Row_Height=h)
        big = s.noise(0.7, 6, 0.65)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", big, 0.35), wear * 1.1, True), b.outputs[0], lin(shade(c2, 0.55)))
        streak = s.noise(2.2, 5, 0.6, stretch=(2.6, 2.6, 0.16))
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", streak, 0.52), 1.5 * wear, True), col, lin("#d8cdbb" if not painted else shade(c1, 0.6)))
        fine = s.noise(55, 3)
        col = s.mix(0.22, col, s.ramp(fine, [(0.3, "#5a4a40"), (0.7, "#ffffff")]), "MULTIPLY")
        if not painted: col = s.n("HueSaturation", Saturation=0.84, Value=0.97, Color=col).outputs[0]
        h1 = s.math("SUBTRACT", s.math("MULTIPLY", fine, 0.35), b.outputs[1])
        return s.out(s.pbr(masonry(s, col, wear), 0.82 if not painted else 0.6, s.bump(h1, 0.74, 0.016), spec=0.3))
    return cached(("brick", c1, c2, mortar, w, h, wear, painted), f)


def stone(c="#b9ad98", block=(0.62, 0.3), rough=0.85, joint=0.007, wear=0.5):
    def f(name):
        s = Nodes(name)
        b = s.n("TexBrick", Vector=s.flat(), Color1=lin(shade(c, 1.07)), Color2=lin(shade(c, 0.86)), Mortar=lin(shade(c, 0.5)),
                Scale=1.0, Mortar_Size=joint, Mortar_Smooth=0.4, Brick_Width=block[0], Row_Height=block[1])
        n1 = s.noise(4.5, 8, 0.7); n2 = s.noise(1.3, 5, 0.6, stretch=(1.6, 1.6, 0.25))
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n2, 0.45), 1.6 * wear, True), b.outputs[0], lin(shade(c, 0.42)))
        col = s.mix(0.4, col, s.ramp(n1, [(0.3, "#8d8478"), (0.7, "#ffffff")]), "MULTIPLY")
        h1 = s.math("SUBTRACT", s.math("MULTIPLY", n1, 0.6), b.outputs[1])
        return s.out(s.pbr(masonry(s, col, wear), rough, s.bump(h1, 0.55, 0.02), spec=0.3))
    return cached(("stone", c, block, joint, wear), f)


def plaster(c="#d8d0c0", wear=0.4, rough=0.85):
    def f(name):
        s = Nodes(name)
        n1 = s.noise(1.1, 7, 0.65); n2 = s.noise(1.6, 5, 0.6, stretch=(2, 2, 0.14)); n3 = s.noise(40, 3)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.42), 0.9 * wear, True), lin(c), lin(shade(c, 0.62)))
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n2, 0.5), 1.6 * wear, True), col, lin(shade(c, 0.45)))
        return s.out(s.pbr(masonry(s, col, wear), rough, s.bump(n3, 0.32, 0.012), spec=0.25))
    return cached(("plaster", c, wear, rough), f)


def paint(c="#f0ece2", rough=0.45, wear=0.25, metal=0.0):
    """painted wood / metal trim"""
    def f(name):
        s = Nodes(name)
        n1 = s.noise(2.4, 6, 0.65); n2 = s.noise(24, 3, 0.6)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.42), wear * 1.6, True), lin(c), lin(shade(c, 0.55)))
        return s.out(s.pbr(col, rough, s.bump(n2, 0.08, 0.004), metal=metal, spec=0.45))
    return cached(("paint", c, rough, wear, metal), f)


def siding(c="#b9c9d2", h=0.115):
    """clapboard: each board leans out toward its lower edge"""
    def f(name):
        s = Nodes(name)
        p = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"])
        fr = s.math("FRACT", s.math("DIVIDE", p.outputs[2], h))
        saw = s.math("SUBTRACT", 1.0, fr)
        n1 = s.noise(1.4, 6, 0.65); n2 = s.noise(9, 5, 0.6, stretch=(0.18, 1, 5))
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.42), 0.6, True), lin(c), lin(shade(c, 0.68)))
        col = s.mix(0.16, col, s.ramp(n2, [(0.3, "#777777"), (0.7, "#ffffff")]), "MULTIPLY")
        gap = s.math("GREATER_THAN", fr, 0.9)
        col = s.mix(s.math("MULTIPLY", gap, 0.62), col, lin(shade(c, 0.28)))
        return s.out(s.pbr(col, 0.6, s.bump(s.math("ADD", saw, s.math("MULTIPLY", n2, 0.08)), 0.75, 0.03), spec=0.3))
    return cached(("siding", c, h), f)


def shingle(c="#4b4a4e", w=0.28, h=0.15):
    def f(name):
        s = Nodes(name)
        g = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"])
        run = s.math("ADD", s.math("MULTIPLY", g.outputs[2], 1.25), s.math("MULTIPLY", g.outputs[1], 0.35))
        v = s.n("CombineXYZ", _0=s.math("ADD", g.outputs[0], s.math("MULTIPLY", g.outputs[1], 0.21)), _1=run).outputs[0]
        b = s.n("TexBrick", Vector=v, Color1=lin(shade(c, 1.13)), Color2=lin(shade(c, 0.68)), Mortar=lin(shade(c, 0.38)),
                Scale=1.0, Mortar_Size=0.007, Mortar_Smooth=0.6, Brick_Width=w, Row_Height=h)
        n1 = s.noise(1.0, 6, 0.6); n2 = s.noise(60, 2)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.4), 0.9, True), b.outputs[0], lin(shade(c, 0.6)))
        col = s.mix(0.35, col, s.ramp(n2, [(0.35, "#6a6a6a"), (0.65, "#ffffff")]), "MULTIPLY")
        col = s.mix(.6, col, s.ramp(s.noise(3, 5, stretch=(1, .25, .25)), [(.31, "#61574f"), (.62, "#ffffff")]), "MULTIPLY")
        return s.out(s.pbr(col, 0.92, s.bump(s.math("SUBTRACT", s.math("MULTIPLY", n2, 0.3), b.outputs[1]), 0.7, 0.02), spec=0.2), lo=0.2, hi=0.5)
    return cached(("shingle", c, w, h), f)


def metal(c="#2c2e33", rough=0.38, m=0.9):
    def f(name):
        s = Nodes(name)
        n1 = s.noise(6, 5, 0.6)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.5), 0.7, True), lin(c), lin(shade(c, 0.6)))
        return s.out(s.pbr(col, s.math("ADD", rough - 0.1, s.math("MULTIPLY", n1, 0.2)), metal=m, spec=0.5))
    return cached(("metal", c, rough, m), f)


def seam(c="#4d6b62", w=0.42):
    """standing-seam metal roof"""
    def f(name):
        s = Nodes(name)
        p = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"])
        fr = s.math("FRACT", s.math("DIVIDE", p.outputs[0], w))
        rib = s.math("LESS_THAN", fr, 0.09)
        n1 = s.noise(1.5, 6, 0.6)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.4), 0.9, True), lin(c), lin(shade(c, 0.6)))
        return s.out(s.pbr(col, 0.45, s.bump(rib, 0.9, 0.03), metal=0.35, spec=0.5), lo=0.2, hi=0.5)
    return cached(("seam", c, w), f)


def wood(c="#7a5233", rough=0.6, plank=0.0, axis=0):
    def f(name):
        s = Nodes(name)
        st = [(0.6, 9, 9), (9, 9, 0.6), (9, 0.6, 9)][axis]
        n1 = s.noise(1.6, 7, 0.65, stretch=st)
        col = s.ramp(n1, [(0.25, shade(c, 0.55)), (0.5, c), (0.75, shade(c, 1.3))])
        h1 = n1
        if plank:
            p = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"])
            q = s.math("DIVIDE", p.outputs[(1, 0, 0)[axis] if axis else 2], plank)
            fr = s.math("FRACT", q)
            wn = s.n("TexWhiteNoise", {"noise_dimensions": "1D"}, W=s.math("FLOOR", q))
            col = s.mix(0.45, col, s.ramp(wn.outputs[0], [(0, "#8a8a8a"), (1, "#ffffff")]), "MULTIPLY")
            gap = s.math("LESS_THAN", fr, 0.07)
            col = s.mix(s.math("MULTIPLY", gap, 0.85), col, lin(shade(c, 0.18)))
            h1 = s.math("SUBTRACT", s.math("MULTIPLY", n1, 0.3), gap)
        return s.out(s.pbr(col, rough, s.bump(h1, 0.4, 0.015), spec=0.3))
    return cached(("wood", c, rough, plank, axis), f)


def cloth(c="#b8402f", c2=None, stripe=0.28, axis=0):
    """awning canvas, optionally striped"""
    def f(name):
        s = Nodes(name)
        col = lin(c)
        if c2:
            p = s.n("SeparateXYZ", _0=s.n("NewGeometry").outputs["Position"])
            fr = s.math("FRACT", s.math("DIVIDE", p.outputs[axis], stripe * 2))
            col = s.mix(s.math("GREATER_THAN", fr, 0.5), lin(c), lin(c2))
        n1 = s.noise(2.2, 6, 0.6)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.45), 0.8, True), col, lin("#4a4038"), "MULTIPLY")
        b = s.n("BsdfPrincipled"); s.set(b, "Base Color", col); s.set(b, "Roughness", 0.9); s.set(b, "Specular IOR Level", 0.15)
        tr = s.n("BsdfTranslucent", Color=col)
        return s.out(s.n("MixShader", _0=0.3, _1=b.outputs[0], _2=tr.outputs[0]).outputs[0], lo=0.25, hi=0.55)
    return cached(("cloth", c, c2, stripe, axis), f)


def glass(tint="#dfe9ea", reflect=0.24):
    def f(name):
        s = Nodes(name)
        wob = s.bump(s.noise(1.4, 1, 0.4), 0.13, 0.026)
        fres = s.n("Fresnel", IOR=1.5)
        fac = s.math("ADD", reflect * (.85 if NIGHT else 1.32), fres.outputs[0], True)
        gl = s.n("BsdfGlossy", Color=(0.64, 0.82, 1, 1), Roughness=0.032, Normal=wob)
        tr = s.n("BsdfTransparent", Color=lin(tint))
        # shadow rays pass, so sunlight reaches the rooms behind the panes
        lp = s.n("LightPath")
        fac = s.math("MULTIPLY", fac, s.math("SUBTRACT", 1.0, lp.outputs["Is Shadow Ray"]))
        return s.out(s.n("MixShader", _0=fac, _1=tr.outputs[0], _2=gl.outputs[0]).outputs[0], snow=False)
    return cached(("glass", tint, reflect), f)


def glow(c="#ffd9a0", power=3.0):
    def f(name):
        s = Nodes(name)
        e = s.n("Emission", Color=lin(c), Strength=power)
        return s.out(e.outputs[0], snow=False)
    return cached(("glow", c, power), f)


def plain(c="#777777", rough=0.7, spec=0.3, snow=False):
    def f(name):
        s = Nodes(name)
        return s.out(s.pbr(lin(c), rough, spec=spec), snow=snow)
    return cached(("plain", c, rough, spec, snow), f)


def leaf(c="#4f7d33"):
    def f(name):
        s = Nodes(name)
        rnd = s.n("NewGeometry").outputs["Random Per Island"]
        oi = s.n("ObjectInfo").outputs["Random"]
        col = s.ramp(rnd, [(0.0, shade(c, 0.55)), (0.5, c), (0.85, shade(c, 1.25)), (1.0, "#a7b552")])
        hs = s.n("HueSaturation", Hue=s.math("ADD", 0.485, s.math("MULTIPLY", oi, 0.03)), Saturation=0.92,
                 Value=s.math("ADD", 0.85, s.math("MULTIPLY", oi, 0.3)), Color=col)
        b = s.n("BsdfPrincipled"); s.set(b, "Base Color", hs.outputs[0]); s.set(b, "Roughness", 0.5); s.set(b, "Specular IOR Level", 0.4)
        tr = s.n("BsdfTranslucent", Color=s.mix(0.5, hs.outputs[0], lin("#9fbf3a"), "MIX"))
        return s.out(s.n("MixShader", _0=0.4, _1=b.outputs[0], _2=tr.outputs[0]).outputs[0], snow=False)
    return cached(("leaf", c), f)


def asphalt():
    def f(name):
        s = Nodes(name)
        n1 = s.noise(0.5, 7, 0.6); n2 = s.noise(90, 2, 0.6); n3 = s.noise(1.2, 8, 0.7, stretch=(0.12, 1.2, 1))
        col = s.ramp(n1, [(0.32, "#232328"), (0.65, "#62605d")])
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n3, 0.5), 1.2, True), col, lin("#232428"))
        col = s.mix(0.5, col, s.ramp(n2, [(0.35, "#666666"), (0.62, "#ffffff")]), "MULTIPLY")
        cr = s.n("TexVoronoi", {"feature": "DISTANCE_TO_EDGE"}, Vector=s.n("NewGeometry").outputs["Position"], Scale=0.42, Randomness=1.0)
        crack = s.math("LESS_THAN", s.math("ADD", cr.outputs[0], s.math("MULTIPLY", s.noise(5, 4), 0.02)), 0.0135)
        aggregate = s.noise(26, 3, .62, stretch=(1, .35, 1))
        col = s.mix(.74, col, s.ramp(aggregate, [(.4, "#39383a"), (.57, "#ffffff")]), "MULTIPLY")
        col = s.mix(s.math("MULTIPLY", crack, 0.83), col, lin("#131214"))
        sheen = s.n("MapRange", Value=n3, From_Min=.32, From_Max=.66, To_Min=.82, To_Max=.35).outputs[0]
        return s.out(s.pbr(col, sheen, s.bump(aggregate, 0.48, 0.025), spec=0.38), patch=0.16)
    return cached("asphalt", f)


def pavers(c="#a39685", size=(1.5, 1.5), offset=0.0, joint=0.012, tone=0.12, patch=0.1):
    """sidewalk slabs or plaza stone, laid flat"""
    def f(name):
        s = Nodes(name)
        p = s.n("NewGeometry").outputs["Position"]
        b = s.n("TexBrick", {"offset": offset}, Vector=p, Color1=lin(shade(c, 1 + tone)), Color2=lin(shade(c, 1 - tone)),
                Mortar=lin(shade(c, 0.42)), Scale=1.0, Mortar_Size=joint, Mortar_Smooth=0.3, Brick_Width=size[0], Row_Height=size[1])
        n1 = s.noise(0.9, 8, 0.7); n2 = s.noise(45, 3); n3 = s.noise(3.5, 6, 0.7)
        col = s.mix(s.math("MULTIPLY", s.math("SUBTRACT", n1, 0.42), 1.1, True), b.outputs[0], lin(shade(c, 0.58)))
        col = s.mix(s.math("MULTIPLY", s.math("GREATER_THAN", n3, 0.67), 0.25), col, lin(shade(c, 0.4)))
        col = s.mix(.36, col, s.ramp(s.noise(14, 3, stretch=(1, .3, 1)), [(.35, "#625547"), (.62, "#ffffff")]), "MULTIPLY")
        col = s.mix(.48, col, s.ramp(n1, [(.34, "#8c8275"), (.62, "#ffffff")]), "MULTIPLY")
        h1 = s.math("SUBTRACT", s.math("MULTIPLY", n2, 0.25), b.outputs[1])
        return s.out(s.pbr(col, 0.85, s.bump(h1, 0.4, 0.012), spec=0.3), patch=patch)
    return cached(("pavers", c, size, offset, joint, tone, patch), f)


def soil(c="#5d7a35", c2="#7c8a45", scale=1.2):
    def f(name):
        s = Nodes(name)
        n1 = s.noise(scale, 7, 0.65); n2 = s.noise(30, 4, 0.7)
        col = s.ramp(n1, [(0.3, shade(c, 0.75)), (0.5, c), (0.72, c2)])
        col = s.mix(0.45, col, s.ramp(n2, [(0.3, "#5a5a5a"), (0.7, "#ffffff")]), "MULTIPLY")
        return s.out(s.pbr(col, 0.95, s.bump(n2, 0.6, 0.03), spec=0.15))
    return cached(("soil", c, c2, scale), f)


def water(c="#24424a"):
    def f(name):
        s = Nodes(name)
        if WINTER:
            n1 = s.noise(1.4, 7, 0.65, stretch=(0.5, 1.6, 1))
            col = s.ramp(n1, [(0.35, "#a9c3d2"), (0.6, "#dfeaf1")])
            return s.out(s.pbr(col, 0.22, spec=0.6), snow=False)
        n1 = s.noise(2.6, 4, 0.55, stretch=(0.5, 1.7, 1)); n2 = s.noise(0.5, 3)
        col = s.mix(n2, lin(c), lin(shade(c, 1.5)))
        return s.out(s.pbr(col, 0.05, s.bump(n1, 0.32, 0.05), spec=0.9), snow=False)
    return cached(("water", c), f)


# ---------------------------------------------------------------- meshes
class Batch:
    """collects faces per material and makes one mesh object for each"""

    def __init__(s, x=0.0, y=0.0, z=0.0, k=1.0):
        s.d = {}; s.i = 0; s.x, s.y, s.z, s.k = x, y, z, k

    def poly(s, mat, pts, smooth=False):
        v, f, sm = s.d.setdefault(mat, ([], [], []))
        i = len(v)
        v.extend((p[0] * s.k + s.x, p[1] * s.k + s.y, p[2] * s.k + s.z) for p in pts)
        f.append(tuple(range(i, i + len(pts)))); sm.append(smooth)

    def box(s, mat, x0, x1, y0, y1, z0, z1, skip=""):
        p = s.poly
        s.i = (s.i + 1) % 9        # faces lying in exactly the same plane render black, so nudge each box a hair
        y0 -= s.i * JIT; z1 += s.i * JIT * .6
        if "f" not in skip: p(mat, [(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)])
        if "b" not in skip: p(mat, [(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)])
        if "l" not in skip: p(mat, [(x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)])
        if "r" not in skip: p(mat, [(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)])
        if "t" not in skip: p(mat, [(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)])
        if "u" not in skip: p(mat, [(x0, y1, z0), (x1, y1, z0), (x1, y0, z0), (x0, y0, z0)])

    def along_y(s, mat, pts, y0, y1):
        """(x, z) outline, counter-clockwise from the front, pushed back from y0 to y1"""
        s.poly(mat, [(x, y0, z) for x, z in pts])
        s.poly(mat, [(x, y1, z) for x, z in reversed(pts)])
        for (xa, za), (xb, zb) in zip(pts, pts[1:] + pts[:1]):
            s.poly(mat, [(xb, y0, zb), (xa, y0, za), (xa, y1, za), (xb, y1, zb)])

    def along_x(s, mat, pts, x0, x1):
        """(y, z) moulding profile run along the facade"""
        s.poly(mat, [(x0, y, z) for y, z in pts])
        s.poly(mat, [(x1, y, z) for y, z in reversed(pts)])
        for (ya, za), (yb, zb) in zip(pts, pts[1:] + pts[:1]):
            s.poly(mat, [(x0, yb, zb), (x0, ya, za), (x1, ya, za), (x1, yb, zb)])

    def tube(s, mat, a, b, r0, r1=None, n=12, caps=True):
        r1 = r0 if r1 is None else r1
        a, b = np.array(a, float), np.array(b, float)
        d = b - a; d /= (np.linalg.norm(d) or 1)
        u = np.cross(d, (0, 0, 1) if abs(d[2]) < 0.9 else (1, 0, 0)); u /= np.linalg.norm(u)
        w = np.cross(d, u)
        ra = [a + r0 * (math.cos(t) * u + math.sin(t) * w) for t in np.linspace(0, 2 * math.pi, n, endpoint=False)]
        rb = [b + r1 * (math.cos(t) * u + math.sin(t) * w) for t in np.linspace(0, 2 * math.pi, n, endpoint=False)]
        for i in range(n):
            j = (i + 1) % n
            s.poly(mat, [ra[i], ra[j], rb[j], rb[i]], True)
        if caps:
            s.poly(mat, ra[::-1]); s.poly(mat, rb)

    def lathe(s, mat, x, y, prof, n=20):
        """(radius, z) profile spun around a vertical axis"""
        ts = np.linspace(0, 2 * math.pi, n, endpoint=False)
        for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
            for i in range(n):
                a, b = ts[i], ts[(i + 1) % n]
                s.poly(mat, [(x + r0 * math.cos(a), y + r0 * math.sin(a), z0), (x + r0 * math.cos(b), y + r0 * math.sin(b), z0),
                             (x + r1 * math.cos(b), y + r1 * math.sin(b), z1), (x + r1 * math.cos(a), y + r1 * math.sin(a), z1)], True)

    def ball(s, mat, c, r, n=12, sq=(1, 1, 1)):
        for i in range(n // 2):
            p0, p1 = -math.pi / 2 + math.pi * i / (n // 2), -math.pi / 2 + math.pi * (i + 1) / (n // 2)
            for j in range(n):
                t0, t1 = 2 * math.pi * j / n, 2 * math.pi * (j + 1) / n
                q = [(math.cos(p) * math.cos(t), math.cos(p) * math.sin(t), math.sin(p)) for p, t in ((p0, t0), (p0, t1), (p1, t1), (p1, t0))]
                s.poly(mat, [(c[0] + r * sq[0] * a, c[1] + r * sq[1] * b, c[2] + r * sq[2] * d) for a, b, d in q], True)

    def flush(s, name="b"):
        objs = []
        for mat, (v, f, sm) in s.d.items():
            me = bpy.data.meshes.new(name)
            me.from_pydata(v, [], f)
            me.polygons.foreach_set("use_smooth", sm)
            me.materials.append(mat)
            o = bpy.data.objects.new(name, me)
            bpy.context.scene.collection.objects.link(o)
            objs.append(o)
        s.d = {}
        return objs


# ---------------------------------------------------------------- lettering
_fonts = {}
FONT_DIR = os.environ.get("STREET_FONTS", os.path.join(os.path.dirname(os.path.abspath(__file__)), ".fonts"))
FONTS = {"serif": "Playfair+Display:wght@700", "cond": "Oswald:wght@600", "sans": "Montserrat:wght@700", "slab": "Alfa+Slab+One",
         "roman": "Cinzel:wght@700", "deco": "Josefin+Sans:wght@700", "script": "Lobster", "tall": "Bebas+Neue", "fat": "Abril+Fatface",
         "round": "Fredoka:wght@600", "book": "Libre+Baskerville:wght@700"}


def font(key):
    if key not in _fonts:
        os.makedirs(FONT_DIR, exist_ok=True)
        path = os.path.join(FONT_DIR, key + ".ttf")
        if not os.path.exists(path):
            css = urllib.request.urlopen(f"https://fonts.googleapis.com/css2?family={FONTS[key]}").read().decode()
            urllib.request.urlretrieve(re.search(r"url\((https://[^)]+\.ttf)\)", css).group(1), path)
        _fonts[key] = bpy.data.fonts.load(path)
    return _fonts[key]


def text(b, body, x, y, z, size, mat, face="serif", width=None, extrude=0.018, rot=(90, 0, 0), align="CENTER", spacing=1.0):
    """lettering centred on (x, z), facing the street; shrinks to fit `width`"""
    cu = bpy.data.curves.new("t", "FONT")
    cu.body = body; cu.font = font(face); cu.size = size; cu.extrude = extrude; cu.space_character = spacing
    cu.align_x = align; cu.align_y = "CENTER"; cu.resolution_u = 3
    cu.materials.append(mat)
    o = bpy.data.objects.new("t", cu)
    bpy.context.scene.collection.objects.link(o)
    o.rotation_euler = [math.radians(a) for a in rot]
    o.location = (x * b.k + b.x, y * b.k + b.y, z * b.k + b.z)
    bpy.context.view_layer.update()
    k = b.k
    if width:
        w = max(c[0] for c in o.bound_box) - min(c[0] for c in o.bound_box)
        if w * k > width * k and w > 0:
            k *= width / w
    o.scale = (k, k, b.k)
    return o


def light(b, kind, loc, power, color="#ffd9a0", size=0.2, rot=None, spot=None):
    li = bpy.data.lights.new("l", kind)
    li.energy = power * b.k * b.k; li.color = lin(color)[:3]
    if kind == "AREA":
        li.size = size
    else:
        li.shadow_soft_size = size
    if spot:
        li.spot_size = math.radians(spot); li.spot_blend = 0.7
    o = bpy.data.objects.new("l", li)
    o.location = (loc[0] * b.k + b.x, loc[1] * b.k + b.y, loc[2] * b.k + b.z)
    if rot:
        o.rotation_euler = [math.radians(a) for a in rot]
    bpy.context.scene.collection.objects.link(o)
    return o


# ---------------------------------------------------------------- walls and windows
def arch_top(x0, x1, z, rise, n=14):
    """points of an arch from right to left, springing at height z"""
    cx, hw = (x0 + x1) / 2, (x1 - x0) / 2
    return [(cx + hw * math.cos(t), z + rise * math.sin(t)) for t in np.linspace(0, math.pi, n)]


def wall(b, mat, x0, x1, z0, z1, holes=(), y=0.0, reveal=0.22, rev=None):
    """front wall with openings. hole = (x0, x1, z0, z1, rise)"""
    rev = rev or mat
    xs = sorted({x0, x1, *[h[0] for h in holes], *[h[1] for h in holes]})
    zs = sorted({z0, z1, *[h[2] for h in holes], *[h[3] for h in holes]})
    xs = [v for v in xs if x0 <= v <= x1]; zs = [v for v in zs if z0 <= v <= z1]
    for za, zb in zip(zs, zs[1:]):
        run = None
        for xa, xb in zip(xs, xs[1:]):
            cx, cz = (xa + xb) / 2, (za + zb) / 2
            solid = not any(h[0] < cx < h[1] and h[2] < cz < h[3] for h in holes)
            if solid:
                run = (run[0], xb) if run else (xa, xb)
            if run and (not solid or xb == xs[-1]):
                b.poly(mat, [(run[0], y, za), (run[1], y, za), (run[1], y, zb), (run[0], y, zb)])
                run = None
    for h in holes:
        a, c, lo, hi = h[:4]; rise = h[4] if len(h) > 4 else 0
        yb = y + reveal
        top = arch_top(a, c, hi - rise, rise) if rise else [(c, hi), (a, hi)]
        b.poly(rev, [(a, y, lo), (a, yb, lo), (a, yb, top[-1][1]), (a, y, top[-1][1])])
        b.poly(rev, [(c, yb, lo), (c, y, lo), (c, y, top[0][1]), (c, yb, top[0][1])])
        b.poly(rev, [(a, y, lo), (c, y, lo), (c, yb, lo), (a, yb, lo)])
        for (xa, za), (xb, zb) in zip(top, top[1:]):
            b.poly(rev, [(xa, y, za), (xb, y, zb), (xb, yb, zb), (xa, yb, za)])
        if rise:   # wall in the two corners above the arch
            m = len(top) // 2
            for i in range(m):
                b.poly(mat, [(c, y, hi), top_y(top[i + 1], y), top_y(top[i], y)])
            for i in range(m, len(top) - 1):
                b.poly(mat, [(a, y, hi), top_y(top[i + 1], y), top_y(top[i], y)])
            b.poly(mat, [(a, y, hi), top_y(top[m], y), (c, y, hi)])


def top_y(p, y):
    return (p[0], y, p[1])


def bar(b, mat, x0, x1, z0, z1, y, d=0.05):
    b.box(mat, x0, x1, y - d, y, z0, z1, skip="b")


def room(b, x0, x1, z0, z1, y, lit, deep=1.4, tone="#4c453d"):
    """a dim room behind an upstairs window, with a blind or curtains"""
    dark = plain(tone, 0.95)
    b.poly(dark, [(x0 - .2, y + deep, z0 - .2), (x1 + .2, y + deep, z0 - .2), (x1 + .2, y + deep, z1 + .2), (x0 - .2, y + deep, z1 + .2)])
    b.poly(dark, [(x0 - .2, y, z0 - .2), (x0 - .2, y + deep, z0 - .2), (x0 - .2, y + deep, z1 + .2), (x0 - .2, y, z1 + .2)])
    b.poly(dark, [(x1 + .2, y + deep, z0 - .2), (x1 + .2, y, z0 - .2), (x1 + .2, y, z1 + .2), (x1 + .2, y + deep, z1 + .2)])
    b.poly(dark, [(x0 - .2, y + deep, z1 + .2), (x1 + .2, y + deep, z1 + .2), (x1 + .2, y, z1 + .2), (x0 - .2, y, z1 + .2)])
    b.poly(dark, [(x0 - .2, y, z0 - .2), (x1 + .2, y, z0 - .2), (x1 + .2, y + deep, z0 - .2), (x0 - .2, y + deep, z0 - .2)])
    kind = R.random()
    cl = plain(R.choice(["#e6dfd0", "#d9d4c8", "#cfc3ac", "#eae6dc"]), 0.95)
    h, w = z1 - z0, x1 - x0
    if kind < 0.42:
        dz = h * R.uniform(0.18, 0.62)
        b.box(cl, x0, x1, y + .05, y + .07, z1 - dz, z1)
        for z in np.arange(z1 - dz, z1, .047):
            b.box(cl, x0, x1, y + .024, y + .05, z, z + .012)
    elif kind < 0.82:
        for a, c in ((x0, x0 + w * .24), (x1 - w * .24, x1)):
            n = 5
            for i in range(n):
                xa, xb = a + (c - a) * i / n, a + (c - a) * (i + 1) / n
                o = 0.03 if i % 2 else 0
                b.poly(cl, [(xa, y + .08 + o, z0), (xb, y + .11 - o, z0), (xb, y + .11 - o, z1), (xa, y + .08 + o, z1)])
    if lit:
        light(b, "POINT", ((x0 + x1) / 2, y + deep * .55, z0 + h * .75), R.uniform(70, 125) * max(.5, w * h / 1.6), R.choice(["#ffcf8f", "#ffd9a6", "#ffe0b8"]), .12)


def sash(b, x0, x1, z0, z1, y, frame, rise=0.0, cols=1, rows=2, lit=None, sill=None, t=0.055, meet=True, deep=1.4):
    """a window set back in its opening: frame, glazing bars, wavy glass, a room behind"""
    # Projecting stops and a sloping bottom rail catch a thin line of sunlight.
    for x in (x0, x1 - t * .52):
        bar(b, frame, x, x + t * .52, z0, z1 - rise, y - .05, .036)
    b.along_x(frame, [(y-.126,z0), (y-.04,z0), (y-.04,z0+.056), (y-.126,z0+.03)], x0, x1)
    if not rise: bar(b, frame, x0, x1, z1-.034, z1, y - .05, .052)
    bar(b, frame, x0, x0 + t, z0, z1 - rise, y); bar(b, frame, x1 - t, x1, z0, z1 - rise, y)
    bar(b, frame, x0, x1, z0, z0 + t * 1.3, y)
    if rise:
        out = arch_top(x0, x1, z1 - rise, rise); inn = arch_top(x0 + t, x1 - t, z1 - rise, rise - t)
        for i in range(len(out) - 1):
            b.poly(frame, [top_y(out[i], y - .05), top_y(out[i + 1], y - .05), top_y(inn[i + 1], y - .05), top_y(inn[i], y - .05)])
    else:
        bar(b, frame, x0, x1, z1 - t, z1, y)
    for i in range(1, cols):
        cx = x0 + (x1 - x0) * i / cols
        bar(b, frame, cx - .016, cx + .016, z0, z1 - (rise * .12 if rise else 0), y, .03)
    for j in range(1, rows):
        cz = z0 + (z1 - z0) * j / rows
        k = .03 if (meet and rows == 2) or (meet and j == rows // 2) else .016
        bar(b, frame, x0, x1, cz - k, cz + k, y, .045 if k > .02 else .03)
    g = glass()
    if rise:
        b.poly(g, [(x0, y - .012, z0), (x1, y - .012, z0)] + [top_y(p, y - .012) for p in arch_top(x0, x1, z1 - rise, rise)])
    else:
        b.poly(g, [(x0, y - .012, z0), (x1, y - .012, z0), (x1, y - .012, z1), (x0, y - .012, z1)])
    if lit is None:
        lit = NIGHT and R.random() < .62
    room(b, x0, x1, z0, z1, y, lit and NIGHT, deep)
    if sill:
        b.box(sill, x0 - .09, x1 + .09, y - .31, y - .02, z0 - .1, z0)


def cornice(b, mat, x0, x1, z, h=0.55, out=0.45, brackets=0, dentil=True, ends=0.1):
    """projecting cornice with a moulded profile"""
    prof = [(0.02, z), (-.08, z), (-.08, z + h * .22), (-out * .45, z + h * .36), (-out * .5, z + h * .55), (-out * .9, z + h * .72), (-out, z + h * .8), (-out, z + h), (0.3, z + h)]
    b.along_x(mat, prof, x0 - ends, x1 + ends)
    if dentil:
        n = max(3, int((x1 - x0) / .2))
        for i in range(n):
            cx = x0 + (x1 - x0) * (i + .5) / n
            b.box(mat, cx - .055, cx + .055, -out * .42, 0, z + h * .2, z + h * .38)
    for i in range(brackets):
        cx = x0 + .12 + (x1 - x0 - .24) * i / max(1, brackets - 1)
        b.along_x(mat, [(0, z - .4), (-.1, z - .36), (-.14, z - .12), (-out * .82, z + h * .5), (-out * .82, z + h * .72), (0, z + h * .72)], cx - .07, cx + .07)


def awning(b, mat, x0, x1, z, drop=0.62, out=1.05, valance=0.2):
    b.poly(mat, [(x0, -out, z - drop), (x1, -out, z - drop), (x1, -.02, z), (x0, -.02, z)])
    b.poly(mat, [(x0, -out, z - drop - valance), (x1, -out, z - drop - valance), (x1, -out, z - drop), (x0, -out, z - drop)])
    b.poly(mat, [(x0, -.02, z), (x0, -.02, z - drop), (x0, -out, z - drop)])
    b.poly(mat, [(x1, -.02, z - drop), (x1, -.02, z), (x1, -out, z - drop)])
    rod = metal("#8b8f94", .4)
    for x in (x0 + .03, x1 - .03):
        b.tube(rod, (x, -out, z - drop), (x, 0, z - drop - .1), .014, n=6)


def goose(b, x, z, out=0.55, c="#1f2226"):
    """gooseneck sign lamp"""
    m = metal(c, .45)
    pts = [(x, 0, z), (x, -out * .5, z + .2), (x, -out * .9, z + .14), (x, -out, z - .02)]
    for p, q in zip(pts, pts[1:]):
        b.tube(m, p, q, .016, n=6)
    b.lathe(m, x, -out, [(.03, z + .02), (.06, z - .03), (.15, z - .13)], 12)
    if NIGHT:
        b.ball(glow("#ffe2b0", 25), (x, -out, z - .11), .05, 8)
        light(b, "SPOT", (x, -out - .1, z - .1), 95, "#ffd9a0", .05, (34, 0, 0), 125)


def wall_lamp(b, x, z, y=0.0, c="#1f2226"):
    m = metal(c, .45)
    b.box(m, x - .05, x + .05, y - .04, y, z - .1, z + .14)
    b.tube(m, (x, y, z + .1), (x, y - .2, z + .16), .014, n=6)
    b.lathe(m, x, y - .2, [(.02, z + .2), (.09, z + .12), (.09, z + .1)], 8)
    b.lathe(glow("#ffdca6", 14) if NIGHT else plain("#efe9da", .3), x, y - .2, [(.075, z + .1), (.055, z - .1), (0.01, z - .12)], 8)
    if NIGHT:
        light(b, "POINT", (x, y - .3, z), 22, "#ffcf90", .06)


# ---------------------------------------------------------------- shopfronts
GOODS = ["#b8463a", "#d9a441", "#3f6d8c", "#5d8a55", "#e3dccb", "#7a4d74", "#2f3b45", "#c97b4a", "#d8d2c4", "#8a5a3b"]


def shop_room(b, x0, x1, z1, y, wallc="#cbb796", floorc="#8a6a4a", deep=3.6, style="cafe", lamp="#ffd9a0", lit=True):
    """the inside of a shop, seen through its window"""
    w = x1 - x0
    wl, fl, ce = plaster(wallc, .15), wood(floorc, .4, .14, 0), plain("#d9d3c6", .9)
    b.poly(wl, [(x0, y + deep, 0), (x1, y + deep, 0), (x1, y + deep, z1), (x0, y + deep, z1)])
    b.poly(wl, [(x0, y, 0), (x0, y + deep, 0), (x0, y + deep, z1), (x0, y, z1)])
    b.poly(wl, [(x1, y + deep, 0), (x1, y, 0), (x1, y, z1), (x1, y + deep, z1)])
    b.poly(fl, [(x0, y, .02), (x1, y, .02), (x1, y + deep, .02), (x0, y + deep, .02)])
    b.poly(ce, [(x0, y + deep, z1), (x1, y + deep, z1), (x1, y, z1), (x0, y, z1)])
    dk, lt = wood("#4e3524", .5), wood("#a47a4f", .5)
    if style in ("cafe", "bar", "bakery"):
        b.box(dk if style == "bar" else lt, x0 + .1, x0 + w * .62, y + 2.0, y + 2.55, 0, 1.05)
        b.box(plain("#e8e2d6" if style != "bar" else "#2a2422", .25), x0 + .06, x0 + w * .64, y + 1.94, y + 2.6, 1.05, 1.1)
        for r in range(3):
            zz = 1.5 + r * .42
            b.box(dk, x0 + .15, x1 - .3, y + deep - .32, y + deep - .02, zz, zz + .04)
            xx = x0 + .22
            while xx < x1 - .5:
                bw = R.uniform(.06, .12); bh = R.uniform(.16, .32)
                if style == "bar":
                    b.tube(plain(R.choice(["#5b2c16", "#2f4a2a", "#a86a24", "#d8c9a0", "#38221a", "#7c8f94"]), .15, .8), (xx, y + deep - .16, zz + .04), (xx, y + deep - .16, zz + .04 + bh), .035, .018, 7)
                else:
                    b.box(plain(R.choice(GOODS), .5), xx - bw / 2, xx + bw / 2, y + deep - .25, y + deep - .1, zz + .04, zz + .04 + bh * .7)
                xx += bw + R.uniform(.02, .09)
        for i in range(max(1, int(w / 1.5))):          # a table by the window
            cx = x0 + .7 + i * 1.5
            if cx > x1 - .4: break
            b.tube(dk, (cx, y + .8, 0), (cx, y + .8, .72), .03, n=8); b.lathe(lt, cx, y + .8, [(.02, .76), (.34, .76), (.34, .72), (.02, .72)], 16)
            porcelain = plain("#f3e6cd", .27)
            for dx in (-.17, .17):
                b.tube(porcelain, (cx+dx, y+.8, .76), (cx+dx, y+.8, .773), .105)
                b.tube(porcelain, (cx+dx, y+.8, .774), (cx+dx, y+.8, .88), .044, .058)
                b.tube(dk, (cx+dx, y+.8, .88), (cx+dx, y+.8, .885), .048)
            for sx in (-.52, .52):
                for dx in (-.13, .13):
                    b.box(dk, cx + sx + dx - .018, cx + sx + dx + .018, y + .65, y + .69, 0, .43)
                    b.box(dk, cx + sx + dx - .018, cx + sx + dx + .018, y + .94, y + .98, 0, .43)
                b.box(dk, cx + sx - .17, cx + sx + .17, y + .65, y + .98, .42, .46)
                b.box(dk, cx + sx + (.13 if sx > 0 else -.17), cx + sx + (.17 if sx > 0 else -.13), y + .65, y + .98, .46, .88)
    elif style == "books":
        for k in range(int(w / .95) + 1):
            xa = x0 + .05 + k * .95; xb = min(xa + .9, x1 - .05)
            if xb - xa < .3: break
            for r in range(6):
                zz = .15 + r * .4
                b.box(dk, xa, xb, y + deep - .35, y + deep - .02, zz, zz + .035)
                xx = xa + .03
                while xx < xb - .05:
                    bw = R.uniform(.025, .055); bh = R.uniform(.2, .33)
                    b.box(plain(R.choice(GOODS), .6), xx, xx + bw * .92, y + deep - .28, y + deep - .06, zz + .035, zz + .035 + bh); xx += bw
        b.box(lt, x0 + .3, x1 - .3, y + .3, y + .9, 0, .55)
        xx = x0 + .4
        while xx < x1 - .6:
            b.box(plain(R.choice(GOODS), .5), xx, xx + .2, y + .4, y + .43, .55, .55 + R.uniform(.26, .34)); xx += R.uniform(.26, .36)
    elif style == "clothes":
        for cx in np.arange(x0 + .5, x1 - .3, 1.05):     # window mannequins, then rails of clothes
            c1 = plain(R.choice(GOODS), .9); sk = plain("#e9e2d8", .4)
            b.tube(sk, (cx, y + .6, .1), (cx, y + .6, .85), .03, n=8); b.lathe(c1, cx, y + .6, [(.2, .55), (.16, .95), (.13, 1.12), (.2, 1.4), (.05, 1.5)], 14)
            b.ball(sk, (cx, y + .6, 1.64), .1, 10, (.85, .95, 1.2))
        for z in (1.0, 1.95):
            b.tube(metal("#b9bcc0", .3), (x0 + .2, y + deep - .5, z + .5), (x1 - .2, y + deep - .5, z + .5), .015, n=6)
            xx = x0 + .25
            while xx < x1 - .3:
                b.box(plain(R.choice(GOODS), .9), xx, xx + .05, y + deep - .7, y + deep - .3, z - .25, z + .44); xx += R.uniform(.07, .12)
    elif style == "barber":
        for cx in np.arange(x0 + .7, x1 - .3, 1.2):
            b.box(plain("#7d1f1f", .35), cx - .27, cx + .27, y + 1.4, y + 1.95, .5, .64); b.box(plain("#7d1f1f", .35), cx - .25, cx + .25, y + 1.88, y + 2.0, .64, 1.25)
            b.tube(metal("#c9ccd0", .2), (cx, y + 1.7, 0), (cx, y + 1.7, .5), .07, n=12)
            b.box(plain("#cfd8dc", .05, .9), cx - .35, cx + .35, y + deep - .06, y + deep - .02, 1.1, 2.1)
    power = 95 if not NIGHT else 80
    n = max(1, round(w / 1.4))
    for i in range(n):
        cx = x0 + w * (i + .5) / n
        b.tube(metal("#222426", .5), (cx, y + 1.0, z1), (cx, y + 1.0, z1 - .55), .008, n=5, caps=False)
        b.lathe(metal("#26282b", .4), cx, y + 1.0, [(.02, z1 - .5), (.14, z1 - .68)], 12)
        b.ball(glow(lamp, 18), (cx, y + 1.0, z1 - .66), .055, 8)
    if lit:
        a = light(b, "AREA", ((x0 + x1) / 2, y + 1.7, z1 - .06), power * max(.6, w / 3), lamp, min(w, 2.4), (0, 0, 0))


def door(b, x0, x1, z1, y, frame, leaf=None, transom=0.5, glassy=True, handle="#c9a86a", panels=False, deep=2.5):
    """a recessed door with a transom light above it"""
    t = .07; leaf = leaf or frame
    zd = z1 - transom if transom else z1
    bar(b, frame, x0, x0 + t, 0, z1, y); bar(b, frame, x1 - t, x1, 0, z1, y); bar(b, frame, x0, x1, z1 - t, z1, y)
    if transom:
        bar(b, frame, x0, x1, zd - t, zd, y)
        b.poly(glass(), [(x0 + t, y - .02, zd), (x1 - t, y - .02, zd), (x1 - t, y - .02, z1 - t), (x0 + t, y - .02, z1 - t)])
    xa, xb = x0 + t, x1 - t; top = zd - (t if transom else t)
    st, k = .11, .24
    if glassy:
        bar(b, leaf, xa, xa + st, .03, top, y - .01, .045); bar(b, leaf, xb - st, xb, .03, top, y - .01, .045)
        bar(b, leaf, xa + st, xb - st, .03, .03 + k * 1.3, y - .01, .045); bar(b, leaf, xa + st, xb - st, top - st, top, y - .01, .045)
        b.poly(glass(), [(xa + st, y - .03, .03 + k * 1.3), (xb - st, y - .03, .03 + k * 1.3), (xb - st, y - .03, top - st), (xa + st, y - .03, top - st)])
    else:
        bar(b, leaf, xa, xb, .03, top, y - .01, .045)
        if panels:
            pw = (xb - xa - .34) / 2
            for px in (xa + .11, xb - .11 - pw):
                for pz0, pz1 in ((.25, .85), (1.02, top - .16)):
                    b.box(leaf, px, px + pw, y - .075, y - .05, pz0, pz1)
    hm = metal(handle, .25)
    b.box(hm, xb - .09, xb - .05, y - .13, y - .1, .92, 1.28)
    b.box(plain("#9c968c", .8, snow=True), x0 - .04, x1 + .04, y - .28, y, 0, .035)


def shopfront(b, x0, x1, z1, frame, y=0.32, door_at=0.5, door_w=1.0, bulk=0.55, style="cafe", wallc="#cbb796", lamp="#ffd9a0",
              tile=None, transom=0.55, leaf=None, floorc="#8a6a4a", mull=1.5):
    """glazed shopfront between two piers, with the shop lit behind it. door_at 0..1, or None"""
    w = x1 - x0; t = .085
    dx0 = dx1 = None
    if door_at is not None:
        dx0 = x0 + (w - door_w) * door_at; dx1 = dx0 + door_w
        if door_at < .02: dx0, dx1 = x0, x0 + door_w
        if door_at > .98: dx0, dx1 = x1 - door_w, x1
    segs = [(x0, x1)] if dx0 is None else [s for s in ((x0, dx0), (dx1, x1)) if s[1] - s[0] > .15]
    base = tile or frame
    zt = z1 - transom if transom else z1
    for a, c in segs:
        b.box(base, a, c, y - .1, y + .1, 0, bulk)
        b.box(frame, a, c, y - .16, y + .05, bulk, bulk + .07)
        n = max(1, round((c - a) / mull))
        for i in range(n + 1):
            mx = a + (c - a) * i / n
            xa = min(max(mx - t / 2, a), c - t)
            bar(b, frame, xa, xa + t, bulk + .07, z1, y + .03, .11)
        if transom:
            bar(b, frame, a, c, zt - .04, zt + .04, y + .03, .1)
        bar(b, frame, a, c, z1 - t, z1, y + .03, .11)
        b.poly(glass(reflect=.16), [(a, y, bulk), (c, y, bulk), (c, y, z1), (a, y, z1)])
        if bulk > .3 and not tile:       # raised panels under the glass
            for i in range(n):
                p0, p1 = a + (c - a) * i / n + .14, a + (c - a) * (i + 1) / n - .14
                if p1 - p0 > .2:
                    b.box(frame, p0, p1, y - .13, y - .1, .12, bulk - .1)
    if dx0 is not None:
        door(b, dx0, dx1, z1, y + .06, frame, leaf, transom=max(.3, transom or .3))
    shop_room(b, x0, x1, z1 + .15, y + .12, wallc, floorc, style=style, lamp=lamp)


def fascia(b, x0, x1, z0, z1, mat, letters, name, sub=None, face="serif", trim=None, out=0.12, size=None, lamps=2, subface="sans"):
    """the sign band over a shopfront"""
    b.box(mat, x0, x1, -out, .05, z0, z1)
    if trim:
        b.box(trim, x0 - .03, x1 + .03, -out - .06, .05, z1, z1 + .08); b.box(trim, x0 - .03, x1 + .03, -out - .03, .05, z0 - .05, z0)
    h = z1 - z0
    if name:
        zc = (z0 + z1) / 2 + (h * .13 if sub else 0)
        text(b, name, (x0 + x1) / 2, -out - .02, zc, size or h * (.6 if sub else .74), letters, face, (x1 - x0) * .9)
    if sub:
        text(b, sub, (x0 + x1) / 2, -out - .008, z0 + h * .2, h * .22, letters, subface, (x1 - x0) * .86, .006, spacing=1.12)
    for i in range(lamps):
        goose(b, x0 + (x1 - x0) * (i + .5) / lamps, z1 + .4, out=.55)


def blade(b, x, z, name, bg, fg, w=0.8, h=0.8, face="serif", side=1, sub=None):
    """hanging sign on a bracket. It is turned to face the viewer so it can be read"""
    m = metal("#1e2023", .4)
    b.tube(m, (x, 0, z + h / 2 + .1), (x, -.5, z + h / 2 + .1), .02, n=6)
    b.box(m, x - w / 2 - .02, x + w / 2 + .02, -.53, -.47, z - h / 2 - .02, z + h / 2 + .02)
    b.box(bg, x - w / 2, x + w / 2, -.545, -.46, z - h / 2, z + h / 2)
    lines = name.split("\n"); n = len(lines)
    for i, ln in enumerate(lines):
        text(b, ln, x, -.555, z + (h * (.1 if sub else 0)) + (n - 1 - 2 * i) * h * .36 / n, h * .62 / n, fg, face, w * .86, .006)
    if sub:
        text(b, sub, x, -.555, z - h * .36, h * .12, fg, "sans", w * .86, .004)
    if NIGHT:
        light(b, "POINT", (x, -1.0, z + h * .6), 14, "#ffe0b0", .05)


# ---------------------------------------------------------------- whole buildings
def shell(b, mat, x0, x1, z1, deep=1.5, roof=None):
    """sides and a shallow flat roof: a deeper one would show above the parapet from this camera"""
    b.poly(mat, [(x0, deep, 0), (x0, 0, 0), (x0, 0, z1), (x0, deep, z1)])
    b.poly(mat, [(x1, 0, 0), (x1, deep, 0), (x1, deep, z1), (x1, 0, z1)])
    r = roof or plain("#4b4a48", .95, snow=True)
    b.poly(r, [(x0, .3, z1 - .35), (x1, .3, z1 - .35), (x1, deep, z1 - .35), (x0, deep, z1 - .35)])


_ARCHES = [0]


def lintel(b, mat, x0, x1, z, rise=0.0, kind="flat", y=0.0, key=None):
    """hood over a window: flat stone, brick arch, or a moulded hood"""
    if kind == "arch" or (rise and kind != "hood"):
        _ARCHES[0] += 1; y -= .005 * (_ARCHES[0] % 3)          # arches that touch must not share a plane, or the overlap renders black
        o = arch_top(x0 - .16, x1 + .16, z - rise, rise + .2, 16); i = arch_top(x0, x1, z - rise, rise, 16)
        for a in range(len(o) - 1):
            b.poly(mat, [top_y(o[a], y - .063), top_y(o[a + 1], y - .063), top_y(i[a + 1], y - .063), top_y(i[a], y - .063)])
            b.poly(mat, [top_y(o[a + 1], y - .063), top_y(o[a], y - .063), top_y(o[a], y), top_y(o[a + 1], y)])
        if key:
            cx = (x0 + x1) / 2
            b.along_y(key, [(cx - .07, z - .02), (cx + .07, z - .02), (cx + .11, z + .26), (cx - .11, z + .26)], y - .1, y)
    elif kind == "hood":
        b.along_x(mat, [(y, z + .02), (y - .06, z + .02), (y - .08, z + .14), (y - .2, z + .2), (y - .2, z + .27), (y, z + .3)], x0 - .14, x1 + .14)
        for bx in (x0 - .06, x1 + .06):
            b.box(mat, bx - .05, bx + .05, y - .1, y, z - .16, z + .1)
    else:
        b.box(mat, x0 - .13, x1 + .13, y - .035, y, z, z + .22)


def commercial(x_px, w_px, o):
    """a two- or three-storey King Street building. o = options"""
    b = Batch(x_px / S, o.get("y", 0.0))
    w = w_px / S
    wallm = o["wall"]; trim = o.get("trim") or paint("#e9e2d2"); frame = o.get("frame") or paint("#2a2d31", .4)
    g = o.get("ground", 3.7); fh = o.get("floor", 3.0); up = o.get("up", 1)
    top = g + fh * up + o.get("parapet", .75)
    pier = o.get("pier", .28)
    fz0, fz1 = g - .72, g - .08                                   # sign band
    shop = o.get("shops")
    # upstairs
    holes, wins = [], []
    n = o.get("bays", max(2, round(w / 1.45))); ww = o.get("ww", .95); wh = o.get("wh", 1.75); rise = o.get("rise", 0)
    for f in range(up):
        z0 = g + .62 + fh * f; rs = o.get("rises", [rise] * up)[f]
        for i in range(n):
            cx = w * (i + .5) / n if not o.get("inset") else o["inset"] + (w - 2 * o["inset"]) * (i + .5) / n
            h = (cx - ww / 2, cx + ww / 2, z0, z0 + wh, rs)
            holes.append(h); wins.append(h)
    wall(b, wallm, 0, w, g, top, holes, reveal=.2, rev=o.get("reveal"))
    for h in wins:
        sash(b, h[0], h[1], h[2], h[3], .2, o.get("sash") or frame, h[4], o.get("cols", 1), o.get("rows", 2), sill=o.get("sill") or trim)
        lintel(b, o.get("lintelm") or trim, h[0], h[1], h[3], h[4], o.get("lintel", "flat"), key=o.get("key"))
    if o.get("quoins"):
        q = o["quoins"]; z = g
        i = 0
        while z < top - .5:
            l = .34 if i % 2 else .22
            b.box(q, 0, l, -.03, .02, z, z + .28); b.box(q, w - l, w, -.03, .02, z, z + .28); z += .31; i += 1
    if o.get("pilasters"):
        for i in range(n + 1):
            cx = min(max(w * i / n, .14), w - .14)
            b.box(wallm, cx - .14, cx + .14, -.1, .02, g, top - .3)
    if o.get("belt", True) and up > 1:
        for f in range(1, up):
            b.box(trim, 0, w, -.05, 0, g + fh * f + .12, g + fh * f + .26)
    # ground floor
    b.box(o.get("pierm") or wallm, 0, pier, -.05, .5, 0, g); b.box(o.get("pierm") or wallm, w - pier, w, -.05, .5, 0, g)
    b.box(o.get("pierm") or wallm, 0, w, 0, .4, fz0 - .02, g + .02)
    k = len(shop)
    for i, s in enumerate(shop):
        a, c = pier + (w - 2 * pier) * s.get("a", i / k), pier + (w - 2 * pier) * s.get("b", (i + 1) / k)
        if i: a += .1
        if i < k - 1: c -= .1
        if i < k - 1: b.box(o.get("pierm") or wallm, c, c + .2, -.03, .5, 0, fz0)
        shopfront(b, a, c, fz0 - .06, s.get("frame") or frame, door_at=s.get("door", .5), door_w=s.get("door_w", 1.0), bulk=s.get("bulk", .5), style=s.get("style", "cafe"),
                  wallc=s.get("wallc", "#cbb796"), lamp=s.get("lamp", "#ffd9a0"), tile=s.get("tile"), transom=s.get("transom", .5), leaf=s.get("leaf"), mull=s.get("mull", 1.5))
        e0, e1 = (a - pier * .8 if i == 0 else a - .06), (c + pier * .8 if i == k - 1 else c + .06)
        fascia(b, e0, e1, fz0, fz1, s["sign"], s["fg"], s["name"], s.get("sub"), s.get("face", "serif"), s.get("strim") or trim, lamps=s.get("lamps", 2), size=s.get("size"))
        if s.get("awning"):
            awning(b, s["awning"], a - .05, c + .05, fz0 - .06, s.get("adrop", .55), s.get("aout", .95))
        if s.get("blade"):
            bl = s["blade"]; blade(b, (c if bl.get("right", True) else a), g + 1.0, bl["name"], s["sign"], s["fg"], bl.get("w", .75), bl.get("h", .75), s.get("face", "serif"))
    if o.get("ground_cornice", True):
        b.along_x(trim, [(0.02, g - .04), (-.16, g - .04), (-.2, g + .04), (-.26, g + .1), (-.26, g + .16), (0.02, g + .2)], -.02, w + .02)
    # roofline
    kind = o.get("top", "cornice")
    if kind == "cornice":
        cornice(b, o.get("cornm") or trim, 0, w, top - .62, .62, .5, o.get("brackets", max(3, n + 1)))
    elif kind == "brick":
        cm = o.get("cap") or stone("#a79c89")
        m = max(6, int(w / .3))
        for i in range(m):
            cx = w * (i + .5) / m; b.box(wallm, cx - .07, cx + .07, -.09, 0, top - .62, top - .3)
        b.box(wallm, 0, w, -.12, .02, top - .32, top - .12); b.box(cm, -.05, w + .05, -.18, .32, top - .12, top)
    elif kind == "gable":
        cx = w / 2; gm = o.get("cap") or trim
        b.along_y(wallm, [(cx - w * .26, top - .2), (cx + w * .26, top - .2), (cx + w * .2, top + .35), (cx, top + .72), (cx - w * .2, top + .35)], -.02, .3)
        cornice(b, gm, 0, w, top - .55, .45, .36, 0)
    elif kind == "flat":
        b.box(o.get("cap") or metal("#3a3d41", .5), -.03, w + .03, -.08, .35, top - .14, top)
    shell(b, o.get("side") or wallm, 0, w, top - (.1 if kind == "cornice" else .15))
    if o.get("plaque"):
        text(b, o["plaque"], w / 2, -.02, top - .95, .3, trim, "roman", w * .5, .02)
    b.flush()
    return top


# ---------------------------------------------------------------- lighting, camera, render
def world():
    sc = bpy.context.scene
    w = bpy.data.worlds.new("w"); sc.world = w
    w.use_nodes = True
    t = w.node_tree; t.nodes.clear()
    o = t.nodes.new("ShaderNodeOutputWorld"); bg = t.nodes.new("ShaderNodeBackground")
    tc = t.nodes.new("ShaderNodeTexCoord"); sep = t.nodes.new("ShaderNodeSeparateXYZ"); cr = t.nodes.new("ShaderNodeValToRGB")
    t.links.new(tc.outputs["Generated"], sep.inputs[0]); t.links.new(sep.outputs[2], cr.inputs[0])
    stops = ([(0.0, "#2a3047"), (0.12, "#263052"), (0.6, "#121a33")] if NIGHT else
             [(0.0, "#e9eef2"), (0.1, "#d3e1ec"), (0.55, "#8fb3d6")] if WINTER else
             [(0.0, "#f3e9d8"), (0.09, "#cfe0ee"), (0.5, "#6f9fd2")])
    cr.color_ramp.elements.new(0.5)
    for e, (p, c) in zip(cr.color_ramp.elements, stops):
        e.position = p; e.color = lin(c)
    t.links.new(cr.outputs[0], bg.inputs[0]); t.links.new(bg.outputs[0], o.inputs[0])
    bg.inputs[1].default_value = .55 if NIGHT else 1.22
    li = bpy.data.lights.new("sun", "SUN")
    li.energy = .46 if NIGHT else (2.9 if WINTER else 5.2); li.color = (.6, .7, 1) if NIGHT else ((1, .93, .84) if WINTER else (1, .86, .69)); li.angle = math.radians(3 if NIGHT else 1.3)
    so = bpy.data.objects.new("sun", li); sc.collection.objects.link(so)
    from mathutils import Vector
    so.rotation_euler = Vector((.62, .78, -.80)).to_track_quat("-Z", "Y").to_euler()


def reflections(x0, x1):
    """the other side of the street: only seen mirrored in the windows"""
    b = Batch()
    # Anchor each bay to world coordinates, even when baking one tile by itself.
    for bay in range(math.floor(x0 / 7) - 3, math.ceil(x1 / 7) + 3):
        r = random.Random(bay * 167 + 5)
        x, w, h = bay * 7, r.uniform(6.3, 7), r.uniform(7, 16)
        b.box(plain(r.choice(["#8b5a45", "#a08c74", "#6d5a50", "#b7a58d"]), .9), x, x + w - .2, -26, -23, 0, h)
        b.box(plain("#d8c6a8"), x, x + w, -23, -22.7, h - .35, h)
        for i in range(int(w / 1.6)):
            for j in range(int(h / 3)):
                b.box(glow("#ffcf8a", 2.5) if NIGHT and r.random() < .5 else plain("#27353c", .3), x + .5 + i * 1.6, x + 1.4 + i * 1.6, -23.02, -22.9, 1 + j * 3, 2.7 + j * 3)
    for o in b.flush("refl"):
        o.visible_shadow = False; o.visible_camera = False


def camera(px0, px1, y0=0, y1=640):
    sc = bpy.context.scene
    cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.sensor_fit = "HORIZONTAL"
    cam.ortho_scale = (px1 - px0) / S; cam.clip_end = 400
    o = bpy.data.objects.new("c", cam); sc.collection.objects.link(o); sc.camera = o
    o.rotation_euler = (math.radians(90) - TILT, 0, 0)
    d = np.array((0, math.cos(TILT), -math.sin(TILT)))
    z = (BASE - (y0 + y1) / 2) / S / math.cos(TILT)
    p = np.array(((px0 + px1) / 2 / S, 0, z)) - d * 90
    o.location = p
    return o


def render_device(c):
    # Factory reset clears the per-scene device on every bake.
    if os.environ.get("STREET_GPU"):
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = os.environ["STREET_GPU"]
        devices = prefs.get_devices_for_type(prefs.compute_device_type)
        for device in devices:
            device.use = device.type == prefs.compute_device_type
        if any(d.use for d in devices): c.device = "GPU"


def render(path, px0, px1, scale=1.5, samples=64, y0=0, y1=640, transparent=True):
    sc = bpy.context.scene
    camera(px0, px1, y0, y1)
    sc.render.engine = "CYCLES"
    c = sc.cycles; c.device = "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
    render_device(c)
    c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 7; c.diffuse_bounces = 3; c.glossy_bounces = 3
    c.transparent_max_bounces = 12; c.transmission_bounces = 4; c.sample_clamp_indirect = 4; c.caustics_reflective = False; c.caustics_refractive = False
    c.use_light_tree = True
    sc.render.film_transparent = transparent
    sc.render.resolution_x = round((px1 - px0) * scale); sc.render.resolution_y = round((y1 - y0) * scale); sc.render.resolution_percentage = 100
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast" if not NIGHT else "AgX - Base Contrast"
    sc.view_settings.exposure = .35 if not NIGHT else .75
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
