#!/usr/bin/env python3
"""Fetch Instagram reel/post cover thumbnails for all 882 recipes.

- Reads ~/workspace/recipe-all/recipes-cleaned.json, extracts the Instagram
  code from each recipe link (reel/<code>/ or p/<code>/).
- Fetches the reel page with an iPhone UA, reads only the first 120KB
  (og:image sits near byte ~19KB), parses og:image, downloads the image
  as-is (URL signature breaks if size params are changed), then resizes
  locally with PIL to a 160x160 center-cropped square JPEG.
- Saves to ~/workspace/suyenini-deploy/thumbs/<code>.jpg
- Sequential, ~0.6s pause between recipes. One retry per failure.
- Stops immediately on HTTP 429 or 5 consecutive og:image misses
  (likely a login wall / block).
- Progress is logged incrementally to thumbs/fetch-log.json.
- Already-present thumbs are skipped (safe to re-run).

Usage: python3 fetch_thumbs.py [--limit N]
"""
import html as htmlmod
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime

from PIL import Image

HOME = os.path.expanduser("~")
RECIPES = f"{HOME}/workspace/recipe-all/recipes-cleaned.json"
THUMB_DIR = f"{HOME}/workspace/suyenini-deploy/thumbs"
LOG_PATH = os.path.join(THUMB_DIR, "fetch-log.json")
UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
      "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 "
      "Mobile/15E148 Safari/604.1")
SLEEP = 0.6


def log(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}", flush=True)


def run(cmd, timeout=30):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)


def fetch_page(code):
    """Return (http_code, head_html) for a reel/post page, first 120KB only."""
    url = f"https://www.instagram.com/reel/{code}/"
    # --write-out prints the HTTP code; head -c caps the download.
    cmd = ("curl -sL --max-time 25 -A '%s' -w '\\nHTTPCODE:%%{http_code}' '%s' "
           "| head -c 130000" % (UA, url))
    r = subprocess.run(cmd, shell=True, capture_output=True, text=True,
                       timeout=40)
    out = r.stdout or ""
    m = re.search(r"HTTPCODE:(\d+)\s*$", out)
    http_code = m.group(1) if m else "?"
    body = re.sub(r"\nHTTPCODE:\d+\s*$", "", out)
    return http_code, body


def get_og_image(body):
    m = re.search(r'og:image" content="([^"]+)"', body)
    if not m:
        return None
    return htmlmod.unescape(m.group(1))


def download_and_resize(img_url, code):
    """Download the og:image as-is, resize to 160x160 center crop, save.
    Also saves a 640x400 landscape version to thumbs-lg/ for the big
    photo cards (first screen redesign, 2026-12-15)."""
    tmp = os.path.join(THUMB_DIR, f".tmp-{code}.jpg")
    dest = os.path.join(THUMB_DIR, f"{code}.jpg")
    lg_dir = os.path.join(os.path.dirname(THUMB_DIR), "thumbs-lg")
    r = run(["curl", "-sL", "--max-time", "25", "-A", UA, img_url, "-o", tmp])
    if not os.path.exists(tmp) or os.path.getsize(tmp) < 2000:
        return False, "image download too small/missing"
    try:
        im = Image.open(tmp).convert("RGB")
    except Exception as e:
        return False, f"bad image: {e}"
    w, h = im.size
    s = min(w, h)
    im160 = im.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2))
    im160 = im160.resize((160, 160), Image.LANCZOS)
    im160.save(dest, quality=82)
    try:
        os.makedirs(lg_dir, exist_ok=True)
        ch = int(w * 400 / 640)
        if ch > h:
            cw = int(h * 640 / 400)
            x0 = (w - cw) // 2
            im_lg = im.crop((x0, 0, x0 + cw, h))
        else:
            y0 = (h - ch) // 2
            im_lg = im.crop((0, y0, w, y0 + ch))
        im_lg = im_lg.resize((640, 400), Image.LANCZOS)
        im_lg.save(os.path.join(lg_dir, f"{code}.jpg"), quality=80)
    except Exception as e:
        print(f"  (large thumb failed for {code}: {e})")
    os.remove(tmp)
    return True, os.path.getsize(dest)


def main():
    limit = None
    if "--limit" in sys.argv:
        limit = int(sys.argv[sys.argv.index("--limit") + 1])
    recipes = json.load(open(RECIPES))
    os.makedirs(THUMB_DIR, exist_ok=True)

    log_data = {"started": datetime.now().isoformat(), "results": {}}
    if os.path.exists(LOG_PATH):
        try:
            old = json.load(open(LOG_PATH))
            if isinstance(old, dict) and "results" in old:
                log_data["results"] = old["results"]
        except Exception:
            pass

    codes = []
    for rec in recipes:
        m = re.search(r"instagram\.com/(?:reel|p)/([\w-]+)/?", rec.get("l", ""))
        if m:
            codes.append((rec.get("n", "?"), m.group(1), rec.get("l", "")))
    log(f"total recipes with code: {len(codes)}")
    if limit:
        codes = codes[:limit]
        log(f"limited to first {limit}")

    ok = sum(1 for _, c, _ in codes
             if os.path.exists(os.path.join(THUMB_DIR, f"{c}.jpg")))
    log(f"already have {ok} thumbs, fetching the rest")
    consecutive_miss = 0
    processed = 0
    for name, code, link in codes:
        dest = os.path.join(THUMB_DIR, f"{code}.jpg")
        if os.path.exists(dest):
            log_data["results"][code] = {"name": name, "status": "ok",
                                         "note": "already present"}
            continue
        processed += 1
        status, note = "failed", ""
        for attempt in (1, 2):
            try:
                http_code, body = fetch_page(code)
            except Exception as e:
                http_code, body = "?", ""
                note = f"page fetch error: {e}"
            if http_code == "429":
                log("HTTP 429 — stopping immediately")
                log_data["finished"] = datetime.now().isoformat()
                log_data["stopped"] = "http 429"
                json.dump(log_data, open(LOG_PATH, "w"),
                          ensure_ascii=False, indent=1)
                print("STOPPED: http 429")
                return 2
            og = get_og_image(body) if body else None
            if not og:
                note = f"no og:image (http {http_code})"
                if attempt == 1:
                    time.sleep(SLEEP)
                    continue
                break
            good, note2 = download_and_resize(og, code)
            if good:
                status, note = "ok", f"{note2} bytes"
                break
            note = note2
            if attempt == 1:
                time.sleep(SLEEP)
        log_data["results"][code] = {"name": name, "status": status,
                                     "note": note, "link": link}
        if status == "ok":
            consecutive_miss = 0
        else:
            consecutive_miss += 1
            log(f"FAIL {name} ({code}): {note}")
            if consecutive_miss >= 5:
                log("5 consecutive og:image misses — likely a login wall, stopping")
                log_data["finished"] = datetime.now().isoformat()
                log_data["stopped"] = "5 consecutive misses (possible login wall)"
                json.dump(log_data, open(LOG_PATH, "w"),
                          ensure_ascii=False, indent=1)
                print("STOPPED: possible login wall")
                return 3
        if processed % 20 == 0:
            json.dump(log_data, open(LOG_PATH, "w"), ensure_ascii=False, indent=1)
            n_ok = sum(1 for v in log_data["results"].values()
                       if v["status"] == "ok")
            log(f"progress: {processed} attempted, {n_ok} ok so far")
        time.sleep(SLEEP)

    log_data["finished"] = datetime.now().isoformat()
    json.dump(log_data, open(LOG_PATH, "w"), ensure_ascii=False, indent=1)
    n_ok = sum(1 for v in log_data["results"].values() if v["status"] == "ok")
    n_fail = sum(1 for v in log_data["results"].values()
                 if v["status"] == "failed")
    print(f"DONE: ok={n_ok} failed={n_fail} total={len(log_data['results'])}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
