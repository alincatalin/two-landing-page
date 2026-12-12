import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://trytwo.app',
  // 'preserve' keeps src/pages/privacy.astro as /privacy.html (the app and Play Console link to the
  // .html URLs) while folders such as blog/<slug>/index.astro stay at /blog/<slug>/.
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
});
