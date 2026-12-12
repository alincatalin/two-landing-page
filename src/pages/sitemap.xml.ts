import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// One flat sitemap: static pages are discovered from src/pages, posts come from the blog collection.
const pages = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((p) => !p.includes('[') && !p.endsWith('/404.astro'))
  .map((p) => {
    const rel = p.replace('./', '');
    if (rel === 'index.astro') return '/';
    if (rel.endsWith('/index.astro')) return `/${rel.replace('index.astro', '')}`;
    return `/${rel.replace('.astro', '.html')}`;
  });

export async function GET({ site }: APIContext) {
  const base = site!.origin;
  const posts = (await getCollection('blog', (p) => !p.data.draft)).map((p) => ({
    loc: `/blog/${p.id}/`,
    lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10),
  }));
  const urls = [...pages.map((loc) => ({ loc, lastmod: '' })), ...posts].sort((a, b) => a.loc.localeCompare(b.loc));
  const body = urls.map((u) => `  <url><loc>${base}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
