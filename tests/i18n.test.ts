/**
 * Guards openspec/specs/i18n: Vietnamese default at /, English at /en/, typed translations,
 * localized formatting, metadata, switcher and per-language CV links.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { cv as source } from '../src/data/cv';
import { langFromPath, linkBetween, resolveCv } from '../src/data/i18n';
import { highlight } from '../src/render/html';
import { renderDocument } from '../src/render/document';

const NOW = new Date(2026, 11, 17);
const read = (path: string) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');
const shell = read('index.html');
const vi = renderDocument(shell, source, 'vi', NOW);
const en = renderDocument(read('en/index.html'), source, 'en', NOW);

/** Every `{ vi, en }` pair in the bilingual source, with its path. */
function pairs(value: unknown, path = 'cv'): Array<[string, unknown, unknown]> {
  if (Array.isArray(value)) return value.flatMap((item, i) => pairs(item, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    const v = value as Record<string, unknown>;
    if (keys.length === 2 && 'vi' in v && 'en' in v) return [[path, v.vi, v.en]];
    return Object.entries(v).flatMap(([key, item]) => pairs(item, `${path}.${key}`));
  }
  return [];
}

describe('bilingual source', () => {
  it('gives every translatable text in both languages', () => {
    const all = pairs(source);
    expect(all.length).toBeGreaterThan(150);
    for (const [path, viText, enText] of all) {
      for (const [lang, text] of [['vi', viText], ['en', enText]] as const) {
        const ok = Array.isArray(text) ? text.length > 0 : typeof text === 'string' && text.trim().length > 0;
        expect(ok, `${path}.${lang} is empty`).toBe(true);
      }
    }
  });

  it('resolves to plain values only', () => {
    for (const lang of ['vi', 'en'] as const) expect(pairs(resolveCv(source, lang))).toEqual([]);
  });

  it('keeps the two HTML shells identical (the language comes from the path)', () => {
    expect(read('en/index.html')).toBe(shell);
    expect(langFromPath('/index.html')).toBe('vi');
    expect(langFromPath('/en/index.html')).toBe('en');
    expect(langFromPath('/en/')).toBe('en');
  });
});

describe('pages', () => {
  it('declares the page language and renders nothing unresolved', () => {
    expect(vi).toContain('<html lang="vi" class="no-js">');
    expect(en).toContain('<html lang="en" class="no-js">');
    for (const doc of [vi, en]) {
      expect(doc).not.toMatch(/\[object Object\]|undefined|<!--app-(head|body)-->/);
    }
  });

  it('is written in the page language', () => {
    expect(vi).toContain('<title>Phạm Văn Dũng — Lập trình viên C# / .NET</title>');
    expect(en).toContain('<title>Pham Van Dung — C# / .NET Developer</title>');
    expect(vi).toContain('Kinh nghiệm làm việc');
    expect(en).toContain('From frontend intern to');
    // NFC hero letters: accented letters stay single characters (CSS uppercases them), and no
    // letter span ever starts with a lone combining mark.
    expect(vi).toContain('>ũ</span>');
    expect(vi).not.toMatch(/<span class="ch"[^>]*>[\u0300-\u036f]/);
  });

  it('formats dates and durations per language', () => {
    expect(vi).toContain('04/2024 – 12/2026');
    expect(vi).toContain('2 năm 9 tháng');
    expect(vi).toContain('12/2025 – nay');
    expect(vi).toContain('2023 – 11/2025');
    expect(en).toContain('Apr 2024 – Dec 2026');
    expect(en).toContain('2 yrs 9 mos');
    expect(en).toContain('Dec 2025 – Present');
    expect(en).toContain('2023 – Nov 2025');
  });

  it('links the CV of the page language from the site root', () => {
    expect(vi.split('href="Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf" download').length - 1).toBe(4);
    expect(en.split('href="../Pham_Van_Dung_CSharp_DotNet_CV.pdf" download').length - 1).toBe(4);
    expect(vi).not.toContain('href="Pham_Van_Dung_CSharp_DotNet_CV.pdf"');
  });

  it('switches language with plain links and marks the current one', () => {
    expect(linkBetween('vi', 'en')).toBe('en/');
    expect(linkBetween('en', 'vi')).toBe('../');
    expect(vi).toMatch(/<a class="lang-switch__link" href="\.\/" [^>]*hreflang="vi"[^>]*aria-current="page">VI<\/a>/);
    expect(vi).toMatch(/<a class="lang-switch__link" href="en\/" [^>]*hreflang="en"[^>]*>EN<\/a>/);
    expect(en).toMatch(/<a class="lang-switch__link" href="\.\.\/" [^>]*hreflang="vi"[^>]*>VI<\/a>/);
    expect(en).toMatch(/<a class="lang-switch__link" href="\.\/" [^>]*hreflang="en"[^>]*aria-current="page">EN<\/a>/);
  });

  it('declares canonical URLs, hreflang alternates and locales', () => {
    expect(vi).toContain('<link rel="canonical" href="https://vandung.cv/" />');
    expect(en).toContain('<link rel="canonical" href="https://vandung.cv/en/" />');
    for (const doc of [vi, en]) {
      expect(doc).toContain('<link rel="alternate" hreflang="vi" href="https://vandung.cv/" />');
      expect(doc).toContain('<link rel="alternate" hreflang="en" href="https://vandung.cv/en/" />');
      expect(doc).toContain('<link rel="alternate" hreflang="x-default" href="https://vandung.cv/" />');
    }
    expect(vi).toContain('<meta property="og:locale" content="vi_VN" />');
    expect(en).toContain('<meta property="og:locale" content="en_US" />');
    expect(vi).toContain('"alternateName":"Pham Van Dung"');
  });

  it('shows the LinkedIn profile in the hero, the contact section and JSON-LD', () => {
    for (const doc of [vi, en]) {
      const links = doc.match(/<a [^>]*href="https:\/\/www\.linkedin\.com\/in\/dungpv1512"[^>]*>/g) ?? [];
      expect(links).toHaveLength(2);
      for (const link of links) expect(link).toContain('rel="noopener noreferrer"');
      expect(doc).toContain('"sameAs":["https://www.linkedin.com/in/dungpv1512"]');
    }
  });
});

describe('Vietnamese highlighting', () => {
  it('matches whole Vietnamese terms only', () => {
    expect(highlight('dùng khóa nguyên tử Redis để', ['khóa nguyên tử Redis'])).toBe(
      'dùng <mark>khóa nguyên tử Redis</mark> để',
    );
    // "liệ" must not match inside the word "liệu".
    expect(highlight('dữ liệu', ['liệ'])).toBe('dữ liệu');
  });
});
