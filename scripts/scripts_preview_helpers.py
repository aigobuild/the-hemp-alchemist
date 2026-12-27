"""Small helper used by scripts/process_ai_images.py to build before/after sheets."""
from __future__ import annotations

from pathlib import Path

from PIL import Image


def make_sheet(before_path: Path, after_path: Path, out_path: Path, height: int = 560) -> None:
    before = Image.open(before_path).convert("RGB")
    after = Image.open(after_path).convert("RGB")
    bw = round(before.width * height / before.height)
    aw = round(after.width * height / after.height)
    sheet = Image.new("RGB", (bw + aw + 36, height + 24), (243, 237, 223))
    sheet.paste(before.resize((bw, height), Image.Resampling.LANCZOS), (8, 12))
    sheet.paste(after.resize((aw, height), Image.Resampling.LANCZOS), (bw + 28, 12))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, quality=88, optimize=True)
