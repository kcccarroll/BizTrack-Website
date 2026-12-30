import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.biztrack.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  // Styles and scripts live inside each page. Every publish replaces the files in _astro, so a page a browser
  // had saved would otherwise come up unstyled when its old file is gone.
  build: { inlineStylesheets: 'always' },
  // The few scripts that stay separate keep one fixed name for the same reason.
  vite: {
    build: { assetsInlineLimit: (file) => file.endsWith('.js') },
    environments: { client: { build: { rollupOptions: { output: { entryFileNames: '_astro/[name].js', chunkFileNames: '_astro/[name].js' } } } } },
  },
  integrations: [sitemap({ filter: (page) => !/\/(login|404|support-chat|resources\/faq|chat-answers)\/$/.test(page) })],
});
