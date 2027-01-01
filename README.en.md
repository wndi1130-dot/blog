<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/brand/hero-dark.svg">
  <img src=".github/brand/hero-light.svg" alt="Seokhwan's Records (석환의 기록). A blog of long, data-checked reports. A single page of body text with a line chart of Strategy's bitcoin holdings; only the last point, June 2026, is amber." width="100%">
</picture>

# 석환의 기록 (Seokhwan's Records)

[![BotEye AI Crawler Gate](https://github.com/wndi1130-dot/blog/actions/workflows/boteye.yml/badge.svg)](https://github.com/wndi1130-dot/blog/actions/workflows/boteye.yml)

This is my personal blog for long reports on topics you have to work through with numbers: AI infrastructure, edge computing, coin treasury companies, a Strait of Hormuz blockade. It's a static Astro site on GitHub Pages. On every push, CI checks that search and AI crawlers that don't run JavaScript can read the same body text a person sees in the browser.

[Open the blog](https://wndi1130-dot.github.io/blog/) · [llms.txt](https://wndi1130-dot.github.io/blog/llms.txt) · [sitemap.xml](https://wndi1130-dot.github.io/blog/sitemap.xml) · [Writing a post](docs/writing-posts.md) (Korean) · [한국어](README.md)

## Reports

The reports are written in Korean, so the titles stay in Korean with a short gloss.

| Published | Title | Topics |
|---|---|---|
| 2026-06-08 | [엣지 컴퓨팅 — 지능이 말단으로 내려간다](https://wndi1130-dot.github.io/blog/posts/edge-computing/) (edge computing) | investing, edge, AI infrastructure |
| 2026-06-01 | [코인 트레저리 기업의 미래](https://wndi1130-dot.github.io/blog/posts/coin-treasury/) (the future of coin treasury companies) | investing, coin treasury, mNAV |
| 2026-05-28 | [AI 인프라 가치사슬 — 곡괭이를 파는 자는 누구인가](https://wndi1130-dot.github.io/blog/posts/ai-infrastructure/) (the AI infrastructure value chain) | investing, AI infrastructure, chips |
| 2026-05-08 | [호르무즈 해협 2026 — 닫힌 수도꼭지의 시나리오](https://wndi1130-dot.github.io/blog/posts/hormuz-2026/) (Strait of Hormuz 2026 scenarios) | energy, geopolitics |

Each post is a short intro paired with a full HTML report. The line chart in the banner is Strategy's year-end bitcoin holdings from figure 2 of the coin treasury report, about 124,000 coins in 2021 and about 844,000 by June 2026.

## Run it locally

You need Node.js and npm. CI builds with Node 20.

```bash
npm ci
npm run build     # writes the static site to dist/
npm run preview   # serves the build locally
```

`npm run dev` gives you live reload while editing. To run the crawler check yourself, install [BotEye](https://github.com/wndi1130-dot/boteye) and point it at the build folder:

```bash
boteye check ./dist
```

## How it fits together

```mermaid
flowchart LR
  A["src/content/posts/*.md<br>intro posts"] --> C["astro build"]
  B["public/reports/*.html<br>full reports"] --> C
  C --> D["dist/<br>posts, tags, about, llms.txt, sitemap.xml"]
  D --> E["GitHub Pages deploy"]
  D --> F["BotEye check"]
```

A push to `main` starts two separate workflows. One builds and deploys to Pages. The other builds the site again, makes sure `llms.txt` and `sitemap.xml` aren't empty and that no draft leaked into the public output, then has BotEye confirm a readable-text ratio of at least 0.85 and a `<script>` ratio of at most 0.85. `llms.txt` and `sitemap.xml` come from the same content collection as the post list at build time, so a new post shows up in both without extra edits.

## Limits

- Posts with `draft: true` are left out of the site, `llms.txt`, `sitemap.xml` and the JSON-LD, but the source file is still in the repository. If the repository is public, anyone can read it, so anything truly private has to live outside the repo.
- The deploy workflow doesn't wait for the BotEye check. If the check fails, the site may already be live.
- HTML reports aren't generated from the intro posts. I write them separately, drop them into `public/reports/` and link them with the `report` field.
- The site address (`https://wndi1130-dot.github.io/blog`) is hard-coded in `astro.config.mjs`, so moving the repo means editing it there too.
- The site and the posts are in Korean only.

## More

- [docs/writing-posts.md](docs/writing-posts.md) (Korean): front matter fields and how drafts work
- [About page](https://wndi1130-dot.github.io/blog/about/), [posts by tag](https://wndi1130-dot.github.io/blog/tags/)

## License

Released under the [MIT License](LICENSE).

<sub>Made by [Gwijebi](https://wndi1130-dot.github.io/).</sub>
