/**
 * Data integrity guard for src/data/cv.ts — run `npm test` after editing content.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { cv as source } from '../src/data/cv';
import { isPeriodPoint, isYearMonth, monthIndex, parseYm, stackMatches } from '../src/data/derive';
import { LANGS, resolveCv } from '../src/data/i18n';

const file = (path: string) => fileURLToPath(new URL(`../${path}`, import.meta.url));

describe('cv.ts integrity', () => {
  it('uses valid YYYY-MM months and end ≥ start for every role', () => {
    for (const job of source.experience) {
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

  it('uses valid period points for projects and education', () => {
    const spans = [
      ...source.projects.map((p) => [p.name, p.period] as const),
      ...source.education.map((e) => [e.school.en, e.period] as const),
    ];
    for (const [name, span] of spans) {
      expect(isPeriodPoint(span.start), `${name}: start "${span.start}" must be YYYY, YYYY-MM or present`).toBe(true);
      if (span.end) expect(isPeriodPoint(span.end), `${name}: end "${span.end}"`).toBe(true);
    }
  });

  for (const lang of LANGS) {
    describe(`${lang} content`, () => {
      const cv = resolveCv(source, lang);

      it('has complete projects', () => {
        for (const p of cv.projects) {
          for (const field of ['name', 'subtitle', 'purpose', 'contribution'] as const) {
            expect(p[field].trim().length, `${p.name}: "${field}" is empty`).toBeGreaterThan(0);
          }
          expect(p.stack.length, `${p.name}: stack is empty`).toBeGreaterThan(0);
          if (p.link) expect(p.link.href, `${p.name}: link must be https`).toMatch(/^https:\/\//);
        }
      });

      it('has copy for every section', () => {
        for (const [id, copy] of Object.entries(cv.sections)) {
          for (const [key, value] of Object.entries(copy)) {
            expect(value.trim().length, `sections.${id}.${key} is empty`).toBeGreaterThan(0);
          }
        }
      });

      it('ships the PDF CV of this language, identical to the repository-root file', () => {
        const rootPdf = file(cv.cvFile.href);
        const served = file(`public/${cv.cvFile.href}`);
        expect(existsSync(rootPdf), `${cv.cvFile.href} is missing from the repository root`).toBe(true);
        expect(existsSync(served), `public/${cv.cvFile.href} is missing`).toBe(true);
        expect(
          readFileSync(served).equals(readFileSync(rootPdf)),
          `public/${cv.cvFile.href} differs from the root PDF — run "node scripts/sync-cv-pdf.mjs"`,
        ).toBe(true);
      });
    });
  }

  it('offers a different CV file per language', () => {
    expect(source.cvFile.href.vi).not.toBe(source.cvFile.href.en);
  });

  it('only defines project filters that match at least one project', () => {
    for (const term of source.projectFilters) {
      expect(source.projects.some((p) => stackMatches(p.stack, term)), `filter "${term}" matches no project`).toBe(true);
    }
  });

  it('has unique skill group ids and non-empty groups', () => {
    const ids = source.skills.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of source.skills) expect(g.items.length, `skill group "${g.id}" is empty`).toBeGreaterThan(0);
  });

  it('keeps public profile links absolute https URLs', () => {
    for (const link of source.person.links) expect(link.href).toMatch(/^https:\/\//);
  });
});
