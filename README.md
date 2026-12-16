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

## SEO 배포

`deploy.py`는 기존 한국어 레시피 데이터로 `build_seo.py`를 실행하여 공개 레시피별 정적 HTML, canonical, hreflang, sitemap.xml, robots.txt를 생성합니다. 기존 검색기와 해시 링크는 그대로 유지됩니다. `/recipes`에서 개별 페이지로 이동할 수 있습니다. 레시피 이미지가 실제 배포 파일에 있는 경우에만 Recipe JSON-LD를 추가합니다.

- 공식 도메인: https://suyenini.co.kr
- 사이트맵: https://suyenini.co.kr/sitemap.xml
- 검색 소유권 태그: `NAVER_SITE_VERIFICATION`, `GOOGLE_SITE_VERIFICATION` 환경변수에 각 서비스가 발급한 content 값 설정 후 배포. 인증 완료 뒤 사이트맵 제출.
- Vercel URL은 미리보기/기존 공유 링크와 로컬 찜 기능을 고려해 강제 리디렉션하지 않고 공식 canonical로 통일합니다.
- 배포 전 최신 배포 작업 공간에 이 변경만 병합하고 `python3 deploy.py --dry-run`으로 확인하세요. 기존 배포가 GitHub 직접 연동이 아닌 별도 작업 공간과 Vercel 파일 업로드 방식이므로 PR 병합만으로 서비스 반영되지 않을 수 있습니다.
