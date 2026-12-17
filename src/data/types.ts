/**
 * Content model of the CV, generic over the text type `T`:
 * - `Cv` (= `CvOf<string>`) is what the renderers consume: one language, plain strings.
 * - `CvSource` (= `CvOf<L>`) is what `src/data/cv.ts` exports: every translatable text is a
 *   `{ vi, en }` pair, so a missing translation fails the type-check.
 * Language-neutral data (dates, technology names, links, contact details, numbers) are plain values.
 * Spec: openspec/specs/cv-content, openspec/specs/i18n.
 */

export type Lang = 'vi' | 'en';

/** A text written in both languages. */
export interface L {
  vi: string;
  en: string;
}

/** A list whose items differ per language (e.g. highlight terms). */
export type TextList<T> = T extends string ? string[] : { vi: string[]; en: string[] };

/** Month in `YYYY-MM` format, e.g. `"2024-04"` (checked by tests/data.test.ts). */
export type YearMonth = string;

/** A period boundary: a year (`"2021"`), a month (`"2025-11"`) or `"present"`. */
export type PeriodPoint = string;

/** A displayed period, formatted per language: `{ start: '2023', end: '2025-11' }` → "2023 – Nov 2025". */
export interface Span {
  start: PeriodPoint;
  /** Omit for a single year or month. */
  end?: PeriodPoint;
}

/** Sections after the hero, in page order (see src/scene/sections.ts). */
export type ContentSectionId = 'about' | 'skills' | 'experience' | 'projects' | 'honors' | 'contact';

export interface Link {
  label: string;
  href: string;
}

export interface SectionCopy<T = string> {
  /** Short label for the navigation and the HUD. */
  nav: T;
  /** Small mono label above the title; the section number is added automatically. */
  kicker: T;
  /** Section title. Wrap words in *asterisks* to render them with the gradient accent. */
  title: T;
  lead: T;
}

export interface SkillGroup<T = string> {
  /** Stable id used for colours and for highlighting on the skill sphere. */
  id: string;
  title: T;
  /** CSS colour for this group's chips and sphere tags. */
  color: string;
  /** Technology names are written once; items that need translating use `{ vi, en }`. */
  items: Array<string | T>;
  /** Show this group's items on the 3D skill sphere (default: true). */
  inSphere?: boolean;
  /** Count this group's items in the "Technologies & tools" stat (default: true). */
  countAsTech?: boolean;
}

export interface Experience<T = string> {
  company: string;
  role: T;
  start: YearMonth;
  /** Omit for the current role: it is shown as "Present" / "nay" and marked "Current". */
  end?: YearMonth;
  bullets: T[];
}

export interface Project<T = string> {
  name: string;
  subtitle: T;
  period: Span;
  stack: string[];
  teamSize?: number;
  purpose: T;
  contribution: T;
  client?: string;
  /** Small badges such as "Side project" or "Remote". */
  tags?: T[];
  link?: Link;
  /** Featured projects get a wide card. */
  featured?: boolean;
}

export interface OtherProject<T = string> {
  name: T;
  description: T;
}

export interface Education<T = string> {
  school: T;
  field: T;
  period: Span;
  distinction?: T;
  project?: {
    name: string;
    year: string;
    description: T;
    stack: string[];
  };
}

export interface Honor<T = string> {
  title: T;
  year: string;
  /** Optional context shown under the title, e.g. the school. */
  context?: T;
}

export interface Language<T = string> {
  name: T;
  /** BCP 47 code used in structured data, e.g. "vi". */
  code: string;
  level: T;
}

export interface UiLabels<T = string> {
  skipToContent: T;
  backToTopBrand: T;
  sectionsNav: T;
  /** aria-label of the VI | EN switcher. */
  language: T;
  /** HUD label while the hero is in view. */
  heroNav: T;
  techStack: T;
  /** Visible label of the header toggle that turns animations on/off. */
  motion: T;
  motionTurnOff: T;
  motionTurnOn: T;
  downloadCv: T;
  viewProjects: T;
  getInTouch: T;
  openMenu: T;
  closeMenu: T;
  current: T;
  /** End of an ongoing period: "Present" / "nay". */
  present: T;
  scroll: T;
  featured: T;
  purpose: T;
  contribution: T;
  client: T;
  /** `{n}` is replaced by the team size. */
  teamSize: T;
  allFilter: T;
  filterLabel: T;
  projectShownOne: T;
  /** `{n}` is replaced by the number of shown projects. */
  projectsShownMany: T;
  otherProjects: T;
  education: T;
  honors: T;
  languages: T;
  academicProject: T;
  email: T;
  phone: T;
  location: T;
  resume: T;
  copyEmail: T;
  copy: T;
  copied: T;
  backToTop: T;
  builtWith: T;
  sphereHint: T;
  codeCaption: T;
  stats: { years: T; projects: T; technologies: T; honors: T };
  duration: { year: T; years: T; month: T; months: T };
  boot: {
    /** `{project}` is replaced by the ASCII name without spaces + ".Portfolio". */
    command: string;
    /** Placeholders: {skillGroups} {technologies} {roles} {projects} {honors}. */
    lines: T[];
    skip: T;
  };
}

export interface CvOf<T> {
  site: {
    /** Public URL of the site root, e.g. "https://vandung.cv/". Leave empty until known. */
    url: string;
    themeColor: string;
    /** Social preview image inside public/; emitted only when `url` is set (needs an absolute URL). */
    ogImage: T;
  };
  person: {
    name: T;
    /** The name without diacritics: used for identifiers and as JSON-LD alternateName. */
    asciiName: string;
    role: T;
    focus: T;
    location: { city: T; country: T; countryCode: string; coordinates?: string };
    email: string;
    /** Optional: remove to hide the phone number everywhere. */
    phone?: string;
    /** Public profiles (GitHub, LinkedIn...). Empty list hides the row. */
    links: Link[];
  };
  /** The CV PDF of the page language (file at the repository root, synced into public/). */
  cvFile: { href: T; meta: T };
  hero: { greeting: T; taglinePrefix: T; phrases: T[] };
  summary: T;
  codeCard: { fileName: string; namespace: string; stack: string[] };
  sections: Record<ContentSectionId, SectionCopy<T>>;
  skills: SkillGroup<T>[];
  experience: Experience<T>[];
  projects: Project<T>[];
  otherProjects: OtherProject<T>[];
  /** Technology filters for the Projects section (case-insensitive match on project stacks). */
  projectFilters: string[];
  /** Terms emphasised inside experience bullets and the summary (longest match wins). */
  highlightTerms: TextList<T>;
  education: Education<T>[];
  honors: Honor<T>[];
  languages: Language<T>[];
  ui: UiLabels<T>;
}

/** One language, as consumed by the renderers. */
export type Cv = CvOf<string>;

/** Both languages, as written in src/data/cv.ts. */
export type CvSource = CvOf<L>;
