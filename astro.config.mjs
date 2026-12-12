// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages user site: https://antbucc.github.io
// If you later use a custom domain, change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://antbucc.github.io',
  trailingSlash: 'ignore',
  i18n: {
    locales: ['en', 'it'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
