## 1. Project setup

- [x] 1.1 Create `package.json` (scripts dev/build/preview/test; deps three + @fontsource-variable/*; dev deps vite@6, typescript@5, @types/three, vitest@3), `tsconfig.json`, `.gitignore`
- [x] 1.2 Create `index.html` shell with head/body placeholders and the inline motion/booting flag script
- [x] 1.3 Add `public/` assets: copy of the PDF CV and an SVG favicon
- [x] 1.4 Create `vite.config.ts` with `base: './'` and the `cv-prerender` plugin that injects `renderHead(cv)` and `renderPage(cv)`

## 2. Content model

- [x] 2.1 Define the `Cv` types in `src/data/types.ts`
- [x] 2.2 Transcribe the full PDF into `src/data/cv.ts` (identity, summary, skills, experience, projects, other projects, education, honors, languages, section copy, hero phrases, highlight terms, project filters, code-card stack)
- [x] 2.3 Implement `src/data/derive.ts` (month parsing, inclusive months, duration and period formatting, years of experience, current role, counts)

## 3. Rendering (pure HTML string functions)

- [x] 3.1 HTML helpers in `src/render/html.ts`: escaping, attribute escaping, highlight terms (longest match first), class helpers
- [x] 3.2 Inline SVG icon set in `src/render/icons.ts`
- [x] 3.3 C# highlighter and `Engineer.cs` generator in `src/render/code.ts`
- [x] 3.4 Section renderers: header/nav, hero, about, skills, experience, projects, honors, contact, footer, boot overlay
- [x] 3.5 `renderHead(cv)`: title, description, Open Graph/Twitter, theme-color, conditional canonical/og:url/og:image, escaped JSON-LD Person
- [x] 3.6 `renderPage(cv)` assembling the page in section order with scene side data attributes from `src/scene/sections.ts`

## 4. Styles

- [x] 4.1 Design tokens (`tokens.css`) and base styles (reset, typography, focus, skip link, sr-only, background layers)
- [x] 4.2 Layout and components: header/nav/mobile menu, buttons, chips, badges, glass cards, section intros, HUD, boot overlay
- [x] 4.3 Section styles: hero, about (stats, code card), skills (groups, sphere), experience timeline, projects (featured, filter), honors, contact, footer
- [x] 4.4 Responsive rules (360px → 2560px) and reduced-motion / no-js / no-webgl rules

## 5. Particle scene

- [x] 5.1 Seeded random + geometric shape generators (core, blocks, helix, galaxy, star) and canvas glyph sampler ("C#", "@") in `src/scene/shapes.ts`
- [x] 5.2 Per-section scene config in `src/scene/sections.ts` (shape, side, palette, intensity, spin, tilt)
- [x] 5.3 GLSL shaders for particles and stars in `src/scene/shaders.ts` (multi-shape blend, spin/tilt, scatter noise, pointer repel, ripple, soft additive sprite)
- [x] 5.4 Scroll driver (cached offsets, continuous morph, reading-depth dim) in `src/scene/scrollDriver.ts`
- [x] 5.5 `ParticleScene` class: renderer, camera, star field, damping loop, layout-aware placement, pointer tilt/repel, click ripple, resize, visibility, context loss
- [x] 5.6 Quality tiers and FPS-based step-down in `src/scene/quality.ts`; lazy-load the scene chunk from `main.ts` with WebGL fallback

## 6. Interactive effects

- [x] 6.1 Boot overlay controller (scene-ready race, min/max time, skip, session flag)
- [x] 6.2 Navigation: header state, active section, scroll progress, mobile menu (aria-expanded, Escape), HUD section counter
- [x] 6.3 Scroll reveals and timeline progress fill
- [x] 6.4 Hero letter reveal trigger, typewriter tagline (pauses off-screen), kicker decode
- [x] 6.5 Stat counters and `Engineer.cs` typing trigger
- [x] 6.6 DOM skill sphere (auto-rotate, drag inertia, group highlight, off-screen pause)
- [x] 6.7 Project filter with counts, `aria-pressed` and live-region announcement
- [x] 6.8 Card tilt + spotlight (fine pointer only), copy-email button, live date refresh
- [x] 6.9 Motion toggle in the header (persisted override of the system preference, runtime switch of scene and effects) and the hero notice when the system reduces motion

## 7. Tests

- [x] 7.1 Unit tests: derive (dates, durations, years), html (escape, highlight), render (sections, projects, single h1, JSON-LD), data integrity, shapes

## 8. Docs and AI-assistant guidance

- [x] 8.1 `README.md` (run, edit content, deploy, OpenSpec workflow)
- [x] 8.2 `AGENTS.md`, `CLAUDE.md` and `.kiro/steering/project.md` pointing assistants to the specs, conventions and commands
- [x] 8.3 GitHub Pages workflow `.github/workflows/deploy.yml`

## 9. Verification

- [x] 9.1 `npm test` passes
- [x] 9.2 `npm run build` passes (type-check + build) and `dist/` works from a sub-path
- [x] 9.3 Visual check at desktop (1440px) and mobile (390px) widths, including console free of errors
- [x] 9.4 `openspec validate add-3d-cv-portfolio --strict` passes
