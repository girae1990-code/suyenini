#!/usr/bin/env python3
"""중기(61-120일차) 단백질 자리 교정: 베이스는 곡물만, 오전 단백질은 베이스에서, 오후 단백질은 오전에서 가져옴.

규칙 (박기태 2026-12-17 지시: 소고기는 오전, 닭고기는 오후):
- new_베이스 = [곡물] (옛 베이스 첫 항목)
- new_오전 = [옛 베이스의 단백질] + [옛 베이스의 나머지 채소] + [옛 오전의 단백질 제외 나머지]
- new_오후 = [옛 오전의 마지막 항목(단백질)] + [옛 오후]
- 재료 분량(ing)은 재료 따라 같이 이동, NEW 뱃지 라벨도 이동한 행으로 갱신
- 재료 집합은 그대로 유지 (검증용)
"""
import re, json, sys

GRAIN_PARTS = ('백미', '현미', '보리', '오트밀', '흑미')

def parse_amt_part(part):
    """'소고기 50g' -> ('소고기', part), '흰자 3g씩 3회' -> ('흰자', part), '당근' -> ('당근', part)"""
    m = re.match(r'^(.*?)(\s+\d.*)?$', part)
    return m.group(1).strip(), part

def fix_mid_block(b):
    rows = {r['label']: list(r['items']) for r in b['rows']}
    oldB, oldAM, oldPM = rows['베이스'], rows['오전'], rows['오후']
    grain = oldB[0]
    protein1 = oldB[1]
    extra = oldB[2:]
    protein2 = oldAM[-1]
    newB = [grain]
    newAM = [protein1] + extra + oldAM[:-1]
    newPM = [protein2] + oldPM

    # 재료 집합 검증
    assert sorted(oldB + oldAM + oldPM) == sorted(newB + newAM + newPM), f"{b['from']} 재료 집합 변경됨"

    # 행 이동 맵 (NEW 뱃지 라벨 갱신용)
    move = {}
    for it in [protein1] + extra:
        move[it] = '오전'
    move[protein2] = '오후'
    b['new'] = [f"{move.get(it, label)}|{it}" for label, it in
                (n.split('|', 1) for n in b['new'])]

    # 분량(ing): 재료별 분량 조각을 모았다가 새 행 순서대로 재조립
    amt = {}  # item -> [parts]
    water = []
    for label, text in b['ing']:
        for part in text.split(' · '):
            name, _ = parse_amt_part(part)
            if name in GRAIN_PARTS:
                amt.setdefault(grain, []).append(part)
            elif name == '물':
                water.append(part)
            else:
                amt.setdefault(name, []).append(part)
    def join(items):
        parts = []
        for it in items:
            parts.extend(amt.get(it, []))
        return ' · '.join(parts)
    b['ing'] = [
        ['베이스', ' · '.join(amt.get(grain, []) + water)],
        ['오전', join(newAM)],
        ['오후', join(newPM)],
    ]
    b['rows'] = [
        {'label': '베이스', 'items': newB},
        {'label': '오전', 'items': newAM},
        {'label': '오후', 'items': newPM},
    ]
    return b

def fix_plan_in_file(path):
    html = open(path).read()
    m = re.search(r'var PLAN = (.*?);\n', html, re.S)
    orig = m.group(1)
    plan = json.loads(orig)
    for b in plan['mid']:
        fix_mid_block(b)
    new = json.dumps(plan, ensure_ascii=False)
    assert new != orig, 'PLAN unchanged!'
    html = html[:m.start(1)] + new + html[m.end(1):]
    open(path, 'w').write(html)
    return plan

def fix_mid_json(path):
    d = json.load(open(path))
    for k in sorted(d, key=lambda x: int(x)):
        v = d[k]
        oldB, oldAM, oldPM = v['베이스'], v['오전'], v['오후']
        grain, protein1, extra = oldB[0], oldB[1], oldB[2:]
        protein2 = oldAM[-1]
        assert sorted(oldB + oldAM + oldPM) == sorted(
            [grain] + [protein1] + extra + oldAM[:-1] + [protein2] + oldPM)
        v['베이스'] = [grain]
        v['오전'] = [protein1] + extra + oldAM[:-1]
        v['오후'] = [protein2] + oldPM
    json.dump(d, open(path, 'w'), ensure_ascii=False, indent=1)
    return d

if __name__ == '__main__':
    p1 = fix_plan_in_file('baby.html')
    p2 = fix_plan_in_file('baby-manager.html')
    assert p1['mid'] == p2['mid'], 'baby/manager PLAN mid mismatch'
    fix_mid_json('baby-data/mid.json')
    # 검증 출력
    for b in p1['mid'][:3] + p1['mid'][3:4]:
        rows = {r['label']: r['items'] for r in b['rows']}
        ing = dict(b['ing'])
        print(f"{b['from']}-{b['to']}: B={rows['베이스']} AM={rows['오전']} PM={rows['오후']}")
        print(f"   ing B=[{ing['베이스']}] AM=[{ing['오전']}] PM=[{ing['오후']}] new={b['new']}")
    print('OK: baby.html, baby-manager.html, baby-data/mid.json fixed')
