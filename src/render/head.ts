/**
 * <head> metadata and JSON-LD generated from the CV data.
 * Spec: openspec/specs/accessibility-seo → "Head metadata", "Structured data".
 */
import { currentRole } from '../data/derive';
import type { Cv } from '../data/types';
import { esc } from './html';

export function pageTitle(cv: Cv): string {
  return `${cv.person.name} — ${cv.person.role}`;
}

/** First sentence(s) of the summary, cut to ~160 characters on a word boundary. */
export function metaDescription(cv: Cv, max = 160): string {
  const text = `${cv.person.role} · ${cv.person.focus}. ${cv.summary}`;
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '')}…`;
}

export function personJsonLd(cv: Cv): Record<string, unknown> {
  const role = currentRole(cv.experience);
  const school = cv.education[0];
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: cv.person.name,
    jobTitle: cv.person.role,
    description: cv.summary,
    email: `mailto:${cv.person.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: cv.person.location.city,
      addressCountry: cv.person.location.countryCode,
    },
    knowsAbout: cv.skills.filter((g) => g.countAsTech !== false).flatMap((g) => g.items),
    knowsLanguage: cv.languages.map((l) => l.code),
    award: cv.honors.map((h) => `${h.title} (${h.year})`),
  };
  if (cv.person.phone) data.telephone = cv.person.phone.replace(/\s+/g, '');
  if (role) data.worksFor = { '@type': 'Organization', name: role.company };
  if (school) data.alumniOf = { '@type': 'EducationalOrganization', name: school.school };
  if (cv.site.url) data.url = cv.site.url;
  if (cv.person.links.length) data.sameAs = cv.person.links.map((l) => l.href);
  return data;
}

/** Serialises JSON for an inline <script>; "<" is escaped so it can never close the element. */
export function inlineJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function renderHead(cv: Cv): string {
  const title = pageTitle(cv);
  const description = metaDescription(cv);
  const url = cv.site.url.trim();
  const absolute = (path: string) => new URL(path, url).toString();
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta name="author" content="${esc(cv.person.name)}" />`,
    `<meta name="theme-color" content="${esc(cv.site.themeColor)}" />`,
    `<meta name="color-scheme" content="dark" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:locale" content="${esc(cv.site.locale)}" />`,
    `<meta name="twitter:card" content="${url ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  ];
  if (url) {
    tags.push(
      `<link rel="canonical" href="${esc(url)}" />`,
      `<meta property="og:url" content="${esc(url)}" />`,
      `<meta property="og:image" content="${esc(absolute(cv.site.ogImage))}" />`,
      `<meta name="twitter:image" content="${esc(absolute(cv.site.ogImage))}" />`,
    );
  }
  tags.push(`<script type="application/ld+json">${inlineJson(personJsonLd(cv))}</script>`);
  return tags.join('\n    ');
}
