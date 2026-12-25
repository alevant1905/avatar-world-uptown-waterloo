"""room.py - dev tool. Bakes the light that falls on every indoor room (plaster, floor sheen,
shadowed corners, window light) as a grey picture the game multiplies over the room drawings."""
import os, sys, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
import numpy as np
from PIL import Image
import kit as K
from kit import Batch

ART = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "art"))
PX = 218.0        # room px per metre
FLOOR = 516       # the wall meets the floor here


def wallm(n):
    s = K.Nodes(n); a = s.noise(2.2, 7, .6); f = s.noise(85, 3, .6)
    return s.out(s.pbr(s.ramp(a, [(.3, "#d9d9d9"), (.7, "#e6e6e6")]), .9, s.bump(f, .22, .004), spec=.2))


def floorm(n):
    s = K.Nodes(n); g = s.noise(2.2, 7, .65, stretch=(.8, 14, 1)); a = s.noise(1.3, 5, .6)
    return s.out(s.pbr(s.ramp(g, [(.25, "#bdbdbd"), (.55, "#dcdcdc"), (.8, "#efefef")]), s.math("ADD", .24, s.math("MULTIPLY", a, .22)), s.bump(g, .1, .004), spec=.5))


for night in (False, True):
    K.mode(night, False); K.reset(); w, h, d = 780 / PX, 2.75, 3.6; b = Batch(); W = wallm("wall"); F = floorm("floor")
    b.poly(W, [(0, 0, 0), (w, 0, 0), (w, 0, h), (0, 0, h)]); b.poly(F, [(0, -d, 0), (w, -d, 0), (w, 0, 0), (0, 0, 0)])
    b.poly(W, [(0, 0, 0), (0, -d, 0), (0, -d, h), (0, 0, h)][::-1]); b.poly(W, [(w, -d, 0), (w, 0, 0), (w, 0, h), (w, -d, h)][::-1])
    b.box(W, 0, w, -.018, 0, 0, .11)
    b.flush("room")
    b.poly(W, [(0, 0, h), (w, 0, h), (w, -d, h), (0, -d, h)])
    for o in b.flush("ceiling"):
        o.visible_camera = False       # the camera looks down through it
    K.light(b, "AREA", (w / 2, -1.2, h - .05), 34 if not night else 40, "#fff1dc" if not night else "#ffd2a0", 1.1)
    if not night: K.light(b, "AREA", (.05, -2.6, 1.7), 60, "#eef4ff", 1.3, (0, -72, -34))
    K.light(b, "AREA", (w / 2, -d + .1, 1.3), 12, "#ffffff", 3, (90, 0, 0))
    for o in bpy.data.objects:
        if o.type == "LIGHT": o.visible_camera = False
    sc = bpy.context.scene; sc.world = bpy.data.worlds.new("w"); sc.world.use_nodes = True; sc.world.node_tree.nodes["Background"].inputs[1].default_value = .12
    t = math.asin((640 - FLOOR) / PX / 2.6); cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; cam.ortho_scale = w; cam.sensor_fit = "HORIZONTAL"; o = bpy.data.objects.new("c", cam); sc.collection.objects.link(o); sc.camera = o
    o.rotation_euler = (math.radians(90) - t, 0, 0); z = (FLOOR - 320) / PX / math.cos(t); o.location = (w / 2, -math.cos(t) * 9, z + math.sin(t) * 9)
    c = sc.cycles; sc.render.engine = "CYCLES"; c.samples = 20; c.max_bounces = 4; c.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 1170, 960; sc.view_settings.view_transform = "Standard"
    p = os.path.join(ART, "_room.png"); sc.render.image_settings.file_format = "PNG"; sc.render.filepath = p; bpy.ops.render.render(write_still=True)
    im = np.asarray(Image.open(p).convert("RGB")).astype(float) / 255; k = np.percentile(im.mean(2), 88); im = np.clip(im / k, 0, 1); im = 1 - (1 - im) * (.9 if not night else 1.0)
    if night: im = im * np.array([.93, .85, .80])
    Image.fromarray((im * 255).astype("uint8")).save(os.path.join(ART, f"room-{'night' if night else 'day'}.webp"), "WEBP", quality=82, method=6); os.remove(p)
