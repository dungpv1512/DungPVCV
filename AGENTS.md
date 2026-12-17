# AGENTS.md — guide for AI coding assistants (Claude Code, Kiro, …)

Personal 3D CV portfolio of **Pham Van Dung** (C# / .NET Developer), built from the CV PDFs
`Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf` (Vietnamese) and `Pham_Van_Dung_CSharp_DotNet_CV.pdf` (English).
Static single page in two languages: **Vietnamese (default) at `/`, English at `/en/`**.
Vite 6 + TypeScript (no framework) + Three.js.

## Source of truth

- **Behaviour / requirements:** `openspec/specs/<capability>/spec.md`. Read the relevant spec before changing code.
  Capabilities: `cv-content`, `i18n`, `portfolio-page`, `particle-scene`, `interactive-effects`, `accessibility-seo`, `static-build`.
- **Content:** `src/data/cv.ts` (typed by `src/data/types.ts`) holds both languages: translatable text is a
  `{ vi, en }` pair, language-neutral data is written once. Never hard-code CV text in render or UI code.
- **Project context for OpenSpec artifacts:** `openspec/config.yaml`.

## Commands

```bash
npm run dev       # dev server (cv.ts / src/render/* edits restart it automatically)
npm test          # Vitest unit tests — run after every change
npm run build     # tsc --noEmit + vite build → dist/
npm run preview   # serve dist/
openspec list --specs            # list capabilities
openspec validate --all --strict # validate specs and changes
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/cv.ts` | All content, section copy, UI labels, in `{ vi, en }` pairs (`CvSource`) |
| `src/data/i18n.ts` | Languages, default language, page paths (`/`, `en/`), `resolveCv(source, lang)` → `Cv` |
| `src/data/derive.ts` | Computed values (years, durations, counts) and locale-aware date formatting — pure |
| `src/render/*` | Pure `(cv) => HTML string` renderers, run at build time by the plugin in `vite.config.ts` |
| `src/render/document.ts` | Shell + language → final HTML (`<html lang>`, head, body) |
| `index.html`, `en/index.html` | Page shells for `/` and `/en/`; identical, the language comes from the path |
| `src/scene/sections.ts` | Page section order + 3D shape/side/palette per section |
| `src/scene/shapes.ts` | Particle shape generators (same point count for all shapes) |
| `src/scene/shaders.ts`, `ParticleScene.ts`, `scrollDriver.ts`, `quality.ts` | Three.js scene, scroll mapping, adaptive quality |
| `src/ui/*` | Progressive enhancements attached to the pre-rendered DOM |
| `src/styles/*` | Plain CSS; tokens in `tokens.css`; motion/no-js/no-webgl rules in `effects.css` |
| `tests/*` | Unit tests (pure logic + rendered HTML + data integrity) |

## Rules

1. **Spec-driven changes.** Any change to behaviour, layout, the 3D scene or tooling goes through OpenSpec:
   `/opsx:propose <idea>` → `/opsx:apply` → `/opsx:archive` (skills in `.claude/skills/`, `.kiro/skills/`).
   Pure content edits in `src/data/cv.ts` that do not change behaviour need no change proposal.
2. **Progressive enhancement.** The page must stay fully readable without JavaScript and without WebGL.
   UI code only enhances markup produced by `src/render/*`.
3. **Motion.** Every animation respects the motion mode: CSS uses `html.motion` / `html.reduced-motion`;
   JS calls `isMotion()` from `src/ui/motion.ts` (the header toggle can switch it at runtime).
   Motion is ON by default for everyone (owner decision, see the `default-motion-on` change); the OS
   `prefers-reduced-motion` setting only applies to no-JS pages.
4. **Two languages.** Every user-visible string exists in Vietnamese and English (a `{ vi, en }` pair in `cv.ts`; the
   types reject a missing side). Vietnamese is the default. Keep `index.html` and `en/index.html` identical
   (`tests/i18n.test.ts`), and point CV links at the page-language PDF via `cv.cvFile.href` and `fromRoot()`.
5. **Styles are linked, never imported.** `index.html` links `src/styles/main.css` with `<link rel="stylesheet">`
   (fonts are `@import`ed inside it). Never `import '….css'` (or a font package) from TypeScript: the dev server would
   inject it from JavaScript and the pre-rendered page would flash unstyled (`accessibility-seo` → "Styled first paint";
   guarded by `tests/first-paint.test.ts`).
6. **Dependencies.** `three` is the only runtime dependency (plus self-hosted fonts). Justify any new one in the proposal.
7. **Node.** Vite is pinned to 6.x because the owner's Node is 20.11 (Vite 7+ needs ≥ 20.19). Upgrading is its own change.
8. **Keep tests green.** Add or update tests in `tests/` for new pure logic; `npm test` and `npm run build` must pass.

## Verification checklist

- `npm test` and `npm run build` pass.
- `npm run dev`, then check `/` (Vietnamese) and `/en/` (English) at 1440px and 390px widths; console free of errors.
- Append `?noboot` to the URL to skip the boot overlay while testing.
- To test the static mode, switch the header **Motion** toggle off (stored as `cv:motion` in localStorage).
