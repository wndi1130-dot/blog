import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const origin = (site ? site.toString() : 'https://wndi1130-dot.github.io').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const blogUrl = `${origin}${base}`;

  const lines: string[] = [
    '# 석환의 기록 (Records of What I Build)',
    '> 안석환의 리서치·제작 기록 블로그 — AI 인프라, 엣지 컴퓨팅, 코인 트레저리, 호르무즈 해협 봉쇄 시나리오 등 데이터 기반 장문 리포트와 에세이.',
    '',
    '## Canonical Sources',
    `- [블로그 홈](${blogUrl}/): 전체 발행 글 목록 (${posts.length}편)`,
    `- [태그별 기록](${blogUrl}/tags/): 주제 태그별 글 색인`,
    `- [소개](${blogUrl}/about/): 저자·기록 원칙 및 관련 오픈소스 프로젝트`,
    `- [XML Sitemap](${blogUrl}/sitemap.xml): 포스트 및 전체 리포트 HTML 색인`,
    '- [GitHub 저장소](https://github.com/wndi1130-dot/blog): Astro 정적 빌드 소스 및 리포트 원본',
    '',
    '## Published Posts & Full HTML Reports',
  ];

  for (const post of posts) {
    const iso = post.data.date.toISOString().slice(0, 10);
    const tags = post.data.tags.length ? ` [${post.data.tags.join(', ')}]` : '';
    const postLink = `${blogUrl}/posts/${post.slug}/`;
    lines.push(`- [${post.data.title}](${postLink}) (${iso}, ${post.data.kind}${tags}): ${post.data.summary}`);
    if (post.data.report) {
      const reportPath = post.data.report.startsWith('/') ? `${base}${post.data.report}` : post.data.report;
      lines.push(`  - [전체 발행본 HTML 리포트](${origin}${reportPath})`);
    }
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
