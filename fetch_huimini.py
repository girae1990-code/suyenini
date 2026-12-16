#!/usr/bin/env python3
"""Fetch @hu_ee_mini (휴이미니) thumbnails for the baby-food page.

- 6 most recent posts (2026-07-14 ~ 2026-10-03, story excluded) as
  640x400 landscape center-crop JPEGs -> thumbs-huimini/<code>.jpg
- Profile picture (og:image of the profile page) -> huimini-avatar.jpg
- Same source/method as fetch_thumbs_lg.py (iPhone UA, og:image).
  Skips files already present. Small one-off run, not a cron.
"""
import html as htmlmod
import os
import re
import subprocess
import time
from datetime import datetime

from PIL import Image

BASE = os.path.dirname(os.path.abspath(__file__))
THUMB_DIR = os.path.join(BASE, "thumbs-huimini")
UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
      "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 "
      "Mobile/15E148 Safari/604.1")
SLEEP = 0.6
W, H = 640, 400

# Posts come from huimini-posts.json (newest first, max 6 shown).
# The auto-update job prepends new posts there and runs this script.
import json as _json
POSTS = _json.load(open(os.path.join(BASE, "huimini-posts.json")))


def log(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}", flush=True)


def get_og_image(page_url):
    cmd = ("curl -sL --max-time 25 -A '%s' '%s' | head -c 130000"
           % (UA, page_url))
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True,
                       timeout=40)
    m = re.search(r'og:image" content="([^"]+)"', r.stdout or "")
    return htmlmod.unescape(m.group(1)) if m else None


def download(img_url, tmp):
    r = subprocess.run(["curl", "-sL", "--max-time", "25", "-A", UA,
                        img_url, "-o", tmp], capture_output=True, text=True,
                       timeout=40)
    return os.path.exists(tmp) and os.path.getsize(tmp) >= 2000


def crop_landscape(src, dest):
    im = Image.open(src).convert("RGB")
    w, h = im.size
    ch = int(w * H / W)
    if ch > h:
        cw = int(h * W / H)
        x0 = (w - cw) // 2
        im = im.crop((x0, 0, x0 + cw, h))
    else:
        y0 = (h - ch) // 2
        im = im.crop((0, y0, w, y0 + ch))
    im = im.resize((W, H), Image.LANCZOS)
    im.save(dest, quality=80)
    return os.path.getsize(dest)


def main():
    os.makedirs(THUMB_DIR, exist_ok=True)
    ok = fail = 0
    for p in POSTS:
        code, kind, title, date = p["code"], p["kind"], p["title"], p["date"]
        dest = os.path.join(THUMB_DIR, f"{code}.jpg")
        if os.path.exists(dest):
            log(f"skip {title} ({code}) — already present")
            ok += 1
            continue
        url = f"https://www.instagram.com/{kind}/{code}/"
        og = get_og_image(url)
        if not og:
            log(f"FAIL {title} ({code}): no og:image")
            fail += 1
            continue
        tmp = os.path.join(THUMB_DIR, f".tmp-{code}.jpg")
        if not download(og, tmp):
            log(f"FAIL {title} ({code}): image download failed")
            fail += 1
            continue
        try:
            size = crop_landscape(tmp, dest)
        except Exception as e:
            log(f"FAIL {title} ({code}): bad image: {e}")
            fail += 1
            continue
        os.remove(tmp)
        log(f"ok {title} ({code}): {size} bytes")
        ok += 1
        time.sleep(SLEEP)
    # profile avatar (150x150 og:image, saved as-is)
    avatar = os.path.join(BASE, "huimini-avatar.jpg")
    if not os.path.exists(avatar):
        og = get_og_image("https://www.instagram.com/hu_ee_mini/")
        if og and download(og, avatar):
            log(f"ok avatar: {os.path.getsize(avatar)} bytes")
            ok += 1
        else:
            log("FAIL avatar")
            fail += 1
    else:
        log("skip avatar — already present")
        ok += 1
    print(f"DONE: ok={ok} failed={fail}")
    return 0 if fail == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
