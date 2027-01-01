<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/brand/hero-dark.svg">
  <img src=".github/brand/hero-light.svg" alt="석환의 기록. 자료로 따져 본 긴 리포트를 한 편씩 쌓아 두는 블로그. 긴 글 한 면에 본문 줄과 함께 스트래티지의 비트코인 보유량 선 그래프가 놓여 있고, 2026년 6월의 마지막 점만 호박색임." width="100%">
</picture>

# 석환의 기록

[![BotEye AI Crawler Gate](https://github.com/wndi1130-dot/blog/actions/workflows/boteye.yml/badge.svg)](https://github.com/wndi1130-dot/blog/actions/workflows/boteye.yml)

AI 인프라, 엣지 컴퓨팅, 코인 트레저리, 호르무즈 해협 봉쇄처럼 숫자로 따져 봐야 하는 주제를 긴 리포트로 정리해서 올리는 개인 블로그임. Astro로 만든 정적 사이트를 GitHub Pages에 올림. 자바스크립트를 안 돌리는 검색·AI 크롤러도 사람이 브라우저에서 보는 본문을 똑같이 읽는지 푸시할 때마다 CI에서 확인함.

[블로그 열기](https://wndi1130-dot.github.io/blog/) · [llms.txt](https://wndi1130-dot.github.io/blog/llms.txt) · [sitemap.xml](https://wndi1130-dot.github.io/blog/sitemap.xml) · [글 쓰는 법](docs/writing-posts.md) · [English](README.en.md)

## 올린 리포트

| 발행일 | 제목 | 분야 |
|---|---|---|
| 2026-06-08 | [엣지 컴퓨팅 — 지능이 말단으로 내려간다](https://wndi1130-dot.github.io/blog/posts/edge-computing/) | 투자 · 엣지컴퓨팅 · AI인프라 |
| 2026-06-01 | [코인 트레저리 기업의 미래](https://wndi1130-dot.github.io/blog/posts/coin-treasury/) | 투자 · 코인트레저리 · mNAV |
| 2026-05-28 | [AI 인프라 가치사슬 — 곡괭이를 파는 자는 누구인가](https://wndi1130-dot.github.io/blog/posts/ai-infrastructure/) | 투자 · AI인프라 · 반도체 |
| 2026-05-08 | [호르무즈 해협 2026 — 닫힌 수도꼭지의 시나리오](https://wndi1130-dot.github.io/blog/posts/hormuz-2026/) | 에너지 · 지정학 |

글마다 짧은 소개 글과 전체 HTML 발행본이 짝으로 붙어 있음. 배너의 선 그래프는 코인 트레저리 리포트 그림 2에 실린 스트래티지의 연말 비트코인 보유량(2021년 약 12.4만 개, 2026년 6월 약 84.4만 개)을 그대로 옮긴 것임.

## 내 PC에서 돌려 보는 법

Node.js와 npm이 있어야 함. CI는 Node 20으로 빌드함.

```bash
npm ci
npm run build     # dist/ 에 정적 사이트를 만듦
npm run preview   # 만든 결과를 로컬에서 띄워 봄
```

`npm run dev`로 고치면서 바로 볼 수도 있음. 크롤러 검사까지 해 보려면 [BotEye](https://github.com/wndi1130-dot/boteye)를 깔고 빌드한 폴더를 넘기면 됨.

```bash
boteye check ./dist
```

## 어떻게 돌아가나

```mermaid
flowchart LR
  A["src/content/posts/*.md<br>소개 글"] --> C["astro build"]
  B["public/reports/*.html<br>전체 발행본"] --> C
  C --> D["dist/<br>글·태그·소개·llms.txt·sitemap.xml"]
  D --> E["GitHub Pages 배포"]
  D --> F["BotEye 검사"]
```

`main`에 푸시하면 워크플로 두 개가 따로 돎. 하나는 빌드해서 Pages에 올림. 다른 하나는 사이트를 한 번 더 빌드한 뒤 `llms.txt`와 `sitemap.xml`이 비어 있지 않은지, 초안이 공개 결과물에 새지 않았는지 보고, BotEye로 크롤러가 읽는 본문 비율이 0.85 이상이고 `<script>` 비율이 0.85 이하인지 확인함. `llms.txt`와 `sitemap.xml`은 글 목록과 같은 콘텐츠 모음에서 빌드할 때 뽑아내서, 글을 더하면 따로 손대지 않아도 같이 바뀜.

## 안 되는 것

- `draft: true`인 글은 사이트, `llms.txt`, `sitemap.xml`, JSON-LD에서 빠지지만 저장소 안 원문 파일은 그대로 있음. 저장소가 공개면 누구나 볼 수 있으니 정말 숨길 글은 저장소 밖에 둬야 함.
- 배포 워크플로는 BotEye 검사 결과를 기다리지 않음. 검사가 실패해도 Pages에는 이미 올라가 있을 수 있음.
- HTML 발행본은 소개 글에서 자동으로 만들어지지 않음. 따로 쓴 파일을 `public/reports/`에 넣고 글 머리말의 `report`로 이어 줘야 함.
- 사이트 주소(`https://wndi1130-dot.github.io/blog`)는 `astro.config.mjs`에 박혀 있어서, 저장소를 옮기면 같이 고쳐야 함.
- 화면과 글은 한국어로만 있음.

## 더 보기

- [docs/writing-posts.md](docs/writing-posts.md): 새 글 머리말 항목과 초안 다루는 법
- [소개 페이지](https://wndi1130-dot.github.io/blog/about/), [태그별 목록](https://wndi1130-dot.github.io/blog/tags/)

## 라이선스

[MIT 라이선스](LICENSE)를 따름.

<sub>[귀제비](https://wndi1130-dot.github.io/)가 만들었음</sub>
