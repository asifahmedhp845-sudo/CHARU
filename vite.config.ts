import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * GitHub Pages serves project sites from /<repository>/ and the path is
 * case-sensitive. A relative base works whatever the repository is called.
 *
 * Social crawlers need absolute image URLs, so the deploy workflow passes the
 * published address in SITE_URL.
 */
function socialImageUrl(): Plugin {
  const site = process.env.SITE_URL?.replace(/\/?$/, '/') ?? './';
  return {
    name: 'social-image-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', site),
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), socialImageUrl()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
