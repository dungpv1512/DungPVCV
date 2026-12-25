/**
 * Values computed from the CV data (never stored in cv.ts).
 * Pure functions: used at build time by the renderers and in the browser by src/ui/liveDates.ts.
 * Spec: openspec/specs/cv-content → "Derived values are computed from the data".
 */
import type { Cv, Experience, Lang, PeriodPoint, Span, YearMonth } from './types';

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

/** English "Apr 2024", Vietnamese "04/2024". */
export function formatYm(ym: Ym, lang: Lang = 'en'): string {
  return lang === 'vi' ? `${String(ym.month).padStart(2, '0')}/${ym.year}` : `${MONTHS[ym.month - 1]} ${ym.year}`;
}

export function formatPeriod(
  start: YearMonth,
  end: YearMonth | undefined,
  presentLabel: string,
  lang: Lang = 'en',
): string {
  return `${formatYm(parseYm(start), lang)} – ${end ? formatYm(parseYm(end), lang) : presentLabel}`;
}

const POINT_PATTERN = /^\d{4}(-(0[1-9]|1[0-2]))?$|^present$/;

/** `"2021"`, `"2025-11"` or `"present"`. */
export function isPeriodPoint(value: string): boolean {
  return POINT_PATTERN.test(value);
}

export function formatPoint(point: PeriodPoint, presentLabel: string, lang: Lang = 'en'): string {
  if (point === 'present') return presentLabel;
  if (/^\d{4}$/.test(point)) return point;
  return formatYm(parseYm(point), lang);
}

/** `{ start: '2023', end: '2025-11' }` → "2023 – Nov 2025" (en) / "2023 – 11/2025" (vi). */
export function formatSpan(span: Span, presentLabel: string, lang: Lang = 'en'): string {
  const start = formatPoint(span.start, presentLabel, lang);
  return span.end ? `${start} – ${formatPoint(span.end, presentLabel, lang)}` : start;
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

/**
 * Whole years from `start` to `end` (or to `now` when there is no end month), plus whether there
 * are extra months ("6+").
 */
export function yearsSince(start: YearMonth, now: Date, end?: YearMonth): { years: number; plus: boolean } {
  const months = monthsInclusive(parseYm(start), end ? parseYm(end) : ymOf(now));
  return { years: Math.floor(months / 12), plus: months % 12 > 0 };
}

export function earliestStart(experience: readonly Experience[]): YearMonth {
  if (experience.length === 0) throw new Error('At least one experience entry is required');
  return experience.reduce((min, e) => (monthIndex(parseYm(e.start)) < monthIndex(parseYm(min)) ? e.start : min), experience[0].start);
}

/**
 * Where years of experience stop: `undefined` while a role is ongoing (count to today), otherwise
 * the latest end month, so the total does not keep growing after the last job.
 */
export function latestEnd(experience: readonly Experience[]): YearMonth | undefined {
  let last: YearMonth | undefined;
  for (const e of experience) {
    if (!e.end) return undefined;
    if (!last || monthIndex(parseYm(e.end)) > monthIndex(parseYm(last))) last = e.end;
  }
  return last;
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
  /** Last month counted (no ongoing role); `undefined` = up to the current month. */
  until?: YearMonth;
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
  const until = latestEnd(cv.experience);
  const { years, plus } = yearsSince(since, now, until);
  return {
    since,
    until,
    years,
    yearsPlus: plus,
    projects: countProjects(cv),
    technologies: countTechnologies(cv),
    honors: cv.honors.length,
    roles: cv.experience.length,
    skillGroups: cv.skills.length,
  };
}
