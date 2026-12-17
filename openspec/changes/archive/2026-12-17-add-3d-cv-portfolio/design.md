## Context

The repository starts with only the PDF CV (2 pages, English). The goal is a striking but maintainable personal site for a C# / .NET backend & fullstack developer whose CV already mentions Three.js (Smart Museum 3D artifact viewer). The local machine runs Node.js 20.11.1, which rules out Vite 7+ (requires Node 20.19+). The owner uses Claude Code and Kiro, so the repo is set up with OpenSpec for both. Audience: recruiters (scan fast, often on mobile) and engineers (judge craft and performance).

## Goals / Non-Goals

**Goals:**
- One typed data file drives every piece of visible content, the `<head>` metadata and the JSON-LD.
- A memorable full-screen Three.js scene that tells a story while scrolling (one shape per section) without hurting readability or performance.
- Fast first paint, readable without JavaScript or WebGL, accessible, and respectful of reduced motion.
- Small, framework-free codebase with clear module boundaries and unit tests for pure logic.

**Non-Goals:**
- No CMS, backend, contact form, analytics or i18n in this change.
- No UI framework, no animation library, no post-processing pipeline.

## Decisions

### D1 — Vanilla TypeScript on Vite 6
Plain TypeScript modules plus CSS, bundled by Vite 6.4.
*Alternatives:* React + react-three-fiber (heavier, more abstractions for a one-page site); Angular (the owner's daily stack, but large for a static page); Astro (great SSG, but one more framework to learn for future edits). Vite 6 instead of 7/8 because of Node 20.11.

### D2 — Build-time pre-rendering through a tiny Vite plugin
`src/render/*` are pure `(cv) => string` functions. `vite.config.ts` imports `cv` and the renderers and injects `renderHead(cv)` / `renderPage(cv)` into `index.html` via `transformIndexHtml` (dev and build). The client never renders content; it only enhances it (`src/ui/*`).
*Why:* SEO, link previews and no-JS readers get the full CV; there is one source of truth; no hydration framework.
*Trade-off:* `cv.ts` and the renderers are config dependencies, so editing them restarts the dev server (~1 s) instead of hot-swapping a module.
*Alternative:* client-side rendering (empty HTML for crawlers) or a static-site framework (extra dependency).

### D3 — Content as a typed TypeScript module
`src/data/cv.ts` typed by `src/data/types.ts`; derived values in `src/data/derive.ts`. Dates use `YYYY-MM` strings.
*Why:* compile-time validation, comments for future editors, autocompletion. *Alternative:* JSON (no comments, no types) or Markdown front-matter (needs parsing). Date-dependent text is rendered with `data-*` attributes (`data-since`, `data-from`/`data-to`, `data-year`) and refreshed in the browser, so a stale build never shows wrong durations.

### D4 — Particle morph: all shapes as vertex attributes, blended in the shader
Seven shapes, each a `Float32Array(count × 3)` generated once (`src/scene/shapes.ts`): `position` holds shape 0 and `aShape1…aShape6` hold the others, plus `aRandom` (vec4). The vertex shader blends with weights `max(0, 1 − |uMorph − i|)`; per-shape Y-spin and X-tilt come from uniform arrays so text shapes can sway while solids rotate. Mid-transition scatter uses 3-D simplex noise scaled by `sin(π·fract(uMorph))`, behind a uniform-coherent branch so it costs nothing at rest.
*Why:* morphing is fully reversible and scroll-scrubbable, CPU cost is ~0 per frame, one draw call. 8 attributes fit the WebGL2 limit (≥16). *Alternatives:* CPU lerp (JS cost per frame, not reversible mid-flight without bookkeeping); GPGPU/FBO simulation (overkill, harder to maintain). Text shapes ("C#", "@") are sampled from an offscreen 2D canvas after the display font loads (1.5 s timeout, system-font fallback), with extra particles on glyph outlines for crisp edges.

### D5 — Glow from additive soft sprites, no bloom pass
Points use additive blending with a `0.05 / d − 0.1` radial falloff and per-particle twinkle. The canvas stays transparent so the CSS nebula/grid background shows through.
*Alternative:* `UnrealBloomPass` (several full-screen passes, breaks canvas transparency, costly on laptops and phones).

### D6 — Scroll driver with cached section offsets
`src/scene/scrollDriver.ts` caches section tops and intro bottoms (refreshed on resize, font load and `ResizeObserver`) and computes per frame: `morph = Σ smoothstep(clamp((scrollY + vh − top_b) / (0.6·vh)))` over section boundaries, plus a per-section reading-depth dim factor. The scene damps all targets with `1 − e^(−k·dt)` for inertia. Per-section side, palette, intensity and spin live in `src/scene/sections.ts`, which the page renderer also reads to place intro text on the opposite side of the shape.

### D7 — Adaptive quality
Tiers: high = 18k particles / DPR ≤ 1.75; medium = 12k / 1.5; low = 7k / 1.25 (touch, < 768px, ≤ 4 cores or ≤ 4 GB memory). An FPS monitor (1 s windows after a 2 s warm-up) steps down up to three times: DPR −0.25 (min 1), then draw range 70%, then 45%. Three.js loads as a separate dynamic-import chunk so the page is interactive before WebGL starts.

### D8 — DOM-based skill sphere and light-weight effects
The skill sphere projects ~30 tag elements with CSS transforms (crisp text, no second WebGL context, easy to hide from AT). Reveal, counters, typing, kicker decode, tilt and filter are small modules using `IntersectionObserver` and `requestAnimationFrame`; no GSAP, so `three` stays the only runtime dependency.

### D9 — Progressive enhancement and motion flags before first paint
An inline head script swaps `no-js` → `js`, adds `motion` or `reduced-motion`, and adds `booting` on the first visit of a session. CSS hides reveal targets and shows the boot overlay only under those classes, and a CSS fail-safe removes the overlay after 3.5 s even if the bundle fails.

### D9b — Motion toggle that overrides the system preference
Found during implementation: Windows "Animation effects = off" (common on corporate laptops and on the owner's machine) makes browsers report `prefers-reduced-motion: reduce`, so many recruiters would only ever see the static site. The system preference stays the default, but a header "Motion" toggle (`aria-pressed`, persisted in `localStorage` as `cv:motion`) can override it at runtime, and a small hero notice offers "Turn them on" when the reduction comes from the system. The same toggle satisfies WCAG 2.2.2 (pause auto-moving content). Modules read the live `html.motion` class instead of a value captured at start-up, and `ParticleScene.setReducedMotion()` switches the scene in place (turning motion on replays the assemble intro).
*Alternative:* ignore the system preference (fails accessibility) or require a reload (jarring).

### D10 — Self-hosted fonts and portable output
`@fontsource-variable` packages for Space Grotesk (display), Inter (body) and JetBrains Mono (code/HUD), all with Vietnamese subsets for a future VI version. `base: './'` keeps `dist/` portable; a GitHub Pages workflow is included.

### Performance impact and fallbacks (3D scene)
- Cost: one points draw call (7k–18k vertices) + one star-field draw call (~1.2k), no post-processing; three.js is lazy-loaded.
- Rendering pauses with the tab hidden (rAF); with reduced motion the scene only re-renders when scroll or size changes.
- No WebGL / context lost → scene removed, `no-webgl` class, CSS gradient background remains; content unaffected.

## Risks / Trade-offs

- [Low-end GPU or high-DPI phone struggles] → device tiers, DPR caps, FPS-driven step-down, lazy chunk.
- [Animated background hurts readability] → glass cards with blur, per-section dimming while reading, shape placed opposite the intro text, text shadows on mobile.
- [Display font not loaded when sampling glyph shapes] → `document.fonts.load` with timeout and a bold system-font fallback.
- [Personal phone/email exposed publicly] → owner decides; removing `phone` from `cv.ts` removes it everywhere (optional field).
- [Editorial copy not in the PDF (section titles, tagline phrasing, contact headline)] → marked in `cv.ts` comments for the owner to review.
- [Vite 6 pinned] → upgrading Vite requires Node ≥ 20.19; documented as a future change.

## Migration Plan

New project, no migration. Deploy: `npm ci && npm run build`, publish `dist/` to any static host, or push to GitHub `main` with Pages set to "GitHub Actions". Rollback: redeploy the previous `dist/` or revert the commit.

## Open Questions

- Public site URL / custom domain (enables canonical, `og:url` and `og:image`).
- Public profile links (GitHub, LinkedIn) to add to `links` in `cv.ts`.
- Whether to publish the phone number.
- Whether to add a Vietnamese version in a follow-up change.
