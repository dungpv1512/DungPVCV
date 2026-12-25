# cv-content Specification

## Purpose
Keep every piece of CV content in one typed data module so the site is updated by editing data only, stays faithful to the PDF CV, computes date-dependent values instead of storing them, and offers the original PDF for download.
Implemented in `src/data/cv.ts`, `src/data/types.ts`, `src/data/derive.ts`, `src/ui/liveDates.ts` and `public/`.
## Requirements
### Requirement: Single source of truth for CV content
All CV content shown on the site — identity, contact details, summary, skills, experience, projects, education, honors, languages, section headings and site metadata — SHALL be defined in one typed module, `src/data/cv.ts`, that conforms to the `Cv` type in `src/data/types.ts`. Rendering and UI code MUST NOT hard-code CV text.

#### Scenario: Editing a job bullet
- **WHEN** a maintainer edits a bullet of an experience entry in `src/data/cv.ts` and rebuilds
- **THEN** the updated text appears in the Experience section and no other source file needs to change

#### Scenario: Content that breaks the data contract
- **WHEN** a required field (for example a project's `name`) is removed from the data
- **THEN** `npm run build` fails at the TypeScript type-check step

### Requirement: Content parity with the PDF CV
The data SHALL contain everything in the two PDF CVs, the English text matching `Pham_Van_Dung_CSharp_DotNet_CV.pdf` and the Vietnamese text matching `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf`: name, headline, location, phone, email, website, professional summary, every skill group with all of its items, every employer with all of their bullets, every selected project (period, stack, team size when stated, purpose, contribution, client and website when stated, side-project and remote badges when stated), every other project with its description, education with the academic project, the honors and the languages. When a PDF changes, `src/data/cv.ts` SHALL be updated in the same change. Presentation-only refinements are allowed as long as no information is lost, for example splitting a combined CV item into two skill chips or showing a website as a link instead of inline text.

#### Scenario: Every selected project is rendered
- **WHEN** the page of either language is rendered from the data
- **THEN** it contains one project card for every selected project of that language's PDF CV, in the same order as the PDF

#### Scenario: Optional fields are omitted cleanly
- **WHEN** an optional field such as a project link, team size or a social profile link is absent
- **THEN** the related label, icon and separator are not rendered

### Requirement: Derived values are computed from the data
The site SHALL compute derived values instead of storing them: total years of experience (from the earliest experience start month to the current month while a role is ongoing, otherwise to the latest end month), each job's duration, the current role (the experience entry without an end date, if any), the number of projects (selected + other), the number of honors and the number of listed technologies.

#### Scenario: Ongoing role
- **WHEN** an experience entry has no end date
- **THEN** its period ends with "Present", it is marked as current, and its duration counts months up to the current month

#### Scenario: No ongoing role
- **WHEN** every experience entry has an end date (iDAS ends in 12/2026)
- **THEN** no entry is marked as current and the years of experience are counted up to the latest end month, so they stay the same in later years

#### Scenario: Static HTML does not go stale
- **WHEN** the deployed site is opened months after the last build
- **THEN** durations, years of experience and the copyright year are recomputed in the browser from the current date, with the same end-month rule as the build

### Requirement: Downloadable PDF CV
The original PDF CV of each language SHALL be shipped with the site and offered for download from the header, the hero and the contact section of the page in that language. The PDFs at the repository root are the single source: `npm run dev`, `npm test` and `npm run build` SHALL first copy them into `public/`, so a served file can never lag behind an updated CV.

#### Scenario: Recruiter downloads the CV
- **WHEN** a visitor activates any "Download CV" control
- **THEN** the browser downloads the CV of the page language from the site itself: `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf` on the Vietnamese page and `Pham_Van_Dung_CSharp_DotNet_CV.pdf` on the English page

#### Scenario: CV replaced at the repository root
- **WHEN** the owner replaces a root PDF with a new version and runs `npm run build`
- **THEN** `dist/` contains the new PDF, byte-for-byte identical to the root file

