#!/usr/bin/env python3
"""Generate PWA icons: orange background, white bowl + 수연 text."""
import os
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.join(os.path.expanduser("~"), "workspace/suyenini-deploy/pwa")
FONT = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ORANGE_TOP = (234, 88, 12)     # #ea580c
ORANGE_BOT = (154, 52, 18)     # #9a3412
WHITE = (255, 255, 255)

def draw_icon(size, pad_ratio=0.0):
    # vertical gradient
    img = Image.new("RGB", (size, size), ORANGE_TOP)
    px = img.load()
    for y in range(size):
        t = y / max(size - 1, 1)
        c = tuple(int(ORANGE_TOP[i] + (ORANGE_BOT[i] - ORANGE_TOP[i]) * t) for i in range(3))
        for x in range(size):
            px[x, y] = c
    d = ImageDraw.Draw(img)
    s = size * (1 - 2 * pad_ratio)
    ox = oy = size * pad_ratio
    def X(v): return ox + v * s
    def Y(v): return oy + v * s
    # steam curls
    w = max(4, int(s * 0.035))
    for cx in (0.38, 0.50, 0.62):
        pts = []
        for i in range(41):
            t = i / 40
            x = cx + 0.035 * __import__("math").sin(t * 6.28)
            y = 0.24 - t * 0.13
            pts.append((X(x), Y(y)))
        d.line(pts, fill=WHITE, width=w, joint="curve")
    # bowl: half-disc + rim
    d.pieslice([X(0.20), Y(0.24), X(0.80), Y(0.68)], start=0, end=180, fill=WHITE)
    d.rounded_rectangle([X(0.16), Y(0.42), X(0.84), Y(0.48)], radius=s*0.03, fill=WHITE)
    # bowl foot
    d.rounded_rectangle([X(0.39), Y(0.655), X(0.61), Y(0.695)], radius=s*0.02, fill=WHITE)
    # text 수연이네
    text = "수연이네"
    font_size = int(s * 0.14)
    font = ImageFont.truetype(FONT, font_size)
    bbox = d.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((X(0.5) - tw / 2 - bbox[0], Y(0.75) - bbox[1]), text, font=font, fill=WHITE)
    return img

master = draw_icon(512)
master.save(os.path.join(BASE, "icon-512.png"))
master.resize((192, 192), Image.LANCZOS).save(os.path.join(BASE, "icon-192.png"))
master.resize((180, 180), Image.LANCZOS).save(os.path.join(BASE, "apple-touch-icon.png"))
draw_icon(512, pad_ratio=0.12).save(os.path.join(BASE, "icon-maskable-512.png"))
print("icons written to", BASE)
