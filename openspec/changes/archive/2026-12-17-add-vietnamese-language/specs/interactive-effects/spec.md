## MODIFIED Requirements

### Requirement: Project filter
The Projects section SHALL offer filter buttons ("All" plus the technology filters listed in the data, each with its project count). Selecting a filter SHALL show only projects whose stack matches it, mark the selected button with `aria-pressed="true"`, and announce the number of shown projects in the page language. The filter controls MUST be hidden when JavaScript is unavailable.

#### Scenario: Filter by Three.js
- **WHEN** a visitor selects the "Three.js" filter
- **THEN** only the Smart Museum card remains visible and the live region announces that one project is shown ("1 project shown" on the English page, "Đang hiển thị 1 dự án" on the Vietnamese page)
