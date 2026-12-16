"""Generate crawlable SEO pages from the same Korean recipe data used by deploy.py."""
import html
import json
import os
import re
from pathlib import Path
from xml.etree.ElementTree import Element, SubElement, tostring

ORIGIN = "https://suyenini.co.kr"
LANGS = {"index":"ko", "en":"en", "jp":"ja", "zh":"zh-Hans", "tw":"zh-Hant",
         "vi":"vi", "th":"th", "id":"id", "es":"es", "pt":"pt", "fr":"fr", "de":"de"}
TITLES = {
    "index": ("수연이네 공식 홈페이지 | 집밥·유아식 레시피, 이유식 식단표",
              "수연이네의 집밥과 가족 레시피를 재료별로 검색하고 초기·중기·후기 이유식 식단표, 이유식 자료와 책을 만나보세요."),
    "baby": ("수연이네 이유식 자료실 | 초기·중기·후기 이유식 식단표",
             "수연이네 초기·중기·후기 이유식 180일 식단표, 이유식 노트, 질문과 답변을 확인하세요."),
    "book": ("수연이네 책 | 이유식·사계절 완밥 레시피",
             "수연이네 이유식과 완밥 레시피 책 3권 및 서점별 구매 안내.")
}
def esc(s):
    return html.escape(str(s), quote=True)

def clean(s):
    return str(s).strip() if s is not None else ""

def tag(name, content, prop=False):
    return f'<meta {"property" if prop else "name"}="{name}" content="{esc(content)}">'

def page_url(stem):
    return ORIGIN + ("/" if stem == "index" else "/" + stem)

def update_head(path, stem, available):
    s = path.read_text(encoding="utf-8")
    head, end = s.split("</head>", 1)
    url = page_url(stem)
    head = re.sub(r'<link\b[^>]*\brel=["\']canonical["\'][^>]*>', "", head, flags=re.I)
    extra = [f'<link rel="canonical" href="{url}">']
    if stem in TITLES:
        title, desc = TITLES[stem]
        head = re.sub(r"<title>.*?</title>", f"<title>{esc(title)}</title>", head, flags=re.S)
        for name, val, prop in [("description",desc,False),("og:title",title,True),
                               ("og:description",desc,True),("twitter:title",title,False),
                               ("twitter:description",desc,False)]:
            head = re.sub(r'<meta\b[^>]*(?:name|property)=["\']'+re.escape(name)+r'["\'][^>]*>', "", head, flags=re.I)
            extra.append(tag(name,val,prop))
    head = re.sub(r'<meta\b[^>]*property=["\']og:url["\'][^>]*>', "", head, flags=re.I)
    extra.append(tag("og:url",url,True))
    if stem in LANGS:
        head = re.sub(r'<link\b[^>]*hreflang=["\'][^"\']+["\'][^>]*>', "", head, flags=re.I)
        extra += [f'<link rel="alternate" hreflang="{lang}" href="{page_url(k)}">' for k,lang in LANGS.items() if k in available]
        if "index" in available:
            extra.append(f'<link rel="alternate" hreflang="x-default" href="{ORIGIN}/">')
    if stem == "index":
        for env, name in [("NAVER_SITE_VERIFICATION","naver-site-verification"),
                          ("GOOGLE_SITE_VERIFICATION","google-site-verification")]:
            val = os.getenv(env)
            if val:
                head = re.sub(r'<meta\b[^>]*name=["\']'+name+r'["\'][^>]*>', "", head, flags=re.I)
                extra.append(tag(name,val))
    s = head + "\n" + "\n".join(extra) + "\n</head>" + end
    if stem == "index" and 'href="/recipes"' not in s:
        s = s.replace("</main>", '<p class="src"><a href="/recipes">전체 레시피 목록</a></p>\n</main>',1)
    path.write_text(s, encoding="utf-8")

STYLE = """*{box-sizing:border-box}html{color-scheme:light dark}body{margin:0;font:16px/1.7 system-ui,sans-serif;background:light-dark(#fff,#1c1917);color:light-dark(#292524,#fafaf9)}header{background:#c2410c;color:white;padding:20px;text-align:center}header a{color:white}main{max-width:760px;margin:auto;padding:24px 18px 48px}a{color:light-dark(#9a3412,#fdba74)}h1{font-size:clamp(28px,6vw,42px);line-height:1.2}h2{font-size:22px}section{border:1px solid light-dark(#ffd9bd,#7c2d12);border-radius:16px;padding:18px;margin:18px 0}li{margin:9px 0}img{width:200px;max-width:100%;height:auto;border-radius:14px}nav{display:flex;gap:16px;flex-wrap:wrap}.links{padding-left:20px}"""

def document(title, desc, url, body, schema=None, image=None):
    ld = "" if not schema else '<script type="application/ld+json">'+json.dumps(schema,ensure_ascii=False).replace("<","\\u003c")+"</script>"
    og = tag("og:image",image,True) if image else ""
    return f'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title)}</title>{tag("description",desc)}<link rel="canonical" href="{esc(url)}">{tag("og:title",title,True)}{tag("og:description",desc,True)}{tag("og:url",url,True)}{tag("og:type","article" if schema and schema.get("@type")=="Recipe" else "website",True)}{og}<link rel="icon" href="/icon-192.png"><style>{STYLE}</style>{ld}</head><body><header><a href="/">수연이네</a></header><main><nav><a href="/">레시피 검색기</a><a href="/baby">이유식</a><a href="/book">책</a><a href="/recipes">전체 레시피</a></nav>{body}</main></body></html>'

def build_seo(site, recipes):
    site = Path(site)
    names = []
    available = {k for k in (*LANGS,"baby","book") if (site/(k+".html")).is_file()}
    urls = []
    for stem in (*LANGS,"baby","book"):
        if stem in available:
            update_head(site/(stem+".html"),stem,available)
            urls.append(page_url(stem))
    folder = site/"recipes"
    folder.mkdir(exist_ok=True)
    rows = []
    seen = set()
    for r in recipes:
        name, link = clean(r.get("n")), clean(r.get("l"))
        m = re.fullmatch(r"https://(?:www\.)?instagram\.com/(?:reel|p|tv)/([A-Za-z0-9_-]+)/?(?:\?[^#]*)?",link)
        if not m or not name or m[1] in seen:
            continue
        code = m[1]
        groups = [(clean(g[0]),[clean(x) for x in g[1] if clean(x)]) for g in (r.get("g") or []) if isinstance(g,list) and len(g)==2 and isinstance(g[1],list)]
        ingredients = [x for _, items in groups for x in items]
        steps, tips = [], []
        in_tip = False
        for t in (r.get("t") or []):
            t = clean(t)
            if not t: continue
            if re.fullmatch(r"(?:💡\s*)?(?:TIP|팁)[:：]?",t,re.I):
                in_tip = True
                continue
            (tips if in_tip else steps).append(t)
        if not ingredients or not steps:
            continue
        seen.add(code)
        url = f"{ORIGIN}/recipes/{code}"
        img_path = next((p for p in (f"thumbs-lg/{code}.jpg", f"thumbs/{code}.jpg") if (site/p).is_file()), None)
        image = f"{ORIGIN}/{img_path}" if img_path else None
        description = clean(r.get("s")) or f"{name} 만드는 법과 재료: " + ", ".join(ingredients[:4])
        date = clean(r.get("d"))
        schema = {"@context":"https://schema.org","@type":"Recipe","name":name,"description":description,
                  "author":{"@type":"Person","name":"수연이네"},"url":url,"mainEntityOfPage":url,
                  "recipeIngredient":ingredients,"recipeInstructions":[{"@type":"HowToStep","text":x} for x in steps]}
        if image: schema["image"]=[image]
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}",date): schema["datePublished"]=date
        body = f'<h1>{esc(name)}</h1><p>{esc(description)}</p>'
        if image: body += f'<img src="/{esc(img_path)}" alt="{esc(name)}">'
        if date: body += f'<p>{esc(date)}</p>'
        for heading, items in groups:
            if items: body += f'<section><h2>{esc(heading or "재료")}</h2><ul>'+''.join(f'<li>{esc(x)}</li>' for x in items)+'</ul></section>'
        body += '<section><h2>만드는 법</h2><ol>'+''.join(f'<li>{esc(x)}</li>' for x in steps)+'</ol></section>'
        raw_tip = r.get("tip",[])
        tips += [clean(x) for x in (raw_tip if isinstance(raw_tip,list) else [raw_tip]) if clean(x)]
        if clean(r.get("note")): tips.append(clean(r["note"]))
        if tips: body += '<section><h2>요리 팁</h2><ul>'+''.join(f'<li>{esc(x)}</li>' for x in tips)+'</ul></section>'
        body += f'<p><a href="/#{esc(code)}">인분 조절·찜·장보기 등 레시피 검색기에서 보기</a></p><p><a href="{esc(link)}" rel="noopener">인스타그램 원본 영상 보기</a></p>'
        filename = f"recipes/{code}.html"
        (site/filename).write_text(document(f"{name} 만드는 법 | 수연이네",description,url,body,schema if image else None,image),encoding="utf-8")
        names.append(filename)
        urls.append(url)
        rows.append((name,date,url))
    directory = ORIGIN+"/recipes"
    if rows:
        body = '<h1>수연이네 전체 레시피</h1><p>요리별 재료와 만드는 법을 확인하세요.</p><ul class="links">'+''.join(f'<li><a href="{esc(url)}">{esc(name)}</a> <small>{esc(date)}</small></li>' for name,date,url in rows)+'</ul>'
        (site/"recipes.html").write_text(document("수연이네 전체 레시피 | 집밥·가족 요리","수연이네 메뉴별 재료와 만드는 법",directory,body),encoding="utf-8")
        names.append("recipes.html")
        urls.append(directory)
    root = Element("urlset",xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    for url in urls:
        SubElement(SubElement(root,"url"),"loc").text=url
    (site/"sitemap.xml").write_bytes(tostring(root,encoding="utf-8",xml_declaration=True))
    (site/"robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {ORIGIN}/sitemap.xml\n",encoding="utf-8")
    print(f"SEO: {len(rows)} recipe pages; {len(urls)} sitemap URLs")
    return names+["sitemap.xml","robots.txt"]
