/**
 * Guards openspec/specs/accessibility-seo → "Styled first paint".
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { cv as source } from '../src/data/cv';
import { resolveCv } from '../src/data/i18n';
import { renderPage } from '../src/render';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path: string) => readFileSync(join(root, path), 'utf8');

function tsFiles(dir: string): string[] {
  return readdirSync(join(root, dir)).flatMap((name) => {
    const rel = `${dir}/${name}`;
    if (statSync(join(root, rel)).isDirectory()) return tsFiles(rel);
    return rel.endsWith('.ts') ? [rel] : [];
  });
}

describe('styled first paint', () => {
  it('links the stylesheet render-blocking in the head of index.html, after a dark critical style', () => {
    const head = read('index.html').split('</head>')[0];
    expect(head).toMatch(/<style>html\{background:#05050c;color-scheme:dark\}<\/style>/);
    expect(head).toContain('<link rel="stylesheet" href="/src/styles/main.css" />');
  });

  it('never imports CSS or fonts from TypeScript (the dev server would inject them late)', () => {
    for (const file of tsFiles('src')) {
      const source = read(file);
      expect(/import\s+['"][^'"]+\.css['"]/.test(source), `${file} imports a stylesheet`).toBe(false);
      expect(/import\s+['"]@fontsource/.test(source), `${file} imports a font package`).toBe(false);
    }
  });

  it('loads the fonts from the stylesheet', () => {
    const css = read('src/styles/main.css');
    for (const pkg of ['space-grotesk', 'inter', 'jetbrains-mono']) {
      expect(css).toContain(`@import '@fontsource-variable/${pkg}';`);
    }
  });

  it('gives every inline SVG an intrinsic width and height', () => {
    const svgs = renderPage(resolveCv(source, 'vi'), new Date(2026, 11, 17), 'vi').match(/<svg\b[^>]*>/g) ?? [];
    expect(svgs.length).toBeGreaterThan(10);
    for (const tag of svgs) {
      expect(tag, tag).toMatch(/\swidth="\d+"/);
      expect(tag, tag).toMatch(/\sheight="\d+"/);
    }
  });
});
