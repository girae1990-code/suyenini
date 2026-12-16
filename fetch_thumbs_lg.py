#!/usr/bin/env python3
"""Fetch large landscape thumbnails for the new big photo cards.

- Same source as fetch_thumbs.py (Instagram reel/post og:image), but saves
  a 640x400 landscape center-crop JPEG to thumbs-lg/<code>.jpg.
- Skips codes already present. Same stop rules: HTTP 429 or 5 consecutive
  og:image misses stops the run (likely a login wall / block).
- Progress logged incrementally to thumbs-lg/fetch-log.json.

Usage: python3 fetch_thumbs_lg.py [--limit N]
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
THUMB_DIR = f"{HOME}/workspace/suyenini-deploy/thumbs-lg"
LOG_PATH = os.path.join(THUMB_DIR, "fetch-log.json")
UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
      "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 "
      "Mobile/15E148 Safari/604.1")
SLEEP = 0.6
W, H = 640, 400


def log(msg):
    print(f"[{datetime.now().strftime('%H:%M:%S')}] {msg}", flush=True)


def fetch_page(code):
    url = f"https://www.instagram.com/reel/{code}/"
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
    tmp = os.path.join(THUMB_DIR, f".tmp-{code}.jpg")
    dest = os.path.join(THUMB_DIR, f"{code}.jpg")
    r = subprocess.run(["curl", "-sL", "--max-time", "25", "-A", UA,
                        img_url, "-o", tmp], capture_output=True, text=True,
                       timeout=40)
    if not os.path.exists(tmp) or os.path.getsize(tmp) < 2000:
        return False, "image download too small/missing"
    try:
        im = Image.open(tmp).convert("RGB")
    except Exception as e:
        return False, f"bad image: {e}"
    w, h = im.size
    # landscape center crop W:H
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
    log(f"already have {ok} large thumbs, fetching the rest")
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
