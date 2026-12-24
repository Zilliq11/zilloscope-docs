"""Draws the album covers of the media mode's illustration, into illustrations/covers/: invented tracks and original
pictures, since a real cover is protected. A cover is shown at 48 x 48 on Megazillo: large shapes, bright colours.

    python3 scripts/covers.py

Needs Pillow. Then draw the illustration again (illustrations/MAP.md, "Regenerating recordings").
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageDraw

OUTPUT = Path(__file__).resolve().parent.parent / 'illustrations/covers'
SIDE = 192      # the size of the files
SCALE = 4       # drawn larger, then reduced: smooth edges
S = SIDE * SCALE


def mix(a, b, t):
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def gradient(stops):
    """A vertical gradient, from (position 0..1, colour) stops"""
    image = Image.new('RGB', (1, S))
    for y in range(S):
        t = y / (S - 1)
        for (p, a), (q, b) in zip(stops, stops[1:]):
            if p <= t <= q:
                image.putpixel((0, y), mix(a, b, (t - p) / (q - p)))
                break
    return image.resize((S, S))


def horizon():
    """A striped sun that sets behind a grid"""
    image = gradient([(0, (38, 10, 92)), (0.4, (200, 30, 130)), (0.64, (255, 120, 60)), (1, (255, 120, 60))])
    ground = int(S * 0.64)
    radius, cx, cy = S * 0.3, S / 2, S * 0.5
    sun = gradient([(0, (255, 240, 110)), (0.35, (255, 225, 90)), (0.65, (255, 80, 110)), (1, (255, 80, 110))])
    mask = Image.new('L', (S, S))
    draw = ImageDraw.Draw(mask)
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=255)
    for top, height in ((0.47, 0.018), (0.535, 0.026), (0.6, 0.034)):
        draw.rectangle((0, S * top, S, S * (top + height)), fill=0)
    image.paste(sun, mask=mask)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, ground, S, S), fill=(22, 6, 60))
    width = S // 70
    for n in range(-9, 10):
        draw.line((cx + n * S * 0.05, ground, cx + n * S * 0.34, S), fill=(0, 220, 255), width=width)
    for n in range(6):
        y = ground + (S - ground) * (n / 5.4) ** 1.8
        draw.line((0, y, S, y), fill=(0, 220, 255), width=width)
    return image


def cosmos():
    """A planet and its ring, among the stars"""
    image = gradient([(0, (6, 12, 60)), (1, (20, 70, 130))])
    draw = ImageDraw.Draw(image)
    rng = random.Random(7)
    for _ in range(26):
        x, y, r = rng.randrange(S), rng.randrange(S), rng.choice((6, 8, 11))
        draw.ellipse((x - r, y - r, x + r, y + r), fill=(235, 245, 255))
    cx, cy, radius, tilt = S / 2, S / 2, S * 0.27, math.radians(-20)

    def ring(front):
        layer = Image.new('RGBA', (S, S))
        pen = ImageDraw.Draw(layer)
        for size, colour in ((0.47, (255, 225, 150, 255)), (0.4, (0, 0, 0, 0))):
            box = (cx - S * size, cy - S * size * 0.3, cx + S * size, cy + S * size * 0.3)
            pen.pieslice(box, 0 if front else 180, 180 if front else 360, fill=colour)
        turned = layer.rotate(-math.degrees(tilt), resample=Image.BICUBIC, center=(cx, cy))
        image.paste(turned, mask=turned)

    ring(front=False)
    planet = gradient([(0, (255, 170, 70)), (0.35, (255, 120, 60)), (0.65, (225, 60, 90)), (1, (150, 30, 110))])
    pen = ImageDraw.Draw(planet)
    for top, height, colour in ((0.34, 0.05, (255, 205, 120)), (0.47, 0.035, (255, 160, 100)),
                                (0.6, 0.05, (190, 40, 100))):
        pen.rectangle((0, S * top, S, S * (top + height)), fill=colour)
    mask = Image.new('L', (S, S))
    ImageDraw.Draw(mask).ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=255)
    image.paste(planet.rotate(-math.degrees(tilt), resample=Image.BICUBIC), mask=mask)
    ring(front=True)
    return image


OUTPUT.mkdir(parents=True, exist_ok=True)
for draw_cover in (horizon, cosmos):
    path = OUTPUT / f'{draw_cover.__name__}.png'
    draw_cover().resize((SIDE, SIDE), Image.LANCZOS).save(path, optimize=True)
    print(path.relative_to(OUTPUT.parent.parent), path.stat().st_size, 'bytes')
