#!/usr/bin/env python3
"""
The Hemp Alchemist — image enhancement pipeline.

Reads untouched originals from assets/originals/images/ and writes
enhanced, responsive derivatives to public/images/{name}-{width}.{avif,webp,jpg}
plus a manifest at src/generated/images.json.

Run:  python3 scripts/enhance_images.py            (all images)
      python3 scripts/enhance_images.py hero-band  (one image)
      python3 scripts/enhance_images.py --preview  (also write before/after sheets)

NOTE: this is the classical (non-AI) pre-pass. Its outputs live in
assets/classical-images/ and do not touch the live public/images/ set, which is
produced from assets/ai/ by scripts/process_ai_images.py.

Enhancement philosophy: clean, natural, true-to-product.
  - white balance: partial grey-world in linear light (removes yellow indoor cast
    without flattening the warm brand feel)
  - tone: luminance levels + gentle S-curve, optional shadow lift
  - local contrast (large-radius unsharp on luminance)
  - vibrance (protects already-saturated pixels)
  - detail: 2x Lanczos working copy + thresholded unsharp, then per-width resize + micro sharpen
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps
from scipy.ndimage import gaussian_filter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "originals" / "images"
OUT = ROOT / "assets" / "classical-images"
PREVIEW = ROOT / "assets" / "enhanced-preview"
MANIFEST = ROOT / "src" / "generated" / "images-classical.json"


# ----------------------------------------------------------------------------- helpers
def srgb_to_lin(x: np.ndarray) -> np.ndarray:
    return np.where(x <= 0.04045, x / 12.92, ((x + 0.055) / 1.055) ** 2.4)


def lin_to_srgb(x: np.ndarray) -> np.ndarray:
    x = np.clip(x, 0.0, None)
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * np.power(x, 1 / 2.4) - 0.055)


def luminance(rgb: np.ndarray) -> np.ndarray:
    return 0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2]


def load(path: Path) -> np.ndarray:
    im = Image.open(path).convert("RGB")
    im = ImageOps.exif_transpose(im)
    return np.asarray(im).astype(np.float64) / 255.0


def save_pil(arr: np.ndarray, mode: str | None = None) -> Image.Image:
    a = np.clip(arr * 255.0 + 0.5, 0, 255).astype(np.uint8)
    return Image.fromarray(a, mode)


def smoothstep(e0: float, e1: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - e0) / (e1 - e0 + 1e-9), 0.0, 1.0)
    return t * t * (3 - 2 * t)


# ----------------------------------------------------------------------------- ops
def white_balance(rgb: np.ndarray, strength: float, protect: float = 0.0, warm: float = 1.0) -> np.ndarray:
    """Bright-patch white balance in linear light.

    The brightest ~12% of pixels (background cards, marble, paper) define the
    illuminant. Gains pull that patch toward a slightly warm neutral so indoor
    yellow casts disappear without turning the brand cream cold.
    """
    lin = srgb_to_lin(rgb)
    L = luminance(lin)
    thr = np.percentile(L, 88)
    mask = L >= thr
    means = lin[mask].mean(axis=0) + 1e-6
    target = means.mean() * np.array([1.0, 1.0 - 0.008 * warm, 1.0 - 0.035 * warm])
    gains = np.clip(target / means, 0.78, 1.30)
    gains = 1.0 + (gains - 1.0) * strength * (1.0 - protect)
    return np.clip(lin_to_srgb(lin * gains), 0.0, 1.0)


def tone_levels(
    rgb: np.ndarray,
    lo_pct: float = 0.4,
    hi_pct: float = 99.7,
    contrast: float = 0.2,
    gamma: float = 1.0,
    shadow_lift: float = 0.0,
    sat: float = 1.0,
) -> np.ndarray:
    """Luminance levels + S-curve + optional shadow lift, hue-preserving."""
    L = luminance(rgb)
    lo, hi = np.percentile(L, [lo_pct, hi_pct])
    lo = max(0.0, lo - 0.004)
    hi = min(1.0, hi + 0.004)
    t = np.clip((L - lo) / max(hi - lo, 1e-4), 0.0, 1.0)

    if shadow_lift > 0:
        # lift darks with a smooth toe; leaves highlights untouched
        t = t + shadow_lift * (1 - t) ** 3 * (t ** 0.5)
    if gamma != 1.0:
        t = t ** gamma
    if contrast != 0:
        s = t * t * (3 - 2 * t)
        t = t + (s - t) * contrast

    ratio = (t + 1e-6) / (np.clip(L, 0, 1) * (hi - lo) + lo + 1e-6)
    out = rgb * ratio[..., None]
    # luminance-only scaling can drift hue at extremes; clamp then restore saturation gently
    out = np.clip(out, 0.0, 1.0)
    if sat != 1.0:
        L2 = luminance(out)[..., None]
        out = np.clip(L2 + (out - L2) * sat, 0.0, 1.0)
    return out


def vibrance(rgb: np.ndarray, amount: float) -> np.ndarray:
    if amount == 0:
        return rgb
    mx = rgb.max(axis=-1)
    mn = rgb.min(axis=-1)
    sat = (mx - mn) / (mx + 1e-6)
    boost = 1.0 + amount * (1.0 - sat) ** 1.5
    L = luminance(rgb)[..., None]
    out = L + (rgb - L) * boost[..., None]
    return np.clip(out, 0.0, 1.0)


def local_contrast(rgb: np.ndarray, sigma_frac: float, amount: float) -> np.ndarray:
    if amount == 0:
        return rgb
    L = luminance(rgb)
    sigma = max(2.0, min(rgb.shape[:2]) * sigma_frac)
    blurred = gaussian_filter(L, sigma=sigma)
    detail = L - blurred
    # soft-limit detail so halos can't run away
    detail = np.tanh(detail * 4.0) / 4.0
    L2 = np.clip(L + detail * amount, 0.0, 1.0)
    ratio = (L2 + 1e-5) / (L + 1e-5)
    return np.clip(rgb * ratio[..., None], 0.0, 1.0)


def unsharp(rgb: np.ndarray, radius: float, amount: float, threshold: float = 0.0) -> np.ndarray:
    if amount <= 0:
        return rgb
    L = luminance(rgb)
    blurred = gaussian_filter(L, sigma=radius)
    diff = L - blurred
    if threshold > 0:
        mask = smoothstep(0.0, threshold, np.abs(diff))
        diff = diff * mask
    L2 = np.clip(L + diff * amount, 0.0, 1.0)
    ratio = (L2 + 1e-5) / (L + 1e-5)
    return np.clip(rgb * ratio[..., None], 0.0, 1.0)


def paper_kick(rgb: np.ndarray, strength: float = 0.35, lo: float = 0.90) -> np.ndarray:
    """Gently ease the brightest, low-saturation pixels toward a warm paper white.

    Used on studio merch shots: the backdrop reads clean cream-white while garment folds keep shading.
    """
    L = luminance(rgb)
    mx = rgb.max(axis=-1)
    mn = rgb.min(axis=-1)
    sat = (mx - mn) / (mx + 1e-6)
    w = smoothstep(lo, 0.985, L) * (1.0 - smoothstep(0.02, 0.07, sat))
    paper = np.array([0.985, 0.976, 0.958])
    out = rgb + (paper - rgb) * (w * strength)[..., None]
    return np.clip(out, 0.0, 1.0)


# ----------------------------------------------------------------------------- recipes
# wb: white-balance strength (0..1). protect keeps part of the original cast.
# levels: (lo_pct, hi_pct, contrast, gamma, shadow_lift, sat)
# lc: (sigma_frac, amount)   sharp: (radius, amount, threshold)
RECIPES: dict[str, dict] = {
    "hero-band": dict(
        wb=0.85, levels=(0.3, 99.8, 0.18, 1.0, 0.03, 1.03),
        lc=(0.045, 0.18), sharp=(1.1, 0.5, 0.006), vibrance=0.10,
    ),
    "holiday-edition": dict(
        wb=0.7, levels=(0.3, 99.9, 0.16, 1.0, 0.03, 1.05),
        lc=(0.05, 0.16), sharp=(1.1, 0.5, 0.006), vibrance=0.12,
    ),
    "cat-bracelets": dict(
        wb=0.85, levels=(0.4, 99.9, 0.16, 1.0, 0.02, 1.03),
        lc=(0.03, 0.18), sharp=(1.1, 0.55, 0.006), vibrance=0.10,
    ),
    "cat-necklaces": dict(
        wb=0.55, levels=(0.3, 99.92, 0.12, 1.0, 0.0, 1.04),
        lc=(0.03, 0.18), sharp=(1.1, 0.55, 0.006), vibrance=0.10,
    ),
    "cat-anklets": dict(
        wb=0.75, levels=(0.3, 99.9, 0.14, 1.0, 0.02, 1.04),
        lc=(0.03, 0.18), sharp=(1.1, 0.55, 0.006), vibrance=0.10,
    ),
    "product-rose-quartz": dict(
        wb=0.85, levels=(0.4, 99.85, 0.20, 1.0, 0.02, 1.04),
        lc=(0.03, 0.22), sharp=(1.0, 0.6, 0.005), vibrance=0.10,
    ),
    "bracelets-hand-black": dict(
        wb=0.9, levels=(0.4, 99.9, 0.16, 0.97, 0.07, 1.04),
        lc=(0.035, 0.17), sharp=(1.1, 0.5, 0.006), vibrance=0.10,
    ),
    "bracelets-hand-white": dict(
        wb=0.8, levels=(0.4, 99.85, 0.22, 0.96, 0.08, 1.05),
        lc=(0.035, 0.17), sharp=(1.1, 0.5, 0.006), vibrance=0.10,
    ),
    "stones-tray": dict(
        wb=0.7, levels=(0.3, 99.9, 0.18, 1.0, 0.03, 1.04),
        lc=(0.035, 0.2), sharp=(1.1, 0.55, 0.006), vibrance=0.12,
    ),
    "merch-tee-white": dict(
        wb=0.18, protect=0.3, levels=(0.2, 99.95, 0.07, 0.92, 0.0, 1.0),
        lc=(0.0, 0.0), sharp=(1.0, 0.26, 0.01), vibrance=0.0, studio=dict(strength=0.4),
    ),
    "merch-oversized-white": dict(
        wb=0.18, protect=0.3, levels=(0.2, 99.95, 0.07, 0.92, 0.0, 1.0),
        lc=(0.0, 0.0), sharp=(1.0, 0.26, 0.01), vibrance=0.0, studio=dict(strength=0.4),
    ),
    "merch-tank-white": dict(
        wb=0.18, protect=0.3, levels=(0.2, 99.95, 0.07, 0.93, 0.0, 1.0),
        lc=(0.0, 0.0), sharp=(1.0, 0.26, 0.01), vibrance=0.0, studio=dict(strength=0.4),
    ),
    "merch-tee-sand": dict(
        wb=0.1, protect=0.4, levels=(0.2, 99.95, 0.10, 1.0, 0.0, 1.08),
        lc=(0.0, 0.0), sharp=(1.0, 0.26, 0.01), vibrance=0.05, studio=dict(strength=0.22, lo=0.925),
    ),
}

# name -> (output widths, output quality bump)
OUTPUTS: dict[str, list[int]] = {
    "hero-band": [640, 960, 1280, 1600, 2000, 2400],
    "holiday-edition": [640, 960, 1280, 1600, 2000],
    "cat-bracelets": [480, 720, 960, 1200],
    "cat-necklaces": [480, 720, 960, 1200],
    "cat-anklets": [480, 720, 960, 1200],
    "product-rose-quartz": [640, 960, 1280],
    "bracelets-hand-black": [480, 720, 1000],
    "bracelets-hand-white": [480, 720, 1000],
    "stones-tray": [480, 720, 900],
    "merch-tee-white": [480, 720, 960, 1200],
    "merch-oversized-white": [480, 720, 960, 1200],
    "merch-tank-white": [480, 720, 960, 1200],
    "merch-tee-sand": [480, 720, 960, 1200],
}


def enhance(name: str) -> np.ndarray:
    r = RECIPES[name]
    rgb = load(SRC / f"{name}.jpg")

    rgb = white_balance(rgb, r.get("wb", 0.0), r.get("protect", 0.0))
    rgb = tone_levels(rgb, *r.get("levels", (0.4, 99.7, 0.2, 1.0, 0.0, 1.0)))
    if r.get("studio"):
        st = r["studio"]
        rgb = paper_kick(rgb, strength=st.get("strength", 0.35), lo=st.get("lo", 0.90))
    rgb = vibrance(rgb, r.get("vibrance", 0.0))

    # Work at 2x for the spatial ops so sharpening has real detail to bite on
    h, w = rgb.shape[:2]
    hi = save_pil(rgb).resize((w * 2, h * 2), Image.Resampling.LANCZOS)
    rgb = np.asarray(hi).astype(np.float64) / 255.0

    lc_frac, lc_amt = r.get("lc", (0.0, 0.0))
    rgb = local_contrast(rgb, lc_frac, lc_amt)
    s_rad, s_amt, s_thr = r.get("sharp", (0.0, 0.0, 0.0))
    rgb = unsharp(rgb, s_rad * 2.0, s_amt, s_thr)
    return rgb


def write_variants(name: str, hi: np.ndarray):
    widths = OUTPUTS[name]
    H, W = hi.shape[:2]
    OUT.mkdir(parents=True, exist_ok=True)
    hi_im = save_pil(hi)
    written = []
    for w in widths:
        h = round(H * w / W)
        im = hi_im.resize((w, h), Image.Resampling.LANCZOS)
        arr = np.asarray(im).astype(np.float64) / 255.0
        arr = unsharp(arr, 0.55, 0.22, 0.004)  # final crisp at delivery size
        im = save_pil(arr)
        im.save(OUT / f"{name}-{w}.jpg", quality=86, optimize=True, progressive=True, subsampling=1)
        im.save(OUT / f"{name}-{w}.webp", quality=82, method=6)
        im.save(OUT / f"{name}-{w}.avif", quality=56, speed=6)
        written.append(w)
    return {"width": W // 2, "height": H // 2, "widths": written, "ratio": round((W // 2) / (H // 2), 4)}


def preview_sheet(name: str):
    """Before | after side by side for review."""
    PREVIEW.mkdir(parents=True, exist_ok=True)
    before = Image.open(SRC / f"{name}.jpg").convert("RGB")
    after = Image.open(OUT / f"{name}-{OUTPUTS[name][-2] if len(OUTPUTS[name]) > 1 else OUTPUTS[name][0]}.jpg").convert("RGB")
    th = 520
    bw = round(before.width * th / before.height)
    aw = round(after.width * th / after.height)
    sheet = Image.new("RGB", (bw + aw + 24, th + 24), (243, 237, 223))
    sheet.paste(before.resize((bw, th), Image.Resampling.LANCZOS), (8, 12))
    sheet.paste(after.resize((aw, th), Image.Resampling.LANCZOS), (bw + 16, 12))
    sheet.save(PREVIEW / f"{name}-before-after.jpg", quality=88)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    do_preview = "--preview" in sys.argv
    names = args or list(OUTPUTS.keys())

    manifest_path = MANIFEST
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}

    for name in names:
        t0 = time.time()
        hi = enhance(name)
        meta = write_variants(name, hi)
        manifest[name] = meta
        if do_preview:
            preview_sheet(name)
        print(f"{name:24s} {meta['width']}x{meta['height']} -> {len(meta['widths'])} widths  ({time.time()-t0:.1f}s)")

    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(dict(sorted(manifest.items())), indent=2) + "\n")


if __name__ == "__main__":
    main()
