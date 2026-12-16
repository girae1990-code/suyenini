#!/usr/bin/env python3
"""Rebuild suyenini site files and deploy to Vercel.

Usage: python3 deploy.py [--dry-run]
- Korean: template index.html + ~/workspace/recipe-all/recipes-cleaned.json
  -> site/index.html + site/data*.js
- English: template index-en.html + recipes-en.json (same folder)
  -> site/en.html + site/endata*.js  (served at /en and /en.html)
- Japanese: template index-jp.html + recipes-jp.json (same folder)
  -> site/jp.html + site/jpdata*.js  (served at /jp and /jp.html)
- Deploy: upload each file via Vercel connector upload_file, then create_deployment
  name=suyenini target=production. Production URL: https://suyenini.vercel.app
"""
import base64, hashlib, json, os, re, shutil, subprocess, sys
from build_seo import build_seo

HOME = os.path.expanduser("~")
TEAM_ID = "team_cq6YL8UgiSA4P7xAsfeJyGJ6"  # suyeninj team; required so uploads land in the team's scope (without it create_deployment fails with missing_files)
BASE = f"{HOME}/workspace/suyenini-deploy"
SITE = f"{BASE}/site"
PAGES = [
    # template, data, output html, chunk prefix, count regex -> replacement
    (f"{BASE}/index.html", f"{HOME}/workspace/recipe-all/recipes-cleaned.json",
     "index.html", "data", r"레시피 \d+개", "레시피 {count}개"),
    (f"{BASE}/index-en.html", f"{BASE}/recipes-en.json",
     "en.html", "endata", r"\d+ Korean Family Recipes|\d+ recipes",
     None),  # handled below
    (f"{BASE}/index-jp.html", f"{BASE}/recipes-jp.json",
     "jp.html", "jpdata", r"レシピ\d+品|レシピ \d+品",
     "レシピ{count}品"),
    (f"{BASE}/index-id.html", f"{BASE}/recipes-id.json", "id.html", "iddata", r"882", "{count}"),
    (f"{BASE}/index-es.html", f"{BASE}/recipes-es.json", "es.html", "esdata", r"882", "{count}"),
    (f"{BASE}/index-pt.html", f"{BASE}/recipes-pt.json", "pt.html", "ptdata", r"882", "{count}"),
    (f"{BASE}/index-th.html", f"{BASE}/recipes-th.json", "th.html", "thdata", r"882", "{count}"),
    (f"{BASE}/index-zh.html", f"{BASE}/recipes-zh.json", "zh.html", "zhdata", r"882", "{count}"),
    (f"{BASE}/index-tw.html", f"{BASE}/recipes-tw.json", "tw.html", "twdata", r"882", "{count}"),
    (f"{BASE}/index-vi.html", f"{BASE}/recipes-vi.json", "vi.html", "vidata", r"882", "{count}"),
    (f"{BASE}/index-fr.html", f"{BASE}/recipes-fr.json", "fr.html", "frdata", r"882", "{count}"),
    (f"{BASE}/index-de.html", f"{BASE}/recipes-de.json", "de.html", "dedata", r"882", "{count}"),
]

def build_page(template, data_path, out_html, prefix, count_pat, count_fmt):
    recipes = json.load(open(data_path))
    count = len(recipes)
    data_text = json.dumps(recipes, ensure_ascii=False, separators=(",", ":"))
    s = open(template).read()
    m = re.search(r'<script id="data" type="application/json">.*?</script>', s, re.S)
    head, rest = s[:m.start()], s[m.end():]
    if count_fmt:
        head = re.sub(count_pat, count_fmt.format(count=count), head)
        head = re.sub(r"韓国家庭料理\d+品", f"韓国家庭料理{count}品", head)
    else:
        head = re.sub(r"\d+ Korean Family Recipes", f"{count} Korean Family Recipes", head)
        head = re.sub(r"\d+ Korean family recipes", f"{count} Korean family recipes", head)
    step = 55000 if prefix == "endata" else (18000 if prefix in ("zhdata","twdata","thdata","jpdata") else 30000)
    chunks = [data_text[i:i+step] for i in range(0, len(data_text), step)]
    var = "__parts_" + prefix
    for i, c in enumerate(chunks):
        js = f"(window.{var}=window.{var}||[]).push(" + json.dumps(c, ensure_ascii=False) + ");"
        open(f"{SITE}/{prefix}{i}.js", "w").write(js)
    scripts = "".join(f'<script src="{prefix}{i}.js"></script>' for i in range(len(chunks)))
    assembler = f'<script>document.getElementById("data").textContent=(window.{var}||[]).join("");</script>'
    index = head + '<script id="data" type="application/json"></script>' + scripts + assembler + rest
    open(f"{SITE}/{out_html}", "w").write(index)
    # also refresh single-file template version
    single = head + '<script id="data" type="application/json">' + data_text + "</script>" + rest
    open(template, "w").write(single)
    names = [out_html] + [f"{prefix}{i}.js" for i in range(len(chunks))]
    print(f"built {out_html}: {count} recipes, {len(names)} files")
    return names

def copy_page(src_html, out_html, names):
    """Copy a page into site/, extracting large inline scripts to .js files
    so no single upload exceeds the CLI argument limit (~128KB)."""
    html = open(src_html).read()
    stem = out_html[:-5]
    n = 0
    def repl(m):
        nonlocal n
        body = m.group(1)
        if len(body.encode()) < 20000:
            return m.group(0)
        n += 1
        js_name = f"{stem}-inline{n}.js"
        open(f"{SITE}/{js_name}", "w").write(body)
        names.append(js_name)
        return f'<script src="{js_name}"></script>'
    html = re.sub(r'<script>(.*?)</script>', repl, html, flags=re.S)
    # also extract a large <style> block to a .css file if still big
    if len(html.encode()) > 70000:
        m = re.search(r'<style>(.*?)</style>', html, re.S)
        if m and len(m.group(1).encode()) > 5000:
            css_name = f"{stem}-inline.css"
            open(f"{SITE}/{css_name}", "w").write(m.group(1))
            names.append(css_name)
            html = html[:m.start()] + f'<link rel="stylesheet" href="{css_name}">' + html[m.end():]
    open(f"{SITE}/{out_html}", "w").write(html)
    names.append(out_html)


def build():
    os.makedirs(SITE, exist_ok=True)
    for f in os.listdir(SITE):
        p = os.path.join(SITE, f)
        if os.path.isdir(p):
            shutil.rmtree(p)
        else:
            os.remove(p)
    names = []
    for template, data_path, out_html, prefix, pat, fmt in PAGES:
        if not os.path.exists(data_path):
            print(f"skip {out_html}: no data file {data_path}")
            continue
        names += build_page(template, data_path, out_html, prefix, pat, fmt)
    # baby-food resource page: baby.html -> /baby, plus PDFs and cover images
    baby_src = f"{BASE}/baby"
    if os.path.exists(f"{BASE}/baby.html") and os.path.isdir(baby_src):
        copy_page(f"{BASE}/baby.html", "baby.html", names)
        for f in sorted(os.listdir(baby_src)):
            if f.lower().endswith((".pdf", ".jpg", ".png")):
                shutil.copy(os.path.join(baby_src, f), os.path.join(SITE, f))
                names.append(f)
        print("built baby.html +", len(names), "files so far")
    # book page: book.html -> /book, plus cover images
    book_src = f"{BASE}/book"
    if os.path.exists(f"{BASE}/book.html") and os.path.isdir(book_src):
        copy_page(f"{BASE}/book.html", "book.html", names)
        for f in sorted(os.listdir(book_src)):
            if f.lower().endswith((".jpg", ".png")):
                shutil.copy(os.path.join(book_src, f), os.path.join(SITE, f))
                names.append(f)
        print("built book.html")
    # PWA: manifest, service worker, install banner, icons
    pwa_src = f"{BASE}/pwa"
    for f in ["manifest.json", "sw.js", "pwa.js", "icon-192.png", "icon-512.png",
              "icon-maskable-512.png", "apple-touch-icon.png"]:
        shutil.copy(os.path.join(pwa_src, f), os.path.join(SITE, f))
        names.append(f)
    print("built PWA files")
    # 레시피 썸네일: thumbs/<인스타코드>.jpg (인스타 릴스 대표 이미지, 160x160)
    # fetch_thumbs.py로 수집. fetch-log.json은 배포에 넣지 않는다.
    thumbs_src = f"{BASE}/thumbs"
    if os.path.isdir(thumbs_src):
        os.makedirs(os.path.join(SITE, "thumbs"), exist_ok=True)
        for f in sorted(os.listdir(thumbs_src)):
            if f.lower().endswith(".jpg"):
                shutil.copy(os.path.join(thumbs_src, f),
                            os.path.join(SITE, "thumbs", f))
                names.append(f"thumbs/{f}")
        print("built thumbs:", sum(1 for n in names if n.startswith("thumbs/")))
    # 인기 메뉴 순위: 시간별 통계 크론이 갱신하는 popular.json (없으면 생략)
    pop_src = f"{BASE}/popular.json"
    if os.path.exists(pop_src):
        shutil.copy(pop_src, os.path.join(SITE, "popular.json"))
        names.append("popular.json")
        print("built popular.json")
    # Build canonical metadata, public recipe pages and crawler files on every deploy.
    korean_data = PAGES[0][1]
    if not os.path.isfile(korean_data):
        raise RuntimeError('Korean recipe data missing; refusing incomplete production deployment')
    with open(korean_data, encoding='utf-8') as f:
        names += build_seo(SITE, json.load(f))
    # clean URLs so /en serves en.html
    open(f"{SITE}/vercel.json", "w").write(json.dumps({"cleanUrls": True}))
    names.append("vercel.json")
    print(f"total {len(names)} files")
    return names

def vercel(tool, args):
    r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", tool,
                        "--arguments-json", json.dumps(args)],
                       capture_output=True, text=True, timeout=300)
    if r.returncode != 0:
        raise SystemExit(f"{tool} failed: {r.stdout[:500]} {r.stderr[:500]}")
    # MCP 도구는 실패해도 rc 0으로 isError JSON을 돌려줄 수 있다. 놓치면
    # create_deployment에서 missing_files(400)가 난다.
    try:
        payload = json.loads(r.stdout)
        if isinstance(payload, dict) and payload.get("isError"):
            raise SystemExit(f"{tool} isError: {r.stdout[:800]}")
    except SystemExit:
        raise
    except Exception:
        pass
    return r.stdout

def _create_deployment(files):
    """create_deployment를 시도하고 (성공여부, 원문출력)을 돌려준다.
    vercel()과 달리 isError여도 예외를 던지지 않는다 — missing_files를
    읽어 없는 파일만 올리고 재시도하기 위해서다."""
    args = {"teamId": TEAM_ID, "requestBody": {
        "name": "suyenini", "target": "production", "files": files,
        "projectSettings": {"framework": None}}}
    r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", "create_deployment",
                        "--arguments-json", json.dumps(args, separators=(",", ":"))],
                       capture_output=True, text=True, timeout=300)
    out = r.stdout or ""
    try:
        payload = json.loads(out)
        if isinstance(payload, dict) and payload.get("isError"):
            return False, out
    except Exception:
        pass
    if r.returncode != 0:
        return False, out + (r.stderr or "")
    return True, out

def deploy(names):
    # 2026-12-14: 파일 360개를 매번 전부 올리면 시간별 인기순위 재배포만으로
    # Vercel 무료 업로드 한도(5,000건/일)를 넘긴다(360 x 24 = 8,640).
    # Vercel은 sha로 파일을 식별하므로, 지난 성공 배포의 manifest와 비교해
    # 바뀐 파일만 올린다. 인기순위만 바뀌면 업로드 1건이다.
    # manifest가 없으면(첫 실행) 전부 올린다.
    manifest_path = f"{BASE}/deployed-manifest.json"
    prev = {}
    if os.path.exists(manifest_path):
        try:
            prev = json.load(open(manifest_path)).get("files", {})
        except Exception:
            prev = {}
    files, changed = [], []
    for n in names:
        raw = open(os.path.join(SITE, n), "rb").read()
        sha = hashlib.sha1(raw).hexdigest()
        files.append({"file": n, "sha": sha, "size": len(raw)})
        if prev.get(n) != sha:
            changed.append((n, raw, sha))
    print(f"uploading {len(changed)} changed file(s) of {len(files)}")
    for n, raw, sha in changed:
        vercel("upload_file", {"teamId": TEAM_ID, "contentLength": len(raw),
                               "xVercelDigest": sha,
                               "requestBody": base64.b64encode(raw).decode()})
        print("uploaded", n)
    ok, out = _create_deployment(files)
    if not ok:
        raise SystemExit(f"create_deployment failed: {out[:1200]}")
    print("deployment created")
    print(out[:2000])
    # 성공한 배포의 sha 목록을 저장한다 (다음 배포의 비교 기준).
    dep_id = ""
    try:
        dep_id = json.loads(out)["content"][0]["text"]
        dep_id = json.loads(dep_id)["result"]["deployment"]["id"]
    except Exception:
        pass
    json.dump({"updated": __import__("datetime").datetime.now().isoformat(),
               "deployment": dep_id,
               "files": {f["file"]: f["sha"] for f in files}},
              open(manifest_path, "w"), ensure_ascii=False, indent=1)

if __name__ == "__main__":
    names = build()
    if "--dry-run" not in sys.argv:
        deploy(names)