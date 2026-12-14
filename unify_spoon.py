#!/usr/bin/env python3
"""Unify big/small spoon units into one spoon (1 spoon = 15ml).

Korean: 큰술/작은술/T/t -> 스푼  (except ambiguous: 보리리조토 소금 0.5t/0.5T,
LA갈비찜 2024-09-13 all-t seasonings -- left untouched)
Other languages: big/small spoon words -> one spoon word.
  en tbsp/tsp -> spoon | jp 大さじ/小さじ -> スプーン
  zh 茶匙 -> 汤匙 (勺 already means ladle/scoop in data, so 汤匙 stays the single spoon)
  tw 茶匙 -> 湯匙 | vi muỗng canh/cà phê -> muỗng | th ช้อนโต๊ะ/ช้อนชา -> ช้อน
  id sdm/sdt -> sendok | es cda./cdta. -> cuchara | pt colher de sopa/chá -> colher
  fr c. à soupe/café -> cuillère | de EL/TL -> Löffel
Only recipe fields (g items, t steps) are changed -- never names, dates or links.
Templates: unit lists + '1 X = 15ml' notes updated the same way.
"""
import json, os, re, shutil

HOME = os.path.expanduser("~")
BASE = f"{HOME}/workspace/suyenini-deploy"
KO = f"{HOME}/workspace/recipe-all/recipes-cleaned.json"
BACKUP_SUFFIX = ".backup-20261213-spoon"

def backup(path):
    b = path + BACKUP_SUFFIX
    if not os.path.exists(b):
        shutil.copy(path, b)
        print("backup:", b)

def load(p):
    return json.load(open(p))

def save(p, data):
    json.dump(data, open(p, "w"), ensure_ascii=False, separators=(",", ":"))

# ---------------- Korean ----------------
KO_WORDS = "한두세네다섯여섯일곱여덟아홉열반"

def ko_transform(text, recipe_key):
    """Return (new_text, counts dict). recipe_key = (name, date)."""
    counts = {"큰술": 0, "작은술": 0, "T": 0, "t": 0}
    s = text
    # protect ambiguous 보리리조토 salt pair
    prot = {}
    if recipe_key == ("보리리조토", "2024-12-20"):
        for i, ph in enumerate(["소금 0.5t", "소금 0.5T"]):
            if ph in s:
                key = f"\ue100{i}\ue101"
                prot[key] = ph
                s = s.replace(ph, key)
    # 1) T스푼 -> 스푼  (e.g. 맛술2T스푼 -> 맛술2스푼)
    s, n = re.subn(r"[Tt]스푼", "스푼", s)
    counts["T"] += n
    # 2) Korean number word + 큰/작은 술
    for big in ("큰", "작은"):
        unit_key = "큰술" if big == "큰" else "작은술"
        s, n = re.subn(rf"([{KO_WORDS}])\s*{big}\s*술", r"\1 스푼", s)
        counts[unit_key] += n
        s, n = re.subn(rf"([{KO_WORDS}]){big}술", r"\1 스푼", s)
        counts[unit_key] += n
    # 3) digit + 큰/작은 술  (2 큰 술, 2~3 큰 술, 1/2 작은 술 ...)
    for big in ("큰", "작은"):
        unit_key = "큰술" if big == "큰" else "작은술"
        s, n = re.subn(rf"(\d)\s*{big}\s*술", r"\1스푼", s)
        counts[unit_key] += n
    # 4) plain 큰술/작은술
    for big in ("큰", "작은"):
        unit_key = "큰술" if big == "큰" else "작은술"
        s, n = re.subn(rf"{big}술", "스푼", s)
        counts[unit_key] += n
    # 5) leftover spaced forms
    for big in ("큰", "작은"):
        unit_key = "큰술" if big == "큰" else "작은술"
        s, n = re.subn(rf"\s+{big}\s+술", " 스푼", s)
        counts[unit_key] += n
    # 6) T/t units (skip LA갈비찜 2024-09-13 entirely)
    if recipe_key != ("LA갈비찜", "2024-09-13"):
        def _tt(m):
            counts[m.group(2)] += 1
            return m.group(1) + "스푼"
        s = re.sub(
            r"(\d+(?:\.\d+)?(?:\s*[~～]\s*\d+(?:\.\d+)?)?(?:\s*/\s*\d+(?:\.\d+)?)?)\s*([Tt])(?![A-Za-z가-힣])",
            _tt, s)
    # restore protected
    for key, ph in prot.items():
        s = s.replace(key, ph)
    return s, counts

def transform_ko():
    backup(KO)
    data = load(KO)
    total = {"큰술": 0, "작은술": 0, "T": 0, "t": 0}
    changed_recipes = 0
    for r in data:
        key = (r["n"], r["d"])
        changed = False
        new_g = []
        for label, items in r.get("g", []):
            new_items = []
            for it in items:
                nt, c = ko_transform(it, key)
                for k in total:
                    total[k] += c[k]
                if nt != it:
                    changed = True
                new_items.append(nt)
            new_g.append([label, new_items])
        new_t = []
        for st in r.get("t", []):
            nt, c = ko_transform(st, key)
            for k in total:
                total[k] += c[k]
            if nt != st:
                changed = True
            new_t.append(nt)
        r["g"], r["t"] = new_g, new_t
        if "note" in r:
            nt, c = ko_transform(r["note"], key)
            for k in total:
                total[k] += c[k]
            r["note"] = nt
        changed_recipes += changed
    save(KO, data)
    print("KO:", len(data), "recipes,", changed_recipes, "changed,", total)
    return total

# ---------------- other languages ----------------
# (file, [(old, new, is_regex)], counts label)
LANG_RULES = {
    "en": [("tbsp", "spoon"), ("tsp", "spoon")],
    "jp": [("大さじ", "スプーン"), ("小さじ", "スプーン")],
    "zh": [("茶匙", "汤匙")],
    "tw": [("茶匙", "湯匙")],
    "vi": [("muỗng cà phê", "muỗng"), ("muỗng canh", "muỗng")],
    "th": [("ช้อนโต๊ะ", "ช้อน"), ("ช้อนชา", "ช้อน")],
    "id": [("regex:\\bsd\\b", None)],  # placeholder, handled specially
    "es": [("cdta.", "cuchara"), ("cda.", "cuchara"),
           ("cucharadas grandes", "cucharas"), ("cucharada", "cuchara"),
           ("cucharadita", "cuchara")],
    "pt": [("colheres de sopa", "colheres"), ("colher de sopa", "colher"),
           ("colheres de chá", "colheres"), ("colher de chá", "colher"),
           ("colheradas grandes", "colheres")],
    "fr": [("c. à soupe", "cuillère"), ("c. à café", "cuillère")],
    "de": [("regex:\\bEL\\b", "Löffel"), ("regex:\\bTL\\b", "Löffel"),
           ("große Löffel", "Löffel")],
}
# languages whose rules are regex-based (handled in the special branch below)
REGEX_LANGS = {"id", "de"}

def transform_lang(code):
    path = f"{BASE}/recipes-{code}.json"
    backup(path)
    data = load(path)
    total = {}
    changed_recipes = 0
    if code in REGEX_LANGS:
        if code == "id":
            rules = [(re.compile(r"\bsdm\b"), "sendok"), (re.compile(r"\bsdt\b"), "sendok")]
        else:  # de
            rules = [(re.compile(r"\bEL\b"), "Löffel"), (re.compile(r"\bTL\b"), "Löffel"),
                     (re.compile(r"große Löffel"), "Löffel")]
        for r in data:
            changed = False
            for label, items in r.get("g", []):
                for i, it in enumerate(items):
                    nt = it
                    for rx, new in rules:
                        nt, n = rx.subn(new, nt)
                        total[rx.pattern] = total.get(rx.pattern, 0) + n
                    if nt != it:
                        items[i] = nt
                        changed = True
            for i, st in enumerate(r.get("t", [])):
                nt = st
                for rx, new in rules:
                    nt, n = rx.subn(new, nt)
                    total[rx.pattern] = total.get(rx.pattern, 0) + n
                if nt != st:
                    r["t"][i] = nt
                    changed = True
            if "note" in r:
                nt = r["note"]
                for rx, new in rules:
                    nt, n = rx.subn(new, nt)
                    total[rx.pattern] = total.get(rx.pattern, 0) + n
                r["note"] = nt
            changed_recipes += changed
    else:
        rules = [(old, new) for old, new in LANG_RULES[code] if not old.startswith("regex:")]
        for r in data:
            changed = False
            for label, items in r.get("g", []):
                for i, it in enumerate(items):
                    nt = it
                    for old, new in rules:
                        n = nt.count(old)
                        if n:
                            total[old] = total.get(old, 0) + n
                            nt = nt.replace(old, new)
                    if nt != it:
                        items[i] = nt
                        changed = True
            for i, st in enumerate(r.get("t", [])):
                nt = st
                for old, new in rules:
                    n = nt.count(old)
                    if n:
                        total[old] = total.get(old, 0) + n
                        nt = nt.replace(old, new)
                if nt != st:
                    r["t"][i] = nt
                    changed = True
            if "note" in r:
                nt = r["note"]
                for old, new in rules:
                    n = nt.count(old)
                    if n:
                        total[old] = total.get(old, 0) + n
                        nt = nt.replace(old, new)
                r["note"] = nt
            changed_recipes += changed
    save(path, data)
    print(f"{code}:", len(data), "recipes,", changed_recipes, "changed,", total)
    return total

# ---------------- templates ----------------
TPL_RULES = {
    # (old, new) plain string replacements, applied in order
    "index.html": [
        ("스푼|큰술|작은술|", "스푼|"),
    ],
    "index-en.html": [
        ("tbsp|tsp", "spoon"),
        ("1 tbsp = 15 ml", "1 spoon = 15 ml"),
        ("tbsp", "spoon"),
        ("tsp", "spoon"),
    ],
    "index-jp.html": [
        ("大さじ", "スプーン"),
        ("小さじ", "スプーン"),
    ],
    "index-zh.html": [
        ("茶匙", "汤匙"),
    ],
    "index-tw.html": [
        ("茶匙", "湯匙"),
    ],
    "index-vi.html": [
        ("muỗng\\ cà\\ phê|muỗng\\ canh|muỗng\\ múc", "muỗng\\ múc|muỗng"),
        ("muỗng\\ cà\\ phê|muỗng\\ canh|khẩu\\ phần|muỗng\\ múc",
         "muỗng\\ múc|khẩu\\ phần|muỗng"),
        ("1 muỗng canh = 15 ml", "1 muỗng = 15 ml"),
    ],
    "index-th.html": [
        ("ช้อนโต๊ะ", "ช้อน"),
        ("ช้อนชา", "ช้อน"),
    ],
    "index-id.html": [
        ("sdm|sdt", "sendok"),
        ("sdt|sdm", "sendok"),
        ("1 sdm = 15 ml", "1 sendok = 15 ml"),
    ],
    "index-es.html": [
        ("cdta\\.", "cuchara"),
        ("cda\\.", "cuchara"),
        ("1 cda. = 15 ml", "1 cuchara = 15 ml"),
    ],
    "index-pt.html": [
        ("colher\\ de\\ sopa|colher\\ de\\ chá", "colheres|colher"),
        ("1 colher de sopa = 15 ml", "1 colher = 15 ml"),
    ],
    "index-fr.html": [
        ("c\\.\\ à\\ soupe|c\\.\\ à\\ café", "cuillère"),
        ("1 c. à soupe = 15 ml", "1 cuillère = 15 ml"),
    ],
    "index-de.html": [
        ("EL|TL", "Löffel"),
        ("TL|EL", "Löffel"),
        ("1 EL = 15 ml", "1 Löffel = 15 ml"),
    ],
}

def transform_templates():
    for fname, rules in TPL_RULES.items():
        path = f"{BASE}/{fname}"
        backup(path)
        s = open(path).read()
        for old, new in rules:
            s = s.replace(old, new)
        open(path, "w").write(s)
        print("template:", fname, "ok")

if __name__ == "__main__":
    transform_ko()
    for code in ["en", "jp", "zh", "tw", "vi", "th", "id", "es", "pt", "fr", "de"]:
        transform_lang(code)
    transform_templates()
    print("done")
