# portfolio-page Specification

## Purpose
Define the structure of the single-page portfolio: section order and deep links, what each section presents, navigation and reading progress, responsive layout and footer.
Implemented in `src/render/*`, `src/ui/nav.ts` and `src/styles/*`.
## Requirements
### Requirement: Section structure and deep links
The page SHALL be a single page with these sections in order, each a `<section>` with a stable `id` and a heading: `hero`, `about`, `skills`, `experience`, `projects`, `honors`, `contact`. Every section except the hero SHALL start with an intro block (numbered kicker, title, lead) whose text comes from the data.

#### Scenario: Deep link to a section
- **WHEN** a visitor opens the site URL with the fragment `#projects`
- **THEN** the page opens at the Projects section with its heading visible below the fixed header

### Requirement: Hero section
The hero SHALL show the name as the page's only `h1`, the headline (role and focus), a rotating tagline built from CV phrases, the current role and company while a role is ongoing, the location, and three calls to action: view projects, download CV and contact.

#### Scenario: First screen
- **WHEN** the page of either language finishes loading on a 1440×900 viewport
- **THEN** the name, headline, location and the three calls to action are visible without scrolling, together with the current role and company when the data has an ongoing role

#### Scenario: No ongoing role
- **WHEN** every experience entry has an end date
- **THEN** the hero shows no current-role line and no status dot

### Requirement: About section
The About section SHALL show the professional summary, four computed stats (years of experience, projects, technologies, honors) and an `Engineer.cs` code card. The code card is a syntax-highlighted C# record generated from the data (name, role, location, current company while a role is ongoing, years of experience, highlighted stack).

#### Scenario: Code card stays in sync with the data
- **WHEN** the current company in the data changes, or the last ongoing role gets an end date
- **THEN** after rebuilding, the `Company` property in the `Engineer.cs` card shows the new company, or is left out when no role is ongoing

### Requirement: Skills section
The Skills section SHALL list every skill of every group from the CV, grouped and color-coded by group, alongside a decorative interactive 3D skill sphere.

#### Scenario: All skills listed
- **WHEN** the Skills section is rendered
- **THEN** each skill from the five CV skill groups appears exactly once in the grouped lists

### Requirement: Experience timeline
The Experience section SHALL show employers newest first on a vertical timeline. Each entry shows company, role, period, computed duration and all bullets; the current entry carries a "Current" badge; key terms configured in the data are visually emphasised inside bullets.

#### Scenario: Key term emphasis
- **WHEN** a bullet contains a configured highlight term such as "StackExchange.Redis"
- **THEN** the whole term is emphasised once, without splitting it into a shorter term such as "Redis"

### Requirement: Projects section
The Projects section SHALL show one card per selected project in CV order, with the first featured project (eISO) given a wider card. Each card shows name, subtitle, period, badges (side project / remote when applicable), purpose, contribution, stack chips, team size when known, and an external link when known. The other projects SHALL be listed below the cards with a short description each.

#### Scenario: External project link
- **WHEN** a project has a website in the data (for example Smart Museum)
- **THEN** its card shows a link that opens the website in a new tab with `rel="noopener noreferrer"`

### Requirement: Education and honors section
The Education & Honors section SHALL show the education entry (school, field, period, valedictorian distinction, academic project), the honors grouped by title with their years, and the spoken languages with levels.

#### Scenario: Repeated award
- **WHEN** the same honor title appears for several years (Best Employee of the Year 2021 and 2022)
- **THEN** it is shown as one award card listing both years

### Requirement: Contact section
The Contact section SHALL offer email (`mailto:` link plus a copy-to-clipboard button), phone (`tel:` link), location, one card per public profile link from the data (such as LinkedIn, opening in a new tab with `rel="noopener noreferrer"`) and a CV download. The hero SHALL also list the profile links.

#### Scenario: Copy email
- **WHEN** a visitor activates the copy button next to the email
- **THEN** the email address is written to the clipboard and a "Copied" confirmation is shown and announced to assistive technology

#### Scenario: LinkedIn profile
- **WHEN** a visitor activates the LinkedIn card in the Contact section
- **THEN** `https://www.linkedin.com/in/dungpv1512` opens in a new tab

### Requirement: Navigation and progress
The page SHALL have a fixed header with the brand, links to every section after the hero, and a download-CV button; the link for the section in view SHALL be marked as current; a scroll-progress bar SHALL reflect reading progress. Below 1100px wide the links SHALL collapse into a menu toggled by a button that exposes `aria-expanded` and closes on link activation and on Escape.

#### Scenario: Mobile menu
- **WHEN** a visitor on a 390px-wide screen opens the menu and chooses "Projects"
- **THEN** the menu closes, focus is not trapped, and the page scrolls to the Projects section

### Requirement: Responsive layout
The layout SHALL work from 360px to 2560px viewport width without horizontal scrolling and without overlapping text.

#### Scenario: Narrow phone
- **WHEN** the page is viewed at 360px width
- **THEN** every section is readable in a single column and no element causes horizontal scrolling

### Requirement: Footer
The footer SHALL show the copyright line with the current year and name, the technology credit and a back-to-top link.

#### Scenario: Back to top
- **WHEN** a visitor activates the back-to-top link in the footer
- **THEN** the page scrolls to the hero

