# Implementation Plan: Batch A, Join, the Reveal, the bound ending and site-wide rules

## Overview

Requirement numbers refer to requirements.md. Change nothing that is not listed. Run tsc, tests, lint and the build at the end.

## Tasks

- [x] 1. Session storage and the join guard
  - [x] 1.1 Add `src/features/registration/storage.ts`: keys, `firstNameOf`, `saveSignup`, `readAnswers`, `readJoinedAt`, `isJoined`, `isBound`/`setBound`. Make `readStoredFullName` prefer `meridian.fullName`; seed `MemberProvider` from the stored name and join time
    - _Requirements: 2, 5e_
  - [x] 1.2 Guard `ArchiveLayout`: not joined and not `?demo=1` redirects to `/join` with the note "Membership is required."; demo stays on for the session in memory only
    - _Requirements: 2_
- [x] 2. Site-wide labelled fields
  - [x] 2.1 Add `LabelledField` and rebuild `JoinedLine` as two lines ("Joined:", "Leaves:" with red `#B3141B` "never."); update Membership and Kept CSS
    - _Requirements: 1a, 1b_
  - [x] 2.2 Split "Public role" and "Public bio" in every dossier and render each "At a glance" field as its own labelled line
    - _Requirements: 1d_
  - [x] 2.3 Add the rule to `.kiro/steering/design.md`
    - _Requirements: 1f_
  - [x] 2.4 Unit tests: membership card, Kept and every dossier fail if the paired labels share a text node
    - _Requirements: 1e_
- [x] 3. Small fixes
  - [x] 3.1 Add a test that pins the Martha 18 June 1984 entry to the lore file; add a test that the St Peter note is on Daylight before "To morning"
    - _Requirements: 3a, 3b_
- [x] 4. Member counter band
  - [x] 4.1 Rebuild `MemberCounter` (content, tracery, emblem, count-up, reduced motion, 114,204 when joined) and its CSS and tests
    - _Requirements: 4_
- [x] 5. Join flow
  - [x] 5.1 Write `src/content/signup.ts` (verse, ten questions, read-back lines) exactly from the concept bible table
    - _Requirements: 5a, 5b_
  - [x] 5.2 Build the join flow in `src/features/registration/` (welcome, steps, progress, runaway "No", SUBJECT RECORD 007 flash, save to sessionStorage, go to the Reveal) and wire `JoinPage`
    - _Requirements: 5_
  - [x] 5.3 Tests: answers saved, runaway "No" never selectable and focus moves, flash skipped with reduced motion
    - _Requirements: 5c, 5d, 5e_
- [x] 6. The Reveal
  - [x] 6.1 Extract `MembershipCard` from the Membership page for reuse
    - _Requirements: 6f_
  - [x] 6.2 Build the Reveal in `src/features/transformation/` (cross, flip, drain, loader, four lines, card, Enter, tab title) and add the route
    - _Requirements: 6_
  - [x] 6.3 Tests for the Reveal stages, line choices and tab title
    - _Requirements: 6_
- [x] 7. Answers in the archive
  - [x] 7.1 Archive home uses the first name; Writings fills the four fields and adds the Q3, Q4, Q5, Q9, Q10 read-back lines; Membership shows the stamped card for a joined player
    - _Requirements: 7_
- [x] 8. The bound ending
  - [x] 8.1 Kept page: set `meridian.bound`, "Return to your seat" (or 10 seconds) fades to white and lands on `/`; reset the flag when the Mirror Room is passed
    - _Requirements: 8a, 8b, 8d_
  - [x] 8.2 Homepage bound state: first testimonial card, Vigil card line, Martha's handwritten line linking to The Way Out
    - _Requirements: 8b, 8c_
  - [x] 8.3 Way Out: Lucia's door scratched through and not openable when bound; shards persist across leaving the archive
    - _Requirements: 8c_
- [x] 9. Update existing tests for the join guard, then run tsc, tests, lint and the build and report
  - _Requirements: all_
