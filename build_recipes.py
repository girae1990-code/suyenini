#!/usr/bin/env python3
"""Generate static recipe pages for suyenini.co.kr (SEO unique URLs).

Reads ~/workspace/recipe-all/recipes-cleaned.json (884 recipes) and the
Coupang link maps embedded in index.html, then writes one static HTML file
per recipe to ~/workspace/suyenini-deploy/recipes/<slug>-<code>.html and
regenerates ~/workspace/suyenini-deploy/sitemap.xml (14 general pages +
884 recipe pages).

URL format: /recipes/<slug>-<instagram-code>  (e.g. /recipes/bakute-Dg_S5opoNGl)
- slug: Revised Romanization of the Korean dish name, lowercased, hyphenated.
  The Instagram code suffix guarantees uniqueness (92 duplicate names exist).
- Each page's initial HTML contains the title, ingredients and method
  (server-rendered, not JS-only), plus a unique title/description, a
  canonical to suyenini.co.kr, and Recipe JSON-LD matching the visible
  content.
- First load contains only that recipe's data (embedded JSON ~2-3KB).
  No full recipe data (884), no video player embed (the reel is a link
  out to Instagram, same as the home detail).

Usage: python3 build_recipes.py
Re-run after adding a new recipe; deploy.py copies recipes/ into site/
(see the "레시피 고유 URL" section in deploy.py). Does NOT deploy.
"""
import hashlib
import json
import os
import re
import sys
from urllib.parse import quote

HOME = os.path.expanduser("~")
BASE = f"{HOME}/workspace/suyenini-deploy"
DATA_PATH = f"{HOME}/workspace/recipe-all/recipes-cleaned.json"
INDEX_HTML = f"{BASE}/index.html"
OUT_DIR = f"{BASE}/recipes"
SITEMAP_PATH = f"{BASE}/sitemap.xml"
SITE_URL = "https://suyenini.co.kr"

# ---------------------------------------------------------------- romanization
# Revised Romanization, verified against Unicode Hangul decomposition
# (initial/vowel/final index -> jamo, checked 2026-12-16).
INITIAL = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss',
           '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h']
VOWEL = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae',
         'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i']
FINAL = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'l', 'l', 'l', 'l',
         'l', 'l', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't',
         'p', 't']


def romanize_char(ch):
    o = ord(ch)
    if 0xAC00 <= o <= 0xD7A3:
        s = o - 0xAC00
        return (INITIAL[s // (21 * 28)]
                + VOWEL[(s % (21 * 28)) // 28]
                + FINAL[s % 28])
    return ch


def slugify(name):
    out = []
    for ch in str(name):
        if '\uac00' <= ch <= '\ud7a3':
            out.append(romanize_char(ch))
        elif ch.isascii() and ch.isalnum():
            out.append(ch.lower())
        else:
            out.append('-')
    slug = re.sub(r'-+', '-', ''.join(out)).strip('-')
    return slug or 'recipe'


def code_of(recipe):
    m = re.search(r'instagram\.com/(?:reel|p)/([\w-]+)', recipe.get('l') or '')
    return m.group(1) if m else ''


def esc(s):
    return (str(s).replace('&', '&amp;').replace('<', '&lt;')
            .replace('>', '&gt;').replace('"', '&quot;')
            .replace("'", '&#39;'))


# ---------------------------------------------------------------- Coupang maps
# Extracted from index.html at build time so the static pages use exactly
# the same links as the live home detail.
def _extract_js_object(src, varname):
    m = re.search(r'var\s+' + re.escape(varname) + r'\s*=\s*(\{.*?\n\});',
                  src, re.S)
    if not m:
        raise SystemExit(f"cannot find JS object {varname} in index.html")
    return json.loads(m.group(1))


def _extract_js_pairs(src, varname):
    """Single-quoted JS object (COUPANG_PRODUCTS) -> dict."""
    m = re.search(r'var\s+' + re.escape(varname) + r'\s*=\s*\{(.*?)\n\};',
                  src, re.S)
    if not m:
        raise SystemExit(f"cannot find JS object {varname} in index.html")
    pairs = re.findall(r"'([^']+)'\s*:\s*'([^']+)'", m.group(1))
    return dict(pairs)


def _extract_js_string(src, varname):
    m = re.search(r'var\s+' + re.escape(varname) + r"\s*=\s*'([^']+)';", src)
    if not m:
        raise SystemExit(f"cannot find JS string {varname} in index.html")
    return m.group(1)


INDEX_SRC = open(INDEX_HTML, encoding='utf-8').read()
COUPANG_PID = _extract_js_string(INDEX_SRC, 'COUPANG_PID')
COUPANG_PRODUCTS = _extract_js_pairs(INDEX_SRC, 'COUPANG_PRODUCTS')
COUPANG_OFFICIAL_PRODUCTS = _extract_js_object(INDEX_SRC, 'COUPANG_OFFICIAL_PRODUCTS')
COUPANG_OFFICIAL_SEARCH = _extract_js_object(INDEX_SRC, 'COUPANG_OFFICIAL_SEARCH')
COUPANG_OFFICIAL_HWANGTAE = _extract_js_string(INDEX_SRC, 'COUPANG_OFFICIAL_HWANGTAE')

COUPANG_EXCLUDED = [
    '간장', '소금', '물',
    '참기름', '들기름', '올리브유', '올리브오일', '식용유', '오일', '기름', '땅콩버터',
    '참치액', '매실액', '액젓', '새우젓', '농축액', '쯔유', '육수', '스톡', '다시다', '미원',
    '된장', '고추장', '쌈장', '춘장', '두반장', '장아찌',
    '소스', '케첩', '마요네즈', '머스터드', '겨자', '와사비', '고추냉이', '타바스코', '스리라차', '드레싱', '잼',
    '설탕', '마스코바도', '꿀', '올리고당', '물엿', '조청', '시럽', '알룰로스', '스테비아', '식초', '발사믹', '레몬즙', '생강즙',
    '맛술', '미림', '청주', '소주', '맥주', '와인',
    '가루', '분말', '전분', '후추', '계피', '시나몬', '월계수', '팔각', '정향', '큐민', '카레',
    '통깨', '참깨', '검은깨', '들깨', '깨소금', '시즈닝', '조미료', '양념장',
]
PRODUCT_KEYS = ['닭다리살', '닭정육', '시오콘부', '애호박', '양배추', '콩나물',
                '토마토', '생크림', '쪽파', '대파', '양파', '감자', '당근', '오이',
                '배추', '가지', '깻잎', '맛술', '쯔유', '버터', '카레', '굴소스', '고추장']
_QTY_RE = re.compile(
    r'^(.*?)\s*(?:약\s*)?(\d+(?:\.\d+)?)(?:\s*~\s*(\d+(?:\.\d+)?))?\s*'
    r'(kg|ml|L|l|g|스푼|국자|컵|개|장|마리|대|모|통|알|톨|봉지|봉|포기|캔|뿌리|줄기|줄|송이|단|조각|팩|줌|잎|병|인분)$')


def parse_qty(t):
    m = _QTY_RE.match(str(t))
    if not m or not m.group(1).strip():
        return None
    return {'name': m.group(1).strip(), 'unit': m.group(4)}


def ing_name(t):
    q = parse_qty(t)
    name = q['name'] if q else str(t)
    name = re.sub(r'\([^)]*\)', ' ', name)
    name = re.sub(r'\s*(약간|조금|취향껏|적당량|많이|듬뿍|한\s*꼬집).*$', '', name)
    name = re.sub(r'\s*[\d½¼].*$', '', name)
    name = re.sub(r'\s+(반|한|두|세)$', '', name)
    name = re.sub(r'[+·,]+$', '', name)
    return name.strip()


def coupang_product_key(name):
    n = re.sub(r'\s+', '', str(name or ''))
    if not n:
        return None
    if name in COUPANG_PRODUCTS:
        return name
    if '고추장' in n and '초고추장' not in n:
        return '고추장'
    if re.search(r'(가루|전분|건조|말린|냉동|즙|알배기|방울토마토|오이고추|열무|무말랭이|땅콩버터)', n):
        return None
    for k in PRODUCT_KEYS:
        if k in n:
            return k
    if re.search(r'무$', n):
        return '무'
    return None


def coupang_url(q):
    key = coupang_product_key(q)
    if key and key in COUPANG_OFFICIAL_PRODUCTS:
        return COUPANG_OFFICIAL_PRODUCTS[key]
    if '황태' in re.sub(r'\s+', '', str(q or '')):
        return COUPANG_OFFICIAL_HWANGTAE
    nq = re.sub(r'\s+', '', str(q or ''))
    for sk, url in COUPANG_OFFICIAL_SEARCH.items():
        if nq == re.sub(r'\s+', '', sk):
            return url
    if key:
        return (COUPANG_PRODUCTS[key] + '&lptag=' + COUPANG_PID
                + '&subchannel=' + COUPANG_PID)
    return ('https://www.coupang.com/np/search?q=' + quote(str(q), safe="-_.!~*'()")
            + '&channel=user&component=&eventCategory=SRP&trcid=&traid=&sorter=saleCountDesc'
            + '&minPrice=&maxPrice=&priceRange=&filterType=&listSize=36&filter=&isPriceRange=false'
            + '&brand=&offerCondition=&rating=0&isChannel=false'
            + '&lptag=' + COUPANG_PID + '&subchannel=' + COUPANG_PID)


def coupang_excluded(name):
    n = re.sub(r'\s+', '', str(name or ''))
    if not n:
        return True
    pk = coupang_product_key(name)
    if pk in ('맛술', '쯔유', '카레', '굴소스', '고추장'):
        return False
    if n == '물':
        return True
    if re.search(r'(^|[\s,·])깨($|[\s,·])', str(name or '')):
        return True
    for w in COUPANG_EXCLUDED:
        if w == '물':
            continue
        if w in n:
            return True
    return False


def main_ingredient(groups):
    skip = {'물', '설탕', '기름', '식용유', '올리브유', '올리브오일', '참기름', '들기름'}
    gs = [g for g in groups if '양념' not in g[0]] or groups
    for label, items in gs:
        for t in items:
            n = ing_name(t)
            if n and n not in skip and not coupang_excluded(n):
                return n
    return None


TIP_MARKERS = ['CONSEJO', 'DICA', 'เคล็ดลับ', '小贴士', 'MẸO', 'ASTUCE', 'TIPP', 'TIP']


def split_tips(steps):
    out, tips = [], []
    for i, s in enumerate(steps):
        s = str(s)
        t = re.sub(r'^\s+', '', s)
        t = re.sub(r'^💡\s*', '', t)
        rest = None
        for mk in TIP_MARKERS:
            if t == mk:
                rest = ''
                break
            if t.startswith(mk):
                after = t[len(mk):]
                if after == '' or re.match(r'^[!:\s]', after):
                    rest = re.sub(r'^[!:\s]+', '', after)
                    break
        if rest is not None:
            if rest:
                tips.append(rest)
            tips.extend(str(x) for x in steps[i + 1:])
            return {'steps': out, 'tips': tips}
        out.append(s)
    return {'steps': out, 'tips': tips}


def fmt_date_long(d):
    if not d:
        return ''
    p = str(d).split('-')
    if len(p) != 3:
        return str(d)
    return f"{p[0]}년 {int(p[1])}월 {int(p[2])}일"


def make_description(recipe, groups):
    sub = (recipe.get('s') or '').strip()
    if sub:
        desc = f"{recipe['n']} — {sub}"
    else:
        items = []
        for _label, its in groups:
            items.extend(its)
        ings = [ing_name(t) for t in items[:3]]
        ings = [x for x in ings if x]
        if ings:
            desc = f"{recipe['n']} 만드는 법. {', '.join(ings)} 등으로 만드는 수연이네 레시피입니다."
        else:
            desc = f"수연이네 {recipe['n']} 레시피. 재료와 만드는 법을 확인하세요."
    if len(desc) > 155:
        desc = desc[:152] + '...'
    return desc

# ------------------------------------------------------- JS function extract
# Serving-size scaling must behave exactly like the home detail, so the
# scale/split functions are extracted verbatim from index.html at build time.
def extract_js_function(src, name):
    m = re.search(r'function\s+' + re.escape(name) + r'\s*\(', src)
    if not m:
        raise SystemExit(f"cannot find JS function {name} in index.html")
    start = src.rfind('\n', 0, m.start()) + 1
    i = src.find('{', m.start())
    depth = 0
    j = i
    while j < len(src):
        if src[j] == '{':
            depth += 1
        elif src[j] == '}':
            depth -= 1
            if depth == 0:
                return src[start:j + 1]
        j += 1
    raise SystemExit(f"unbalanced braces in JS function {name}")


def extract_js_var(src, name):
    m = re.search(r'var\s+' + re.escape(name) + r'\s*=\s*([^;]+);', src)
    if not m:
        raise SystemExit(f"cannot find JS var {name} in index.html")
    return f"var {name}={m.group(1)};"


SCALE_JS = "\n".join([
    extract_js_function(INDEX_SRC, 'fmtNum'),
    extract_js_function(INDEX_SRC, 'scaleVal'),
    extract_js_var(INDEX_SRC, 'SCALE_UNITS'),
    extract_js_function(INDEX_SRC, 'scaleItem'),
    extract_js_var(INDEX_SRC, 'STEP_UNITS'),
    extract_js_function(INDEX_SRC, 'scaleStep'),
    extract_js_function(INDEX_SRC, 'splitTips'),
])

PAGE_CSS = """*{box-sizing:border-box;min-width:0}
html,body{margin:0}
body{background:#fff;color:#292524;font:16px/1.6 "Noto Sans KR",system-ui,-apple-system,sans-serif;word-break:keep-all;overflow-x:clip;-webkit-tap-highlight-color:transparent}
a{color:#9a3412}
.band{padding-inline:max(4vw,16px)}
.wrap{max-width:860px;margin:0 auto}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 0 4px}
.logo{display:flex;align-items:center;gap:8px;font:400 22px/1 "Black Han Sans",sans-serif;color:#292524;text-decoration:none}
.logo img{border-radius:8px}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 16px}
.tab{padding:8px 14px;border-radius:999px;border:1.5px solid #ffd9bd;background:#fff;color:#9a3412;font:700 14px "Noto Sans KR",sans-serif;text-decoration:none;cursor:pointer}
.tab.active{background:#9a3412;border-color:#9a3412;color:#fff}
.card{background:#fff1e6;border-radius:20px;padding:clamp(18px,2.6vw,30px);margin-bottom:18px}
.chead{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 14px;align-items:flex-start}
h1{font:700 clamp(21px,5vw,26px)/1.3 "Noto Sans KR",sans-serif;margin:0;letter-spacing:-.01em}
.issue{font:700 13px/1 "Noto Sans KR",sans-serif;background:#9a3412;color:#fff;border-radius:999px;padding:8px 12px;white-space:nowrap;margin-top:4px}
.aff-note{font-size:14px;color:#9a3412;font-weight:700;margin:10px 0 0;line-height:1.6;text-align:left}
.csub{margin:8px 0 4px;font-size:17px}
.meta{font-size:14px;color:#78716c;margin:0 0 6px;font-weight:500}
.acts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 4px}
.acts a,.acts button{min-height:44px;padding:9px 18px;border-radius:999px;border:1.5px solid #ffd9bd;background:#fff;color:#9a3412;font:500 14.5px "Noto Sans KR",sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.acts a.ig-btn{display:inline-flex;align-items:center;gap:7px;background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);border-color:transparent;color:#fff;font-weight:700;box-shadow:0 6px 18px rgba(220,39,67,.35)}
.acts button[aria-pressed="true"]{color:#dc2626}
/* 공유 버튼까지 4개 한 줄 고정 (2026-12-21) */
.acts{flex-wrap:nowrap;gap:6px}
.acts a,.acts button{flex:1 1 0;min-width:0;padding:6px 4px;font-size:13.5px;line-height:1.25;text-align:center;white-space:normal;word-break:keep-all}
.acts a.ig-btn{gap:4px;flex:1.3 1 0}.acts a.ig-btn svg{width:16px;height:16px}.acts #favToggle{flex:.8 1 0}.acts #copy{flex:1.1 1 0}.acts #shareBtn{flex:.8 1 0}
@media(min-width:560px){.acts{gap:8px}.acts a,.acts button{flex:0 1 auto;padding:9px 18px;font-size:14.5px}.acts a.ig-btn,.acts #favToggle,.acts #copy,.acts #shareBtn{flex:0 1 auto}}
.detail-img-link{display:block}
.detail-img{display:block;width:100%;aspect-ratio:8/5;object-fit:cover;border-radius:16px;background:#fff1e6;margin-bottom:16px}
.serv{margin:0 0 14px;padding-bottom:13px;border-bottom:1px solid #ffd9bd}
.serv-label{font:700 15px/1.3 "Noto Sans KR",sans-serif;color:#9a3412;margin:0 0 8px}
.serv-btns{display:flex;flex-wrap:wrap;gap:6px}
.serv-btns button{flex:1 1 auto;min-height:44px;padding:0 12px;border-radius:999px;border:1.5px solid #ffd9bd;background:#fff;color:#292524;font:500 15px "Noto Sans KR",sans-serif;cursor:pointer;white-space:nowrap}
.serv-btns button[aria-pressed="true"]{background:#9a3412;border-color:#9a3412;color:#fff;font-weight:700}
.serv-note{font-size:13px;color:#78716c;margin:9px 0 0;line-height:1.55}
.body{display:grid;gap:18px;margin-top:16px}
@media(min-width:760px){.body.two{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}}
.ing{background:#fff;border-radius:16px;padding:15px 17px;align-self:start}
.ing h4,.how h4{font:700 15px/1.3 "Noto Sans KR",sans-serif;margin:0 0 8px;color:#9a3412}
.ing h4:not(:first-child){margin-top:14px}
.ing ul{list-style:none;margin:0;padding:0}
.ing li{padding:5px 0;border-bottom:1px solid #ffd9bd;font-size:15px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.ing li:last-child{border-bottom:0}
.how ol{margin:0;padding:0;list-style:none;counter-reset:s}
.how ol li{counter-increment:s;position:relative;padding:1px 0 11px 36px;font-size:16px}
.how ol li::before{content:counter(s);position:absolute;left:0;top:1px;width:26px;height:26px;line-height:26px;text-align:center;border-radius:50%;background:#9a3412;color:#fff;font:700 14px/26px "Noto Sans KR",sans-serif}
.tips{margin-top:10px;background:#fff;border-radius:14px;padding:13px 15px;font-size:15px}
.tips b{color:#9a3412;letter-spacing:.04em}
.tips ul{margin:4px 0 0;padding-left:18px;list-style:disc}
.tips li{padding:0 0 4px}
.note{font-size:13px;color:#78716c;margin-top:12px}
.cp-link{flex:0 0 auto;font-size:11.5px;font-weight:700;color:#c2410c;text-decoration:none;border:1px solid #ffd9bd;border-radius:999px;padding:2px 8px;margin-left:auto;white-space:nowrap}
.coupang-row{margin-top:18px;text-align:center}
.coupang-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:14px;background:#fff;color:#9a3412;border:1.5px solid #9a3412;font:700 15.5px "Noto Sans KR",sans-serif;text-decoration:none;cursor:pointer}
.coupang-btn:hover{background:#fff1e6}
.back{margin:4px 0 28px;font-size:15px}
.back a{text-decoration:none;font-weight:700}
.foot{font-size:13px;color:#78716c;margin:0 0 28px;line-height:1.7}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(8px);background:#292524;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;z-index:50}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}"""

PAGE_TEMPLATE = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light">
<link rel="icon" href="/icon-192.png" type="image/png">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#c2410c">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="수연이네">
<title>%%TITLE%%</title>
<meta name="description" content="%%DESCRIPTION%%">
<link rel="canonical" href="%%CANONICAL%%">
<meta property="og:type" content="article">
<meta property="og:title" content="%%TITLE%%">
<meta property="og:description" content="%%DESCRIPTION%%">
<meta property="og:locale" content="ko_KR">
<meta property="og:image" content="%%OGIMAGE%%">
<meta property="og:url" content="%%CANONICAL%%">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="%%TITLE%%">
<meta name="twitter:description" content="%%DESCRIPTION%%">
<meta name="twitter:image" content="%%OGIMAGE%%">
<script type="application/ld+json">
%%JSONLD%%
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<script defer src="https://cloud.umami.is/script.js" data-website-id="85879019-70d1-4060-9a85-f8c87bfe7c5d"></script>
<style>%%CSS%%</style>
</head>
<body>
<header class="top band"><div class="wrap">
<div class="topbar">
<a class="logo" href="/" aria-label="수연이네 레시피 검색기 첫 화면"><img src="/icon-192.png" alt="" width="34" height="34"><span>수연이네</span></a>
</div>
<nav class="tabs" aria-label="수연이네 페이지">
<a href="/" class="tab active" aria-current="page">레시피</a>
<a href="/baby" class="tab">이유식</a>
<a href="/book" class="tab">책</a>
<a href="https://www.youtube.com/@su_ye_nini" class="tab" target="_blank" rel="noopener">유튜브</a>
</nav>
</div></header>
<main class="band"><div class="wrap">
<article class="card">
%%IMG%%
<div class="chead"><h1>%%NAME%%</h1><span class="issue">%%YEAR%%년</span></div>
<p class="aff-note">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>
%%SUB%%
<p class="meta">%%META%%</p>
<div class="acts">%%IGBTN%%<button type="button" id="favToggle" aria-pressed="%%FAV_PRESSED%%">%%FAV_LABEL%%</button>%%COPYBTN%%<button type="button" id="shareBtn">공유</button></div>
<div class="body two"><div class="ing" id="ingBox">%%ING%%</div><div class="how" id="howBox">%%HOW%%</div></div>
%%COUPANGBTN%%
</article>
<p class="back"><a href="/">← 레시피 검색기로 돌아가기</a></p>
<p class="foot">수연이네 레시피 검색기 · 2023.11.23부터 시작된 수연이네 레시피를 모았어요. 각 레시피의 버튼으로 인스타그램 원본을 열 수 있어요.</p>
</div></main>
<div class="toast" id="toast" role="status"></div>
<script id="recipe-data" type="application/json">%%DATA_JSON%%</script>
<script>
%%SCALE_JS%%
var RD=JSON.parse(document.getElementById('recipe-data').textContent);
var SERV=RD.base||6;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function store(k,f){try{var v=localStorage.getItem(k);return v?JSON.parse(v):f;}catch(e){return f;}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var FAVS=store('suyenini-favs',[]);
function isFav(){return FAVS.indexOf(RD.code)!==-1;}
function updateFavBtn(){
  var fb=document.getElementById('favToggle');
  fb.setAttribute('aria-pressed',String(isFav()));
  fb.textContent=isFav()?'♥ 찜':'♡ 찜';
}
function renderServ(){
  var ing=document.getElementById('ingBox');
  var html='<div class="serv"><p class="serv-label">인분 조절</p><div class="serv-btns" role="group" aria-label="인분 고르기">'
    +[2,3,4,6,RD.base||6].filter(function(n,i,a){return a.indexOf(n)===i;}).sort(function(a,b){return a-b;}).map(function(n){return '<button type="button" data-serv="'+n+'" aria-pressed="'+(SERV===n)+'">'+n+'인분'+(n===(RD.base||6)?' (원본)':'')+'</button>';}).join('')
    +'</div><p class="serv-note">원본은 '+(RD.base||6)+'인분 양이에요. 다른 인분은 '+(RD.base||6)+'인분 기준 재료와 만드는 법 분량을 단순히 나눈 양이라 참고만 하세요. 양념은 입맛에 따라 조절해 주세요. 1스푼은 15ml예요.</p></div>';
  RD.groups.forEach(function(g){
    html+='<h4>'+esc(g.label)+'</h4><ul>'+g.items.map(function(t){
      return '<li><span>'+esc(scaleItem(t.text,SERV,RD.base||6))+'</span>'+(t.cp||'')+'</li>';
    }).join('')+'</ul>';
  });
  ing.innerHTML=html;
  var st=splitTips(RD.steps);
  var how='<h4>만드는 법</h4><ol>'+st.steps.map(function(s){
    return '<li>'+esc(scaleStep(String(s).replace(/^-\\s*/,''),SERV,RD.base||6))+'</li>';
  }).join('')+'</ol>';
  var allTips=(RD.tip||[]).concat(st.tips);
  if(allTips.length)how+='<div class="tips"><b>TIP</b><ul>'+allTips.map(function(t){return '<li>'+esc(scaleStep(String(t).replace(/^-\\s*/,''),SERV,RD.base||6))+'</li>';}).join('')+'</ul></div>';
  if(RD.note)how+='<p class="note">'+esc(RD.note)+'</p>';
  document.getElementById('howBox').innerHTML=how;
  updateFavBtn();
}
function toast(t){var e=document.getElementById('toast');e.textContent=t;e.classList.add('on');clearTimeout(window.__tt);window.__tt=setTimeout(function(){e.classList.remove('on');},1600);}
function copyText(t,label){
  function done(){toast(label+'를 복사했어요');}
  function fail(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{if(document.execCommand('copy'))done();else toast('복사할 수 없었어요');}catch(e){toast('복사할 수 없었어요');}document.body.removeChild(ta);}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done).catch(fail);}else{fail();}
}
document.addEventListener('click',function(e){
  var sb=e.target.closest?e.target.closest('[data-serv]'):null;
  if(sb){SERV=parseInt(sb.getAttribute('data-serv'),10)||6;renderServ();return;}
  if(e.target.closest&&e.target.closest('#favToggle')){
    var idx=FAVS.indexOf(RD.code);
    if(idx===-1){FAVS.push(RD.code);toast('찜했어요');}else{FAVS.splice(idx,1);toast('찜을 취소했어요');}
    save('suyenini-favs',FAVS);updateFavBtn();return;
  }
  if(e.target.closest&&e.target.closest('#shareBtn')){
    var url=RD.url, st=RD.name+' - '+url;
    if(navigator.share){navigator.share({title:RD.name,url:url}).catch(function(){});}
    else{copyText(st,'레시피');}
    return;
  }
  if(e.target.closest&&e.target.closest('#copy')){
    if(RD.groups.length){
      copyText(RD.name+' ('+SERV+'인분'+(SERV===(RD.base||6)?', 원본':', '+(RD.base||6)+'인분 기준을 단순히 나눈 양이라 참고만 하세요. 1스푼은 15ml예요')+')\\n'+RD.groups.map(function(g){return '['+g.label+']\\n'+g.items.map(function(t){return scaleItem(t.text,SERV,RD.base||6);}).join('\\n');}).join('\\n'),'재료');
    }else{
      var st2=splitTips(RD.steps);
      var tipTxt=st2.tips.length?('\\n\\n💡 TIP\\n'+st2.tips.map(function(t){return scaleStep(t,SERV,RD.base||6);}).join('\\n')):'';
      copyText(RD.name+' ('+SERV+'인분)\\n'+st2.steps.map(function(s){return scaleStep(s,SERV,RD.base||6);}).join('\\n')+tipTxt,'만드는 법');
    }
    return;
  }
});
updateFavBtn();
try{if(window.umami&&window.umami.track){window.umami.track('recipe_view',{recipe:RD.name.slice(0,80)});}}catch(e){}
</script>
</body>
</html>
"""

# ------------------------------------------------------------- page building
SERV_NOTE = ("원본은 6식구가 먹는 양이에요. 2·3·4인분은 6인분 기준 재료와 만드는 법 "
             "분량을 단순히 나눈 양이라 참고만 하세요. 양념은 입맛에 따라 조절해 주세요. "
             "1스푼은 15ml예요.")


def base_servings(recipe):
    m = re.search(r"(\d+)\s*(?:servings?|인분)", str(recipe.get('v') or ''))
    if m:
        return int(m.group(1))
    for _label, items in recipe.get('g') or []:
        for it in items:
            mm = re.fullmatch(r"\(?\s*(\d+)\s*(?:인분\s*기준|인분)\s*\)?", str(it).strip())
            if mm:
                return int(mm.group(1))
    return 6


def serv_note(base):
    return (f"원본은 {base}인분 양이에요. 다른 인분은 {base}인분 기준 재료와 만드는 법 "
            "분량을 단순히 나눈 양이라 참고만 하세요. 양념은 입맛에 따라 조절해 주세요. "
            "1스푼은 15ml예요.")


def render_serv_html(serv=6, base=6):
    btns = ''.join(
        f'<button type="button" data-serv="{n}" aria-pressed="{str(serv == n).lower()}">'
        f'{n}인분{" (원본)" if n == base else ""}</button>'
        for n in sorted({2, 3, 4, 6, base}))
    return ('<div class="serv"><p class="serv-label">인분 조절</p>'
            f'<div class="serv-btns" role="group" aria-label="인분 고르기">{btns}</div>'
            f'<p class="serv-note">{serv_note(base)}</p></div>')


def cp_link_html(name):
    if not name or name == '물' or coupang_excluded(name):
        return ''
    url = coupang_url(name)
    return (f'<a class="cp-link" href="{esc(url)}" target="_blank" '
            f'rel="noopener sponsored" aria-label="{esc(name)} 쿠팡에서 보기">쿠팡 ↗</a>')


def build_groups_data(groups):
    out = []
    for label, items in groups:
        its = []
        for t in items:
            its.append({'text': str(t), 'cp': cp_link_html(ing_name(t))})
        out.append({'label': label, 'items': its})
    return out


def render_ing_html(groups_data, base=6):
    html = render_serv_html(base, base)
    for g in groups_data:
        html += f'<h4>{esc(g["label"])}</h4><ul>'
        for it in g['items']:
            html += f'<li><span>{esc(it["text"])}</span>{it["cp"]}</li>'
        html += '</ul>'
    return html


def render_how_html(steps, tip, note):
    st = split_tips(steps)
    html = '<h4>만드는 법</h4><ol>'
    for s in st['steps']:
        s2 = re.sub(r'^-\s*', '', str(s))
        html += f'<li>{esc(s2)}</li>'
    html += '</ol>'
    all_tips = list(tip or []) + st['tips']
    if all_tips:
        html += '<div class="tips"><b>TIP</b><ul>'
        for t in all_tips:
            t2 = re.sub(r'^-\s*', '', str(t))
            html += f'<li>{esc(t2)}</li>'
        html += '</ul></div>'
    if note:
        html += f'<p class="note">{esc(note)}</p>'
    return html


IG_SVG = ('<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" '
          'stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="2.5" '
          'width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/>'
          '<circle cx="17.3" cy="6.7" r="1.2" fill="#fff" stroke="none"/></svg>')


def build_jsonld(recipe, desc, canonical, code):
    st = split_tips(recipe.get('t') or [])
    ingredients = []
    for _label, items in recipe.get('g') or []:
        ingredients.extend(str(x) for x in items)
    instructions = []
    for s in st['steps']:
        s2 = re.sub(r'^-\s*', '', str(s)).strip()
        if s2:
            instructions.append({'@type': 'HowToStep', 'text': s2})
    ld = {
        '@context': 'https://schema.org',
        '@type': 'Recipe',
        'name': recipe['n'],
        'image': f"{SITE_URL}/thumbs-lg/{code}.jpg",
        'author': {'@type': 'Organization', 'name': '수연이네',
                   'url': SITE_URL + '/'},
        'description': desc,
        'inLanguage': 'ko',
        'recipeYield': f"{base_servings(recipe)}인분",
        'recipeIngredient': ingredients,
        'recipeInstructions': instructions,
        'url': canonical,
    }
    if recipe.get('d'):
        ld['datePublished'] = recipe['d']
    return json.dumps(ld, ensure_ascii=False, indent=2)


def build_page(recipe, idx):
    name = recipe['n']
    code = code_of(recipe)
    if not code:
        raise SystemExit(f"recipe {idx} ({name}) has no Instagram code")
    slug = slugify(name)
    url_path = f"/recipes/{slug}-{code}"
    canonical = SITE_URL + url_path
    filename = f"{slug}-{code}.html"
    groups = recipe.get('g') or []
    steps = recipe.get('t') or []
    tip = recipe.get('tip') or []
    note = recipe.get('note') or ''
    sub = (recipe.get('s') or '').strip()
    desc = make_description(recipe, groups)
    groups_data = build_groups_data(groups)
    # main Coupang button (same rule as home detail)
    mi = main_ingredient(groups)
    coupang_btn = ''
    if groups and mi:
        coupang_btn = (f'<div class="coupang-row"><a class="coupang-btn" '
                       f'href="{esc(coupang_url(mi))}" target="_blank" '
                       f'rel="noopener sponsored">🛒 쿠팡에서 재료 사러가기</a></div>')
    img = (f'<a class="detail-img-link" href="{esc(recipe.get("l") or "")}" '
           f'target="_blank" rel="noopener"><img class="detail-img" '
           f'src="/thumbs-lg/{code}.jpg" alt="{esc(name)}" loading="lazy" '
           f'onerror="this.parentNode.remove()"></a>') if code else ''
    meta_parts = []
    if recipe.get('d'):
        meta_parts.append(fmt_date_long(recipe['d']))
    base = base_servings(recipe)
    meta_parts.append(f'{base}인분')
    if recipe.get('tm'):
        meta_parts.append(str(recipe['tm']).replace('minutes', '분').replace('minute', '분'))
    copy_btn = ('<button type="button" id="copy">재료 복사</button>' if groups
                else ('<button type="button" id="copy">만드는 법 복사</button>' if steps else ''))
    rd = {
        'name': name, 'code': code, 'url': canonical,
        'link': recipe.get('l') or '', 'groups': groups_data,
        'steps': [str(s) for s in steps], 'tip': tip, 'note': note, 'base': base,
    }
    data_json = json.dumps(rd, ensure_ascii=False, separators=(',', ':'))
    data_json = data_json.replace('</', '<\\/')
    html = PAGE_TEMPLATE
    html = html.replace('%%TITLE%%', esc(f"{name} | 수연이네 레시피 검색기"))
    html = html.replace('%%DESCRIPTION%%', esc(desc))
    html = html.replace('%%CANONICAL%%', canonical)
    html = html.replace('%%OGIMAGE%%', f"{SITE_URL}/thumbs-lg/{code}.jpg")
    html = html.replace('%%JSONLD%%', build_jsonld(recipe, desc, canonical, code))
    html = html.replace('%%CSS%%', PAGE_CSS)
    html = html.replace('%%SCALE_JS%%', SCALE_JS)
    html = html.replace('%%IMG%%', img)
    html = html.replace('%%NAME%%', esc(name))
    html = html.replace('%%YEAR%%', esc(str(recipe.get('y') or '')))
    html = html.replace('%%SUB%%', f'<p class="csub">{esc(sub)}</p>' if sub else '')
    html = html.replace('%%META%%', esc(' · '.join(meta_parts)))
    html = html.replace('%%IGBTN%%',
                        f'<a class="ig-btn" href="{esc(recipe.get("l") or "")}" '
                        f'target="_blank" rel="noopener">{IG_SVG}릴스 보기</a>'
                        if recipe.get('l') else '')
    html = html.replace('%%FAV_PRESSED%%', 'false')
    html = html.replace('%%FAV_LABEL%%', '♡ 찜')
    html = html.replace('%%COPYBTN%%', copy_btn)
    html = html.replace('%%ING%%', render_ing_html(groups_data, base))
    html = html.replace('%%HOW%%', render_how_html(steps, tip, note))
    html = html.replace('%%COUPANGBTN%%', coupang_btn)
    html = html.replace('%%DATA_JSON%%', data_json)
    return filename, url_path, html


def build_sitemap(recipe_entries):
    current = open(SITEMAP_PATH, encoding='utf-8').read()
    blocks = re.findall(r'  <url>.*?</url>', current, re.S)
    general = [b for b in blocks if '/recipes/' not in b]
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
           '        xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    out.extend(general)
    for url_path, lastmod in recipe_entries:
        out.append('  <url>')
        out.append(f'    <loc>{SITE_URL}{url_path}</loc>')
        out.append(f'    <lastmod>{lastmod}</lastmod>')
        out.append('    <changefreq>monthly</changefreq>')
        out.append('    <priority>0.8</priority>')
        out.append('  </url>')
    out.append('</urlset>')
    return '\n'.join(out) + '\n'


def deployment_args_size():
    """Simulate deploy.py's create_deployment args size with recipe pages added.
    Returns (args_bytes, total_files). Uses deployed-manifest.json as the
    current deployed file list."""
    manifest_path = f"{BASE}/deployed-manifest.json"
    files = {}
    if os.path.exists(manifest_path):
        try:
            files = dict(json.load(open(manifest_path, encoding='utf-8')).get('files', {}))
        except Exception:
            files = {}
    if not files:
        # fall back to the current site/ contents
        for root, _dirs, fns in os.walk(f"{BASE}/site"):
            for fn in fns:
                p = os.path.join(root, fn)
                rel = os.path.relpath(p, f"{BASE}/site")
                raw = open(p, 'rb').read()
                files[rel] = hashlib.sha1(raw).hexdigest()
    for fn in sorted(os.listdir(OUT_DIR)):
        if fn.endswith('.html'):
            raw = open(os.path.join(OUT_DIR, fn), 'rb').read()
            files[f"recipes/{fn}"] = hashlib.sha1(raw).hexdigest()
    raw = open(SITEMAP_PATH, 'rb').read()
    files['sitemap.xml'] = hashlib.sha1(raw).hexdigest()
    args = {"teamId": "team_cq6YL8UgiSA4P7xAsfeJyGJ6", "requestBody": {
        "name": "suyenini", "target": "production",
        "files": [{"file": f, "sha": s} for f, s in sorted(files.items())],
        "projectSettings": {"framework": None}}}
    return len(json.dumps(args, separators=(',', ':')).encode()), len(files)


def main():
    recipes = json.load(open(DATA_PATH, encoding='utf-8'))
    print(f"recipes in data: {len(recipes)}")
    os.makedirs(OUT_DIR, exist_ok=True)
    for fn in os.listdir(OUT_DIR):
        if fn.endswith('.html'):
            os.remove(os.path.join(OUT_DIR, fn))
    entries = []
    seen = set()
    for i, r in enumerate(recipes):
        filename, url_path, html = build_page(r, i)
        if filename in seen:
            raise SystemExit(f"duplicate filename: {filename}")
        seen.add(filename)
        with open(os.path.join(OUT_DIR, filename), 'w', encoding='utf-8') as f:
            f.write(html)
        entries.append((url_path, r.get('d') or '2026-12-16'))
    sitemap = build_sitemap(entries)
    with open(SITEMAP_PATH, 'w', encoding='utf-8') as f:
        f.write(sitemap)
    # ---- verification report
    gen_files = sorted(fn for fn in os.listdir(OUT_DIR) if fn.endswith('.html'))
    sm = open(SITEMAP_PATH, encoding='utf-8').read()
    sm_recipe_urls = len(re.findall(r'<loc>https://suyenini\.co\.kr/recipes/', sm))
    sm_general = len(re.findall(r'<loc>https://suyenini\.co\.kr/(?!recipes/)', sm))
    sm_hash = '<loc>https://suyenini.co.kr/#' in sm
    print(f"generated pages: {len(gen_files)}")
    print(f"sitemap recipe URLs: {sm_recipe_urls}")
    print(f"sitemap general URLs: {sm_general}")
    print(f"sitemap contains hash URL: {sm_hash}")
    print(f"counts match (recipes == pages == sitemap recipes): "
          f"{len(recipes) == len(gen_files) == sm_recipe_urls}")
    args_bytes, total_files = deployment_args_size()
    print(f"deployment file list: {total_files} files, "
          f"create_deployment args JSON: {args_bytes} bytes "
          f"(deploy.py check limit 120000, hard limit 131072)")
    if args_bytes > 120000:
        print("WARNING: args JSON exceeds deploy.py's 120000-byte check — "
              "current deploy mechanism cannot create this deployment as-is.")
    print("sample URLs:")
    for e in entries[:3] + entries[len(entries) // 2:len(entries) // 2 + 1] + entries[-2:]:
        print(f"  {SITE_URL}{e[0]}")


if __name__ == '__main__':
    main()
