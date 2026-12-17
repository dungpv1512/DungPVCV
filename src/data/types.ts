/**
 * Content model of the CV. `src/data/cv.ts` must satisfy `Cv`.
 * Spec: openspec/specs/cv-content.
 */

/** Month in `YYYY-MM` format, e.g. `"2024-04"` (checked by tests/data.test.ts). */
export type YearMonth = string;

/** Sections after the hero, in page order (see src/scene/sections.ts). */
export type ContentSectionId = 'about' | 'skills' | 'experience' | 'projects' | 'honors' | 'contact';

export interface Link {
  label: string;
  href: string;
}

export interface SectionCopy {
  /** Short label for the navigation and the HUD. */
  nav: string;
  /** Small mono label above the title; the section number is added automatically. */
  kicker: string;
  /** Section title. Wrap words in *asterisks* to render them with the gradient accent. */
  title: string;
  lead: string;
}

export interface SkillGroup {
  /** Stable id used for colours and for highlighting on the skill sphere. */
  id: string;
  title: string;
  /** CSS colour for this group's chips and sphere tags. */
  color: string;
  items: string[];
  /** Show this group's items on the 3D skill sphere (default: true). */
  inSphere?: boolean;
  /** Count this group's items in the "Technologies & tools" stat (default: true). */
  countAsTech?: boolean;
}

export interface Experience {
  company: string;
  role: string;
  start: YearMonth;
  /** Omit for the current role: it is shown as "Present" and marked "Current". */
  end?: YearMonth;
  bullets: string[];
}

export interface Project {
  name: string;
  subtitle: string;
  /** Display text exactly as on the CV, e.g. "2023 – Nov 2025". */
  period: string;
  stack: string[];
  teamSize?: number;
  purpose: string;
  contribution: string;
  client?: string;
  /** Small badges such as "Side project" or "Remote". */
  tags?: string[];
  link?: Link;
  /** Featured projects get a wide card. */
  featured?: boolean;
}

export interface OtherProject {
  name: string;
  description: string;
}

export interface Education {
  school: string;
  field: string;
  period: string;
  distinction?: string;
  project?: {
    name: string;
    year: string;
    description: string;
    stack: string[];
  };
}

export interface Honor {
  title: string;
  year: string;
  /** Optional context shown under the title, e.g. the school. */
  context?: string;
}

export interface Language {
  name: string;
  /** BCP 47 code used in structured data, e.g. "vi". */
  code: string;
  level: string;
}

export interface UiLabels {
  skipToContent: string;
  backToTopBrand: string;
  sectionsNav: string;
  /** HUD label while the hero is in view. */
  heroNav: string;
  techStack: string;
  /** Visible label of the header toggle that turns animations on/off. */
  motion: string;
  motionTurnOff: string;
  motionTurnOn: string;
  /** Hero notice when the operating system asks for reduced motion. */
  motionHint: string;
  motionEnable: string;
  downloadCv: string;
  viewProjects: string;
  getInTouch: string;
  openMenu: string;
  closeMenu: string;
  current: string;
  present: string;
  scroll: string;
  featured: string;
  purpose: string;
  contribution: string;
  client: string;
  /** `{n}` is replaced by the team size. */
  teamSize: string;
  allFilter: string;
  filterLabel: string;
  projectShownOne: string;
  /** `{n}` is replaced by the number of shown projects. */
  projectsShownMany: string;
  otherProjects: string;
  education: string;
  honors: string;
  languages: string;
  academicProject: string;
  email: string;
  phone: string;
  location: string;
  resume: string;
  copyEmail: string;
  copy: string;
  copied: string;
  backToTop: string;
  builtWith: string;
  sphereHint: string;
  codeCaption: string;
  stats: { years: string; projects: string; technologies: string; honors: string };
  duration: { year: string; years: string; month: string; months: string };
  boot: {
    /** `{project}` is replaced by the name without spaces + ".Portfolio". */
    command: string;
    /** Placeholders: {skillGroups} {technologies} {roles} {projects} {honors}. */
    lines: string[];
    skip: string;
  };
}

export interface Cv {
  site: {
    /** Public URL of the deployed site, e.g. "https://example.com/". Leave empty until known. */
    url: string;
    /** BCP 47 language of the page content. */
    locale: string;
    themeColor: string;
    /** Social preview image inside public/; emitted only when `url` is set (needs an absolute URL). */
    ogImage: string;
  };
  person: {
    name: string;
    role: string;
    focus: string;
    location: { city: string; country: string; countryCode: string; coordinates?: string };
    email: string;
    /** Optional: remove to hide the phone number everywhere. */
    phone?: string;
    /** Public profiles (GitHub, LinkedIn...). Empty list hides the row. */
    links: Link[];
  };
  cvFile: { href: string; meta: string };
  hero: { greeting: string; taglinePrefix: string; phrases: string[] };
  summary: string;
  codeCard: { fileName: string; namespace: string; stack: string[] };
  sections: Record<ContentSectionId, SectionCopy>;
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  otherProjects: OtherProject[];
  /** Technology filters for the Projects section (case-insensitive match on project stacks). */
  projectFilters: string[];
  /** Terms emphasised inside experience bullets and the summary (longest match wins). */
  highlightTerms: string[];
  education: Education[];
  honors: Honor[];
  languages: Language[];
  ui: UiLabels;
}
