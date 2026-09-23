import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const site = process.env.PUBLIC_SITE_URL ?? 'https://goryoshrine.com';

export default defineConfig({
  site,
  output: 'static',
  build: {
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ja',
        locales: { ja: '', en: 'en', zh: 'zh' },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
