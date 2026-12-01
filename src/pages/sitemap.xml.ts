import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

function escXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('posts', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const origin = (site ? site.toString() : 'https://wndi1130-dot.github.io').replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const blogUrl = `${origin}${base}`;
  const latestIso = posts[0]?.data.date.toISOString().slice(0, 10) ?? '2026-06-08';

  const entries: Array<{ loc: string; lastmod: string }> = [
    { loc: `${blogUrl}/`, lastmod: latestIso },
    { loc: `${blogUrl}/tags/`, lastmod: latestIso },
    { loc: `${blogUrl}/about/`, lastmod: latestIso },
  ];

  for (const post of posts) {
    const iso = post.data.date.toISOString().slice(0, 10);
    entries.push({ loc: `${blogUrl}/posts/${post.slug}/`, lastmod: iso });
    if (post.data.report) {
      const reportPath = post.data.report.startsWith('/') ? `${base}${post.data.report}` : post.data.report;
      entries.push({ loc: `${origin}${reportPath}`, lastmod: iso });
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (e) => `  <url><loc>${escXml(e.loc)}</loc><lastmod>${escXml(e.lastmod)}</lastmod></url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
