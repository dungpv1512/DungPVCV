import { describe, expect, it } from 'vitest';
import { cv as source } from '../src/data/cv';
import { resolveCv } from '../src/data/i18n';
import {
  computeStats,
  fill,
  formatDuration,
  formatPeriod,
  formatSpan,
  formatYm,
  isPeriodPoint,
  latestEnd,
  monthsInclusive,
  parseYm,
  roleMonths,
  shortLabel,
  stackMatches,
  yearsSince,
} from '../src/data/derive';

const LABELS = { year: 'yr', years: 'yrs', month: 'mo', months: 'mos' };
const NOW = new Date(2026, 11, 17); // 17 Dec 2026
const cv = resolveCv(source, 'en');

describe('month helpers', () => {
  it('parses YYYY-MM and rejects anything else', () => {
    expect(parseYm('2024-04')).toEqual({ year: 2024, month: 4 });
    expect(() => parseYm('2024-4')).toThrow(/YYYY-MM/);
    expect(() => parseYm('2024-13')).toThrow();
    expect(() => parseYm('April 2024')).toThrow();
  });

  it('counts months inclusively', () => {
    expect(monthsInclusive(parseYm('2024-04'), parseYm('2024-04'))).toBe(1);
    expect(monthsInclusive(parseYm('2024-04'), parseYm('2026-12'))).toBe(33);
    expect(monthsInclusive(parseYm('2020-10'), parseYm('2024-04'))).toBe(43);
  });

  it('formats periods and durations', () => {
    expect(formatPeriod('2024-04', undefined, 'Present')).toBe('Apr 2024 – Present');
    expect(formatPeriod('2020-10', '2024-04', 'Present')).toBe('Oct 2020 – Apr 2024');
    expect(formatDuration(33, LABELS)).toBe('2 yrs 9 mos');
    expect(formatDuration(43, LABELS)).toBe('3 yrs 7 mos');
    expect(formatDuration(12, LABELS)).toBe('1 yr');
    expect(formatDuration(1, LABELS)).toBe('1 mo');
    expect(formatDuration(0, LABELS)).toBe('0 mos');
  });

  it('measures an ongoing role up to "now"', () => {
    expect(roleMonths({ start: '2024-04' }, NOW)).toBe(33);
    expect(roleMonths({ start: '2024-04' }, new Date(2027, 11, 1))).toBe(45);
  });

  it('computes whole years plus a "+" for extra months', () => {
    expect(yearsSince('2020-10', NOW)).toEqual({ years: 6, plus: true });
    expect(yearsSince('2020-10', new Date(2021, 8, 1))).toEqual({ years: 1, plus: false });
  });

  it('stops counting years at an end month', () => {
    expect(yearsSince('2020-10', new Date(2030, 0, 1), '2026-12')).toEqual({ years: 6, plus: true });
    expect(yearsSince('2020-10', NOW, '2026-09')).toEqual({ years: 6, plus: false });
  });

  it('finds where experience stops: nowhere while a role is ongoing, else the latest end', () => {
    const job = (start: string, end?: string) => ({ company: 'x', role: 'y', start, end, bullets: [] });
    expect(latestEnd([job('2024-04'), job('2020-10', '2024-04')])).toBeUndefined();
    expect(latestEnd([job('2024-04', '2026-12'), job('2020-10', '2024-04')])).toBe('2026-12');
    expect(latestEnd([job('2020-10', '2024-04'), job('2024-04', '2026-12')])).toBe('2026-12');
  });
});

describe('derived CV stats', () => {
  it('matches the PDF CV', () => {
    const stats = computeStats(cv, NOW);
    expect(stats).toMatchObject({
      since: '2020-10',
      until: '2026-12',
      years: 6,
      yearsPlus: true,
      projects: 13,
      technologies: 32,
      honors: 4,
      roles: 2,
      skillGroups: 5,
    });
  });
});

describe('years of experience after the last role', () => {
  it('stay the same in later years (iDAS ended in 12/2026)', () => {
    expect(computeStats(cv, new Date(2028, 5, 1))).toMatchObject({ years: 6, yearsPlus: true, until: '2026-12' });
  });
});

describe('small helpers', () => {
  it('fills placeholders and keeps unknown ones', () => {
    expect(fill('{n}-person team', { n: 8 })).toBe('8-person team');
    expect(fill('{a} {b}', { a: 'x' })).toBe('x {b}');
  });

  it('shortens labels with parentheses', () => {
    expect(shortLabel('Redis (StackExchange.Redis)')).toBe('Redis');
    expect(shortLabel('Angular (11, 17, 20)')).toBe('Angular');
    expect(shortLabel('Three.js')).toBe('Three.js');
  });

  it('matches project stacks case-insensitively by substring', () => {
    expect(stackMatches(['Angular 20', 'Redis'], 'angular')).toBe(true);
    expect(stackMatches(['.NET Core'], 'Three.js')).toBe(false);
  });
});

describe('localized formatting', () => {
  it('formats months per language', () => {
    expect(formatYm(parseYm('2024-04'), 'en')).toBe('Apr 2024');
    expect(formatYm(parseYm('2024-04'), 'vi')).toBe('04/2024');
    expect(formatPeriod('2024-04', undefined, 'nay', 'vi')).toBe('04/2024 – nay');
    expect(formatPeriod('2020-10', '2024-04', 'nay', 'vi')).toBe('10/2020 – 04/2024');
  });

  it('formats structured spans of years and months', () => {
    expect(formatSpan({ start: '2024', end: '2026' }, 'Present', 'en')).toBe('2024 – 2026');
    expect(formatSpan({ start: '2025' }, 'Present', 'en')).toBe('2025');
    expect(formatSpan({ start: '2025-12', end: 'present' }, 'Present', 'en')).toBe('Dec 2025 – Present');
    expect(formatSpan({ start: '2025-12', end: 'present' }, 'nay', 'vi')).toBe('12/2025 – nay');
    expect(formatSpan({ start: '2023', end: '2025-11' }, 'nay', 'vi')).toBe('2023 – 11/2025');
  });

  it('validates period points', () => {
    for (const ok of ['2021', '2025-11', 'present']) expect(isPeriodPoint(ok), ok).toBe(true);
    for (const bad of ['21', '2025-13', 'Nov 2025', 'now']) expect(isPeriodPoint(bad), bad).toBe(false);
  });
});
