import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://trytwo.app',
  // Keep legacy URLs (privacy.html, terms.html) stable: the app links to them.
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      customPages: [
        'https://trytwo.app/privacy.html',
        'https://trytwo.app/terms.html',
      ],
    }),
  ],
});
