## Why

Most visitors of vandung.cv are Vietnamese recruiters and engineers, but the site is English-only. The owner now has a Vietnamese CV (`Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf`) and wants Vietnamese as the default language, with English one click away, and the downloadable CV must match the language being read.

## What Changes

- Publish two complete pre-rendered pages: Vietnamese at `/` (default) and English at `/en/`, each with its own `lang`, title, description, Open Graph locale, JSON-LD, canonical URL and `hreflang` alternates.
- Add a VI | EN switcher to the header of both pages; with JavaScript it keeps the visitor on the section in view (e.g. `/en/#projects`).
- Every "Download CV" control downloads the CV in the page language: `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf` on the Vietnamese page, `Pham_Van_Dung_CSharp_DotNet_CV.pdf` on the English page. Both PDFs are synced into `public/` by the existing script.
- Rework `src/data/cv.ts` into a bilingual source: translatable text as typed `{ vi, en }` pairs (a missing translation fails the type-check) and language-neutral data (dates, stacks, links, contact) defined once. Vietnamese text comes from the Vietnamese PDF CV; site-only copy (section titles, UI labels) is translated.
- Format dates and durations per language: Vietnamese `04/2024 – nay`, `2 năm 9 tháng`; English `Apr 2024 – Present`, `2 yrs 9 mos`. Project periods become structured data instead of free text.
- **BREAKING (content model):** `src/data/cv.ts` exports a bilingual source; renderers receive a language-resolved `Cv`.
- Add the owner's LinkedIn profile (`https://www.linkedin.com/in/dungpv1512`): listed in the hero, as a card in the Contact section and in JSON-LD `sameAs` (requested during this change).

## Capabilities

### New Capabilities
- `i18n`: bilingual pages (Vietnamese default, English), language switcher, typed translations, localized formatting, language-specific metadata.

### Modified Capabilities
- `cv-content`: "Content parity with the PDF CV" covers both PDFs (one per language); "Downloadable PDF CV" serves the CV of the page language.
- `portfolio-page`: "Hero section" scenario no longer hard-codes the English role text; "Contact section" adds one card per profile link (LinkedIn).
- `interactive-effects`: "Project filter" scenario no longer hard-codes the English announcement.

## Non-goals

- No automatic language detection or redirect based on the browser language or a stored preference; the URL decides the language.
- No third language, no translation service, no CMS.
- No change to the 3D scene, layout or effects beyond the header switcher.

## Impact

- `src/data/types.ts`, `src/data/cv.ts`, new `src/data/i18n.ts`, `src/data/derive.ts`.
- `src/render/*` (render options: language and path to the site root; header switcher; head metadata), new `src/render/document.ts`.
- `vite.config.ts` (two HTML entries), `index.html`, new `en/index.html` (identical shell).
- `src/ui/nav.ts` (switcher keeps the section), `src/styles/layout.css`.
- Tests, `README.md`, `AGENTS.md`, `openspec/config.yaml`; `public/og-image.png` (Vietnamese) and new `public/og-image-en.png`.
