#!/usr/bin/env python3
"""Generate static baby-food ingredient pages from parsed PLAN data.

Reads:
- /tmp/baby-ingredients.json (parsed by parse_baby_ingredients.py)
- ~/workspace/suyenini-deploy/baby.html (page shell: head/CSS/header/footer)

Writes:
- ~/workspace/suyenini-deploy/baby/ingredients/<slug>.html (one per ingredient)

Each page has: unique title/description, canonical, OG tags, JSON-LD
(WebPage + ItemList of blocks), the ingredient's blocks grouped by stage
(thumbnail, day range, age, amount, how, link to /baby#cal-<stage>-<idx>).
Only that ingredient's data is embedded — never the full PLAN.
No new age/intake/storage guidance is generated; only PLAN facts are used.
"""
import json, os, re, sys

BASE = os.path.expanduser("~/workspace/suyenini-deploy")
BABY = os.path.join(BASE, "baby.html")
OUTDIR = os.path.join(BASE, "baby", "ingredients")
ING_JSON = "/tmp/baby-ingredients.json"

SITE = "https://suyenini.co.kr"

def particle(name):
    """Subject particle: '이' if the last syllable has a final consonant, else '가'."""
    if not name:
        return "가"
    o = ord(name[-1])
    if 0xAC00 <= o <= 0xD7A3:
        return "이" if (o - 0xAC00) % 28 != 0 else "가"
    return "가"

def esc(s):
    return (str(s).replace("&", "&amp;").replace("<", "&lt;")
            .replace(">", "&gt;").replace('"', "&quot;")
            .replace("'", "&#39;"))

html = open(BABY).read()

# --- extract shell parts from baby.html ---
m = re.search(r"<style>.*?</style>", html, re.S)
STYLE = m.group(0)
m = re.search(r'(<header class="top">.*?</header>)', html, re.S)
HEADER = m.group(1)
FOOTER = '<footer>오늘도 맛있는 음식 드시고 행복한 하루 보내세요</footer>'
# head extras shared by all pages (fonts, umami, pwa)
HEAD_EXTRA = """<link rel="icon" href="/icon-192.png" type="image/png">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#c2410c">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="수연이네">
<script defer src="/pwa.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Gowun+Dodum&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<script defer src="https://cloud.umami.is/script.js" data-website-id="85879019-70d1-4060-9a85-f8c87bfe7c5d"></script>"""

STAGE_ORDER = ["early", "mid", "late"]
STAGE_KO = {"early": "초기", "mid": "중기", "late": "후기"}
STAGE_SUB = {"early": "1~60일차 · 생후 180~239일",
             "mid": "61~120일차 · 생후 240~299일",
             "late": "121~180일차 · 생후 300~359일"}

# related-ingredient cross-links (same family, separate introductions in the book)
RELATED = {
    "계란": ["계란노른자", "흰자"],
    "계란노른자": ["계란", "흰자"],
    "흰자": ["계란", "계란노른자"],
}

def block_card(ing_name, occ):
    """One block entry: thumbnail, days, age, amount, how, deep link."""
    frm, to = occ["from"], occ["to"]
    amt = occ["amount"]
    amt_txt = f"{ing_name} {amt}" if amt else ing_name
    how = occ.get("how", "")
    serv = occ.get("serv", "")
    thumb = f"/baby-thumbs/baby-thumb-{frm}.jpg"
    href = f"/baby#cal-{occ['stage']}-{occ['block_index']}"
    return (
        f'<article class="ing-block">'
        f'<a class="ing-thumb" href="{href}"><img src="{thumb}" alt="" loading="lazy" onerror="this.remove()"></a>'
        f'<div class="ing-body">'
        f'<div class="ing-days"><a href="{href}">{frm}~{to}일차</a>'
        f' <span class="ing-age">생후 {esc(occ["ageFrom"])}~{esc(occ["ageTo"])}</span></div>'
        f'<p class="ing-amt">{esc(occ["label"])} · {esc(amt_txt)}</p>'
        + (f'<p class="ing-how">{esc(how)}</p>' if how else '')
        + (f'<p class="ing-serv">{esc(serv)}</p>' if serv else '')
        + f'<a class="ing-more" href="{href}">세부 식단 보기 →</a>'
        f'</div></article>'
    )

def build_page(rec, slug_by_name):
    name = rec["name"]
    slug = rec["slug"]
    occs = rec["occurrences"]
    n = len(occs)
    # stage distribution
    dist = {st: sum(1 for o in occs if o["stage"] == st) for st in STAGE_ORDER}
    dist_txt = " · ".join(f"{STAGE_KO[st]} {dist[st]}개" for st in STAGE_ORDER if dist[st])
    first = min(occs, key=lambda o: o["from"])
    last = max(occs, key=lambda o: o["from"])
    title = f"{name} 이유식 | 수연이네"
    desc = (f"{name}{particle(name)} 들어간 수연이네 이유식 식단표 {n}개. "
            f"{STAGE_KO[first['stage']]} {first['from']}~{first['to']}일차부터 "
            f"{STAGE_KO[last['stage']]} {last['from']}~{last['to']}일차까지 "
            f"단계별 식단표와 만드는 법을 확인하세요.")
    if name == "백미":
        desc += " 쌀미음부터 시작하는 180일 식단표."
    canon = f"{SITE}/baby/ingredients/{slug}"
    # JSON-LD: WebPage + ItemList of blocks
    items = []
    for i, o in enumerate(sorted(occs, key=lambda o: o["from"]), 1):
        items.append({
            "@type": "ListItem", "position": i,
            "name": f"{name} 이유식 {o['from']}~{o['to']}일차 ({STAGE_KO[o['stage']]})",
            "url": f"{SITE}/baby#cal-{o['stage']}-{o['block_index']}",
        })
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebPage", "name": title, "description": desc, "url": canon,
         "inLanguage": "ko", "isPartOf": {"@type": "WebSite", "name": "수연이네",
          "url": SITE}},
        {"@type": "ItemList", "name": f"{name} 이유식 식단표",
         "numberOfItems": n, "itemListElement": items},
    ]}
    # stage-grouped block list
    sections = []
    for st in STAGE_ORDER:
        stage_occs = [o for o in occs if o["stage"] == st]
        if not stage_occs:
            continue
        stage_occs.sort(key=lambda o: o["from"])
        cards = "\n".join(block_card(name, o) for o in stage_occs)
        sections.append(
            f'<section class="ing-stage"><div class="stage-head"><div class="stage-head-txt">'
            f'<h2>{STAGE_KO[st]} 이유식</h2><p class="sub">{STAGE_SUB[st]} · {name} {len(stage_occs)}개</p></div></div>'
            f'<div class="ing-list">\n{cards}\n</div></section>'
        )
    # related ingredients
    rel_html = ""
    rels = [r for r in RELATED.get(name, []) if r in slug_by_name]
    if rels:
        links = " ".join(
            f'<a class="ing-rel" href="/baby/ingredients/{slug_by_name[r]}">{esc(r)} 이유식</a>'
            for r in rels)
        rel_html = f'<section class="ing-related"><h2>관련 재료</h2><p>{links}</p></section>'
    # aliases note
    alias_txt = ""
    if rec["aliases"]:
        alias_txt = f'<p class="ing-alias">별칭: {esc(", ".join(rec["aliases"]))}</p>'
    if name == "백미":
        alias_txt = '<p class="ing-alias">쌀미음부터 시작하는 180일 식단표의 기본 재료예요.</p>'
    body = (
        f'<main class="ing-page"><div class="ing-head">'
        f'<p class="ing-crumb"><a href="/baby">이유식 자료실</a> &gt; 재료별 이유식</p>'
        f'<h1 class="ing-title">{esc(name)} 이유식</h1>'
        f'<p class="ing-sub">{esc(name)}{particle(name)} 들어간 이유식 식단표 {n}개 · {esc(dist_txt)}</p>'
        f'{alias_txt}'
        f'</div>\n' + "\n".join(sections) + f'\n{rel_html}\n'
        f'<p class="ing-back"><a href="/baby">← 이유식 자료실로 돌아가기</a></p></main>'
    )
    page = (
        '<!DOCTYPE html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        '<meta name="color-scheme" content="light">\n'
        f'{HEAD_EXTRA}\n'
        f'<title>{esc(title)}</title>\n'
        f'<meta name="description" content="{esc(desc)}">\n'
        f'<meta property="og:type" content="website">\n'
        f'<meta property="og:title" content="{esc(title)}">\n'
        f'<meta property="og:description" content="{esc(desc)}">\n'
        f'<meta property="og:locale" content="ko_KR">\n'
        f'<link rel="canonical" href="{canon}">\n'
        f'<script type="application/ld+json">\n{json.dumps(ld, ensure_ascii=False)}\n</script>\n'
        f'{STYLE}\n'
        '<style>\n'
        '.ing-page{max-width:860px;margin:0 auto;padding:0 16px 40px}\n'
        '.ing-crumb{font-size:13.5px;color:var(--soft);margin:18px 0 6px}\n'
        '.ing-crumb a{color:var(--accent);text-decoration:none;font-weight:700}\n'
        '.ing-title{font-size:28px;margin:0 0 6px}\n'
        '.ing-sub{color:var(--soft);font-size:15.5px;margin:0 0 8px;line-height:1.6}\n'
        '.ing-alias{color:var(--soft);font-size:14px;margin:0 0 18px}\n'
        '.ing-stage{margin-top:26px}\n'
        '.ing-list{display:grid;gap:12px;margin-top:12px}\n'
        '.ing-block{display:flex;gap:14px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px;box-shadow:var(--shadow)}\n'
        '.ing-thumb{flex:none;width:96px;height:96px;border-radius:12px;overflow:hidden;background:var(--pale)}\n'
        '.ing-thumb img{width:100%;height:100%;object-fit:cover;display:block}\n'
        '.ing-body{flex:1;min-width:0}\n'
        '.ing-days{font-weight:700;font-size:16.5px}\n'
        '.ing-days a{color:var(--ink);text-decoration:none}\n'
        '.ing-age{font-weight:400;color:var(--soft);font-size:13.5px;margin-left:4px}\n'
        '.ing-amt{margin:4px 0 0;font-size:14.5px}\n'
        '.ing-how{margin:6px 0 0;color:var(--soft);font-size:14px;line-height:1.6}\n'
        '.ing-serv{margin:4px 0 0;color:var(--soft);font-size:13.5px}\n'
        '.ing-more{display:inline-block;margin-top:8px;color:var(--accent);font-weight:700;font-size:14px;text-decoration:none}\n'
        '.ing-related{margin-top:28px}\n'
        '.ing-related h2{font-size:19px;margin:0 0 8px}\n'
        '.ing-rel{display:inline-block;background:var(--pale);border:1px solid var(--line);border-radius:999px;padding:6px 14px;margin:0 6px 6px 0;color:var(--accent);font-weight:700;font-size:14px;text-decoration:none}\n'
        '.ing-back{margin-top:28px;text-align:center}\n'
        '.ing-back a{color:var(--accent);font-weight:700;text-decoration:none}\n'
        '</style>\n'
        '</head>\n<body>\n'
        f'{HEADER}\n{body}\n{FOOTER}\n</body>\n</html>\n'
    )
    return page

def update_sitemap(manifest):
    """Insert ingredient URLs into sitemap.xml (idempotent).

    build_recipes.py's build_sitemap() preserves non-/recipes/ blocks, so
    these entries survive a recipe sitemap rebuild.
    """
    path = os.path.join(BASE, "sitemap.xml")
    cur = open(path, encoding="utf-8").read()
    # drop any existing ingredient entries, then append the current set
    blocks = re.findall(r"  <url>.*?</url>", cur, re.S)
    kept = [b for b in blocks if "/baby/ingredients/" not in b]
    head = cur[:cur.index("  <url>")]
    tail = "</urlset>"
    entries = []
    for m in manifest:
        entries.append(
            "  <url>\n"
            f"    <loc>{m['url']}</loc>\n"
            "    <lastmod>2026-12-16</lastmod>\n"
            "    <changefreq>monthly</changefreq>\n"
            "    <priority>0.7</priority>\n"
            "  </url>"
        )
    out = head + "\n".join(kept + entries) + "\n" + tail + "\n"
    open(path, "w", encoding="utf-8").write(out)
    total = len(re.findall(r"<url>", out))
    print(f"sitemap updated: {total} URLs total ({len(manifest)} ingredient URLs)")

def main():
    data = json.load(open(ING_JSON))
    slug_by_name = {r["name"]: r["slug"] for r in data}
    os.makedirs(OUTDIR, exist_ok=True)
    total_bytes = 0
    for rec in data:
        page = build_page(rec, slug_by_name)
        path = os.path.join(OUTDIR, rec["slug"] + ".html")
        open(path, "w").write(page)
        total_bytes += len(page.encode())
    print(f"generated {len(data)} pages in {OUTDIR} ({total_bytes/1024:.0f} KB total)")
    # also write a manifest for the sitemap step
    manifest = [{"name": r["name"], "slug": r["slug"],
                 "url": f"{SITE}/baby/ingredients/{r['slug']}",
                 "blocks": r["blocks"]} for r in data]
    json.dump(manifest, open(os.path.join(OUTDIR, "_manifest.json"), "w"),
              ensure_ascii=False, indent=1)
    print("manifest written")
    update_sitemap(manifest)

if __name__ == "__main__":
    main()
