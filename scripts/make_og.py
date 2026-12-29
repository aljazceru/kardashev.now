#!/usr/bin/env python3
"""Draw assets/og.png, the 1200×630 card used by Open Graph and Twitter.

Needs Pillow. The site build only copies the PNG, so CI does not need this script.
  python3 scripts/make_og.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "assets" / "fonts"
OUT = ROOT / "assets" / "og.png"
W, H = 1200, 630


def ttf(name):
    src, dest = FONTS / f"{name}.woff2", Path("/tmp") / f"{name}.ttf"
    if not dest.exists() or dest.stat().st_mtime < src.stat().st_mtime:
        font = TTFont(src)
        font.flavor = None
        font.save(dest)
    return dest


def main():
    earth = Image.open(ROOT / "assets" / "earth" / "deep.webp").convert("RGB")
    scale = H / earth.height
    earth = earth.resize((round(earth.width * scale), H), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (W, H), "#02030a")
    canvas.paste(earth, (W - earth.width + 80, 0))

    shade = Image.new("L", (W, H), 0)
    draw_s = ImageDraw.Draw(shade)
    for x in range(W):
        # Keep the left readable; let the Earth show on the right.
        t = min(1, max(0, (x - 420) / 380))
        draw_s.line([(x, 0), (x, H)], fill=int(255 * (1 - t) ** 1.15))
    canvas = Image.composite(Image.new("RGB", (W, H), "#02030a"), canvas, shade)
    canvas = canvas.filter(ImageFilter.UnsharpMask(radius=1.2, percent=80, threshold=2))

    draw = ImageDraw.Draw(canvas)
    display = ImageFont.truetype(str(ttf("unbounded")), 54)
    display_sm = ImageFont.truetype(str(ttf("unbounded")), 28)
    body = ImageFont.truetype(str(ttf("inter")), 26)
    mono = ImageFont.truetype(str(ttf("martian-mono")), 20)

    # Same mark as the favicon: a gold sun and a blue orbit.
    cx, cy = 78, 86
    draw.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), fill="#ffb65c")
    draw.ellipse((cx - 28, cy - 12, cx + 28, cy + 12), outline="#9fd6ff", width=2)

    draw.text((120, 62), "Kardashev", font=display_sm, fill="#f1f4fb")
    draw.text((64, 210), "The climb to Type I", font=display, fill="#ffffff")
    draw.text((64, 290), "Every light was lit by someone.", font=body, fill="#c6d0e4")
    draw.text((64, 500), "19.02 TW    ·    K 0.7279    ·    526 times today's power", font=mono, fill="#ffc46b")
    draw.rectangle((0, H - 8, W, H), fill="#ffc46b")

    canvas.save(OUT, "PNG", optimize=True)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
