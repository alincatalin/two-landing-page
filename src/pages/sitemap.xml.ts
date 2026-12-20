import type { APIContext } from 'astro';
import { SITEMAP_GROUPS, sitemapUrls, xmlResponse } from '../lib/sitemap';

// Sitemap index: one child sitemap per page type, each with its newest lastmod.
export async function GET({ site }: APIContext) {
  const base = site!.origin;
  const entries = await Promise.all(
    SITEMAP_GROUPS.map(async (g) => {
      const latest = (await sitemapUrls(g)).map((u) => u.lastmod ?? '').sort().pop();
      return `  <sitemap><loc>${base}/sitemap-${g}.xml</loc>${latest ? `<lastmod>${latest}</lastmod>` : ''}</sitemap>`;
    }),
  );
  return xmlResponse(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</sitemapindex>`);
}
