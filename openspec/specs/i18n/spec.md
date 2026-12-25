# i18n Specification

## Purpose
Publish the CV in Vietnamese (default, `/`) and English (`/en/`) as two complete pre-rendered pages, let visitors switch between them without losing their place, serve the CV PDF of the page language, and keep both languages in one typed content module so a missing translation cannot ship.
Implemented in `src/data/i18n.ts`, `src/data/cv.ts`, `src/data/types.ts`, `src/data/derive.ts`, `src/render/document.ts`, `src/render/head.ts`, `src/render/layout.ts`, `src/ui/nav.ts`, `index.html`, `en/index.html` and `vite.config.ts`.
## Requirements
### Requirement: Vietnamese default and English alternative
The site SHALL be published in Vietnamese at the site root (`/`, the default) and in English at `/en/`. Each page SHALL be completely pre-rendered in its language and declare it on the root element (`<html lang="vi">` or `<html lang="en">`). Both pages SHALL share the same scripts, styles, fonts and 3D scene.

#### Scenario: Default language
- **WHEN** a visitor opens `https://vandung.cv/`
- **THEN** all headings, texts and labels are in Vietnamese and the root element has `lang="vi"`

#### Scenario: English page
- **WHEN** a visitor opens `https://vandung.cv/en/`
- **THEN** all headings, texts and labels are in English and the root element has `lang="en"`

### Requirement: Language switcher
The header of both pages SHALL contain a VI | EN switcher made of plain links to the two pages. The link of the current language SHALL carry `aria-current="page"`, each link SHALL declare `hreflang`, and the switcher SHALL stay visible in the header at 360px width without opening the menu. With JavaScript, the links SHALL point to the section currently in view so that switching keeps the visitor's place.

#### Scenario: Switching while reading Projects
- **WHEN** a visitor reading the Projects section of the Vietnamese page activates "EN"
- **THEN** the English page opens at `/en/#projects`

#### Scenario: Without JavaScript
- **WHEN** JavaScript is disabled and a visitor activates "EN" on the Vietnamese page
- **THEN** the English page opens at its top

### Requirement: Typed bilingual content
Every translatable text in `src/data/cv.ts` SHALL be written as a `{ vi, en }` pair next to its translation, and language-neutral data (dates, technology names, links, contact details, numbers) SHALL be written once. A translatable field with only one language MUST fail the TypeScript type-check. Renderers SHALL receive a language-resolved CV so no `{ vi, en }` object can reach the page.

#### Scenario: Missing translation
- **WHEN** a maintainer adds an experience bullet with only English text
- **THEN** `npm run build` fails at the type-check step

#### Scenario: No unresolved values
- **WHEN** either page is rendered
- **THEN** the HTML contains no `[object Object]` and no empty translated text

### Requirement: Localized formatting
Dates, periods and durations SHALL follow the page language: Vietnamese uses `MM/YYYY`, "nay" for an ongoing period and "năm"/"tháng" units; English uses `Mon YYYY`, "Present" and "yr(s)"/"mo(s)". Project and education periods SHALL be stored as structured years or months and formatted at render time.

#### Scenario: Current role period
- **WHEN** both pages are rendered in December 2026
- **THEN** the Vietnamese page shows the iDAS period "04/2024 – 12/2026" with "2 năm 9 tháng" and the ongoing UCLA project as "12/2025 – nay", and the English page shows "Apr 2024 – Dec 2026", "2 yrs 9 mos" and "Dec 2025 – Present"

### Requirement: Language-specific metadata
Each page SHALL have its title, meta description, Open Graph tags (`og:locale` plus `og:locale:alternate`), Twitter tags and JSON-LD written in its own language. When `site.url` is configured, each page SHALL declare its own canonical URL and both pages SHALL list `hreflang` alternates for `vi`, `en` and `x-default` (the Vietnamese page).

#### Scenario: hreflang alternates
- **WHEN** the head of either page is inspected
- **THEN** it lists `vi` → `https://vandung.cv/`, `en` → `https://vandung.cv/en/` and `x-default` → `https://vandung.cv/`

