/**
 * Data integrity guard for src/data/cv.ts — run `npm test` after editing content.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { cv } from '../src/data/cv';
import { isYearMonth, monthIndex, parseYm, stackMatches } from '../src/data/derive';

describe('cv.ts integrity', () => {
  it('uses valid YYYY-MM months and end ≥ start for every role', () => {
    for (const job of cv.experience) {
      expect(isYearMonth(job.start), `${job.company}: start "${job.start}" must be YYYY-MM`).toBe(true);
      if (job.end) {
        expect(isYearMonth(job.end), `${job.company}: end "${job.end}" must be YYYY-MM`).toBe(true);
        expect(
          monthIndex(parseYm(job.end)) >= monthIndex(parseYm(job.start)),
          `${job.company}: end month ${job.end} is before start month ${job.start}`,
        ).toBe(true);
      }
    }
  });

  it('has complete projects', () => {
    for (const p of cv.projects) {
      for (const field of ['name', 'subtitle', 'period', 'purpose', 'contribution'] as const) {
        expect(p[field].trim().length, `${p.name || '(unnamed project)'}: "${field}" is empty`).toBeGreaterThan(0);
      }
      expect(p.stack.length, `${p.name}: stack is empty`).toBeGreaterThan(0);
      if (p.link) expect(p.link.href, `${p.name}: link must be https`).toMatch(/^https:\/\//);
    }
  });

  it('only defines project filters that match at least one project', () => {
    for (const term of cv.projectFilters) {
      expect(cv.projects.some((p) => stackMatches(p.stack, term)), `filter "${term}" matches no project`).toBe(true);
    }
  });

  it('has unique skill group ids and non-empty groups', () => {
    const ids = cv.skills.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of cv.skills) expect(g.items.length, `skill group "${g.id}" is empty`).toBeGreaterThan(0);
  });

  it('has copy for every section', () => {
    for (const [id, copy] of Object.entries(cv.sections)) {
      for (const [key, value] of Object.entries(copy)) {
        expect(value.trim().length, `sections.${id}.${key} is empty`).toBeGreaterThan(0);
      }
    }
  });

  it('ships the PDF CV that the site links to', () => {
    const pdf = fileURLToPath(new URL(`../public/${cv.cvFile.href}`, import.meta.url));
    expect(existsSync(pdf), `public/${cv.cvFile.href} is missing`).toBe(true);
  });

  it('serves exactly the repository-root PDF (synced by scripts/sync-cv-pdf.mjs)', () => {
    const source = fileURLToPath(new URL(`../${cv.cvFile.href}`, import.meta.url));
    const served = fileURLToPath(new URL(`../public/${cv.cvFile.href}`, import.meta.url));
    expect(existsSync(source), `${cv.cvFile.href} is missing from the repository root`).toBe(true);
    expect(
      readFileSync(served).equals(readFileSync(source)),
      `public/${cv.cvFile.href} differs from the root PDF — run "node scripts/sync-cv-pdf.mjs"`,
    ).toBe(true);
  });

  it('keeps public profile links absolute https URLs', () => {
    for (const link of cv.person.links) expect(link.href).toMatch(/^https:\/\//);
  });
});
