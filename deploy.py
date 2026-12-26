#!/usr/bin/env python3
"""Rebuild suyenini site files and deploy to Vercel.

Usage: python3 deploy.py [--dry-run] [--build-only]
- --build-only: site/만 빌드하고 업로드·배포는 하지 않는다 (Git 연동 배포용).
  --dry-run과 동일하게 배포를 건너뛴다.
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
    (f"{BASE}/index-id.html", f"{BASE}/recipes-id.json", "id.html", "iddata", r"88\d", "{count}"),
    (f"{BASE}/index-es.html", f"{BASE}/recipes-es.json", "es.html", "esdata", r"88\d", "{count}"),
    (f"{BASE}/index-pt.html", f"{BASE}/recipes-pt.json", "pt.html", "ptdata", r"88\d", "{count}"),
    (f"{BASE}/index-th.html", f"{BASE}/recipes-th.json", "th.html", "thdata", r"88\d", "{count}"),
    (f"{BASE}/index-zh.html", f"{BASE}/recipes-zh.json", "zh.html", "zhdata", r"88\d", "{count}"),
    (f"{BASE}/index-tw.html", f"{BASE}/recipes-tw.json", "tw.html", "twdata", r"88\d", "{count}"),
    (f"{BASE}/index-vi.html", f"{BASE}/recipes-vi.json", "vi.html", "vidata", r"88\d", "{count}"),
    (f"{BASE}/index-fr.html", f"{BASE}/recipes-fr.json", "fr.html", "frdata", r"88\d", "{count}"),
    (f"{BASE}/index-de.html", f"{BASE}/recipes-de.json", "de.html", "dedata", r"88\d", "{count}"),
]

def extract_large_inline(html, stem, names):
    """Extract large inline <script>/<style> blocks to separate files in SITE/.

    Keeps the HTML file itself small enough that its base64 upload fits the
    CLI single-argument limit (~128KB). `names` gains the new file names
    (for upload + deployment manifest). Returns the modified HTML.
    (2026-12-15: v5 design made index.html 122KB — its 82KB inline app
    script alone base64-encodes to ~163KB, so upload_file failed with
    'Argument list too long'. Extracting it (and the 30KB style) leaves
    index.html at ~10KB.)"""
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
    return html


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
    names = [out_html] + [f"{prefix}{i}.js" for i in range(len(chunks))]
    index = extract_large_inline(index, out_html[:-5], names)
    open(f"{SITE}/{out_html}", "w").write(index)
    # also refresh single-file template version
    single = head + '<script id="data" type="application/json">' + data_text + "</script>" + rest
    open(template, "w").write(single)
    print(f"built {out_html}: {count} recipes, {len(names)} files")
    return names

def copy_page(src_html, out_html, names):
    """Copy a page into site/, extracting large inline scripts to .js files
    so no single upload exceeds the CLI argument limit (~128KB)."""
    html = open(src_html).read()
    stem = out_html[:-5]
    html = extract_large_inline(html, stem, names)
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
        # baby manager page: baby-manager.html -> /baby/manager (2026-12-17 분리)
        # cleanUrls는 /baby/manager를 site/baby/manager.html로 찾으므로 중첩 경로로 빌드한다.
        if os.path.exists(f"{BASE}/baby-manager.html"):
            os.makedirs(os.path.join(SITE, "baby"), exist_ok=True)
            copy_page(f"{BASE}/baby-manager.html", "baby/manager.html", names)
            # 중첩 경로에서는 상대 src/href가 /baby/ 기준으로 풀려 404가 되니 절대 경로로 고친다.
            _mgr = os.path.join(SITE, "baby", "manager.html")
            _t = open(_mgr, encoding='utf-8').read()
            _t = _t.replace('"baby/manager-inline', '"/baby/manager-inline')
            open(_mgr, 'w', encoding='utf-8').write(_t)
        for f in sorted(os.listdir(baby_src)):
            if f.lower().endswith((".pdf", ".jpg", ".png")):
                shutil.copy(os.path.join(baby_src, f), os.path.join(SITE, f))
                names.append(f)
        print("built baby.html +", len(names), "files so far")
    # baby ingredient pages: baby/ingredients/*.html -> site/baby/ingredients/
    ing_src = os.path.join(baby_src, "ingredients")
    if os.path.isdir(ing_src):
        ing_dst = os.path.join(SITE, "baby", "ingredients")
        os.makedirs(ing_dst, exist_ok=True)
        for f in sorted(os.listdir(ing_src)):
            if f.endswith(".html"):
                shutil.copy(os.path.join(ing_src, f), os.path.join(ing_dst, f))
                names.append(f"baby/ingredients/{f}")
        print("built baby ingredients:", sum(1 for n in names if n.startswith("baby/ingredients/")))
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
    # 2026-12-15: 배포에서 제외. 큰 사진 카드가 /thumbs-lg/를 쓰고 작은
    # 썸네일은 cardImgErr의 대체용뿐인데, 파일 883개를 더하면
    # create_deployment 인자 JSON이 리눅스 단일 인자 한도(131,072바이트)를
    # 넘어 배포 자체가 실패한다('Argument list too long'). 큰 사진이
    # 없으면 카드는 기존처럼 이미지를 숨긴다. 원본 thumbs/는 디스크에
    # 그대로 두고, fetch_thumbs.py도 계속 두 크기를 함께 저장한다.
    # (thumbs/ 배포 제외 시 파일 목록 JSON 약 103KB로 한도 안에 든다.)
    print("skip thumbs: not deployed (see comment above)")
    # 큰 사진 카드용 썸네일: thumbs-lg/<인스타코드>.jpg (640x400, 2026-12-15 첫 화면 개편)
    # fetch_thumbs_lg.py로 수집 (fetch_thumbs.py도 새 레시피의 큰 썸네일을 함께 저장).
    thumbs_lg_src = f"{BASE}/thumbs-lg"
    if os.path.isdir(thumbs_lg_src):
        os.makedirs(os.path.join(SITE, "thumbs-lg"), exist_ok=True)
        for f in sorted(os.listdir(thumbs_lg_src)):
            if f.lower().endswith(".jpg"):
                shutil.copy(os.path.join(thumbs_lg_src, f),
                            os.path.join(SITE, "thumbs-lg", f))
                names.append(f"thumbs-lg/{f}")
        print("built thumbs-lg:", sum(1 for n in names if n.startswith("thumbs-lg/")))
    # 이유식 식단표 썸네일: baby-thumbs/baby-thumb-<시작일차>.jpg (2026-12-16)
    # 사용자가 구글 드라이브에 올릴 예정. 파일만 baby-thumbs/에 넣으면 배포에 포함됨.
    # 사진이 없으면 카드에 주황 플레이스홀더가 보인다.
    bt_src = f"{BASE}/baby-thumbs"
    if os.path.isdir(bt_src):
        os.makedirs(os.path.join(SITE, "baby-thumbs"), exist_ok=True)
        for f in sorted(os.listdir(bt_src)):
            if f.lower().endswith(".jpg"):
                shutil.copy(os.path.join(bt_src, f),
                            os.path.join(SITE, "baby-thumbs", f))
                names.append(f"baby-thumbs/{f}")
        print("built baby-thumbs:", sum(1 for n in names if n.startswith("baby-thumbs/")))
    # 휴이미니 계정 썸네일/아바타: thumbs-huimini/<인스타코드>.jpg (640x400),
    # huimini-avatar.jpg (프로필 사진). fetch_huimini.py로 수집.
    hm_src = f"{BASE}/thumbs-huimini"
    if os.path.isdir(hm_src):
        os.makedirs(os.path.join(SITE, "thumbs-huimini"), exist_ok=True)
        for f in sorted(os.listdir(hm_src)):
            if f.lower().endswith(".jpg"):
                shutil.copy(os.path.join(hm_src, f),
                            os.path.join(SITE, "thumbs-huimini", f))
                names.append(f"thumbs-huimini/{f}")
        print("built thumbs-huimini:", sum(1 for n in names if n.startswith("thumbs-huimini/")))
    avatar_src = f"{BASE}/huimini-avatar.jpg"
    if os.path.exists(avatar_src):
        shutil.copy(avatar_src, os.path.join(SITE, "huimini-avatar.jpg"))
        names.append("huimini-avatar.jpg")
        print("built huimini-avatar.jpg")
    # 인기 메뉴 순위: 시간별 통계 크론이 갱신하는 popular.json (없으면 생략)
    pop_src = f"{BASE}/popular.json"
    if os.path.exists(pop_src):
        shutil.copy(pop_src, os.path.join(SITE, "popular.json"))
        names.append("popular.json")
        print("built popular.json")
    # 댓글 답장 도우미 (2026-12-26): 수연이 링크용, noindex·사이트맵 제외.
    # 데이터는 comments-data-s59mt5uw.json만 교체하면 페이지가 최신을 보여준다.
    for f in ["comments-s59mt5uw.html", "comments-data-s59mt5uw.json"]:
        src = os.path.join(BASE, f)
        if os.path.exists(src):
            shutil.copy(src, os.path.join(SITE, f))
            names.append(f)
    print("built comment helper page + data")
    # SEO: sitemap + robots (2026-12-16 검색 노출 기본 세팅)
    for f in ["sitemap.xml", "robots.txt"]:
        src = os.path.join(BASE, f)
        if os.path.exists(src):
            shutil.copy(src, os.path.join(SITE, f))
            names.append(f)
    print("built sitemap.xml + robots.txt")
    # 검색 소유권 확인 파일 (2026-12-16, Google/Naver): 루트에 두면 site/에 복사돼 라이브에서 열림
    import glob as _glob
    for src in _glob.glob(os.path.join(BASE, "google*.html")) + _glob.glob(os.path.join(BASE, "naver*.html")):
        f = os.path.basename(src)
        shutil.copy(src, os.path.join(SITE, f))
        names.append(f)
        print("built verification file:", f)
    # --- 레시피 고유 URL 정적 페이지 (2026-12-16, build_recipes.py) ---
    # recipes/<slug>-<인스타코드>.html -> /recipes/<slug>-<인스타코드>
    # build_recipes.py가 생성. 새 레시피는 build_recipes.py를 다시 돌리면
    # recipes/와 sitemap.xml이 함께 갱신된다. 이 블록은 그 파일들을 site/로
    # 복사만 한다 (baby.html / baby-thumbs 등 다른 섹션과 무관).
    # 주의: 파일 884개가 추가돼 create_deployment 인자 JSON이 약 197KB가 된다.
    # deploy.py의 120000B 검사와 단일 인자 한도 131072B를 넘으므로, 이대로는
    # 배포가 실패한다. 배포 전에 별도 대책이 필요하다 (예: Vercel CLI나
    # git 연동 배포로 전환). 자세한 수치는 build_recipes.py 실행 보고 참조.
    rec_src = f"{BASE}/recipes"
    if os.path.isdir(rec_src):
        os.makedirs(os.path.join(SITE, "recipes"), exist_ok=True)
        for f in sorted(os.listdir(rec_src)):
            if f.lower().endswith(".html"):
                shutil.copy(os.path.join(rec_src, f),
                            os.path.join(SITE, "recipes", f))
                names.append(f"recipes/{f}")
        print("built recipes:", sum(1 for n in names if n.startswith("recipes/")))
    # clean URLs + cache headers (2026-12-17): root vercel.json is the live
    # config; copy it into site/ so builds stay in sync. Do NOT write the
    # plain {"cleanUrls": true} here — that would drop the cache headers.
    shutil.copy(os.path.join(BASE, "vercel.json"), os.path.join(SITE, "vercel.json"))
    names.append("vercel.json")
    print(f"total {len(names)} files")
    return names

def vercel(tool, args):
    # compact separators: 인자 JSON을 최대한 줄여 단일 인자 한도(131,072B)에
    # 여유를 둔다. 큰 파일 목록을 넘기는 create_deployment은 아래 별도 처리.
    # 2026-12-15: MCP 연결이 간헐적으로 끊겨(19분 뒤 operation timed out)
    # 배포가 중단된 적이 있어, 일시적 실패(타임아웃·연결 오류)는 3번까지
    # 재시도한다. isError는 서버의 확정 실패라 재시도하지 않는다.
    import time
    last_err = ""
    for attempt in range(3):
        try:
            r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", tool,
                                "--arguments-json", json.dumps(args, separators=(",", ":"))],
                               capture_output=True, text=True, timeout=300)
        except subprocess.TimeoutExpired:
            last_err = f"{tool} timed out (attempt {attempt+1}/3)"
            print(last_err, "— retrying")
            time.sleep(10)
            continue
        if r.returncode != 0:
            last_err = f"{tool} failed: {r.stdout[:500]} {r.stderr[:500]}"
            print(last_err[:200], "— retrying")
            time.sleep(10)
            continue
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
    raise SystemExit(last_err)

def _create_deployment(files):
    """create_deployment를 시도하고 (성공여부, 원문출력)을 돌려준다.
    vercel()과 달리 isError여도 예외를 던지지 않는다 — missing_files를
    읽어 없는 파일만 올리고 재시도하기 위해서다."""
    # 파일 목록은 {file, sha}만 넘긴다(size 불필요). compact separators로
    # 최대한 줄이고, 그래도 단일 인자 한도(131,072B)를 넘으면 호출 전에
    # 명확히 실패한다 — subprocess의 'Argument list too long'은 원인
    # 파악이 어렵기 때문이다. (2026-12-15: 파일 2,134개일 때 약 176KB로
    # 실패했고, thumbs/ 883개 제외 후 약 103KB로 한도 안에 든다.)
    args = {"teamId": TEAM_ID, "requestBody": {
        "name": "suyenini", "target": "production",
        "files": [{"file": f["file"], "sha": f["sha"]} for f in files],
        "projectSettings": {"framework": None}}}
    args_json = json.dumps(args, separators=(",", ":"))
    if len(args_json.encode()) > 120000:
        return False, (f"arguments JSON too large: {len(args_json.encode())} bytes "
                       f"for {len(files)} files (limit 131072)")
    r = subprocess.run(["/opt/hatch/bin/vercel", "call-tool", "--name", "create_deployment",
                        "--arguments-json", args_json],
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
    if "--build-only" in sys.argv:
        print("build-only: site/ built, skipping upload/deploy")
    elif "--dry-run" not in sys.argv:
        deploy(names)
