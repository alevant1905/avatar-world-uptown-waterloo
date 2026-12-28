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


def clouds(w=2400, h=400, seed=11):
    """A seamless bank of billows above a flatter, distant layer."""
    rng = np.random.default_rng(seed)
    x = np.arange(w)[None, :]
    y = np.linspace(0, 1, h)[:, None]
    warp = fbm(w, h, 17, 4, 6, rng, .58)
    billows = fbm(w, h, 10, 3, 8, rng, .57)
    sx = (x + (warp - .5) * 120).astype(int) % w
    sy = np.clip(y * (h - 1) + (warp - .5) * 65, 0, h - 1).astype(int)
    # Perspective compresses the lower cloud deck close to the horizon.
    deck = fbm(w, h, 7, 10, 6, rng)
    d = np.maximum(billows[sy, sx] - .45 - .42 * (y - .39) ** 2, 0) * 7
    d += np.maximum(deck - .44 - 1.8 * (y - .72) ** 2, 0) * 3
    d *= smooth(np.clip(y / .13, 0, 1)) * smooth(np.clip((1 - y) / .25, 0, 1))
    # Optical depth along the light ray. Short steps pick out the silver edges.
    above = sum(np.roll(d, (k, k), (0, 1)) for k in (2, 4, 7, 12, 19, 28, 40, 56)) / 8
    lit = np.clip(1.25 * np.exp(-1.35 * above) + .55 * (d - above), 0, 1)[..., None]
    col = np.array([132, 153, 180]) * (1 - lit) + np.array([255, 252, 245]) * lit
    img = np.dstack([col, (1 - np.exp(-2.5 * d)) * 255]).clip(0, 255).astype("uint8")
    Image.fromarray(img, "RGBA").save(os.path.join(ART, "clouds.webp"), "WEBP", quality=86, method=6, alpha_quality=82)


def skyline(png, out, haze, k):
    """distance haze over a rendered skyline: heavier toward the ground"""
    im = np.asarray(Image.open(png)).astype(float); h = im.shape[0]; t = (k + (.92 - k) * np.linspace(0, 1, h) ** 1.6)[:, None, None]
    im[..., :3] = im[..., :3] * (1 - t) + np.array(haze) * t; Image.fromarray(im.clip(0, 255).astype("uint8"), "RGBA").save(out, "WEBP", quality=76, method=6)


if __name__ == "__main__":
    os.makedirs(ART, exist_ok=True); clouds()
