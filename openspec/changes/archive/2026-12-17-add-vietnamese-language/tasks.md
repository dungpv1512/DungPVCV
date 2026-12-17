## 1. Bilingual content model

- [x] 1.1 `src/data/types.ts`: generic `CvOf<T>`, `L`, `Lang`, structured periods; `Cv` and `CvSource` aliases
- [x] 1.2 `src/data/i18n.ts`: languages, default language, page paths, locale metadata and `resolveCv()`
- [x] 1.3 Rewrite `src/data/cv.ts` as a bilingual source with the Vietnamese text from `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf` and translated site copy
- [x] 1.4 `src/data/derive.ts`: locale-aware month and period formatting (`formatYm`, `formatPeriod`, `formatSpan`)

## 2. Rendering

- [x] 2.1 Render options `{ lang, root }` through `createContext`; CV links use the page-language PDF
- [x] 2.2 Header language switcher (two links, `aria-current`, `hreflang`)
- [x] 2.3 Localized periods in Experience, Projects and Education; NFC-normalised hero letters; Unicode-aware highlighting
- [x] 2.4 `renderHead`: per-language title/description/og:locale/JSON-LD, canonical per page, `hreflang` alternates
- [x] 2.5 `src/render/document.ts` (shell + language → final HTML); `vite.config.ts` uses it and builds both `index.html` and `en/index.html`; add the identical `en/index.html` shell
- [x] 2.6 LinkedIn: profile link in `cv.ts`, a card per profile link in the Contact section (LinkedIn icon), balanced contact grid

## 3. Browser side and styles

- [x] 3.1 `src/ui/nav.ts`: switcher links follow the active section
- [x] 3.2 Switcher styles and header layout down to 360px; accented hero letters keep their gradient

## 4. Tests, assets and docs

- [x] 4.1 Update existing tests for the bilingual source and add `tests/i18n.test.ts` (both languages complete, formatting, metadata, switcher links, CV links, identical shells)
- [x] 4.2 Regenerate `public/og-image.png` (Vietnamese) and add `public/og-image-en.png`
- [x] 4.3 Update `README.md`, `AGENTS.md` and `openspec/config.yaml` for the bilingual workflow

## 5. Verification

- [x] 5.1 `npm test` passes
- [x] 5.2 `npm run build` passes; `dist/en/index.html` loads `../assets/…`; both PDFs are in `dist/`
- [x] 5.3 Visual check of both languages at 1440px and 390px (hero, experience, projects, contact), switcher keeps the section, CV downloads per language, header fits at 360px, no console errors
- [x] 5.4 `openspec validate add-vietnamese-language --strict` passes
