import { site } from './site';

/** Store URLs tagged with `source` so installs can be attributed to the page that sent them. */
export function storeLinks(source: string): { ios: string; android: string } {
  const ct = encodeURIComponent(source.slice(0, 40));
  const pt = site.appStoreProviderToken;
  const ios = pt ? `${site.appStore}?pt=${encodeURIComponent(pt)}&ct=${ct}&mt=8` : `${site.appStore}?ct=${ct}`;
  const referrer = encodeURIComponent(`utm_source=trytwo.app&utm_medium=web&utm_campaign=${source.slice(0, 40)}`);
  return { ios, android: `${site.playStore}&referrer=${referrer}` };
}

/** Attribution source for a page path: `/` → `home`, `/blog/foo/` → `blog-foo`. */
export function sourceForPath(path: string): string {
  if (path === '/') return 'home';
  return path.replace(/^\/|\/$/g, '').replace(/\.html$/, '').replace(/\//g, '-').slice(0, 40);
}
