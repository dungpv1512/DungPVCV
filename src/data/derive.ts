/**
 * Values computed from the CV data (never stored in cv.ts).
 * Pure functions: used at build time by the renderers and in the browser by src/ui/liveDates.ts.
 * Spec: openspec/specs/cv-content → "Derived values are computed from the data".
 */
import type { Cv, Experience, YearMonth } from './types';

export interface Ym {
  year: number;
  /** 1–12 */
  month: number;
}

export interface DurationLabels {
  year: string;
  years: string;
  month: string;
  months: string;
}

const YM_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function isYearMonth(value: string): boolean {
  return YM_PATTERN.test(value);
}

export function parseYm(value: YearMonth): Ym {
  const match = YM_PATTERN.exec(value);
  if (!match) throw new Error(`Invalid month "${value}" (expected YYYY-MM)`);
  return { year: Number(match[1]), month: Number(match[2]) };
}

export function ymOf(date: Date): Ym {
  return { year: date.getFullYear(), month: date.getMonth() + 1 };
}

export function monthIndex(ym: Ym): number {
  return ym.year * 12 + (ym.month - 1);
}

/** Inclusive month count (Apr → Apr = 1 month), the way job durations are usually shown. */
export function monthsInclusive(from: Ym, to: Ym): number {
  return Math.max(0, monthIndex(to) - monthIndex(from) + 1);
}

export function formatYm(ym: Ym): string {
  return `${MONTHS[ym.month - 1]} ${ym.year}`;
}

export function formatPeriod(start: YearMonth, end: YearMonth | undefined, presentLabel: string): string {
  return `${formatYm(parseYm(start))} – ${end ? formatYm(parseYm(end)) : presentLabel}`;
}

export function formatDuration(months: number, labels: DurationLabels): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? labels.year : labels.years}`);
  if (rest > 0 || years === 0) parts.push(`${rest} ${rest === 1 ? labels.month : labels.months}`);
  return parts.join(' ');
}

/** Duration of a role up to `now` when it has no end month. */
export function roleMonths(role: { start: YearMonth; end?: YearMonth }, now: Date): number {
  return monthsInclusive(parseYm(role.start), role.end ? parseYm(role.end) : ymOf(now));
}

/** Whole years since `start` plus whether there are extra months ("6+"). */
export function yearsSince(start: YearMonth, now: Date): { years: number; plus: boolean } {
  const months = monthsInclusive(parseYm(start), ymOf(now));
  return { years: Math.floor(months / 12), plus: months % 12 > 0 };
}

export function earliestStart(experience: readonly Experience[]): YearMonth {
  if (experience.length === 0) throw new Error('At least one experience entry is required');
  return experience.reduce((min, e) => (monthIndex(parseYm(e.start)) < monthIndex(parseYm(min)) ? e.start : min), experience[0].start);
}

export function currentRole(experience: readonly Experience[]): Experience | undefined {
  return experience.find((e) => !e.end);
}

export function countTechnologies(cv: Cv): number {
  return cv.skills.filter((g) => g.countAsTech !== false).reduce((n, g) => n + g.items.length, 0);
}

export function countProjects(cv: Cv): number {
  return cv.projects.length + cv.otherProjects.length;
}

/** "Redis (StackExchange.Redis)" → "Redis"; used for compact labels (skill sphere). */
export function shortLabel(label: string): string {
  const i = label.indexOf(' (');
  return i > 0 ? label.slice(0, i) : label;
}

/** Replaces `{key}` placeholders; unknown keys are left untouched. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

/** Does a project stack match a filter term? Case-insensitive substring ("Angular" ↔ "Angular 20"). */
export function stackMatches(stack: readonly string[], term: string): boolean {
  const needle = term.toLowerCase();
  return stack.some((s) => s.toLowerCase().includes(needle));
}

export interface CvStats {
  since: YearMonth;
  years: number;
  yearsPlus: boolean;
  projects: number;
  technologies: number;
  honors: number;
  roles: number;
  skillGroups: number;
}

export function computeStats(cv: Cv, now: Date): CvStats {
  const since = earliestStart(cv.experience);
  const { years, plus } = yearsSince(since, now);
  return {
    since,
    years,
    yearsPlus: plus,
    projects: countProjects(cv),
    technologies: countTechnologies(cv),
    honors: cv.honors.length,
    roles: cv.experience.length,
    skillGroups: cv.skills.length,
  };
}
