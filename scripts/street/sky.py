"""sky.py - dev tool. Paints the drifting clouds, and the hazy skyline behind the street, into art/."""
import os, sys
import numpy as np
from PIL import Image

ART = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "art"))


def smooth(t): return t * t * t * (t * (t * 6 - 15) + 10)


def layer(w, h, cx, cy, rng):
    """one octave of noise that repeats sideways every w pixels"""
    g = rng.random((cy + 2, cx)); x = np.arange(w) * cx / w; y = np.arange(h) * cy / h
    x0, y0 = x.astype(int), y.astype(int); fx, fy = smooth(x - x0), smooth(y - y0)[:, None]; x1 = (x0 + 1) % cx
    a = g[y0][:, x0] * (1 - fx) + g[y0][:, x1] * fx; b = g[y0 + 1][:, x0] * (1 - fx) + g[y0 + 1][:, x1] * fx
    return a * (1 - fy) + b * fy


def fbm(w, h, cx, cy, octaves, rng, gain=.52):
    out, amp, tot = 0, 1.0, 0
    for i in range(octaves): out = out + amp * layer(w, h, cx * 2 ** i, cy * 2 ** i, rng); tot += amp; amp *= gain
    return out / tot


def clouds(w=2400, h=420, seed=11):
    rng = np.random.default_rng(seed); n = fbm(w, h, 7, 3, 8, rng); big = fbm(w, h, 4, 1, 3, rng); wx = fbm(w, h, 14, 6, 5, rng)
    sx = (np.arange(w)[None, :] + (wx - .5) * 130).astype(int) % w; n = np.take_along_axis(n, np.broadcast_to(sx, n.shape), 1)      # billow the edges
    y = np.linspace(0, 1, h)[:, None]; d = n * .72 + big * .42 - (.60 + .10 * np.abs(y - .45) * 2); d = np.clip(d / .20, 0, 1.6)
    d *= np.clip(y / .10, 0, 1) * np.clip((1 - y) / .22, 0, 1)
    a = np.clip(d, 0, 1) ** .8
    above = sum(np.roll(np.roll(d, k * 5, 0), k * 5, 1) for k in range(1, 9)) / 8                 # cloud between here and the sun
    lit = np.exp(-1.15 * above) * .75 + .25 * np.exp(-.7 * d)
    lit = np.clip((lit - .28) / .6, 0, 1)[..., None]
    col = np.array([150, 166, 188]) * (1 - lit) + np.array([255, 252, 246]) * lit
    img = np.dstack([col, a * 235]).clip(0, 255).astype("uint8")
    Image.fromarray(img, "RGBA").save(os.path.join(ART, "clouds.webp"), "WEBP", quality=80, method=6, alpha_quality=75)


def skyline(png, out, haze, k):
    """distance haze over a rendered skyline: heavier toward the ground"""
    im = np.asarray(Image.open(png)).astype(float); h = im.shape[0]; t = (k + (.92 - k) * np.linspace(0, 1, h) ** 1.6)[:, None, None]
    im[..., :3] = im[..., :3] * (1 - t) + np.array(haze) * t; Image.fromarray(im.clip(0, 255).astype("uint8"), "RGBA").save(out, "WEBP", quality=76, method=6)


if __name__ == "__main__":
    os.makedirs(ART, exist_ok=True); clouds()
