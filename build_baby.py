#!/usr/bin/env python3
"""Build baby.html (이유식 자료실) from baby-data/ extracted PDF contents.

Sources (extracted 2026-12-13 from the family's own PDFs):
- baby-data/early.json, mid.json, late.json : 휴이 초기/중기/후기 식단표 (60일씩)
- baby-data/qa-full.txt : 수연이네 사남매 이유식 독자 Q&A 전문
- 노트 요약은 baby-note-source.pdf 앞부분(특징·타이밍·중요 포인트)에서 옮김
Output: baby.html next to this script. Deploy with deploy.py.
"""
import html, json, os, re, sys

# 2026-12-16: baby.html was restructured directly (cafe banner + PDF downloads,
# huimini section removed per user). This generator still builds the OLD page
# with the huimini section, so running it would revert the live restructure.
# Refuse unless explicitly overridden after updating the generator to match.
if os.environ.get("ALLOW_OLD_BABY_BUILD") != "1":
    sys.exit("build_baby.py builds the pre-2026-12-16 baby page (with huimini). "
             "baby.html is the current source of truth; update this generator "
             "to match it first, or set ALLOW_OLD_BABY_BUILD=1 to override.")

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "baby-data")

# ---------- 식단표 데이터 정리 ----------
# 초기 식단표 셀 안에 섞여 있던 메모 문장들 -> 블록 메모로 분리
EARLY_NOTES = {
    13: "휴이가 곧잘 먹어서 8배죽으로 변경! 아이에 맞게 농도 조절하세요.",
    19: "보리차 시작! 소고기 미음을 시작하면 변비가 올 수 있어서 보리차와 소량의 과일 퓨레 제공이 도움이 됩니다. 퓨레는 익혀서 아주 곱게 갈아주세요!",
    22: "삶은계란 1~2g 살짝 뿌려서 줄게요!",
    34: "잡곡 시작! 잡곡 사용 후 아이의 변의 상태 체크하기!",
    55: "땅콩은 볶은 땅콩가루 사용",
    58: "땅콩은 3일 뒤에 알러지 반응이 올수도 있어서 먹었던 재료 사용",
}
NOTE_FRAGMENTS = [
    "*휴이가 곧잘 먹어서", "8배죽으로 변경! 아이에", "맞게 농도 조절하세요.",
    "보리차 시작!", "소고기 미음을 시작하면", "변비가 올 수 있어서",
    "보리차와 소량의 과일", "삶은계란 1~2g 살짝", "퓨레 제공이 도움이",
    "뿌려서 줄게요!", "됩니다. 퓨레는 익혀서", "아주 곱게 갈아주세요!",
    "잡곡 시작! 잡곡", "사용 후 아이의 변의", "상태 체크하기!",
    "땅콩은 볶은 땅콩가루 사용", "땅콩은 3일 뒤에 알러지",
    "반응이 올수도 있어서", "먹었던 재료 사용",
]

STAGES = [
    ("early", "초기", "1~60일차 · 생후 180~239일 · 하루 1끼",
     "쌀미음부터 시작해 3일마다 새 재료를 하나씩 더해요. 간식은 퓨레로 조금씩요.",
     "baby-early.pdf", "수연이네_초기이유식_식단표.pdf"),
    ("mid", "중기", "61~120일차 · 생후 240~299일 · 하루 2끼",
     "오전·오후 두 끼로 늘어나요. 베이스 죽 위에 찜기를 올려 재료를 동시에 익혀요.",
     "baby-mid.pdf", "수연이네_중기이유식_식단표.pdf"),
    ("late", "후기", "121~180일차 · 생후 300~359일 · 하루 3끼",
     "아침·점심·저녁 세 끼, 3칸 칸막이로 영양진밥을 만들어요.",
     "baby-late.pdf", "수연이네_후기이유식_식단표.pdf"),
]
LABEL_ORDER = ["베이스", "추가재료", "아침", "점심", "저녁", "오전", "오후", "간식"]


def load_stage(name):
    raw = json.load(open(os.path.join(DATA, name + ".json")))
    days = []
    for k in sorted(raw, key=int):
        v = raw[k]
        age = v.get("?", [""])[0]
        rows = {}
        for lab in LABEL_ORDER:
            if lab not in v:
                continue
            items = []
            for it in v[lab]:
                it = it.replace("미역 , 들깨", "미역, 들깨").replace("쌀 미음", "쌀미음")
                if it in NOTE_FRAGMENTS:
                    continue
                # "치즈, 감자" 같은 묶음은 재료별로 분리
                items += [x.strip() for x in it.split(",") if x.strip()]
            if items:
                rows[lab] = items
        days.append({"day": int(k), "age": age, "rows": rows})
    # 3일 블록으로 묶기
    blocks = []
    for i in range(0, len(days), 3):
        blk = days[i:i + 3]
        labels = [l for l in LABEL_ORDER if any(l in d["rows"] for d in blk)]
        rows = []
        for lab in labels:
            per_day = [d["rows"].get(lab, []) for d in blk]
            if per_day[0] == per_day[1] == per_day[2]:
                rows.append({"label": lab, "items": per_day[0]})
            else:
                rows.append({"label": lab, "perDay": [
                    {"day": blk[j]["day"], "items": per_day[j]} for j in range(3)]})
        blocks.append({
            "from": blk[0]["day"], "to": blk[-1]["day"],
            "ageFrom": blk[0]["age"], "ageTo": blk[-1]["age"],
            "rows": rows,
            "note": EARLY_NOTES.get(blk[0]["day"], "") if name == "early" else "",
        })
    return blocks


PLAN = {name: load_stage(name) for name, *_ in STAGES}

# 새 재료 표시: 전체 180일에서 처음 등장하는 재료
seen = set()
NEW = {}  # (stage, block_idx, label, item) -> True
for name, *_ in STAGES:
    for bi, blk in enumerate(PLAN[name]):
        for row in blk["rows"]:
            item_lists = [row["items"]] if "items" in row else [p["items"] for p in row["perDay"]]
            for items in item_lists:
                for it in items:
                    key = re.sub(r"\(.*?\)", "", it)
                    if key not in seen:
                        seen.add(key)
                        NEW[(name, bi, row["label"], it)] = True


for (name, bi, label, item) in NEW:
    PLAN[name][bi].setdefault("new", []).append(label + "|" + item)


def esc(s):
    return html.escape(s, quote=True)


def chip(name, bi, label, item):
    is_new = NEW.get((name, bi, label, item))
    cls = "chip new" if is_new else "chip"
    badge = '<b class="newbadge">NEW</b>' if is_new else ""
    return f'<span class="{cls}">{esc(item)}{badge}</span>'


def cell_summary(name, bi, blk):
    """달력 칸에 작게 보여줄 대표 재료: NEW 재료 먼저, 그다음 끼니 재료."""
    new_items, other = [], []
    for row in blk["rows"]:
        if row["label"] == "베이스":
            continue
        lists = [row["items"]] if "items" in row else [p["items"] for p in row["perDay"]]
        for items in lists:
            for it in items:
                short = re.sub(r"\(.*?\)", "", it).strip()
                if NEW.get((name, bi, row["label"], it)):
                    if short not in new_items:
                        new_items.append(short)
                elif short not in other and short not in new_items:
                    other.append(short)
    if not new_items and not other:  # 베이스만 있는 첫 블록 등
        for row in blk["rows"]:
            lists = [row["items"]] if "items" in row else [p["items"] for p in row["perDay"]]
            for items in lists:
                for it in items:
                    short = re.sub(r"\(.*?\)", "", it).strip()
                    if short not in other:
                        other.append(short)
    return new_items, other


def stage_html(name, title, sub, desc, pdf, dlname):
    out = [f'<section class="stage" id="stage-{name}">']
    out.append(f'<div class="stage-head"><h2>{title} 이유식 식단표</h2>'
               f'<p class="sub">{sub}</p><p class="desc">{desc}</p>'
               f'<p class="cal-hint">📅 칸을 누르면 세부 식단이 열려요. '
               f'<span class="cal-new-sample">주황 칸</span>은 새 재료가 시작되는 때예요.</p></div>')
    out.append('<div class="cal">')
    for bi, blk in enumerate(PLAN[name]):
        new_items, other = cell_summary(name, bi, blk)
        shown_new = new_items[:3]
        shown_other = other[:max(0, 4 - len(shown_new))]
        cls = "cal-cell has-new" if new_items else "cal-cell"
        parts = [f'<button type="button" class="{cls}" data-stage="{name}" data-block="{bi}" '
                 f'aria-label="{blk["from"]}~{blk["to"]}일차 세부 식단 보기">']
        parts.append(f'<span class="cal-days">{blk["from"]}~{blk["to"]}일</span>')
        parts.append(f'<span class="cal-age">생후 {esc(blk["ageFrom"].replace("일", ""))}일~</span>')
        for it in shown_new:
            parts.append(f'<span class="cal-item new">{esc(it)}</span>')
        for it in shown_other:
            parts.append(f'<span class="cal-item">{esc(it)}</span>')
        if blk["note"]:
            parts.append('<span class="cal-note">💡 메모</span>')
        parts.append('</button>')
        out.append("".join(parts))
    out.append('</div>')
    if name == "early":
        out.append('<p class="foot-note">WHO지침을 최대한 따라가면서 작성했어요. 그런데 초기에 생선은 '
                   '알러지의 위험, 비린내, 수은, 완벽한 익힘과 뼈제거 등의 고민이 되더라고요. '
                   '그래서 중기에 생선을 주기로 결정했어요.</p>')
    out.append(f'<p class="dl-small"><a href="{pdf}" download="{dlname}" '
               f'data-track="baby_download" data-name="{title} 식단표">⬇ {title} 식단표 PDF 받기</a></p>')
    out.append('</section>')
    return "\n".join(out)


# ---------- Q&A 파싱 ----------
CATEGORIES = ["책의 이유식 방식", "이유식 시작 시기", "초기·중기·후기 구분", "식단 진행 및 조정",
              "이유식 재료와 조리", "조리 시 분량 차이 문제", "이유식 양 늘리기",
              "이유식 보관 및 데우기", "퓨레 소분과 보관", "조리 도구와 브랜드",
              "알레르기 테스트", "닭고기 사용", "수유와 이유식", "변비와 수분 섭취",
              "생과일 시작 시기", "여행 및 외출 시 이유식"]


def parse_qa():
    lines = [l.rstrip() for l in open(os.path.join(DATA, "qa-full.txt")).read().splitlines()]
    # 제목 4줄 제거
    lines = lines[4:]
    items = []  # (category, question, answer_paragraphs)
    cat = ""
    q = None
    a_lines = []
    state = None
    orphan = ""

    def flush():
        nonlocal q, a_lines
        if q:
            text = "\n".join(a_lines)
            # 줄바꿈으로 잘린 문장 이어붙이기: 빈 줄 기준 문단, 문단 안은 공백으로
            paras = []
            for chunk in re.split(r"\n\s*\n", text):
                p = re.sub(r"\s*\n\s*", " ", chunk).strip()
                p = re.sub(r"([가-힣])\s+([가-힣]{1,2}(?:다|요|죠|니다|세요|해요|예요|이에요|랍니다|습니다)\.)", r"\1\2", p)
                if p:
                    paras.append(p)
            items.append((cat, q, paras))
        q, a_lines = None, []

    i = 0
    while i < len(lines):
        line = lines[i].strip()
        i += 1
        if not line:
            if state == "a":
                a_lines.append("")
            continue
        if line in CATEGORIES:
            flush()
            cat = line
            state = None
            continue
        if line == "Q" or line.startswith("Q "):
            # 질문 첫 줄이 Q 표시보다 먼저 나온 경우 (PDF 추출 순서)
            prefix = ""
            if line == "Q":
                if state == "a":
                    while a_lines and not a_lines[-1].strip():
                        a_lines.pop()
                    if a_lines:
                        prefix = a_lines.pop().strip()
                elif orphan:
                    prefix = orphan
            flush()
            q = (prefix + line[1:].strip()).strip()
            orphan = ""
            # 질문이 다음 줄로 이어지는 경우 (? 로 끝날 때까지)
            while not q.endswith("?") and i < len(lines):
                nxt = lines[i].strip()
                if nxt.startswith("A ") or nxt in CATEGORIES:
                    break
                # 접두 줄에서 단어가 잘린 경우 공백 없이 이어붙임
                sep = "" if prefix else " "
                q = (q + sep + nxt).strip()
                prefix = ""
                i += 1
            state = "q"
            continue
        if line.startswith("A ") and state == "q":
            a_lines.append(line[2:].strip())
            state = "a"
            continue
        if state == "a":
            a_lines.append(line)
        elif state is None:
            orphan = line
    flush()
    return items


def qa_html():
    items = parse_qa()
    out = []
    last_cat = None
    for cat, q, paras in items:
        if cat != last_cat:
            out.append(f'<h3 class="qa-cat">{esc(cat)}</h3>')
            last_cat = cat
        body = "".join(f"<p>{esc(p)}</p>" for p in paras)
        out.append(f'<details class="qa"><summary><span class="qmark">Q</span>{esc(q)}</summary>'
                   f'<div class="qa-body">{body}</div></details>')
    return "\n".join(out), len(items)


QA_HTML, QA_COUNT = qa_html()

# ---------- 노트 요약 (baby-note-source.pdf) ----------
NOTE_HTML = """
<div class="note-cards">
  <article class="ncard"><span class="nnum">1</span><div>
    <h3>돌 전까지 3일에 한 번씩 만들어 편해요</h3>
    <p>냉동 토핑을 만들지 않아요. 신선한 재료로 3일마다 만들어 냉장 보관했다가 데워 먹이는 방식이에요.
    너무 자주 만들지 않아 엄마는 덜 지치고, 냉동이 아니라서 맛은 최대한 살릴 수 있어요.
    아이는 3일 동안 안정적으로 같은 흐름을 경험해요.</p></div></article>
  <article class="ncard"><span class="nnum">2</span><div>
    <h3>초기·중기에는 찜 조리법을 적극 활용해요</h3>
    <p>냄비에서 베이스가 되는 미음이나 죽을 끓이면서, 동시에 그 위에 찜기를 올려 채소와 고기를 익혀요.
    찜 조리는 수분은 지키고 영양 손실은 최소화해요. 재료의 맛은 살리고 단맛을 높여 아이가 잘 먹어요.
    초기는 찜기 1개, 중기는 찜기 2개를 활용하세요.</p></div></article>
  <article class="ncard"><span class="nnum">3</span><div>
    <h3>후기는 3칸 칸막이로 영양진밥을 만들어요</h3>
    <p>이제 갈지 않아요. 냄비에 3칸 칸막이를 넣고 다양한 재료를 활용해 3일치 영양진밥을 만들어요.
    하루 3끼 준비가 어렵지 않고, 입자감은 살리되 부드러워서 아이가 잘 먹어요.
    자연스럽게 유아식으로 넘어가기 딱 좋아요.</p></div></article>
</div>

<h3 class="sec-title">이유식과 수유 타이밍</h3>
<p class="sec-desc">초기에는 오전 수유 → 이유식 순서로 먹였어요. 아이 리듬에 맞춰 이유식 → 수유 순서로 해도 돼요.
중기부터 이유식 → 수유로 서서히 전환했고, 후기에는 이유식 후 수유를 줄이거나 생략하기도 해요.</p>
<div class="table-wrap"><table class="timing">
<thead><tr><th>시기</th><th>이유식</th><th>수유</th><th>타이밍</th></tr></thead>
<tbody>
<tr><td><strong>만 6개월</strong><br>이유식 시작 (초기)</td>
    <td>미음 형태, 하루 1회<br>1~3숟가락으로 시작, 천천히 양을 늘려 1회당 60~90g</td>
    <td>기존처럼 하루 4~5회<br>1회당 180~220ml</td>
    <td>오전에 수유를 먼저 하고 → 3~4시간 후 이유식</td></tr>
<tr><td><strong>만 7개월</strong><br>이유식 적응 (초기)</td>
    <td>미음과 죽 중간, 하루 1회<br>천천히 양을 늘려 1회당 80~130g</td>
    <td>하루 4회 유지<br>1회당 200~240ml</td>
    <td>오전은 6개월 때와 동일하게. 7개월 끝에는 오후에 수유 전 소량의 이유식으로 중기 준비</td></tr>
<tr><td><strong>만 8개월</strong><br>오전·오후 2회 (중기)</td>
    <td>묽은 죽, 하루 2회<br>천천히 양을 늘려 1회당 150~160g</td>
    <td>하루 3~4회<br>1회당 200~240ml</td>
    <td>오전, 오후 모두 이유식을 먼저 먹이고 → 20~30분 후 수유</td></tr>
<tr><td><strong>만 9~10개월</strong><br>중기에서 후기로 연결</td>
    <td>되직한 죽에서 진밥, 하루 2~3회<br>천천히 양을 늘려 회당 160~180g</td>
    <td>하루 3회<br>1회당 180~220ml</td>
    <td>늘 이유식을 먼저 먹이고 수유. 밤잠을 위해 자기 전에도 수유</td></tr>
<tr><td><strong>만 11개월</strong><br>돌 전 하루 3끼 (후기)</td>
    <td>진밥, 하루 3회<br>천천히 양을 늘려 회당 170~180g</td>
    <td>하루 2회 (아침과 자기 전)<br>1회당 180~220ml</td>
    <td>낮에는 주로 이유식 위주로. 분유는 ‘보충’ 개념으로</td></tr>
</tbody></table></div>
<p class="foot-note">영유아 단체급식 가이드라인(1일) — 만 5~6개월: 이유식 30~80g(1회), 수유 총 800~1000ml ·
만 7~8개월: 이유식 회당 70~100g(2회), 수유 총 700~800ml ·
만 9~11개월: 이유식 회당 100~150g(3회), 수유 총 600~800ml.
잘 먹지 않는다면 억지로 양을 맞추려고 하기보다 적은 양이라도 꾸준히 경험하게 하는 것이 중요해요.</p>

<h3 class="sec-title">초기 이유식 중요 포인트</h3>
<ol class="points">
<li><strong>한 가지씩 천천히.</strong> 초기 이유식의 목적은 ‘영양 보충’보다 ‘경험과 관찰’이에요.</li>
<li><strong>첫 달에는 재료 수가 적은 것이 좋아요.</strong> 베이스 재료 + 추가 재료 한 가지만으로도 충분합니다.</li>
<li><strong>양보다 반응을 봅니다.</strong> 표정, 삼키는 모습, 이후 컨디션을 더 중요하게 봐주세요.</li>
<li><strong>충분히 식힌 후 먹이세요.</strong> 뜨겁지 않은 ‘체온 정도’가 가장 좋아요.</li>
<li><strong>첫 숟가락은 입술에.</strong> 살짝 묻혀 아기가 스스로 입을 열도록 기다려주세요.</li>
<li><strong>먹고 삼킬 시간은 충분히.</strong> 서두르지 마세요. 아기는 지금 ‘먹는 법’을 배우는 중이에요.</li>
<li><strong>흘리고 뱉는 건 자연스러운 과정이에요.</strong> 거부가 아니라 탐색일 가능성이 큽니다.</li>
<li><strong>초기 식단은 WHO 권고를 최대한 반영했어요.</strong> 소화 부담, 알레르기 위험, 발달 단계를 고려했어요.</li>
<li><strong>쌀가루를 사용해도 괜찮아요.</strong> 중요한 건 입자와 농도이지, 방식이 아닙니다.</li>
<li><strong>생선은 중기부터 시작해요.</strong> 초기에는 알레르기 위험, 비린 맛, 가시 제거의 어려움을 고려했어요.</li>
</ol>

<h3 class="sec-title">중기 이유식 중요 포인트</h3>
<ol class="points">
<li><strong>하루 2끼, 시간보다 리듬이 중요해요.</strong> 오전에 1회, 오후에 1회. 일정한 간격으로 먹는 연습이 목적이에요.</li>
<li><strong>새로운 재료는 오전 첫 끼에 시도해요.</strong> 알레르기 반응이 나타나면 병원에 갈 수 있어야 하니까요.</li>
<li><strong>오후 이유식은 안전한 조합으로.</strong> 이미 잘 먹던 재료 위주로 구성해주세요.</li>
<li><strong>미음 → 되직한 죽으로 천천히 변화해요.</strong> 갑작스러운 농도 변화는 부담이 될 수 있어요.</li>
<li><strong>먹는 양보다 먹는 태도를 봐요.</strong> 삼킴, 씹는 흉내, 숟가락을 대하는 반응이 더 중요해요.</li>
<li><strong>한 끼에 너무 많은 재료를 넣지 않아요.</strong> 맛보다 소화와 안정이 우선이에요.</li>
<li><strong>2단 찜기로 오전·오후 이유식을 동시에 만들어요.</strong> 중기부터 찜기 2개로 3일치를 한 번에 완성해요.</li>
<li><strong>중기는 간식보다 하루 2끼 이유식이 중심이에요.</strong> 간식은 컨디션과 섭취량에 따라 선택적으로요.</li>
</ol>

<h3 class="sec-title">후기 이유식 중요 포인트</h3>
<ol class="points">
<li><strong>하루 3끼 이유식이 기본이 됩니다.</strong> ‘식사 간격’과 ‘리듬’을 먼저 잡아주세요.</li>
<li><strong>알레르기 원칙은 그대로 유지합니다.</strong> 새로운 재료는 아침에 1가지씩만 더해 확인해주세요.</li>
<li><strong>재료보다 질감이 중요해지는 시기예요.</strong> 입자감을 키우는 연습이 꼭 필요해요.</li>
<li><strong>완식보다 ‘씹는 태도’를 봐요.</strong> 남기더라도 씹고 삼키는 모습이 안정적이면 잘 가고 있는 거예요.</li>
<li><strong>3칸 칸막이로 영양밥 형태의 진밥을 줍니다.</strong> 재료를 갈지 않고 잘게 썰어, 한 번에 하루 3끼 3일치 총 9개를 완성해요.</li>
<li><strong>칼질이 부담스럽다면 커터기나 다지기를 활용하세요.</strong> 충분히 좋은 방법이에요.</li>
</ol>
"""

# ---------- 페이지 조립 ----------
STAGE_SECTIONS = "\n".join(stage_html(*s) for s in STAGES)
PLAN_JSON = json.dumps(PLAN, ensure_ascii=False)

PAGE = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="/icon-192.png" type="image/png">
<link rel="manifest" href="/manifest.json">
<meta name="theme-color" content="#c2410c">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="수연이네">
<script defer src="/pwa.js"></script>
<title>수연이네 이유식 자료실</title>
<meta name="description" content="수연이네 초기·중기·후기 이유식 식단표와 노트, Q&A를 한눈에 보세요">
<meta property="og:type" content="website">
<meta property="og:title" content="수연이네 이유식 자료실">
<meta property="og:description" content="초기·중기·후기 식단표 180일, 이유식 노트, Q&A 정리">
<meta property="og:locale" content="ko_KR">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Gowun+Dodum&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<script defer src="https://cloud.umami.is/script.js" data-website-id="85879019-70d1-4060-9a85-f8c87bfe7c5d"></script>
<style>
:root{
  color-scheme:light dark;
  --bg:light-dark(#ffffff,#1c1917);
  --ink:light-dark(#292524,#fafaf9);
  --soft:light-dark(#78716c,#d6d3d1);
  --accent:light-dark(#c2410c,#fb923c);
  --accent-solid:light-dark(#9a3412,#c2410c);
  --band:light-dark(#c2410c,#9a3412);
  --pale:light-dark(#fff1e6,#431407);
  --line:light-dark(#ffd9bd,#7c2d12);
  --card:light-dark(#ffffff,#292524);
  --shadow:light-dark(0 8px 24px rgba(234,88,12,.13),0 8px 24px rgba(0,0,0,.35));
}
*{box-sizing:border-box;min-width:0}
html,body{margin:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:16px/1.6 "Noto Sans KR",system-ui,-apple-system,sans-serif;overflow-x:clip;-webkit-tap-highlight-color:transparent;padding-bottom:env(safe-area-inset-bottom,0px)}
a{color:inherit}
.top{background:var(--band);color:#fff;padding:clamp(22px,5vw,40px) max(4vw,16px) 26px;border-radius:0 0 26px 26px;text-align:center}
.top .wrap{max-width:760px;margin:0 auto}
h1{font:400 clamp(32px,7vw,50px)/1.1 "Gowun Dodum",serif;letter-spacing:-.02em;margin:0 0 8px}
.lede{margin:0;opacity:.94;font-size:15.5px}
.tabs{position:sticky;top:0;z-index:20;background:var(--bg);padding:12px max(4vw,12px) 8px}
.tabs .in{max-width:760px;margin:0 auto;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.tabs .in::-webkit-scrollbar{display:none}
.tab{flex:none;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:700;font-size:15px;padding:9px 16px;border-radius:999px;cursor:pointer}
.tab.on{background:var(--accent-solid);border-color:var(--accent-solid);color:#fff}
main{max-width:760px;margin:0 auto;padding:10px max(4vw,16px) 40px}
.panel{display:none}
.panel.on{display:block}
.stage-head{margin:14px 0 16px}
.stage-head h2{margin:0 0 2px;font-size:24px}
.stage-head .sub{margin:0;color:var(--accent);font-weight:700;font-size:14.5px}
.stage-head .desc{margin:6px 0 0;color:var(--soft);font-size:15px}
.blocks{display:grid;gap:14px}
@media(min-width:640px){.blocks{grid-template-columns:1fr 1fr}}
.cal-hint{margin:10px 0 0;font-size:14px;color:var(--soft)}
.cal-new-sample{background:var(--accent-solid);color:#fff;border-radius:6px;padding:1px 7px;font-weight:700;font-size:13px}
.cal{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}
@media(min-width:640px){.cal{gap:10px}}
.cal-cell{font:inherit;text-align:left;cursor:pointer;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:9px 8px;min-height:104px;display:flex;flex-direction:column;gap:3px;color:var(--ink);box-shadow:var(--shadow)}
.cal-cell:active{transform:scale(.97)}
.cal-cell.has-new{border-color:var(--accent)}
.cal-days{font-weight:700;font-size:14.5px;color:var(--accent);line-height:1.25}
.cal-age{font-size:11px;color:var(--soft);line-height:1.2;margin-bottom:3px}
.cal-item{font-size:12.5px;line-height:1.35;font-weight:500;word-break:keep-all}
.cal-item.new{background:var(--accent-solid);color:#fff;font-weight:700;border-radius:6px;padding:1px 6px;align-self:flex-start}
.cal-note{font-size:11.5px;color:var(--soft);margin-top:auto}
.modal-back{position:fixed;inset:0;background:rgba(20,10,4,.55);z-index:60;display:none;align-items:flex-end;justify-content:center}
.modal-back.on{display:flex}
.modal{background:var(--bg);width:100%;max-width:560px;max-height:86dvh;overflow-y:auto;border-radius:22px 22px 0 0;padding:14px 16px calc(20px + env(safe-area-inset-bottom,0px));animation:slideup .22s ease}
@media(min-width:640px){.modal-back{align-items:center}.modal{border-radius:22px}}
@keyframes slideup{from{transform:translateY(26px);opacity:.6}to{transform:none;opacity:1}}
.modal-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.modal-bar strong{font-size:17px}
.modal-close{border:0;background:var(--pale);color:var(--ink);width:36px;height:36px;border-radius:50%;font-size:17px;cursor:pointer}
.modal-nav{display:flex;gap:8px;margin-top:14px}
.modal-nav button{flex:1;font:inherit;font-weight:700;font-size:15px;padding:11px;border-radius:14px;cursor:pointer;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.modal-nav button:disabled{opacity:.35}
.block{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;box-shadow:var(--shadow)}
.block header{display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:1px dashed var(--line);padding-bottom:9px;margin-bottom:11px}
.block header strong{font-size:17px;color:var(--accent)}
.block header span{color:var(--soft);font-size:13px;white-space:nowrap}
.row{display:flex;gap:10px;margin-top:8px}
.rlab{flex:none;width:52px;font-size:13.5px;font-weight:700;color:var(--soft);padding-top:3px}
.chips{display:flex;flex-wrap:wrap;gap:6px;flex:1}
.chip{background:var(--pale);border-radius:999px;padding:3px 11px;font-size:14.5px;font-weight:500}
.chip.new{background:var(--accent-solid);color:#fff;font-weight:700}
.chip.none{opacity:.55}
.newbadge{font-size:9.5px;margin-left:5px;vertical-align:2px;letter-spacing:.04em}
.perday{display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center}
.perday em{font-style:normal;font-size:12px;color:var(--soft);font-weight:700}
.note{margin:12px 0 0;background:var(--pale);border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.55}
.foot-note{color:var(--soft);font-size:14px;line-height:1.65;margin:18px 2px 0}
.dl-small{margin:16px 0 4px;text-align:center}
.dl-small a{color:var(--soft);font-size:14px;text-decoration:underline;text-underline-offset:3px}
.sec-title{font-size:21px;margin:30px 0 8px}
.sec-desc{color:var(--soft);font-size:15px;margin:0 0 14px}
.note-cards{display:grid;gap:14px;margin-top:16px}
.ncard{display:flex;gap:14px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;box-shadow:var(--shadow)}
.nnum{flex:none;width:34px;height:34px;border-radius:50%;background:var(--accent-solid);color:#fff;font-weight:700;display:grid;place-items:center;font-size:17px}
.ncard h3{margin:2px 0 6px;font-size:17.5px;line-height:1.4}
.ncard p{margin:0;color:var(--soft);font-size:15px;line-height:1.65}
.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:16px;background:var(--card)}
table.timing{border-collapse:collapse;width:100%;min-width:620px;font-size:14px}
.timing th,.timing td{padding:12px 14px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line);line-height:1.55}
.timing th{background:var(--pale);color:var(--accent);font-size:13.5px}
.timing tr:last-child td{border-bottom:0}
.points{margin:0;padding-left:22px;display:grid;gap:9px;font-size:15px;line-height:1.6}
.points strong{color:var(--accent)}
.qa-cat{font-size:18px;margin:26px 0 10px;color:var(--accent)}
.qa{background:var(--card);border:1px solid var(--line);border-radius:16px;margin-bottom:10px;overflow:hidden}
.qa summary{cursor:pointer;padding:15px 16px;font-weight:700;font-size:15.5px;line-height:1.5;list-style:none;display:flex;gap:10px;align-items:flex-start}
.qa summary::-webkit-details-marker{display:none}
.qmark{flex:none;width:24px;height:24px;border-radius:8px;background:var(--accent-solid);color:#fff;display:grid;place-items:center;font-size:13px;margin-top:1px}
.qa-body{padding:0 16px 16px 50px;color:var(--soft);font-size:15px;line-height:1.7}
.qa-body p{margin:0 0 10px}
.qa-body p:last-child{margin-bottom:0}
.plan-tools{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.plan-tools button{font:inherit;font-weight:700;font-size:15px;padding:10px 18px;border-radius:999px;cursor:pointer;border:1.5px solid var(--accent);background:var(--card);color:var(--accent)}
.plan-tools button.primary{background:var(--accent-solid);border-color:var(--accent-solid);color:#fff}
.plan-tools button:active{transform:scale(.98)}
.plan-stage{display:flex;gap:8px;margin:6px 0 4px}
.plan-stage button{flex:1;font:inherit;font-weight:700;font-size:15.5px;padding:11px;border-radius:14px;cursor:pointer;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.plan-stage button.on{background:var(--accent-solid);border-color:var(--accent-solid);color:#fff}
.edit-chip{display:inline-flex;align-items:center;gap:4px;background:var(--pale);border-radius:999px;padding:3px 6px 3px 11px;font-size:14.5px;font-weight:500}
.edit-chip button{border:0;background:transparent;color:var(--accent);font-size:15px;cursor:pointer;padding:0 4px;line-height:1}
.add-row{display:inline-flex;gap:4px}
.add-row input{width:92px;font:inherit;font-size:14px;padding:4px 10px;border:1.5px dashed var(--line);border-radius:999px;background:transparent;color:var(--ink)}
.add-row button{border:0;background:var(--accent-solid);color:#fff;border-radius:999px;padding:4px 12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer}
.saved-msg{color:var(--accent);font-size:13.5px;font-weight:700;min-height:20px;margin:4px 0 0}
.cafe{margin-top:30px;background:var(--pale);border:1px solid var(--line);border-radius:20px;padding:24px 20px;text-align:center}
.cafe h2{margin:0 0 6px;font-size:21px}
.cafe p{margin:0 0 16px;color:var(--soft);font-size:15px}
.cafe a{display:inline-block;background:#ea580c;color:#fff;font-weight:700;padding:13px 26px;border-radius:999px;font-size:16px;text-decoration:none}
.finder{margin-top:18px;text-align:center}
.finder a{display:inline-block;border:2px solid var(--accent);color:var(--accent);font-weight:700;padding:11px 24px;border-radius:999px;text-decoration:none}
footer{text-align:center;color:var(--soft);font-size:13px;padding:0 16px 34px}
/* UI polish 2026-12-13 */
:root{
  --shadow-sm:light-dark(0 2px 10px rgba(234,88,12,.08),0 2px 10px rgba(0,0,0,.30));
  --shadow-md:light-dark(0 12px 32px rgba(234,88,12,.16),0 12px 32px rgba(0,0,0,.42));
  --ease:cubic-bezier(.22,.61,.36,1);
}
body{letter-spacing:-.01em;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased}
button,a{-webkit-tap-highlight-color:transparent}
.top{
  background:
    radial-gradient(420px 220px at 88% -40px,rgba(255,255,255,.20),transparent 65%),
    radial-gradient(340px 200px at -40px 115%,rgba(255,255,255,.13),transparent 65%),
    linear-gradient(160deg,light-dark(#ea580c,#9a3412),var(--band) 55%,light-dark(#9a3412,#7c2d12));
  border-radius:0 0 30px 30px;
  box-shadow:0 14px 34px rgba(194,65,12,.22);
}
h1{text-wrap:balance}
.lede{line-height:1.55}
@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{transition:none!important;animation:none!important}
}

.top{padding:clamp(26px,5.5vw,44px) max(4vw,16px) 30px}
h1{text-shadow:0 2px 14px rgba(124,45,18,.25)}
.lede{line-height:1.6}
.tabs{
  background:var(--bg);
  background:color-mix(in srgb,var(--bg) 86%,transparent);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  padding:14px max(4vw,12px) 10px;
}
.tabs .in{gap:9px;padding-bottom:2px}
.tab{
  min-height:46px;padding:11px 18px;box-shadow:var(--shadow-sm);
  transition:transform .15s var(--ease),background .15s var(--ease),color .15s var(--ease);
}
.tab:active{transform:scale(.96)}
.tab.on{box-shadow:0 10px 24px rgba(194,65,12,.30)}
main{padding:14px max(4vw,16px) 48px}
.stage-head{margin:18px 0 18px}
.stage-head h2{font-size:25px;letter-spacing:-.02em}
.stage-head .desc{line-height:1.6}
.cal{gap:8px}
@media(min-width:640px){.cal{gap:11px}}
.cal-cell{
  border-width:1px;border-radius:16px;padding:11px 9px;min-height:110px;gap:4px;
  box-shadow:var(--shadow-sm);
  transition:transform .15s var(--ease),border-color .15s var(--ease),box-shadow .15s var(--ease);
}
.cal-cell:hover{border-color:var(--accent);box-shadow:var(--shadow-md)}
.cal-cell:active{transform:scale(.96)}
.cal-cell.has-new{box-shadow:inset 0 0 0 1px var(--accent),var(--shadow-sm)}
.cal-days{font-size:15px}
.cal-item{font-size:12.5px}
.cal-item.new{border-radius:7px;padding:2px 7px}
.modal-back{background:rgba(28,12,4,.58);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.modal{border-radius:26px 26px 0 0;padding:16px 18px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:var(--shadow-md)}
.modal::before{content:"";display:block;width:44px;height:5px;border-radius:999px;background:var(--line);margin:0 auto 14px}
@media(min-width:640px){.modal{border-radius:26px}.modal::before{display:none}}
.modal-close{width:42px;height:42px;font-size:18px;transition:transform .15s var(--ease)}
.modal-close:active{transform:scale(.93)}
.modal-nav{gap:10px}
.modal-nav button{min-height:50px;border-radius:16px;transition:transform .15s var(--ease)}
.modal-nav button:active{transform:scale(.97)}
.block{border-radius:20px;padding:18px;box-shadow:var(--shadow-sm)}
.chip{padding:5px 12px;line-height:1.45}
.note{border-radius:14px;padding:12px 14px}
.sec-title{letter-spacing:-.02em}
.ncard{border-radius:20px;padding:20px;box-shadow:var(--shadow-sm)}
.nnum{width:36px;height:36px;box-shadow:0 6px 16px rgba(194,65,12,.30)}
.table-wrap{border-radius:18px;box-shadow:var(--shadow-sm)}
.qa{border-radius:18px;box-shadow:var(--shadow-sm);margin-bottom:12px}
.qa summary{padding:17px 18px;min-height:56px}
.qa-body{padding:0 18px 18px 52px}
.plan-tools{gap:9px}
.plan-tools button{min-height:48px;padding:12px 20px;box-shadow:var(--shadow-sm);transition:transform .15s var(--ease)}
.plan-tools button.primary{box-shadow:0 10px 24px rgba(194,65,12,.28)}
.plan-stage{gap:9px}
.plan-stage button{min-height:50px;border-radius:16px;transition:transform .15s var(--ease),background .15s var(--ease)}
.plan-stage button:active{transform:scale(.97)}
.plan-stage button.on{box-shadow:0 10px 24px rgba(194,65,12,.28)}
.edit-chip{padding:5px 7px 5px 13px;min-height:36px}
.edit-chip button{min-width:30px;min-height:30px}
.add-row input{width:104px;min-height:38px;font-size:16px;padding:6px 12px}
.add-row button{min-height:38px;padding:6px 14px}
.cafe{
  background:linear-gradient(180deg,var(--pale),var(--card));
  border-radius:24px;padding:28px 22px;box-shadow:var(--shadow-sm);
}
.cafe a{min-height:52px;display:inline-flex;align-items:center;padding:14px 30px;box-shadow:0 12px 28px rgba(234,88,12,.32);transition:transform .15s var(--ease)}
.cafe a:active{transform:scale(.97)}
.finder a{min-height:50px;display:inline-flex;align-items:center;padding:13px 28px;transition:transform .15s var(--ease),background .15s var(--ease)}
.finder a:active{transform:scale(.97)}
.dl-small a{display:inline-block;padding:8px 6px}
/* ---- 새 첫 화면과 같은 상단 (2026-12-15) ---- */
.top{background:var(--bg);color:var(--ink);padding:14px max(4vw,16px) 10px;border-radius:0;box-shadow:none;text-align:left}
.top .wrap{max-width:760px;margin:0 auto}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:2px}
.logo{display:inline-flex;align-items:center;gap:8px;text-decoration:none;color:var(--ink);font:700 24px/1 "Noto Sans KR",sans-serif}
.logo img{width:34px;height:34px;border-radius:9px;object-fit:cover;display:block}
.ptabs{display:flex;gap:26px;border-bottom:1.5px solid var(--line);margin:6px 0 18px}
.ptab{padding:10px 2px 12px;font:700 17px "Noto Sans KR",sans-serif;color:var(--soft);text-decoration:none;border-bottom:3px solid transparent;margin-bottom:-1.5px}
.ptab.active{color:var(--ink);border-bottom-color:var(--accent)}
.hero{font:400 clamp(34px,9vw,46px)/1.15 "Black Han Sans",sans-serif;letter-spacing:-.01em;margin:0 0 6px;text-shadow:none}
.hero-sub{margin:0 0 16px;font-size:16px;color:var(--soft)}
/* ---- 휴이미니 계정 이식 (2026-12-15) ---- */
.huimini{max-width:760px;margin:0 auto;padding:18px max(4vw,16px) 4px}
.hm-profile{display:flex;align-items:center;gap:12px;background:var(--card);border:1.5px solid var(--line);border-radius:20px;padding:14px 16px}
.hm-profile img{width:56px;height:56px;border-radius:50%;object-fit:cover;flex:none}
.hm-id{flex:1;min-width:0}
.hm-id strong{display:block;font-size:17px}
.hm-id span{display:block;font-size:13.5px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hm-follow{flex:none;background:var(--accent);color:#fff;text-decoration:none;font-weight:700;font-size:14px;padding:9px 16px;border-radius:999px}
.hm-title{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-size:19px;margin:22px 0 12px}
.hm-title a{font-size:13.5px;color:var(--accent);text-decoration:none;font-weight:700}
.hm-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.hm-card{display:block;text-decoration:none;color:var(--ink)}
.hm-card img{width:100%;aspect-ratio:8/5;object-fit:cover;border-radius:14px;display:block;background:var(--pale)}
.hm-name{display:block;font-weight:700;font-size:14.5px;margin-top:7px}
.hm-date{display:block;font-size:12.5px;color:var(--soft)}
</style>
</head>
<body>
<header class="top"><div class="wrap">
<div class="topbar">
<a class="logo" href="/" aria-label="수연이네"><img src="/icon-192.png" alt="" width="34" height="34"><span>수연이네</span></a>
</div>
<nav class="ptabs" aria-label="수연이네 페이지">
<a href="/" class="ptab">레시피</a>
<a href="/baby" class="ptab active" aria-current="page">이유식</a>
<a href="/book" class="ptab">책</a>
<a href="https://www.youtube.com/@su_ye_nini" class="ptab" target="_blank" rel="noopener" data-track="youtube_click" data-name="youtube">유튜브</a>
</nav>
<h1 class="hero">수연이네 이유식 자료실</h1>
<p class="hero-sub">오남매를 키우며 만든 이유식 식단표 180일과 노트, Q&amp;A예요.<br>다운로드 없이 바로 한눈에 보세요.</p>
</div></header>

<section class="huimini">
<div class="hm-profile">
<img src="/huimini-avatar.jpg" alt="휴이미니 프로필 사진" width="56" height="56">
<div class="hm-id">
<strong>휴이미니</strong>
<span>한 입 한 입, 세상과 맛있게 친해지는 중</span>
<span class="hm-fol">팔로워 10만 · @hu_ee_mini</span>
</div>
<a class="hm-follow" href="https://www.instagram.com/hu_ee_mini" target="_blank" rel="noopener" data-track="huimini_click" data-name="profile">팔로우하기</a>
</div>
<h2 class="hm-title">휴이미니 최신 글 <a href="https://www.instagram.com/hu_ee_mini" target="_blank" rel="noopener" data-track="huimini_click" data-name="more">인스타그램에서 보기 ›</a></h2>
<div class="hm-grid">
__HUIMINI_CARDS__
</div>
</section>

<nav class="tabs"><div class="in" role="tablist">
<button class="tab on" data-panel="early">초기</button>
<button class="tab" data-panel="mid">중기</button>
<button class="tab" data-panel="late">후기</button>
<button class="tab" data-panel="note">노트·포인트</button>
<button class="tab" data-panel="qa">Q&amp;A</button>
<button class="tab" data-panel="plan">✏️ 내 식단표 짜기</button>
</div></nav>

<main>
<div class="panel on" id="panel-early">__EARLY__</div>
<div class="panel" id="panel-mid">__MID__</div>
<div class="panel" id="panel-late">__LATE__</div>

<div class="panel" id="panel-note">
  <div class="stage-head"><h2>이유식 &amp; 수유 180일 노트</h2>
  <p class="sub">수연이네 사남매 이유식, 이런 특징과 장점이 있어요</p>
  <p class="desc">성향이 다른 네 아이를 키우며 정착하게 된 이유식 방법이에요. 엄마는 편하고, 아이는 잘 먹어서 이 방법을 권하고 있답니다.</p></div>
  __NOTE__
  <p class="dl-small"><a href="https://drive.usercontent.google.com/download?id=1bxz7USGpaguKAV_bNfMRbzG0DiUoLzul&amp;export=download&amp;confirm=t" data-track="baby_download" data-name="이유식 노트">⬇ 이유식 &amp; 수유 180일 노트 PDF 받기</a></p>
</div>

<div class="panel" id="panel-qa">
  <div class="stage-head"><h2>독자 Q&amp;A</h2>
  <p class="sub">수연이네 사남매 이유식 · 질문 __QA_COUNT__개</p>
  <p class="desc">책을 구매하신 독자분들이 가장 많이 물어보신 질문들을 주제별로 정리했어요. 질문을 눌러 답을 확인하세요.</p></div>
  __QA__
  <p class="dl-small"><a href="https://drive.usercontent.google.com/download?id=1P8kfrT3YZVCkgophJJf4E7ybVpQRU8La&amp;export=download&amp;confirm=t" data-track="baby_download" data-name="Q&A 정리">⬇ Q&amp;A 정리 PDF 받기</a></p>
</div>

<div class="panel" id="panel-plan">
  <div class="stage-head"><h2>내 식단표 짜기</h2>
  <p class="sub">수연이네 식단표를 불러와 내 아기에게 맞게 고쳐보세요</p>
  <p class="desc">재료 옆 ×를 눌러 빼고, 빈칸에 적어 더할 수 있어요. 고친 내용은 이 폰 브라우저에 저장되어 다시 와도 그대로예요.</p></div>
  <div class="plan-stage" id="planStage">
    <button data-stage="early" class="on">초기</button>
    <button data-stage="mid">중기</button>
    <button data-stage="late">후기</button>
  </div>
  <div class="plan-tools">
    <button class="primary" id="planShare">📤 공유하기</button>
    <button id="planCopy">📋 복사하기</button>
    <button id="planReset">↩️ 처음 식단표로</button>
  </div>
  <p class="saved-msg" id="savedMsg"></p>
  <div class="blocks" id="planBlocks"></div>
</div>

<section class="cafe">
  <h2>수연이네 이유식 동기 카페</h2>
  <p>같은 시기 아기를 키우는 엄마들과<br>이유식 이야기를 나눠보세요.</p>
  <a href="https://m.cafe.naver.com/suyenini.cafe" target="_blank" rel="noopener" data-track="cafe_click" data-name="네이버 카페">네이버 카페 가입하기</a>
</section>

<p class="finder"><a href="/" data-track="finder_click" data-name="레시피 검색기">🍳 수연이네 레시피 검색기</a></p>
</main>
<footer>오늘도 맛있는 음식 드시고 행복한 하루 보내세요</footer>

<div class="modal-back" id="calModal" role="dialog" aria-modal="true" aria-label="세부 식단">
  <div class="modal">
    <div class="modal-bar"><strong id="calModalTitle"></strong>
      <button class="modal-close" id="calModalClose" aria-label="닫기">✕</button></div>
    <div id="calModalBody"></div>
    <div class="modal-nav">
      <button id="calPrev">← 이전 3일</button>
      <button id="calNext">다음 3일 →</button>
    </div>
  </div>
</div>

<script>
var PLAN = __PLAN_JSON__;
var STAGE_NAMES = {early:'초기', mid:'중기', late:'후기'};

function track(name, props){
  try{ if(window.umami) umami.track(name, Object.assign({page:'baby'}, props||{})); }catch(e){}
}
document.querySelectorAll('[data-track]').forEach(function(a){
  a.addEventListener('click',function(){ track(a.dataset.track,{name:a.dataset.name}); });
});

// 탭
document.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('click',function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on');});
    document.querySelectorAll('.panel').forEach(function(x){x.classList.remove('on');});
    t.classList.add('on');
    document.getElementById('panel-'+t.dataset.panel).classList.add('on');
    track('baby_tab',{name:t.dataset.panel});
    window.scrollTo({top:0,behavior:'smooth'});
  });
});

// 달력 칸 클릭 -> 세부정보 모달
var calStage = null, calBlock = 0;
function calChip(blk, label, item){
  var isNew = (blk.new || []).indexOf(label + '|' + item) >= 0;
  return '<span class="chip'+(isNew ? ' new' : '')+'">'+escHtml(item)+
    (isNew ? '<b class="newbadge">NEW</b>' : '')+'</span>';
}
function calDetailHtml(blk){
  var rows = blk.rows.map(function(row){
    var inner;
    if(row.items){
      inner = row.items.map(function(it){ return calChip(blk, row.label, it); }).join('');
    } else {
      inner = row.perDay.map(function(p){
        var chips = p.items.length
          ? p.items.map(function(it){ return calChip(blk, row.label, it); }).join('')
          : '<span class="chip none">없음</span>';
        return '<span class="perday"><em>'+p.day+'일차</em>'+chips+'</span>';
      }).join('');
    }
    return '<div class="row"><span class="rlab">'+escHtml(row.label)+'</span>'+
      '<div class="chips">'+inner+'</div></div>';
  }).join('');
  return '<article class="block"><header><strong>'+blk.from+'~'+blk.to+'일차</strong>'+
    '<span>생후 '+escHtml(blk.ageFrom)+'~'+escHtml(blk.ageTo)+'</span></header>'+rows+
    (blk.note ? '<p class="note">💡 '+escHtml(blk.note)+'</p>' : '')+'</article>';
}
function openCal(stage, block){
  var blk = PLAN[stage][block];
  if(!blk) return;
  calStage = stage; calBlock = block;
  document.getElementById('calModalTitle').textContent =
    STAGE_NAMES[stage]+' '+blk.from+'~'+blk.to+'일차 세부 식단';
  document.getElementById('calModalBody').innerHTML = calDetailHtml(blk);
  document.getElementById('calPrev').disabled = block <= 0;
  document.getElementById('calNext').disabled = block >= PLAN[stage].length - 1;
  document.getElementById('calModal').classList.add('on');
  document.body.style.overflow = 'hidden';
  track('baby_calendar_click',{stage:stage, block:blk.from+'~'+blk.to});
}
function closeCal(){
  document.getElementById('calModal').classList.remove('on');
  document.body.style.overflow = '';
}
document.querySelectorAll('.cal-cell').forEach(function(cell){
  cell.addEventListener('click',function(){
    openCal(cell.dataset.stage, +cell.dataset.block);
  });
});
document.getElementById('calModalClose').addEventListener('click',closeCal);
document.getElementById('calModal').addEventListener('click',function(e){
  if(e.target === this) closeCal();
});
document.getElementById('calPrev').addEventListener('click',function(){
  if(calBlock > 0) openCal(calStage, calBlock - 1);
});
document.getElementById('calNext').addEventListener('click',function(){
  if(calBlock < PLAN[calStage].length - 1) openCal(calStage, calBlock + 1);
});
document.addEventListener('keydown',function(e){
  if(e.key === 'Escape') closeCal();
});

// 내 식단표
var LS_KEY = 'suyenini-baby-plan-v1';
var planStage = 'early';
var myPlan = loadPlan();

function defaultPlan(){
  var out = {};
  Object.keys(PLAN).forEach(function(stage){
    out[stage] = PLAN[stage].map(function(blk){
      return {from:blk.from, to:blk.to, ageFrom:blk.ageFrom, ageTo:blk.ageTo,
        rows: blk.rows.map(function(row){
          var items = row.items ? row.items.slice()
            : row.perDay.reduce(function(acc,p){ return acc.concat(p.items); },[]);
          // 중복 제거 (순서 유지)
          items = items.filter(function(v,i){ return items.indexOf(v)===i; });
          return {label:row.label, items:items};
        })};
    });
  });
  return out;
}
function loadPlan(){
  try{
    var saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
    if(saved && saved.early && saved.mid && saved.late) return saved;
  }catch(e){}
  return defaultPlan();
}
function savePlan(msg){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(myPlan)); }catch(e){}
  var el = document.getElementById('savedMsg');
  el.textContent = msg || '저장됐어요 ✓';
  clearTimeout(savePlan._t);
  savePlan._t = setTimeout(function(){ el.textContent=''; }, 2000);
}
function escHtml(s){
  return String(s).replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
function renderPlan(){
  var wrap = document.getElementById('planBlocks');
  wrap.innerHTML = myPlan[planStage].map(function(blk,bi){
    var rows = blk.rows.map(function(row,ri){
      var chips = row.items.map(function(it,ii){
        return '<span class="edit-chip">'+escHtml(it)+
          '<button aria-label="빼기" data-act="del" data-b="'+bi+'" data-r="'+ri+'" data-i="'+ii+'">×</button></span>';
      }).join('');
      return '<div class="row"><span class="rlab">'+escHtml(row.label)+'</span><div class="chips">'+chips+
        '<span class="add-row"><input placeholder="재료 추가" data-b="'+bi+'" data-r="'+ri+'" maxlength="20">'+
        '<button data-act="add" data-b="'+bi+'" data-r="'+ri+'">추가</button></span>'+
        '</div></div>';
    }).join('');
    return '<article class="block"><header><strong>'+blk.from+'~'+blk.to+'일차</strong>'+
      '<span>생후 '+escHtml(blk.ageFrom)+'~'+escHtml(blk.ageTo)+'</span></header>'+rows+'</article>';
  }).join('');
}
document.getElementById('planStage').addEventListener('click',function(e){
  var btn = e.target.closest('button[data-stage]');
  if(!btn) return;
  planStage = btn.dataset.stage;
  document.querySelectorAll('#planStage button').forEach(function(b){
    b.classList.toggle('on', b===btn);
  });
  renderPlan();
});
document.getElementById('planBlocks').addEventListener('click',function(e){
  var btn = e.target.closest('button[data-act]');
  if(!btn) return;
  var b = +btn.dataset.b, r = +btn.dataset.r;
  if(btn.dataset.act==='del'){
    myPlan[planStage][b].rows[r].items.splice(+btn.dataset.i,1);
    savePlan(); renderPlan();
    track('plan_edit',{stage:planStage, action:'remove'});
  } else if(btn.dataset.act==='add'){
    var input = btn.parentElement.querySelector('input');
    addItem(b,r,input);
  }
});
document.getElementById('planBlocks').addEventListener('keydown',function(e){
  if(e.key==='Enter' && e.target.tagName==='INPUT'){
    e.preventDefault();
    addItem(+e.target.dataset.b, +e.target.dataset.r, e.target);
  }
});
function addItem(b,r,input){
  var v = input.value.trim();
  if(!v) return;
  myPlan[planStage][b].rows[r].items.push(v);
  savePlan(); renderPlan();
  track('plan_edit',{stage:planStage, action:'add'});
}
function planText(){
  var lines = ['[수연이네 이유식] 내 '+STAGE_NAMES[planStage]+' 식단표',''];
  myPlan[planStage].forEach(function(blk){
    lines.push(blk.from+'~'+blk.to+'일차 (생후 '+blk.ageFrom+'~'+blk.ageTo+')');
    blk.rows.forEach(function(row){
      lines.push('· '+row.label+': '+(row.items.join(', ')||'없음'));
    });
    lines.push('');
  });
  lines.push('suyenini.vercel.app/baby');
  return lines.join('\\n');
}
document.getElementById('planShare').addEventListener('click',function(){
  var text = planText();
  track('plan_share',{stage:planStage});
  if(navigator.share){
    navigator.share({title:'내 이유식 식단표', text:text}).catch(function(){});
  } else {
    copyText(text);
  }
});
document.getElementById('planCopy').addEventListener('click',function(){
  copyText(planText());
  track('plan_share',{stage:planStage, method:'copy'});
});
function copyText(text){
  function done(){ savePlan('복사됐어요 ✓'); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand('copy'); }catch(e){}
    ta.remove(); done();
  }
}
document.getElementById('planReset').addEventListener('click',function(){
  if(!confirm(STAGE_NAMES[planStage]+' 식단표를 처음 수연이네 식단표로 되돌릴까요?')) return;
  myPlan[planStage] = defaultPlan()[planStage];
  savePlan('처음 식단표로 되돌렸어요 ✓');
  renderPlan();
  track('plan_reset',{stage:planStage});
});
renderPlan();
</script>
</body>
</html>
"""

sections = {s[0]: stage_html(*s) for s in STAGES}
# 휴이미니 최신 글: huimini-posts.json에서 읽어 카드로 렌더링 (최신 6개)
HUIMINI_POSTS = json.load(open(os.path.join(BASE, "huimini-posts.json")))
def _hm_card(p):
    t = html.escape(p["title"], quote=True)
    return (f'<a class="hm-card" href="https://www.instagram.com/{p["kind"]}/{p["code"]}/" target="_blank" rel="noopener" data-track="huimini_click" data-name="{t}">\n'
            f'<img src="/thumbs-huimini/{p["code"]}.jpg" alt="{t}" loading="lazy">\n'
            f'<span class="hm-name">{html.escape(p["title"])}</span>\n'
            f'<span class="hm-date">{p["date"]}</span>\n</a>')
HUIMINI_CARDS = "\n".join(_hm_card(p) for p in HUIMINI_POSTS[:6])
page = (PAGE.replace("__EARLY__", sections["early"])
            .replace("__MID__", sections["mid"])
            .replace("__LATE__", sections["late"])
            .replace("__NOTE__", NOTE_HTML)
            .replace("__QA_COUNT__", str(QA_COUNT))
            .replace("__QA__", QA_HTML)
            .replace("__HUIMINI_CARDS__", HUIMINI_CARDS)
            .replace("__PLAN_JSON__", PLAN_JSON))

out = os.path.join(BASE, "baby.html")
open(out, "w").write(page)
print(f"baby.html {len(page)} bytes, QA {QA_COUNT}개, "
      + ", ".join(f"{s[1]} {len(PLAN[s[0]])}블록" for s in STAGES))
