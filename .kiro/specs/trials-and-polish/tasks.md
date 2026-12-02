# Implementation Plan: Corrections, polish, atmosphere and the three trials

## Overview
Waves keep tasks that touch the same files apart. Requirement numbers refer to requirements.md. Do not change anything not listed.

## Tasks
- [x] 1. Corrections
  - [x] 1.1 Revert Lucia's third note verse in `src/content/archive/correspondence.ts` to `'Whosoever shall lose his life shall find it.'` with no reference
    - _Requirements: 1_
  - [x] 1.2 Elias's dossier: add the investigator's full note and dated list of places from `docs/lore-files.md`; other headings stay empty
    - _Requirements: 2_
  - [x] 1.3 Footer address "Church Street, Ashford Cross, Massachusetts" and a small "Est. 1906"
    - _Requirements: 3_
  - [x] 1.4 Member counter band under the hero: 114,203, or 114,204 when a player name exists
    - _Requirements: 4_
  - [x] 1.5 Switch `pastor` and `team-*` references to `.webp`, then delete `pastor.png`, `pastor8.png` and `team-*.png`
    - _Requirements: 5_
  - [x] 1.6 Apply the `cross-spawn` override, `npm install`, confirm `npm audit` is clean of the critical issue, update `docs/audit-report.md`
    - _Requirements: 6_
- [x] 2. Light-side polish
  - [x] 2.1 Hero overlay about 0.55, soft ivory radial glow behind headline and scripture, contrast at least 4.5:1
    - _Requirements: 7_
  - [x] 2.2 Life at Meridian labels, captions, top-aligned photos
    - _Requirements: 8_
  - [x] 2.3 Our Window two-column section
    - _Requirements: 9_
  - [x] 2.4 Testimonials: six exact quotes, compact responsive cards
    - _Requirements: 10_
  - [x] 2.5 Testimonials decoration: arched tops, rose-window watermark, tracery dividers, quatrefoils
    - _Requirements: 10_
- [x] 3. The three trials
  - [x] 3.1 Content: all questions, options, correct answers and strings from `docs/escape-games.md` in `src/content/archive/trials.ts`
    - _Requirements: 12_
  - [x] 3.2 Rules module (pure): Martha/investigator game with restart and shuffle, Lucia's never-winning game, with unit and property tests
    - _Requirements: 12_
  - [x] 3.3 Way Out page with three doors and the three game pages in their owners' fonts
    - _Requirements: 12_
  - [x] 3.4 Routes, progress flags and gating; remove Bell, Watchers and the old Examination
    - _Requirements: 12_
  - [x] 3.5 Martha's 14 November 1998 entry in Correspondence
    - _Requirements: 12_
  - [x] 3.6 Tests: route guards, wrong answer restarts, Lucia never wins
    - _Requirements: 12_
- [x] 4. Dark-side atmosphere
  - [x] 4.1 Decorative ornaments: blood drips, splatters, handprint, pentagram, eye in triangle, sigils
    - _Requirements: 11_
  - [x] 4.2 Apply them to archive pages with the exclusions
    - _Requirements: 11_
  - [x] 4.3 One-time horror content note with Continue, remembered in sessionStorage
    - _Requirements: 11_
- [x] 5. Checkpoint: tests, lint and types pass
  - Run `tsc -b`, `vitest --run`, `npm run lint`
- [x] 6. Final checkpoint: tests, build and report
  - Run `tsc -b`, `vitest --run`, `npm run lint`, `npm run build`, `npm audit`; report

## Notes
- Do not change anything not listed.
- Task 3.5 SKIPPED: the 14 November 1998 entry is not in docs/lore-files.md, so nothing was added. Needs the exact text from the owner.
- `life-baptism.webp` and `life-earl-visit.webp` may not exist: use the stated fallbacks.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.6", "2.1", "2.3", "2.4"] },
    { "id": 1, "tasks": ["1.4", "1.5", "2.5", "3.1"] },
    { "id": 2, "tasks": ["2.2", "3.2"] },
    { "id": 3, "tasks": ["3.3"] },
    { "id": 4, "tasks": ["3.4", "3.5"] },
    { "id": 5, "tasks": ["3.6"] },
    { "id": 6, "tasks": ["4.1"] },
    { "id": 7, "tasks": ["4.2", "4.3"] },
    { "id": 8, "tasks": ["5"] },
    { "id": 9, "tasks": ["6"] }
  ]
}
```

