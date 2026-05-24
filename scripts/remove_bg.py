"""Remove background from the portrait, keep only the subject, then apply
professional photo treatment: subtle contrast, sharpness, color grading,
and composite onto a refined radial-gradient background that matches the
site's dark/cyan theme."""

from pathlib import Path
from rembg import remove
from PIL import Image, ImageEnhance, ImageFilter, ImageDraw

PROJECT = Path(__file__).resolve().parent.parent
SRC = PROJECT / "public" / "nishtha.jpeg"
OUT_TRANSPARENT = PROJECT / "public" / "nishtha-cutout.png"
OUT_PRO = PROJECT / "public" / "nishtha-dark.jpeg"


def grade(img: Image.Image) -> Image.Image:
    """Subtle professional grade: lift contrast, slight desat, sharpen."""
    rgb = img.convert("RGBA")
    r, g, b, a = rgb.split()
    rgb_only = Image.merge("RGB", (r, g, b))

    # Light sharpening for crispness without looking harsh
    rgb_only = rgb_only.filter(ImageFilter.UnsharpMask(radius=1.2, percent=70, threshold=3))

    # Slight contrast boost
    rgb_only = ImageEnhance.Contrast(rgb_only).enhance(1.08)

    # Slightly desaturate for an editorial feel
    rgb_only = ImageEnhance.Color(rgb_only).enhance(0.88)

    # Tiny brightness lift on midtones
    rgb_only = ImageEnhance.Brightness(rgb_only).enhance(1.02)

    r2, g2, b2 = rgb_only.split()
    return Image.merge("RGBA", (r2, g2, b2, a))


def radial_background(size: tuple[int, int]) -> Image.Image:
    """Dark radial gradient with subtle cyan glow near the subject."""
    w, h = size
    bg = Image.new("RGB", (w, h), (6, 8, 14))
    overlay = Image.new("RGB", (w, h), (0, 0, 0))
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)

    cx, cy = w // 2, int(h * 0.42)
    max_r = int(min(w, h) * 0.55)

    # Soft cyan glow centered on the subject
    glow = Image.new("RGB", (w, h), (20, 50, 70))
    glow_mask = Image.new("L", (w, h), 0)
    gdraw = ImageDraw.Draw(glow_mask)
    for r in range(max_r, 0, -8):
        alpha = int(80 * (1 - r / max_r) ** 2)
        gdraw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=alpha)
    bg = Image.composite(glow, bg, glow_mask)

    # Vignette darkening edges
    vignette_mask = Image.new("L", (w, h), 0)
    vdraw = ImageDraw.Draw(vignette_mask)
    for r in range(int(max_r * 2.2), int(max_r * 0.9), -10):
        alpha = int(140 * ((r - max_r * 0.9) / (max_r * 1.3)) ** 2)
        vdraw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=alpha)
    bg = Image.composite(overlay, bg, vignette_mask)

    return bg


img = Image.open(SRC)
print(f"Input: {SRC} ({img.size})")

cutout = remove(img)
cutout.save(OUT_TRANSPARENT)
print(f"Wrote transparent cutout: {OUT_TRANSPARENT}")

graded = grade(cutout)
bg = radial_background(graded.size)
composite = bg.copy()
composite.paste(graded, mask=graded.split()[3])
composite.save(OUT_PRO, quality=92)
print(f"Wrote professional composite: {OUT_PRO}")
