/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { cv } from './src/data/cv';
import { langFromPath } from './src/data/i18n';
import { renderDocument } from './src/render/document';

/**
 * Pre-renders each language page from `src/data/cv.ts`, in dev and in build:
 * `index.html` → Vietnamese (default, `/`), `en/index.html` → English (`/en/`).
 * Spec: openspec/specs/accessibility-seo → "Pre-rendered HTML"; openspec/specs/i18n.
 *
 * `cv.ts` and `src/render/*` are config dependencies, so editing them restarts the dev
 * server automatically (about a second) and the browser reloads with the new content.
 */
function cvPrerender(): Plugin {
  return {
    name: 'cv-prerender',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return renderDocument(html, cv, langFromPath(ctx.path), new Date());
      },
    },
  };
}

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  // Relative asset URLs: dist/ works from a domain root or any sub-path (GitHub Pages).
  base: './',
  plugins: [cvPrerender()],
  build: {
    target: 'es2020',
    // three.js lives in its own lazily-loaded chunk (~130 kB gzip).
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      input: {
        vi: page('./index.html'),
        en: page('./en/index.html'),
      },
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
