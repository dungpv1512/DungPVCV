## MODIFIED Requirements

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
