import type { APIContext } from 'astro';
import { SITEMAP_GROUPS, sitemapUrls, xmlResponse, type SitemapGroup } from '../lib/sitemap';

export const getStaticPaths = () => SITEMAP_GROUPS.map((group) => ({ params: { group } }));

export async function GET({ site, params }: APIContext) {
  const base = site!.origin;
  const urls = (await sitemapUrls(params.group as SitemapGroup)).sort((a, b) => a.loc.localeCompare(b.loc));
  const body = urls
    .map((u) => `  <url><loc>${base}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  return xmlResponse(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`);
}
