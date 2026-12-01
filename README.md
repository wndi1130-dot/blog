# 석환의 기록 (`wndi1130-dot/blog`)

안석환의 리서치·제작 기록을 정리하는 Astro 기반 정적 블로그입니다. AI 인프라, 엣지 컴퓨팅, 코인 트레저리, 호르무즈 해협 봉쇄 시나리오 등 데이터 기반 장문 리포트와 에세이를 GitHub Pages로 배포합니다.

- **라이브 블로그 (GitHub Pages):** https://wndi1130-dot.github.io/blog/
- **에이전트 색인 (`llms.txt`):** https://wndi1130-dot.github.io/blog/llms.txt *(공개 포스트와 전체 HTML 리포트 URL을 빌드 시 단일 진실 원천에서 자동 컴파일)*
- **XML Sitemap:** https://wndi1130-dot.github.io/blog/sitemap.xml

## 수록 리포트

| 발행일 | 제목 | 분야 |
|---|---|---|
| `2026-06-08` | [엣지 컴퓨팅 — 지능이 말단으로 내려간다](https://wndi1130-dot.github.io/blog/posts/edge-computing/) | 투자 · 엣지컴퓨팅 · AI인프라 |
| `2026-06-01` | [코인 트레저리 기업의 미래](https://wndi1130-dot.github.io/blog/posts/coin-treasury/) | 투자 · 코인트레저리 · mNAV |
| `2026-05-28` | [AI 인프라 가치사슬 — 곡괭이를 파는 자는 누구인가](https://wndi1130-dot.github.io/blog/posts/ai-infrastructure/) | 투자 · AI인프라 · 반도체 |
| `2026-05-08` | [호르무즈 해협 2026 — 닫힌 수도꼭지의 시나리오](https://wndi1130-dot.github.io/blog/posts/hormuz-2026/) | 에너지 · 지정학 |

## 로컬 빌드 및 AI 크롤러 게이트 검증

```bash
# 의존성 설치 및 정적 빌드 (draft: true 항목은 모든 페이지·JSON-LD·llms.txt·sitemap에서 자동 제외)
npm ci
npm run build

# 로컬 미리보기
npm run preview

# BotEye 결정론적 AI 크롤러 가시성 게이트 (CI 자동 실행)
boteye check ./dist
```
