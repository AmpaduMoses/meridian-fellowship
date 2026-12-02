# Implementation Plan: Archive, light-side and image fixes batch

## Overview
Wave 1 groups touch separate files and can run side by side. A checkpoint follows, then wave 2 (cross-cutting sweeps that touch many files), then a final report. Requirement numbers refer to requirements.md. Change nothing that is not listed.

## Tasks
- [x] 1. Lightbearers page: dossiers, Lamplighters, dark portraits, small fixes
  - [x] 1.1 Fill every dossier in `src/content/archive/lightbearers.ts` from `docs/lore-files.md` (five headings plus Investigator's note), keeping the "volk" (the-wolf) and "Not yet." (the-denial) trigger segments where they occur in the lore text; Elias stays almost empty
    - _Requirements: 1_
  - [x] 1.2 Add the Lamplighters data (rank table, dossier text) to content and a "Beneath the seven: The Lamplighters" section to `LightbearersPage.tsx`: ledger-styled rank table, about 40 decorative iron-ring SVGs (aria-hidden), and a Lore button opening `DossierModal`
    - _Requirements: 2_
  - [x] 1.3 Use `dark-elias`, `dark-akintola`, `dark-benedetti`, `dark-whitlock`, `dark-volkov`, `dark-park-jihoon`, `dark-park-jihyun` (.webp) as portraits with alt text, lazy-loaded, click opens the existing lightbox; remove the visible ": [Name]" next to Lore buttons; make `EmptyFrame` drop `role="img"` when it contains a button
    - _Requirements: 12, 13a, 13c_
- [x] 2. Writings, Membership and Kept
  - [x] 2.1 Writings: sigil in header, extra typed fields, red wax thumbprint, upside-down RECEIVED stamp, punched holes, coffee ring, struck-and-retyped correction, "Photographed without consent" caption, "[pending]" fields
    - _Requirements: 4_
  - [x] 2.2 Replace every "1204" with 114204 in Writings, Membership, Kept, page titles and content files
    - _Requirements: 4_
  - [x] 2.3 Redesign the Membership card face (Eye of Providence, inverted-cross corners, guilloche border, "TENEBRAE IN LUCE"), name typing then BOUND wax seal drop with thud (sound only when on; reduced motion: no drop), skip the form when a name is already stored
    - _Requirements: 5_
- [x] 3. Rituals register and Lucia's note
  - [x] 3.1 Replace the 1931 register rows and note with the ten rows in requirement 6 (per-row Entered and Remark), keep "Signed: Rev. A. Hale"
    - _Requirements: 6_
  - [x] 3.2 Change Lucia's third note verse to "'Whosoever shall lose his life shall find it.' (Matthew 10:39)" without correcting the misquote
    - _Requirements: 7_
- [x] 4. Mirror Room, Leave control and gating
  - [x] 4.1 Mirror Room camera first: lights non-clickable and `aria-disabled` by default, lit by camera touches, "Begin" as the main button, lights clickable only on camera denied/unavailable/failed or via a small "I don't have a camera" link
    - _Requirements: 8_
  - [x] 4.2 Move the Leave control to bottom centre between the sound toggle and shard counter
    - _Requirements: 9_
  - [x] 4.3 Add a progress store (sessionStorage/React state only) and route guards: Mirror Room needs Examination passed, Daylight needs Mirror Room passed, Kept needs the Rite of Departure performed; redirect to /antimeridian/way-out (or /antimeridian if the window is not whole); remove Mirror Room from footer and nav
    - _Requirements: 11_
- [x] 5. Light side and dark images
  - [x] 5.1 Homepage hero background `congregation-light.webp` and window section `window-meridian.webp`; hero background covers the whole hero at all widths with no headline overflow on narrow screens
    - _Requirements: 12, 13f_
  - [x] 5.2 Shepherds in order (homepage and dark Shepherds page), Life at Meridian strip of four with an empty gold frame for the missing `life-earl-visit.webp`, six testimonial photos with circular crop and full-size lightbox
    - _Requirements: 12_
  - [x] 5.3 Archive home `window-dark.webp` and `congregation-dark.webp`; Exposed clippings with the five gazette images in date order; lazy-load, alt text, lightbox on click
    - _Requirements: 12_
  - [x] 5.4 Check whether the Reveal exists; if not, write `docs/reveal-notes.md` describing the cross-flip background (`dark-church-judas-kiss-statue.webp`, dimmed, slightly blurred, warm to black/red); if it exists, implement it
    - _Requirements: 12_
- [x] 6. Tooling and Daylight
  - [x] 6.1 Run `npm audit`; report the critical package and whether it is dev-only in `docs/audit-report.md`; do not run `audit fix --force`
    - _Requirements: 13g_
  - [x] 6.2 Fix `npm run lint` (install `eslint-plugin-prettier` or remove it from the config, matching the existing setup, and stop it linting `lovable-reference/`)
    - _Requirements: 13h_
  - [x] 6.3 Restore the International Cultic Studies Association line in the Daylight content
    - _Requirements: 13d_
- [x] 7. Checkpoint: wave 1 builds and tests pass
  - Run `tsc -b`, `vitest --run`, `npm run lint`; fix failures
- [x] 8. Cross-cutting sweeps
  - [x] 8.1 Remove "Sarah Collins" everywhere; no stored name gives "You were expected." and Name "[unrecorded]"; never invent a name
    - _Requirements: 10_
  - [x] 8.2 Fonts: fix the Archives folder cards to match the reference, then audit every archive page against `lovable-reference/` for Inter fallbacks on display, label, typewriter and script text and fix them
    - _Requirements: 3_
  - [x] 8.3 Narrow screens: archive page titles wrap or scale; archive nav scrolls horizontally when needed (check at 360px)
    - _Requirements: 13b_
  - [x] 8.4 Fix mojibake across `src/` (save as UTF-8) and add a test failing if any src file contains "Â" or "â€"
    - _Requirements: 13e_
- [x] 9. Final checkpoint: tests, build and report
  - Run `tsc -b`, `vitest --run`, `npm run lint`, `npm run build`; report results

## Notes
- Source of truth for lore: `docs/lore-files.md` (UTF-8). Visual styling: `lovable-reference/`. Do not change anything not listed.
- `public/images/life-earl-visit.webp` does not exist; use an empty gold frame with its caption until it does.
- Tasks 8.x run alone and in sequence because they touch many files.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "2.1", "3.1", "4.1", "5.1", "6.1"] },
    { "id": 1, "tasks": ["1.2", "2.2", "3.2", "4.2", "5.2", "6.2"] },
    { "id": 2, "tasks": ["1.3", "2.3", "4.3", "5.3", "6.3"] },
    { "id": 3, "tasks": ["5.4"] },
    { "id": 4, "tasks": ["7"] },
    { "id": 5, "tasks": ["8.1"] },
    { "id": 6, "tasks": ["8.2"] },
    { "id": 7, "tasks": ["8.3"] },
    { "id": 8, "tasks": ["8.4"] },
    { "id": 9, "tasks": ["9"] }
  ]
}
```
