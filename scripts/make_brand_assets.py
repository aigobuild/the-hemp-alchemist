#!/usr/bin/env python3
"""
Build brand raster assets from the traced emblem + brand fonts:
  public/brand/icon-64.png             favicon
  public/brand/icon-512.png            app icon / schema logo
  public/brand/apple-touch-icon.png    180px iOS icon
  public/brand/og-image.jpg            1200x630 social share card
  public/brand/emblem-ink.png          transparent emblem exports (optional reuse)
  public/brand/emblem-cream.png

Run: python3 scripts/make_brand_assets.py
Requires: imagemagick (`magick`) on PATH to rasterise the traced SVG emblem.
"""
from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "public" / "brand"
FONTS = ROOT / "assets" / "fonts"

INK = (33, 30, 26)
BARK = (27, 24, 21)
CREAM = (243, 237, 223)
CREAM_50 = (251, 248, 241)
BRASS = (201, 168, 106)
BRASS_200 = (227, 207, 163)

BEADS = [
    ("#A6722B", "#EDBE6C", "#5B3810"),
    ("#6E4E96", "#C2A8E2", "#3A2658"),
    ("#E7B5BB", "#FFE6E8", "#C48791"),
    ("#6F9C80", "#C4E4CE", "#3E6450"),
    ("#D7A03A", "#F9E2A2", "#96661A"),
    ("#2F4F95", "#86A6E4", "#182B5B"),
    ("#D6D1DF", "#FFFFFF", "#A29BB7"),
    ("#B5402A", "#F38E6A", "#78220F"),
    ("#26231F", "#8A837B", "#0A0908"),
    ("#D9D5CB", "#FFFFFF", "#A39E93"),
]


def magick(cmd: list[str]) -> None:
    subprocess.run(["magick", *cmd], check=True)


def emblem_png(svg: Path, height: int, tmp: Path, name: str) -> Image.Image:
    out = tmp / f"{name}.png"
    magick(["-background", "none", "-density", "900", str(svg), "-resize", f"x{height}", str(out)])
    return Image.open(out).convert("RGBA")


def hex_rgb(h: str):
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def rounded_mask(size: int, radius: int) -> Image.Image:
    m = Image.new("L", (size * 4, size * 4), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle((0, 0, size * 4 - 1, size * 4 - 1), radius=radius * 4, fill=255)
    return m.resize((size, size), Image.Resampling.LANCZOS)


def make_icon(size: int, cream: Image.Image) -> Image.Image:
    s = 1024
    canvas = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    # bark field with a soft violet glow at top
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32)
    glow = np.clip(1 - np.hypot((xx - s * 0.5) / (s * 0.7), (yy - s * 0.08) / (s * 0.55)), 0, 1) ** 2
    base = np.zeros((s, s, 3), dtype=np.float32)
    for i, c in enumerate(BARK):
        base[..., i] = c + (96 - c) * glow * 0.55
    base += np.random.default_rng(7).normal(0, 2.2, (s, s, 1))
    canvas = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    img.paste(canvas, (0, 0), rounded_mask(s, int(s * 0.225)))
    # hairline brass ring
    ring = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ring)
    rd.rounded_rectangle((26, 26, s - 27, s - 27), radius=int(s * 0.2), outline=BRASS + (150,), width=3)
    img.alpha_composite(ring)
    # cream emblem
    eh = int(s * 0.63)
    em = cream.resize((round(cream.width * eh / cream.height), eh), Image.Resampling.LANCZOS)
    img.alpha_composite(em, ((s - em.width) // 2, int(s * 0.5 - eh * 0.52)))
    return img.resize((size, size), Image.Resampling.LANCZOS)


def draw_tracked(draw: ImageDraw.ImageDraw, center_x: int, y: int, text: str, font: ImageFont.FreeTypeFont,
                 fill, tracking: float) -> int:
    widths = [draw.textlength(ch, font=font) for ch in text]
    total = sum(widths) + tracking * (len(text) - 1)
    x = center_x - total / 2
    for ch, w in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += w + tracking
    return int(total)


def draw_bead(img: Image.Image, cx: int, cy: int, r: int, base: str, light: str, dark: str) -> None:
    """Simple glossy sphere using radial gradients composited on an RGBA tile."""
    n = r * 2 + 4
    yy, xx = np.mgrid[0:n, 0:n].astype(np.float32)
    dx = (xx - (n - 1) / 2) / r
    dy = (yy - (n - 1) / 2) / r
    d = np.sqrt(dx * dx + dy * dy)
    alpha = np.clip((1.0 - d) * r / 1.3, 0, 1)
    b, l, k = [np.array(hex_rgb(c), dtype=np.float32) for c in (base, light, dark)]
    # base radial: darker at edge, base in the middle
    t = np.clip(d, 0, 1)[..., None]
    col = b * (1 - 0.35 * t) + k * (0.35 * t)
    # under-glow bottom right
    g = np.clip(1 - np.hypot(dx - 0.35, dy - 0.42) / 0.62, 0, 1)[..., None] ** 1.6
    col = col + (l - col) * g * 0.28
    # specular highlight
    s = np.clip(1 - np.hypot(dx + 0.34, dy + 0.44) / 0.34, 0, 1)[..., None] ** 1.4
    col = col + (255 - col) * s * 0.9
    tile = np.dstack([np.clip(col, 0, 255), alpha[..., None] * 255]).astype(np.uint8)
    tile_im = Image.fromarray(tile, "RGBA")
    img.alpha_composite(tile_im, (cx - n // 2, cy - n // 2))


def make_og(cream: Image.Image) -> Image.Image:
    W, H = 1200, 630
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    col = np.zeros((H, W, 3), dtype=np.float32) + np.array(BARK, dtype=np.float32)
    # violet glow top centre
    g1 = np.clip(1 - np.hypot((xx - W * 0.5) / (W * 0.42), (yy + 40) / (H * 0.55)), 0, 1) ** 2
    col += g1[..., None] * (np.array([104, 78, 140], np.float32) - BARK) * 0.62
    # brass glow bottom right
    g2 = np.clip(1 - np.hypot((xx - W * 0.94) / (W * 0.34), (yy - H * 1.02) / (H * 0.6)), 0, 1) ** 2
    col += g2[..., None] * (np.array([150, 118, 70], np.float32) - BARK) * 0.35
    # violet glow bottom left
    g3 = np.clip(1 - np.hypot((xx - W * 0.04) / (W * 0.3), (yy - H * 0.95) / (H * 0.5)), 0, 1) ** 2
    col += g3[..., None] * (np.array([84, 62, 112], np.float32) - BARK) * 0.4
    rng = np.random.default_rng(11)
    col += rng.normal(0, 2.0, (H, W, 1))
    img = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
    d = ImageDraw.Draw(img)

    # hairline border
    d.rectangle((26, 26, W - 27, H - 27), outline=BRASS + (90,), width=1)

    # emblem
    eh = 236
    em = cream.resize((round(cream.width * eh / cream.height), eh), Image.Resampling.LANCZOS)
    img.alpha_composite(em, ((W - em.width) // 2, 62))

    marcellus_sm = ImageFont.truetype(str(FONTS / "Marcellus-400.ttf"), 34)
    marcellus_xl = ImageFont.truetype(str(FONTS / "Marcellus-400.ttf"), 66)
    karla_sm = ImageFont.truetype(str(FONTS / "Karla-600.ttf"), 16)

    # wordmark
    draw_tracked(d, W // 2, 318, "THE HEMP ALCHEMIST", marcellus_xl, CREAM, 12)

    # rule with diamond
    d.line((W // 2 - 150, 420, W // 2 - 16, 420), fill=BRASS + (170,), width=1)
    d.line((W // 2 + 16, 420, W // 2 + 150, 420), fill=BRASS + (170,), width=1)
    d.polygon([(W // 2, 413), (W // 2 + 7, 420), (W // 2, 427), (W // 2 - 7, 420)], fill=BRASS_200 + (255,))

    # tagline
    draw_tracked(d, W // 2, 442, "Earth, knotted with intention.", marcellus_sm, BRASS_200, 2)

    # bead strand
    n = len(BEADS)
    r = 13
    gap = 46
    total = gap * (n - 1)
    y = 540
    d.line((W // 2 - total // 2 - 60, y, W // 2 + total // 2 + 60, y), fill=(255, 255, 255, 42), width=2)
    for i, (b, l, k) in enumerate(BEADS):
        draw_bead(img, W // 2 - total // 2 + i * gap, y, r + (4 if i % 3 == 1 else 0), b, l, k)

    # footer line
    draw_tracked(d, W // 2, 582, "HANDMADE IN WILMINGTON, NORTH CAROLINA", karla_sm, (243, 237, 223, 120), 4.2)

    return img.convert("RGB")


def main():
    BRAND.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as td:
        tmp = Path(td)
        cream = emblem_png(BRAND / "emblem-cream.svg", 1600, tmp, "cream")
        ink = emblem_png(BRAND / "emblem-ink.svg", 1600, tmp, "ink")

    # transparent PNG emblem exports (useful for listings / print)
    cream.save(BRAND / "emblem-cream.png")
    ink.save(BRAND / "emblem-ink.png")

    icon = make_icon(1024, cream)
    icon.resize((512, 512), Image.Resampling.LANCZOS).save(BRAND / "icon-512.png", optimize=True)
    icon.resize((64, 64), Image.Resampling.LANCZOS).save(BRAND / "icon-64.png", optimize=True)
    # apple touch icon: square, no transparency
    apple = Image.new("RGB", (1024, 1024), BARK)
    apple.paste(icon, (0, 0), icon)
    apple.resize((180, 180), Image.Resampling.LANCZOS).save(BRAND / "apple-touch-icon.png", optimize=True)

    og = make_og(cream)
    og.save(BRAND / "og-image.jpg", quality=90, optimize=True, progressive=True)
    print("brand assets written to", BRAND)


if __name__ == "__main__":
    main()
