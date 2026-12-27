#!/usr/bin/env python3
"""
Final image pass: turn the Seedream 5.0 Pro (OpenRouter) enhanced originals in
assets/ai/*.jpg into the responsive derivatives the site actually serves.

For every assets/ai/<name>.jpg:
  - deletes any previous public/images/<name>-* derivatives
  - writes <name>-{w}.{avif,webp,jpg} at 480 / 800 / 1200 / 1600 / 2048 px wide
  - records { width, height, widths, ratio } in src/generated/images.json

Run: python3 scripts/process_ai_images.py            (all AI images)
     python3 scripts/process_ai_images.py --preview  (also write before/after sheets)
     python3 scripts/process_ai_images.py hero-band  (single image)
"""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
AI = ROOT / "assets" / "ai"
ORIG = ROOT / "assets" / "originals" / "images"
OUT = ROOT / "public" / "images"
MANIFEST = ROOT / "src" / "generated" / "images.json"
PREVIEW = ROOT / "assets" / "ai-preview"

WIDTH_TIERS = [480, 800, 1200, 1600, 2048]


def widths_for(w: int) -> list[int]:
    ws = [t for t in WIDTH_TIERS if t <= w]
    if w not in ws:
        ws.append(w)
    return sorted(set(ws))


def export(name: str, shorten: bool = False) -> dict:
    src = AI / f"{name}.jpg"
    im = Image.open(src).convert("RGB")
    W, H = im.size
    widths = widths_for(W)
    OUT.mkdir(parents=True, exist_ok=True)

    # remove stale derivatives from any previous run
    for old in OUT.glob(f"{name}-*"):
        if old.suffix.lower() in {".jpg", ".jpeg", ".webp", ".avif"} and old.stem.rsplit("-", 1)[-1].isdigit():
            old.unlink()

    for w in widths:
        h = round(H * w / W)
        frame = im if w == W else im.resize((w, h), Image.Resampling.LANCZOS)
        frame.save(OUT / f"{name}-{w}.jpg", quality=86, optimize=True, progressive=True, subsampling=1)
        frame.save(OUT / f"{name}-{w}.webp", quality=82, method=6)
        frame.save(OUT / f"{name}-{w}.avif", quality=55, speed=6)

    return {"width": W, "height": H, "widths": widths, "ratio": round(W / H, 4)}


def preview_sheet(name: str):
    from scripts_preview_helpers import make_sheet  # local helper, optional

    PREVIEW.mkdir(parents=True, exist_ok=True)
    make_sheet(ORIG / f"{name}.jpg", AI / f"{name}.jpg", PREVIEW / f"{name}-original-vs-ai.jpg")


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    do_preview = "--preview" in sys.argv
    names = args or sorted(p.stem for p in AI.glob("*.jpg"))

    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
    for name in names:
        t0 = time.time()
        meta = export(name)
        manifest[name] = meta
        print(f"{name:24s} {meta['width']}x{meta['height']} -> {meta['widths']}  ({time.time() - t0:.1f}s)")
        if do_preview:
            preview_sheet(name)

    manifest = dict(sorted(manifest.items()))
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print("manifest:", len(manifest), "images")


if __name__ == "__main__":
    main()
