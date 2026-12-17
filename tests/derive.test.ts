import { describe, expect, it } from 'vitest';
import { cv } from '../src/data/cv';
import {
  computeStats,
  fill,
  formatDuration,
  formatPeriod,
  monthsInclusive,
  parseYm,
  roleMonths,
  shortLabel,
  stackMatches,
  yearsSince,
} from '../src/data/derive';

const LABELS = { year: 'yr', years: 'yrs', month: 'mo', months: 'mos' };
const NOW = new Date(2026, 11, 17); // 17 Dec 2026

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
});

describe('derived CV stats', () => {
  it('matches the PDF CV', () => {
    const stats = computeStats(cv, NOW);
    expect(stats).toMatchObject({
      since: '2020-10',
      years: 6,
      yearsPlus: true,
      projects: 12,
      technologies: 31,
      honors: 4,
      roles: 2,
      skillGroups: 5,
    });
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
