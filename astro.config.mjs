import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://trytwo.app',
  // Keep legacy URLs (privacy.html, terms.html) stable: the app links to them.
  trailingSlash: 'ignore',
});
