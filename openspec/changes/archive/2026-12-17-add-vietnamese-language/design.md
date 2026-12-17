## Context

The page is pre-rendered at build time: `vite.config.ts` injects `renderHead(cv)` / `renderPage(cv)` into `index.html`, and `src/ui/*` only enhances the markup. All content lives in `src/data/cv.ts` as one English `Cv` object. The owner added a Vietnamese CV PDF and wants Vietnamese as the default with English available, plus a CV download that follows the language. The site is served from GitHub Pages at `https://vandung.cv/` with relative asset URLs (`base: './'`).

## Goals / Non-Goals

**Goals:**
- Two fully pre-rendered, indexable pages (vi at `/`, en at `/en/`) that work without JavaScript.
- One bilingual content module where a missing translation is a compile error and neutral data is written once.
- Renderers stay language-agnostic: they keep consuming a plain `Cv`.

**Non-Goals:**
- Runtime (client-side) language switching, language auto-detection or redirects.
- Any change to the 3D scene or effects. Layout changes are limited to the header switcher, the LinkedIn contact card and the fixes the longer Vietnamese text needs (D7).

## Decisions

### D1 — One static page per language (multi-page build)
`index.html` (vi) and `en/index.html` (en) are identical shells (a test keeps them identical); the pre-render step picks the language from the HTML path (`/en/…` → `en`). `vite.config.ts` declares both as Rollup inputs; with `base: './'` Vite emits `../assets/…` for the nested page, and GitHub Pages serves `/en/` from `en/index.html`.
*Alternatives:* client-side swapping of texts (needs every text node keyed, re-initialising all effects, no SEO for English); shipping both languages in one DOM (duplicate ids, double weight).

### D2 — Generic content model `CvOf<T>`
`types.ts` defines every interface over a text type `T`: translatable fields use `T`, neutral fields use `string`/numbers. `Cv = CvOf<string>` is what renderers consume; `CvSource = CvOf<L>` with `L = { vi: string; en: string }` is what `cv.ts` exports, so the type-checker demands both languages wherever text is translatable. Lists whose items differ per language (highlight terms) use `{ vi: string[]; en: string[] }`. `resolveCv(source, lang)` in `src/data/i18n.ts` walks the object and replaces every `{ vi, en }` node with its language value.
*Alternatives:* two separate `Cv` objects (neutral data duplicated, easy to drift); a key/value dictionary per language (loses structure and types).

### D3 — Render options: language and path to the site root
Renderers get `{ lang, root }` where `root` is `''` for `/` and `'../'` for `/en/`. It prefixes the language-specific CV link, and builds the switcher links (`./` and `en/` from the root page; `../` and `./` from `/en/`). `src/render/document.ts` turns a shell plus a language into the final HTML (sets `<html lang>`, injects head and body) and is used by the Vite plugin and by tests.

### D4 — Structured periods and locale formatting
Project and education periods become `{ start, end? }` where each point is `YYYY`, `YYYY-MM` or `present`; `formatSpan` renders them per language (vi `MM/YYYY`, "nay"; en `Mon YYYY`, "Present"), the same way as experience periods. Durations keep using the per-language unit labels from the data.

### D5 — Switcher keeps the reader's place
The switcher is two plain links (works without JavaScript). `src/ui/nav.ts`, which already tracks the active section, rewrites both hrefs to end with `#<active-section>` (no hash for the hero), so modifier-clicks and "open in new tab" keep working. Below 480px only the other language's link is shown, to keep the header within 360px.

### D6 — Highlighting and diacritics
Term highlighting switches to Unicode word boundaries (`\p{L}\p{N}`) so Vietnamese terms do not match inside words. Hero name letters are NFC-normalised before being split, and accented capitals keep their gradient through a small vertical padding on each letter. In the display font a dot below (Ạ) reaches 0.215em under the baseline and a tilde or breve (Ũ, Ă) 0.893em above it, so the Vietnamese hero name uses `line-height: 1.16` (English keeps 0.9): the marks of the two lines no longer share a band.

### D7 — Longer Vietnamese labels
Vietnamese labels are longer than English ones ("Kinh nghiệm", "Hiệu ứng", "Sao chép"). The desktop header row (≥ 1100px) gets slightly tighter spacing and its items never wrap: the Vietnamese row keeps ≥ 19px free at 1100px and 48px from 1280px up (container width). The email card lets the copy button move under the address when both do not fit on one row, instead of breaking the address. A width sweep from 320px to 2560px checks both pages for overflow, overlap and wrapping.

### Performance and fallbacks
Both pages share the same CSS, JS and three.js chunk, so switching language only downloads the other HTML (~60 kB). No-JS and no-WebGL behaviour is unchanged on both pages; reduced-motion handling is unchanged.

## Risks / Trade-offs

- [Translations drift from the PDFs] → `{ vi, en }` pairs sit side by side in `cv.ts`, the content-parity requirement names both PDFs, and tests check both pages render every project and bullet.
- [Switching language reloads the page] → acceptable: shared assets are cached, the boot overlay does not replay within the session and the section is preserved.
- [Search engines treat the pages as duplicates] → `hreflang` alternates plus a canonical per page.
- [Longer Vietnamese labels overflow fixed-width UI] → header and contact fixes in D7, verified by the width sweep on both pages.

## Migration Plan

Deploy as usual. Existing links to `https://vandung.cv/` now open the Vietnamese page; the English page moves to `/en/`.

## Open Questions

None.
