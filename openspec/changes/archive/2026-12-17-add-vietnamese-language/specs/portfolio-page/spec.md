## MODIFIED Requirements

### Requirement: Hero section
The hero SHALL show the name as the page's only `h1`, the headline (role and focus), a rotating tagline built from CV phrases, the current role and company, the location, and three calls to action: view projects, download CV and contact.

#### Scenario: First screen
- **WHEN** the page of either language finishes loading on a 1440×900 viewport
- **THEN** the name, headline, current role and company (iDAS), location and the three calls to action are visible without scrolling

### Requirement: Contact section
The Contact section SHALL offer email (`mailto:` link plus a copy-to-clipboard button), phone (`tel:` link), location, one card per public profile link from the data (such as LinkedIn, opening in a new tab with `rel="noopener noreferrer"`) and a CV download. The hero SHALL also list the profile links.

#### Scenario: Copy email
- **WHEN** a visitor activates the copy button next to the email
- **THEN** the email address is written to the clipboard and a "Copied" confirmation is shown and announced to assistive technology

#### Scenario: LinkedIn profile
- **WHEN** a visitor activates the LinkedIn card in the Contact section
- **THEN** `https://www.linkedin.com/in/dungpv1512` opens in a new tab
