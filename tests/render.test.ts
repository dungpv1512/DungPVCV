/**
 * Rendering of the English page (`/en/`). Language-specific checks for both pages live in i18n.test.ts.
 */
import { describe, expect, it } from 'vitest';
import { cv as source } from '../src/data/cv';
import { computeStats } from '../src/data/derive';
import { resolveCv } from '../src/data/i18n';
import type { Cv } from '../src/data/types';
import { renderHead, renderPage } from '../src/render';
import { engineerCode } from '../src/render/code';
import { esc, highlight } from '../src/render/html';
import { groupHonors } from '../src/render/sections/honors';
import { SECTION_IDS } from '../src/scene/sections';

const NOW = new Date(2026, 11, 17);
const cv = resolveCv(source, 'en');
const page = renderPage(cv, NOW, 'en');
const head = renderHead(cv, 'en');

describe('renderPage', () => {
  it('renders every section in order', () => {
    const ids = [...page.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
    expect(ids).toEqual(SECTION_IDS);
  });

  it('has exactly one h1 and a skip link to main', () => {
    expect(page.match(/<h1\b/g)).toHaveLength(1);
    expect(page).toContain('<a class="skip-link" href="#main">');
    expect(page).toContain('<main id="main" tabindex="-1">');
  });

  it('contains every selected project, other project and experience bullet', () => {
    for (const p of cv.projects) expect(page).toContain(`>${esc(p.name)}</h3>`);
    for (const o of cv.otherProjects) expect(page).toContain(esc(o.name));
    for (const job of cv.experience) {
      for (const bullet of job.bullets) expect(page).toContain(highlight(bullet, cv.highlightTerms));
    }
  });

  it('lists every skill exactly once in the skill groups', () => {
    const skills = /<section id="skills"[\s\S]*?<\/section>/.exec(page)?.[0] ?? '';
    for (const group of cv.skills) {
      for (const item of group.items) {
        const chip = `">${esc(item)}</li>`;
        expect(skills.split(chip).length - 1, item).toBe(1);
      }
    }
  });

  it('offers contact links and the English PDF from the site root', () => {
    expect(page).toContain(`href="mailto:${cv.person.email}"`);
    expect(page).toContain('href="tel:+84332051495"');
    expect(page.split(`href="../${cv.cvFile.href}" download`).length - 1).toBeGreaterThanOrEqual(3);
  });

  it('opens external project links safely in a new tab', () => {
    const links = [...page.matchAll(/<a class="project-card__link"[^>]*>/g)].map((m) => m[0]);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toContain('target="_blank"');
      expect(link).toContain('rel="noopener noreferrer"');
    }
  });

  it('marks the current role and computes durations', () => {
    expect(page).toContain('badge--live');
    expect(page).toContain('Apr 2024 – Present');
    expect(page).toContain('2 yrs 9 mos');
    expect(page).toContain('data-from="2024-04"');
  });

  it('never leaks undefined/null and ships parseable runtime data', () => {
    expect(page).not.toMatch(/undefined|>null<|\[object Object\]/);
    const json = /<script type="application\/json" id="cv-runtime">(.*?)<\/script>/.exec(page)?.[1];
    expect(json).toBeDefined();
    const data = JSON.parse(json!);
    expect(data.phrases).toEqual(cv.hero.phrases);
  });
});

describe('renderHead', () => {
  it('builds the title and description from the data', () => {
    expect(head).toContain('<title>Pham Van Dung — C# / .NET Developer</title>');
    expect(head).toMatch(/<meta name="description" content="[^"]{40,170}" \/>/);
  });

  it('embeds valid, script-safe Person JSON-LD', () => {
    const json = /<script type="application\/ld\+json">(.*?)<\/script>/.exec(head)?.[1] ?? '';
    expect(json).not.toContain('<');
    const data = JSON.parse(json);
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe(cv.person.name);
    expect(data.worksFor.name).toBe('iDAS');
    expect(data.url).toBe('https://vandung.cv/en/');
    expect(data.sameAs).toContain('https://www.linkedin.com/in/dungpv1512');
  });

  it('emits canonical/og:url/og:image only when site.url is set', () => {
    const withoutUrl = renderHead({ ...cv, site: { ...cv.site, url: '' } } satisfies Cv, 'en');
    expect(withoutUrl).not.toContain('rel="canonical"');
    expect(withoutUrl).not.toContain('og:image');
    expect(withoutUrl).not.toContain('hreflang');
    const withUrl = renderHead({ ...cv, site: { ...cv.site, url: 'https://example.dev/cv/' } } satisfies Cv, 'en');
    expect(withUrl).toContain('<link rel="canonical" href="https://example.dev/cv/en/" />');
    expect(withUrl).toContain('<meta property="og:image" content="https://example.dev/cv/og-image-en.png" />');
  });

  it('uses the configured public URL for canonical and social previews', () => {
    expect(head).toContain('<link rel="canonical" href="https://vandung.cv/en/" />');
    expect(head).toContain('<meta property="og:image" content="https://vandung.cv/og-image-en.png" />');
  });
});

describe('Engineer.cs and honors', () => {
  it('generates the code card from the data', () => {
    const text = engineerCode(cv, computeStats(cv, NOW))
      .map((l) => l.text)
      .join('\n');
    expect(text).toContain('"Pham Van Dung"');
    expect(text).toContain('Company');
    expect(text).toContain('"iDAS"');
    expect(text).toMatch(/Years\s+\{ get; \} = 6;/);
    // Stack rows stay balanced (7 items → 4 + 3) and keep every item.
    expect(text).toContain('"C#", ".NET", "SQL Server", "Redis",');
    expect(text).toContain('"Angular", "React", "Docker",');
  });

  it('groups repeated honors into one card', () => {
    const groups = groupHonors(cv.honors);
    expect(groups.find((g) => g.title === 'Best Employee of the Year')?.years).toEqual(['2021', '2022']);
    expect(groups).toHaveLength(3);
  });
});
