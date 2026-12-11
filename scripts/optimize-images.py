"""Turn the raw Higgsfield PNGs in assets/raw into web-ready WebP files in public/img.

Run: python scripts/optimize-images.py
Cutouts keep alpha and are trimmed to their visible bounds; every file gets a full and a small width.
"""
from pathlib import Path
from PIL import Image

RAW = Path("assets/raw")
OUT = Path("public/img")
OUT.mkdir(parents=True, exist_ok=True)

# name: (widths, trim transparent margin, quality)
JOBS = {
    "tidemother": ((1600, 900), False, 80),
    "tidemother-depth": ((800,), False, 85),
    "lighthouse": ((700, 360), True, 82),
    "fog": ((2400, 1200), False, 70),
    "gaunt-choir": ((1100, 600), True, 82),
    "wickmoth": ((1800, 900), True, 80),
    "saltjaw": ((1100, 600), True, 82),
    "hollow-warden": ((1100, 600), True, 82),
    "rustcrown": ((1400, 700), True, 82),
    "saltjaw-climb": ((1400, 700), True, 82),
    "gaunt-hands": ((1800, 900), True, 82),
    "warden-cling": ((900, 500), True, 82),
    "cover-1": ((1000, 520), False, 84),
    "cover-2": ((1000, 520), False, 84),
    "cover-3": ((1000, 520), False, 84),
    "lore-sky": ((2400, 1200), False, 72),
    "lore-city": ((2400, 1200), True, 80),
    "lore-rocks": ((2400, 1200), True, 80),
    "coast-map": ((2400, 1200), False, 78),
}


def clean_saltjaw_ledge(im: Image.Image) -> Image.Image:
    """Seedream drew a thin glass ledge line across the climb pose; drop it wherever the creature isn't."""
    px = im.load()
    w, h = im.size
    for y in range(int(h * 0.33), int(h * 0.42)):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            above = px[x, max(0, y - 12)][3]
            below = px[x, min(h - 1, y + 12)][3]
            if above < 20 and below < 20:
                px[x, y] = (0, 0, 0, 0)
    return im


for name, (widths, trim, q) in JOBS.items():
    im = Image.open(RAW / f"{name}.png")
    im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
    if name == "saltjaw-climb":
        im = clean_saltjaw_ledge(im)
    if trim and im.mode == "RGBA":
        bbox = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        if bbox:
            im = im.crop(bbox)
    for i, w in enumerate(widths):
        out = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        suffix = "" if i == 0 else f"-{w}"
        path = OUT / f"{name}{suffix}.webp"
        out.save(path, "WEBP", quality=q, method=6)
        print(f"{path}  {out.size}  {path.stat().st_size // 1024} KB")
