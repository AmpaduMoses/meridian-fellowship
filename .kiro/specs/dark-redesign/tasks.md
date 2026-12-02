# Implementation Plan: Dark-side redesign and fixes

## Overview
Waves separate tasks that touch the same files. Requirement numbers refer to requirements.md. Do not change anything not listed.

## Tasks
- [x] 1. Initiation record
  - [x] 1.1 Restore the cleaner Writings sheet; keep answer-filled fields and read-back lines; blood only in empty margins
    - _Requirements: 1_
- [x] 2. Archive home
  - [x] 2.1 Shattered window image with six positioned shards, crossfade to window-light, Way Out door reveal, remove lost-shards panel, keep counter
    - _Requirements: 2_
  - [x] 2.2 Home layout: remove File cards, motto slot, four intro lines, member line, one link, small framed congregation photo
    - _Requirements: 3_
  - [x] 2.3 Self-host Pirata One and add its licence note
    - _Requirements: 4_
  - [x] 2.4 Motto component with hands image, blood streaks, worn-edge filter, English on hover/focus; replace TENEBRAE IN LUCE in archive home and membership card
    - _Requirements: 4_
- [x] 3. Orientation and card
  - [x] 3.1 Membership card: bigger BOUND seal in upper right, tighter spacing, no default name
    - _Requirements: 6_
  - [x] 3.2 Orientation audit of the whole site and fixes
    - _Requirements: 5_
- [x] 4. Page fixes
  - [x] 4.1 Lore dossier spacing
    - _Requirements: 7_
  - [x] 4.2 Shepherds line under the portraits
    - _Requirements: 8_
  - [x] 4.3 Exposed hub layout with five threads and the knot
    - _Requirements: 9_
  - [x] 4.4 Blood on the Lucia, investigator and Martha-excluded trial sheets
    - _Requirements: 10_
  - [x] 4.5 Life at Meridian uses life-baptism.webp
    - _Requirements: 14_
- [x] 5. Pentagram loader
  - [x] 5.1 Loader component and reduced-motion static version
    - _Requirements: 11_
  - [x] 5.2 Use it while MediaPipe loads in the Mirror Room; note Reveal use in docs/reveal-notes.md
    - _Requirements: 11_
- [x] 6. Escape button and favicon
  - [x] 6.1 Rename Leave to Escape with the new rules and shard message
    - _Requirements: 12_
  - [x] 6.2 Favicon swap by route
    - _Requirements: 13_
- [x] 7. Final checkpoint: tests, lint, build and report
  - Run `tsc -b`, `vitest --run`, `npm run lint`, `npm run build`; report

## Notes
- The Concept Bible is not in `docs/`; the loader follows the description in requirement 11.
- The Reveal is not built; the 2s "processing your initiation" moment is exposed as a component only.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "2.1", "2.3", "4.1", "4.2", "4.3", "4.5", "5.1", "6.2"] },
    { "id": 1, "tasks": ["2.2", "3.1", "4.4", "5.2", "6.1"] },
    { "id": 2, "tasks": ["2.4"] },
    { "id": 3, "tasks": ["3.2"] },
    { "id": 4, "tasks": ["7"] }
  ]
}
```
