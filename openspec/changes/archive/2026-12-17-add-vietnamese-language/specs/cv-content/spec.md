## MODIFIED Requirements

### Requirement: Content parity with the PDF CV
The data SHALL contain everything in the two PDF CVs, the English text matching `Pham_Van_Dung_CSharp_DotNet_CV.pdf` and the Vietnamese text matching `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf`: name, headline, location, phone, email, website, professional summary, every skill group with all of its items, every employer with all of their bullets, every selected project (period, stack, team size when stated, purpose, contribution, client and website when stated, side-project and remote badges when stated), every other project with its description, education with the academic project, the honors and the languages. When a PDF changes, `src/data/cv.ts` SHALL be updated in the same change. Presentation-only refinements are allowed as long as no information is lost, for example splitting a combined CV item into two skill chips or showing a website as a link instead of inline text.

#### Scenario: Every selected project is rendered
- **WHEN** the page of either language is rendered from the data
- **THEN** it contains one project card for every selected project of that language's PDF CV, in the same order as the PDF

#### Scenario: Optional fields are omitted cleanly
- **WHEN** an optional field such as a project link, team size or a social profile link is absent
- **THEN** the related label, icon and separator are not rendered

### Requirement: Downloadable PDF CV
The original PDF CV of each language SHALL be shipped with the site and offered for download from the header, the hero and the contact section of the page in that language. The PDFs at the repository root are the single source: `npm run dev`, `npm test` and `npm run build` SHALL first copy them into `public/`, so a served file can never lag behind an updated CV.

#### Scenario: Recruiter downloads the CV
- **WHEN** a visitor activates any "Download CV" control
- **THEN** the browser downloads the CV of the page language from the site itself: `Pham_Van_Dung_CSharp_DotNet_CV_VN.pdf` on the Vietnamese page and `Pham_Van_Dung_CSharp_DotNet_CV.pdf` on the English page

#### Scenario: CV replaced at the repository root
- **WHEN** the owner replaces a root PDF with a new version and runs `npm run build`
- **THEN** `dist/` contains the new PDF, byte-for-byte identical to the root file
