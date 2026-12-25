## Why

The owner works at iDAS until December 2026, so the CV and the site must stop presenting iDAS as an ongoing role. The summary also states "approximately six years of development experience, including an internship"; the internship lasted only two months, so the owner wants a plain "6 years of experience" without mentioning it. Once no role is ongoing, the computed years of experience must stop at the last role's end month instead of growing with the calendar.

## What Changes

- Content (`src/data/cv.ts` and both PDF CVs): iDAS period becomes 04/2024 – 12/2026; the summary says "6 năm kinh nghiệm phát triển" / "6 years of development experience" with no internship clause.
- Years of experience are counted from the earliest start month to the current month while a role is ongoing, otherwise to the latest end month; the browser recomputation uses the same rule.
- With no ongoing role the site shows no "Current" badge, no current-role line in the hero, no `Company` property in the `Engineer.cs` card and no `worksFor` in the JSON-LD (the renderers already omit them; the specs now say so).

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `cv-content`: "Derived values are computed from the data" (years stop at the latest end month when no role is ongoing; the current role may be absent).
- `portfolio-page`: "Hero section" and "About section" (current role and company only while a role is ongoing).
- `i18n`: "Localized formatting" (example periods updated to the closed iDAS role).

## Non-goals

- No new role, availability notice or "open to work" message; the owner has not provided one.
- The internship is not modelled separately: BKHolding still starts in 10/2020 as in the CV, and the displayed years ("6+") are the same with or without its two months.

## Impact

- `src/data/cv.ts`, `src/data/derive.ts`, `src/render/sections/about.ts`, `src/ui/liveDates.ts`, tests.
- `Pham_Van_Dung_CSharp_DotNet_CV.pdf` and `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf` re-printed from their HTML sources (outside this repository) and copied to the repository root.
