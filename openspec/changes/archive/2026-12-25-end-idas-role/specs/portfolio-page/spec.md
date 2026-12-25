## MODIFIED Requirements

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
