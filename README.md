# 수연이네 레시피 검색기

2023년부터 모은 수연이네 레시피 882개를 요리 이름이나 재료로 검색할 수 있는 페이지입니다.
12개 언어로 볼 수 있고, 인분 조절·장보기 목록·인기 메뉴를 지원합니다.

- 라이브: https://suyenini.vercel.app
- 한국어 / 영어 / 일본어 / 중국어(간체·번체) / 베트남어 / 태국어 / 인도네시아어 / 스페인어 / 포르투갈어 / 프랑스어 / 독일어

## 구성

- `index.html`, `index-{언어}.html` — 언어별 페이지 템플릿
- `recipes-{언어}.json` — 언어별 레시피 데이터 (882개)
- `deploy.py` — Vercel 배포 스크립트 (바뀐 파일만 업로드)
- `baby.html`, `baby-data/` — 이유식 자료 페이지
- `book.html`, `book/` — 수연이네 책 페이지
- `popular.json` — 인기 메뉴 순위 (시간별 갱신)
- `pwa/` — 홈 화면 앱(manifest, 서비스 워커, 아이콘)
- `coupang-official-links.json` — 쿠팡 파트너스 공식 링크 목록
