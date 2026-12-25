## 1. Content

- [x] 1.1 `src/data/cv.ts`: iDAS `end: '2026-12'`; summary "6 năm kinh nghiệm phát triển" / "6 years of development experience" without the internship clause
- [x] 1.2 Both CV HTML sources: iDAS "04/2024 – 12/2026" / "Apr 2024 – Dec 2026" and the same summary wording; re-print both PDFs (still 2 pages) and copy them to the repository root

## 2. Derived years

- [x] 2.1 `src/data/derive.ts`: `latestEnd()`, `yearsSince(start, now, end?)`, `until` in `computeStats`
- [x] 2.2 About stat and `Engineer.cs` `Years` carry the end month (`data-until`, `data-years-until`); `src/ui/liveDates.ts` uses it

## 3. Tests

- [x] 3.1 Update tests for the closed iDAS role (no "Current" badge, no `worksFor`, no `Company`, periods in both languages) and add tests for `latestEnd` and capped years

## 4. Verification

- [x] 4.1 `npm test` passes
- [x] 4.2 `npm run build` passes
- [x] 4.3 Browser check of both pages at 1440px and 390px (hero, About stats and code card, Experience); stats unchanged when the browser date is moved to 2028; no console errors
- [x] 4.4 `openspec validate end-idas-role --strict` passes
