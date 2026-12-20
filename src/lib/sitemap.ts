import { getCollection } from 'astro:content';
import { containers, STANDARD_DRINKS_UPDATED } from '../data/drinks';

export type SitemapUrl = { loc: string; lastmod?: string };
export const SITEMAP_GROUPS = ['pages', 'blog', 'standard-drinks'] as const;
export type SitemapGroup = (typeof SITEMAP_GROUPS)[number];

// Static pages are discovered from src/pages; dynamic routes are added per group below.
const staticPages = Object.keys(import.meta.glob('/src/pages/**/*.astro'))
  .filter((p) => !p.includes('[') && !p.endsWith('/404.astro'))
  .map((p) => {
    const rel = p.replace('/src/pages/', '');
    if (rel === 'index.astro') return '/';
    if (rel.endsWith('/index.astro')) return `/${rel.replace('index.astro', '')}`;
    return `/${rel.replace('.astro', '.html')}`;
  });

// Pages whose content was last reviewed on a known date.
const pageLastmod: Record<string, string> = {
  '/tools/': '2026-12-20',
  '/tools/standard-drink-calculator/': '2026-12-20',
  '/tools/alcohol-savings-calculator/': '2026-12-20',
  '/tools/drinks-per-week-checker/': '2026-12-20',
  '/tools/2-2-2-week-planner/': '2026-12-20',
};

export async function sitemapUrls(group: SitemapGroup): Promise<SitemapUrl[]> {
  if (group === 'blog') {
    return (await getCollection('blog', (p) => !p.data.draft)).map((p) => ({
      loc: `/blog/${p.id}/`,
      lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10),
    }));
  }
  if (group === 'standard-drinks') {
    return [
      { loc: '/standard-drinks/', lastmod: STANDARD_DRINKS_UPDATED },
      ...containers.map((c) => ({ loc: `/standard-drinks/${c.slug}/`, lastmod: STANDARD_DRINKS_UPDATED })),
    ];
  }
  return staticPages
    .filter((loc) => !loc.startsWith('/standard-drinks/'))
    .map((loc) => ({ loc, lastmod: pageLastmod[loc] }));
}

export const xmlResponse = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
