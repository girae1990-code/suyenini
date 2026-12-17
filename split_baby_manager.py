#!/usr/bin/env python3
"""수연이네 이유식 매니저 분리 (2026-12-17, 사용자 지시 라이브 반영)
- baby.html: 매니저+식단짜기+오늘의 이유식+개월 선택 제거, 그 자리에 카페 홍보 카드(.mgr-move)
- baby-manager.html: 새 페이지. 오늘의 이유식/개월 선택/매니저/식단짜기/카페 포함.
- localStorage 키(MGR_KEY='suyenini-baby-manager-v1', LS_KEY='suyenini-baby-plan-v1',
  MONTH_KEY='suyenini-baby-month')는 절대 바꾸지 않음. 같은 도메인이라 기존 기록 이어짐.
- '기록 링크 복사' 버튼(hidden)은 그대로 유지. #restore= 불러오기도 그대로(매니저 페이지에서 동작).
- /baby 달력의 알레르기 '!' 표시는 mgrAllergy 스텁으로 localStorage에서만 읽어 유지.
"""
import sys

BASE = '/home/hatch/workspace/suyenini-deploy'
SRC = f'{BASE}/baby.html'
DST = f'{BASE}/baby-manager.html'


def must_find(s, sub, what):
    i = s.find(sub)
    if i < 0:
        raise SystemExit(f'MARKER NOT FOUND: {what}: {sub[:60]!r}')
    return i


def main():
    html = open(SRC, encoding='utf-8').read()

    # ---------- 공통 조각 추출 ----------
    head_start = must_find(html, '<head>', 'head start')
    head_end = must_find(html, '</head>', 'head end') + len('</head>')
    head = html[head_start:head_end]

    style_start = must_find(html, '<style>', 'style start')
    style_end = must_find(html, '</style>', 'style end')
    style_body = html[style_start:style_end]  # '<style>' ... (no </style>)

    header_start = must_find(html, '<header class="top">', 'header start')
    header_end = must_find(html, '</header>', 'header end') + len('</header>')
    header = html[header_start:header_end]

    mgr_start = must_find(html, '<div class="panel" id="panel-manager">', 'panel-manager start')
    mgr_end_marker = '  <span class="saved-msg" id="mgrBackupMsg"></span>\n  </section>\n</div>'
    mgr_end = must_find(html, mgr_end_marker, 'panel-manager end') + len(mgr_end_marker)
    mgr_panel = html[mgr_start:mgr_end]

    cafe_start = must_find(html, '<section class="cafe">', 'cafe start')
    cafe_end = html.find('</section>', cafe_start) + len('</section>')
    cafe = html[cafe_start:cafe_end]

    footer = '<footer>오늘도 맛있는 음식 드시고 행복한 하루 보내세요</footer>'

    modal_start = must_find(html, '<div class="modal-back" id="calModal"', 'calModal start')
    script1_start = html.find('<script>', modal_start)
    if script1_start < 0:
        raise SystemExit('MARKER NOT FOUND: script1 start')
    assert script1_start > modal_start
    modal = html[modal_start:script1_start].rstrip('\n')
    script1_end = html.find('</script>', script1_start) + len('</script>')
    script1 = html[script1_start:script1_end]

    # escHtml 원문 (plan 블록 안에 있어 /baby에 남겨야 함)
    esc_start = must_find(html, 'function escHtml(s){', 'escHtml')
    esc_end = html.find('\n}\n', esc_start) + len('\n}\n')
    esc_fn = html[esc_start:esc_end]

    # ---------- A. baby-manager.html 조립 ----------
    mgr_head = head
    mgr_head = mgr_head.replace(
        '<title>수연이네 이유식 자료실</title>',
        '<title>수연이네 이유식 매니저</title>')
    mgr_head = mgr_head.replace(
        '<meta name="description" content="수연이네 180일 이유식 식단표. 초기·중기·후기 스케줄과 휴이미니 릴스를 한눈에 보세요">',
        '<meta name="description" content="수연이네 이유식 매니저. 오늘의 이유식, 아기 시작일과 먹어본 재료 기록, 내 식단표 짜기를 한곳에.">')
    mgr_head = mgr_head.replace(
        '<meta property="og:title" content="수연이네 이유식 자료실">',
        '<meta property="og:title" content="수연이네 이유식 매니저">')
    mgr_head = mgr_head.replace(
        '<meta property="og:description" content="초기·중기·후기 식단표 180일, 휴이미니 릴스와 함께">',
        '<meta property="og:description" content="오늘의 이유식 · 아기 기록 · 내 식단표 짜기">')
    mgr_head = mgr_head.replace(
        '<meta property="og:locale" content="ko_KR">',
        '<meta property="og:locale" content="ko_KR">\n<link rel="canonical" href="https://suyenini.co.kr/baby/manager">\n<meta property="og:url" content="https://suyenini.co.kr/baby/manager">')
    mgr_head = mgr_head.replace(
        '"name": "수연이네 이유식 자료실", "url": "https://suyenini.co.kr/baby"',
        '"name": "수연이네 이유식 매니저", "url": "https://suyenini.co.kr/baby/manager"')
    # 매니저 페이지 전용 CSS 추가
    mgr_style_extra = (
        '\n/* 이유식 매니저 페이지 전용 */\n'
        '.mgr-note{margin:0 0 4px;font-size:14px;color:var(--soft)}\n'
        '.mgr-back{margin:18px 0 4px;text-align:center}\n'
        '.mgr-back a{color:var(--accent);font-weight:700;text-decoration:none}\n')
    mgr_head = mgr_head.replace('</style>', mgr_style_extra + '</style>', 1)

    mgr_header = header
    mgr_header = mgr_header.replace(
        '<h1 class="hero">수연이네 이유식 식단표</h1>',
        '<h1 class="hero">이유식 매니저</h1>')
    mgr_header = mgr_header.replace(
        '<p class="hero-sub">만 6개월부터 돌 전까지, 3일마다 만드는 180일 식단표</p>',
        '<p class="mgr-note">모든 기록은 이 폰 브라우저에만 저장돼요. 다른 기기에서는 보이지 않아요.</p>')

    # 매니저 패널: stage-head(제목 중복) 빼고, 바로 보이게 panel on
    stage_head_start = must_find(mgr_panel, '  <div class="stage-head">', 'mgr stage-head')
    stage_head_end = mgr_panel.find('</div></div>', stage_head_start) + len('</div></div>')
    mgr_panel_body = mgr_panel[:stage_head_start] + mgr_panel[stage_head_end:]
    mgr_panel_body = mgr_panel_body.replace(
        '<div class="panel" id="panel-manager">',
        '<div class="panel on" id="panel-manager">', 1)

    # script1 패치 (매니저 페이지용)
    s1 = script1
    # 1) 통계 page 구분
    assert "Object.assign({page:'baby'}, props||{})" in s1
    s1 = s1.replace("Object.assign({page:'baby'}, props||{})",
                    "Object.assign({page:'baby-manager'}, props||{})")
    assert "track('coupang_click',{page:'baby',item:cp.dataset.cp});" in s1
    s1 = s1.replace("track('coupang_click',{page:'baby',item:cp.dataset.cp});",
                    "track('coupang_click',{page:'baby-manager',item:cp.dataset.cp});")
    # 2) ingMoreBtn 가드 (매니저 페이지에는 재료 찾기 없음)
    old_ing = ("// 재료 찾기: 전체 63개 펼치기/접기\n"
               "document.getElementById('ingMoreBtn').addEventListener('click',function(){")
    new_ing = ("// 재료 찾기: 전체 63개 펼치기/접기 (매니저 페이지에는 재료 찾기 없음)\n"
               "var _ingMoreBtn=document.getElementById('ingMoreBtn');\n"
               "if(_ingMoreBtn)_ingMoreBtn.addEventListener('click',function(){")
    assert old_ing in s1
    s1 = s1.replace(old_ing, new_ing)
    # 3) #cal- 딥링크 패널 활성화 가드
    old_cal = "  document.getElementById('panel-'+st).classList.add('on');"
    assert old_cal in s1
    s1 = s1.replace(old_cal,
                    "  var _calP=document.getElementById('panel-'+st); if(_calP) _calP.classList.add('on');")
    # 4) renderMonthPick의 switchPanel 호출 무력화 (매니저 페이지에는 단계 패널이 없어
    #    호출하면 #panel-manager의 on이 지워져 매니저가 안 보이게 됨)
    old_sw1 = "    switchPanel(ageStage(nums.age));"
    old_sw2 = "    switchPanel(st);"
    assert s1.count(old_sw1) == 1 and s1.count(old_sw2) == 1
    s1 = s1.replace(old_sw1, "    /* 매니저 페이지: 단계 패널이 없어 전환하지 않음 */")
    s1 = s1.replace(old_sw2, "    /* 매니저 페이지: 단계 패널이 없어 전환하지 않음 */")
    # 5) /baby/manager#alg=<재료> 로 들어오면 반응 기록 폼 열기
    alg_iife = (
        '\n/* 매니저 페이지: /baby/manager#alg=<재료> 로 들어오면 반응 기록 폼 열기 */\n'
        '(function(){\n'
        '  var m=location.hash.match(/^#alg=(.+)$/);\n'
        '  if(!m)return;\n'
        '  try{ openManagerAllergy(decodeURIComponent(m[1])); }catch(e){}\n'
        '})();\n')
    assert s1.rstrip().endswith('</script>')
    s1 = s1.rstrip()[:-len('</script>')].rstrip() + '\n' + alg_iife + '\n</script>'

    mgr_html = ('<!DOCTYPE html>\n<html lang="ko">\n' + mgr_head + '\n<body>\n'
                + mgr_header + '\n\n\n\n<main>\n'
                + '<div id="topToday"></div>\n'
                + '<section class="month-pick" id="monthPick" aria-label="아기 개월 선택"></section>\n'
                + '<div id="after180" hidden></div>\n\n'
                + mgr_panel_body + '\n\n'
                + cafe + '\n\n'
                + '<p class="mgr-back"><a href="/baby">← 이유식 식단표로 돌아가기</a></p>\n'
                + '</main>\n' + footer + '\n\n'
                + modal + '\n\n'
                + s1 + '\n</body>\n</html>\n')
    open(DST, 'w', encoding='utf-8').write(mgr_html)
    print('wrote', DST, len(mgr_html), 'bytes')

    # ---------- B. baby.html 수술 ----------
    b = html

    # B1) 홍보 카드 CSS 추가
    mgr_move_css = (
        '\n/* 매니저 이동 카드: /baby에서 매니저가 빠진 자리 */\n'
        '.mgr-move{margin-top:28px;background:var(--pale);border:1px solid var(--line);border-radius:20px;padding:24px 20px;text-align:center}\n'
        '.mgr-move h2{margin:0 0 8px;font-size:21px}\n'
        '.mgr-move p{margin:0 0 16px;color:var(--soft);font-size:15px;line-height:1.6}\n'
        '.mgr-move-btns{display:flex;flex-direction:column;gap:10px}\n'
        '.mgr-move-btns a{display:flex;justify-content:center;align-items:center;min-height:52px;padding:13px 26px;border-radius:999px;font-size:16px;font-weight:700;text-decoration:none}\n'
        '.mgr-move-go{background:#ea580c;color:#fff;box-shadow:0 12px 28px rgba(234,88,12,.32)}\n'
        '.mgr-move-cafe{background:var(--card);color:var(--ink);border:1px solid var(--line)}\n'
        '.mgr-move .mgr-move-note{margin:14px 0 0;font-size:13.5px}\n')
    assert b.count('</style>') == 1
    b = b.replace('</style>', mgr_move_css + '</style>', 1)

    # B2) 오늘의 이유식/개월 선택/180일 이후 제거
    old_top = ('<div id="topToday"></div>\n'
               '<section class="month-pick" id="monthPick" aria-label="아기 개월 선택"></section>\n'
               '<div id="after180" hidden></div>\n\n')
    assert b.count(old_top) == 1
    b = b.replace(old_top, '')

    # B3) 매니저 패널을 카페 홍보 카드로 교체 + stray </div> (710행, 기존 여분) 제거
    promo = (
        '<section class="mgr-move" aria-label="이유식 매니저로 이동">\n'
        '  <h2>이유식 매니저는 따로 있어요</h2>\n'
        '  <p>오늘의 이유식, 아기 기록, 내 식단표 짜기는<br>매니저 페이지에서 이어서 볼 수 있어요.</p>\n'
        '  <div class="mgr-move-btns">\n'
        '    <a href="/baby/manager" class="mgr-move-go" data-track="manager_click" data-name="매니저 페이지">매니저 페이지로 가기</a>\n'
        '    <a href="https://m.cafe.naver.com/suyenini.cafe" target="_blank" rel="noopener" class="mgr-move-cafe" data-track="cafe_click" data-name="네이버 카페">네이버 카페 가입하기</a>\n'
        '  </div>\n'
        '  <p class="mgr-move-note">카페에서는 같은 시기 엄마들과 이유식 고민을 나눠요</p>\n'
        '</section>')
    mgr_start_b = must_find(b, '<div class="panel" id="panel-manager">', 'panel-manager start (baby)')
    mgr_end_b = must_find(b, mgr_end_marker, 'panel-manager end (baby)') + len(mgr_end_marker)
    b = b[:mgr_start_b] + promo + b[mgr_end_b:]
    # stray </div>: panel-qa 닫힘 뒤 여분 닫힘 (원본 710행)
    stray = '</div>\n\n\n</div>\n\n<section class="mgr-move"'
    assert b.count(stray) == 1, f'stray pattern count={b.count(stray)}'
    b = b.replace(stray, '</div>\n\n<section class="mgr-move"', 1)

    # B4) tabs2 매니저 버튼 제거
    old_tab = '<button class="tab" data-panel="manager">매니저</button>\n'
    assert b.count(old_tab) == 1
    b = b.replace(old_tab, '')

    # B5) script1 수술: plan+매니저+개월+오늘카드+180일 이후 블록 제거
    plan_start = must_find(b, '// 내 식단표\n', 'plan block start')
    init_end_marker = 'mgrRenderAll();\nrenderMonthPick();'
    init_end = must_find(b, init_end_marker, 'manager init end')
    init_end += len(init_end_marker)
    removed = b[plan_start:init_end]
    assert 'MGR_KEY' in removed and 'LS_KEY' in removed and 'MONTH_KEY' in removed
    assert 'function mgrAllergy' in removed and 'function escHtml' in removed
    b = b[:plan_start] + b[init_end:]
    # escHtml + mgrAllergy 읽기 스텁을 남긴다 (달력 주의/알레르기 표시 유지)
    stub = (esc_fn.rstrip() + '\n'
            '/* 매니저는 /baby/manager로 moved. 달력의 알레르기 \'!\' 표시는 매니저 저장 기록에서만 읽는다. */\n'
            'function mgrAllergy(item){\n'
            '  try{\n'
            "    var s=JSON.parse(localStorage.getItem('suyenini-baby-manager-v1')||'{}');\n"
            '    return (s.allergy||{})[item]||null;\n'
            '  }catch(e){ return null; }\n'
            '}\n')
    anchor = '// 재료 찾기: 전체 63개 펼치기/접기\n'
    assert b.count(anchor) == 1
    b = b.replace(anchor, stub + '\n' + anchor, 1)

    # B6) 달력 '주의' 버튼: 매니저 페이지로 이동
    old_alg = ("document.getElementById('calModalBody').addEventListener('click',function(e){\n"
               "  var g=e.target.closest('[data-alg-goto]');\n"
               "  if(g){ closeCal(); openManagerAllergy(g.dataset.algGoto); }\n"
               "});")
    new_alg = ("document.getElementById('calModalBody').addEventListener('click',function(e){\n"
               "  var g=e.target.closest('[data-alg-goto]');\n"
               "  if(g){ location.href='/baby/manager#alg='+encodeURIComponent(g.dataset.algGoto); }\n"
               "});")
    assert b.count(old_alg) == 1
    b = b.replace(old_alg, new_alg)

    # B7) #restore= 불러오기: 매니저 페이지로 리다이렉트
    rst_start = must_find(b, '/* 기록 백업 링크로 들어온 경우: /baby#restore=... */', 'restore IIFE start')
    rst_end = b.find('})();', rst_start) + len('})();')
    restore_new = (
        '/* 기록 백업 링크는 매니저 페이지에서 불러옵니다: /baby#restore=... -> /baby/manager#restore=... */\n'
        '(function(){\n'
        '  var m=location.hash.match(/^#restore=(.+)$/);\n'
        '  if(!m)return;\n'
        "  location.replace('/baby/manager#restore='+m[1]);\n"
        '})();')
    b = b[:rst_start] + restore_new + b[rst_end:]

    open(SRC, 'w', encoding='utf-8').write(b)
    print('wrote', SRC, len(b), 'bytes')


if __name__ == '__main__':
    main()
