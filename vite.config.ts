/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite';
import { cv } from './src/data/cv';
import { renderHead, renderPage } from './src/render';

/**
 * Pre-renders the whole page from `src/data/cv.ts` into `index.html`, in dev and in build.
 * Spec: openspec/specs/accessibility-seo → "Pre-rendered HTML".
 *
 * `cv.ts` and `src/render/*` are config dependencies, so editing them restarts the dev
 * server automatically (about a second) and the browser reloads with the new content.
 */
function cvPrerender(): Plugin {
  return {
    name: 'cv-prerender',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const now = new Date();
        return html
          .replace('<!--app-head-->', renderHead(cv))
          .replace('<!--app-body-->', renderPage(cv, now));
      },
    },
  };
}

export default defineConfig({
  // Relative asset URLs: dist/ works from a domain root or any sub-path (GitHub Pages).
  base: './',
  plugins: [cvPrerender()],
  build: {
    target: 'es2020',
    // three.js lives in its own lazily-loaded chunk (~130 kB gzip).
    chunkSizeWarningLimit: 700,
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
