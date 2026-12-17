/**
 * Guards the motion default — openspec/specs/interactive-effects → "Motion toggle"
 * and openspec/specs/accessibility-seo → "Motion preferences".
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { cv } from '../src/data/cv';
import { renderPage } from '../src/render';

const read = (path: string) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), 'utf8');

describe('motion default', () => {
  it('turns motion on unless the visitor stored "off" (the OS preference is not read with JavaScript)', () => {
    const head = read('index.html').split('</head>')[0];
    expect(head).not.toContain('prefers-reduced-motion');
    expect(head).toContain("localStorage.getItem('cv:motion') === 'off'");
    expect(head).not.toContain('motion-system-off');
  });

  it('renders no notice about system motion settings', () => {
    expect(renderPage(cv, new Date(2026, 11, 17))).not.toMatch(/motion-hint|data-motion-enable/);
  });

  it('still lets the OS preference disable CSS animations when JavaScript is off', () => {
    const css = read('src/styles/effects.css');
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*\.no-js \*/);
  });
});
