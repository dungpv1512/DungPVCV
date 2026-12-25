## MODIFIED Requirements

### Requirement: Localized formatting
Dates, periods and durations SHALL follow the page language: Vietnamese uses `MM/YYYY`, "nay" for an ongoing period and "năm"/"tháng" units; English uses `Mon YYYY`, "Present" and "yr(s)"/"mo(s)". Project and education periods SHALL be stored as structured years or months and formatted at render time.

#### Scenario: Current role period
- **WHEN** both pages are rendered in December 2026
- **THEN** the Vietnamese page shows the iDAS period "04/2024 – 12/2026" with "2 năm 9 tháng" and the ongoing UCLA project as "12/2025 – nay", and the English page shows "Apr 2024 – Dec 2026", "2 yrs 9 mos" and "Dec 2025 – Present"
