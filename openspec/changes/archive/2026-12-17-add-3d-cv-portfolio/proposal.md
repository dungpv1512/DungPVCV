## Why

Pham Van Dung's CV currently exists only as a two-page PDF. A personal web app lets recruiters and engineers scan the same information in seconds, and an interactive Three.js scene shows hands-on frontend / 3D skill (the CV already lists Three.js and a 3D artifact viewer) instead of only claiming it. The content must stay easy to update as the CV evolves, so the project starts spec-driven with OpenSpec.

## What Changes

- Create a static single-page portfolio (Vite + TypeScript + Three.js) built from the CV content.
- Put **all** CV content in one typed data module (`src/data/cv.ts`), with derived values (years of experience, job durations, project count) computed instead of hard-coded.
- Render the page sections from that data: Hero, About (summary + stats + C# "profile" code card), Skills, Experience timeline, Projects (filterable), Education & Honors (with languages), Contact, plus navigation and footer.
- Add a full-screen Three.js particle scene that morphs into a different shape per section while scrolling, reacts to the pointer, adapts its quality to the device and falls back gracefully.
- Add an interaction layer: boot "dotnet run" loader, hero name decode, rotating tagline, animated counters, typed code card, draggable 3D skill sphere, project filter, tilt/spotlight cards, scroll reveals, timeline progress.
- Pre-render the page HTML, meta tags and JSON-LD at build time for SEO, link previews and no-JS readers; respect `prefers-reduced-motion` everywhere.
- Offer the original PDF CV for download.
- Provide build/test scripts, a relative-base static build deployable to any static host, and a GitHub Pages workflow.
- Configure OpenSpec (Claude Code + Kiro) and AI-assistant guide files so future updates follow propose → apply → archive.

## Capabilities

### New Capabilities
- `cv-content`: typed single source of truth for CV content, derived values, and the downloadable PDF.
- `portfolio-page`: page structure, the seven content sections, navigation, responsive layout and footer.
- `particle-scene`: Three.js particle-morph background scene: shapes per section, scroll and pointer interaction, adaptive quality, fallbacks.
- `interactive-effects`: motion and interaction layer on top of the rendered page (loader, text effects, counters, skill sphere, project filter, card effects, reveals).
- `accessibility-seo`: pre-rendered HTML, meta / Open Graph / JSON-LD, semantic and keyboard-accessible markup, reduced-motion and no-JS / no-WebGL behaviour.
- `static-build`: tooling, scripts, tests and static deployment output.

### Modified Capabilities
- None (first change in this repository; `openspec/specs/` is empty).

## Non-goals

- No backend, CMS, database or contact form. Contact goes through `mailto:` / `tel:` links.
- No UI framework (React / Angular). Plain TypeScript keeps the bundle small and the code easy to read.
- No multi-language UI yet. The site is in English like the CV; a Vietnamese version can be a later change.
- No analytics or third-party trackers, and no runtime requests to font or CDN hosts.

## Impact

- New project files: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/**`, `public/**`, `tests/**`, `.github/workflows/deploy.yml`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `.kiro/steering/project.md`.
- `src/data/cv.ts` is created (all CV content lives there).
- Dependencies: runtime `three`, `@fontsource-variable/*`; dev `vite@6`, `typescript@5`, `@types/three`, `vitest@3`.
- The PDF CV is copied to `public/` so it ships with the site.
