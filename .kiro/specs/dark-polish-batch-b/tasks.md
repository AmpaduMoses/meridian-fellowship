# Implementation Plan: Dark Polish Batch B

## Overview

Implementation is in TypeScript and React, following `design.md`. It polishes nine areas of the dark side: blood assets, motto and fonts, game screens, door covers, the Mirror Room, file order, The Exposed board, Martha's page, Peter's Cross and the Daylight page. Pure rules go first, then components, then page wiring, then tests. Every task below is required, including all test sub-tasks. The last task runs `tsc`, tests, lint and build and reports the results and anything not done.

Scope rule (R18.1): change nothing that no requirement names. All new copy goes in `src/content/archive`. All new components are typed with no `any`.

## Tasks

- [x] 1. Confirm assets and fonts
  - [x] 1.1 Audit existing assets and fonts
    - List `public/images/blood/`, `public/images/doors/`, `public/fonts/`, `public/mediapipe/`, and the font links in `index.html` and `src/index.css`.
    - Record which of Petit Formal Script, EB Garamond, Special Elite, Reenie Beanie and Pirata One are already loaded, and which door, blood and pose files exist.
    - Keep a running list of missing assets for the final report (R9.15, R18.6).
    - _Requirements: 2.2, 8.1, 9.13, 9.14, 9.15, 18.6_

  - [x] 1.2 Add missing self-hosted fonts and the `fonts.test.ts` check
    - Add `@font-face` rules with `font-display: swap` for Pirata One (file exists) and for any font found missing in 1.1, self-hosted from `public/fonts/` with no font host.
    - Stack for the motto: `'Pirata One', Georgia, serif`.
    - Write `fonts.test.ts`: the Pirata One file exists, and the CSS has an `@font-face` with `Pirata One` and `font-display: swap`.
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.8, 6.1, 6.2, 12.9, 14.9_

- [x] 2. Blood assets
  - [x] 2.1 Create `BloodAsset` and blood placement presets
    - Add `components/archive/Atmosphere/BloodAsset.tsx` with `kind`, `className`, `rotate`, `scale`. Render `<img alt="" aria-hidden="true">`, `pointer-events: none`, no animation.
    - Add corner and edge position classes (`--tl`, `--tr`, `--bl`, `--br`, `--edge-right`) to `Atmosphere.css`.
    - Add `content/archive/blood.ts` with presets so that every placement has a distinct rotation and scale.
    - _Requirements: 1.3, 1.4, 1.5, 1.6, 17.11_

  - [x] 2.2 Update Motto and Lightbearers
    - In `Motto.tsx` delete `makeStreaks`, `STREAKS` and the streak SVG, and use `BloodAsset kind="drips-top"` along the top edge.
    - Set `.am-motto__img` opacity to 0.6 and keep the veil so the text reaches 4.5:1. Compute the worst case and note it in the report.
    - Add `?v=2` to the `dark-elias.webp` URL in `content/archive/lightbearersPage.ts`.
    - _Requirements: 1.1, 1.2, 2.1, 2.4, 2.5, 2.6, 2.7_

  - [x] 2.3 Add blood to paper documents
    - Add at least one `BloodAsset` to the ledger and register (`ArchivesPage`) and to the initiation record (`WritingsPage` or `MembershipPage`).
    - Gazette clippings on the Exposed page are handled in task 9.4.
    - Add none to Martha content.
    - _Requirements: 1.3, 1.4, 1.9, 1.10_

  - [x] 2.4 Write blood tests
    - Motto contains the `blood-drips-top.webp` image and no `.am-motto__streaks`.
    - Every blood image has `aria-hidden="true"`.
    - Ledger, register and initiation record each contain a `BloodAsset`.
    - Lightbearers Elias URL contains `?v=`.
    - _Requirements: 1.1, 1.2, 1.6, 1.10, 2.7_

- [x] 3. Game screens
  - [x] 3.1 Add the dread-line rule and content
    - Add `DREAD_LINES` and `TRIAL_UI_COPY.backLabel` to `content/archive/trials.ts`.
    - Create `features/archive/rules/dreadLines.ts` with `dreadLine(owner, question)`. It returns null for questions 1 and 2, and `stamp: true` for investigator question 6.
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 3.1_

  - [x] 3.2 Create the `Bulletin` component
    - Add `components/archive/Trial/Bulletin.tsx` with owner-specific `aria-hidden` ornaments: foxglove bell (Lucia), biro tick-box (Martha), "■" with `Q-NN` zero-padded (investigator).
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [x] 3.3 Extend `TrialGame` and its CSS
    - Add props `questionNumber`, `total`, `onBack`, `dreadLine`. Render the back button "← Back to the doors" with a visible focus style, the `Bulletin`, and the dread line.
    - Layout: question and note text at `max-width: 60ch`, `line-height` of at least 1.6, space between question and options, full-width options at least 44px high, no fixed widths at 360px.
    - Lucia typography: Petit Formal Script, black with a thin pale-grey stroke; options in EB Garamond on cream. Keep `LUCIA_QUESTIONS`, hover and focus KJV references, and "Question 8 of 7" unchanged.
    - Dread line styles: Martha in shaky blue biro (Reenie Beanie), investigator in typed text, red "Now." stamp, 400ms or longer opacity fade, slow cross-fade under `prefers-reduced-motion`, no transforms or flashing.
    - Replace the blood block with presets: Lucia has drips-top, two splatters and one smear on one side; investigator has one splatter and one smear on the folder edge; Martha has none.
    - _Requirements: 1.7, 1.8, 1.9, 3.1, 3.4, 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 6.4, 6.5, 7.10, 7.11, 7.12, 17.4_

  - [x] 3.4 Wire the three game pages
    - `WinnableTrial`: derive the question number from `state.index + 1`, pass `dreadLine(owner, n)`, and put the back control on question and end states. Restart returns to question 1 and clears the line.
    - `TrialLuciaPage`: add back control, bulletin number and Lucia typography wiring. Leaving the page unmounts it so no progress is kept.
    - `onBack` navigates to `archivePath('way-out')`.
    - _Requirements: 3.1, 3.2, 3.3, 5.1, 5.2, 5.3, 7.13_

  - [x] 3.5 Write game tests
    - `dreadLines` table test for questions 1 to 6 for both games, including the stamp flag.
    - Back control on each game screen; click returns to the doors route; Martha resets to question 1 on remount; Lucia keeps no progress.
    - Bulletin: question 3 shows `Q-03`, ornaments are `aria-hidden`.
    - Restart returns to question 1 with no dread line.
    - Lucia `TrialGame` renders four blood images; Martha renders none; investigator renders two.
    - Lucia has no correct option; options at least 44px (CSS check).
    - _Requirements: 1.7, 1.8, 1.9, 3.1, 3.2, 3.3, 5.3, 5.4, 5.5, 6.5, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9, 7.13, 18.4_

- [x] 4. Door covers
  - [x] 4.1 Build `DoorCover` with SVG fallbacks
    - Extract `DoorCover` from `WayOutPage.tsx` into `components/archive/Doors/DoorCover.tsx`. Render `/images/doors/door-<id>.webp` and switch to the SVG fallback on `onError` or a missing file.
    - Fallbacks: `LuciaCover` (lace card, pressed foxglove, red wax drip, "The secret way. Trust me."), `MarthaCover` (hollowed hymn book, biro, folded papers, "Martha's notebook."), `InvestigatorCover` (manila folder, paperclip, "The investigator's file.", coffee ring, red stamp).
    - Put door copy in `TRIAL_DOORS`. Add a dark gradient scrim for 4.5:1 text. Keep `aria-label` "Door 1" and never name Lucia. Keep the bound-state scratched Lucia door.
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8_

  - [x] 4.2 Write door tests
    - Firing an `error` event on a door image renders the fallback with the exact copy.
    - No door has the accessible name "Lucia".
    - Each door is a keyboard-focusable link.
    - _Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7_

- [x] 5. Mirror Room rules
  - [x] 5.1 Add pose zones and update the sign rule
    - Add `content/archive/mirror.ts` constants `MEDIAPIPE_POSE_MODEL_PATH` and the "Begin again, as it was given." message; keep the heading change to task 7.2.
    - Create `rules/poseZones.ts` with `poseZones(pose)`: forehead above the nose, chest below the shoulder midpoint, shoulders on landmarks 11 and 12, mirrored x so the order matches the player's own left and right.
    - Update `rules/signOfCross.ts`: `stepSign` takes a `zones` argument (default `ZONES`), uses the index fingertip, keeps `DWELL_MS = 400`, replaces the 10s idle reset with `SIGN_WINDOW_MS = 12000`, and resets with the message on a wrong-order touch. `TRUE_SIGN` accepts the Orthodox order and not `RITE_OF_DEPARTURE`.
    - Add larger fallback zones (`RX`/`RY` x 1.5).
    - _Requirements: 9.3, 9.4, 9.5, 9.7, 9.8, 9.9, 9.10, 9.13, 9.14_

  - [x] 5.2 Add the pose model file or record it missing
    - Check `public/mediapipe/pose_landmarker_lite.task`. If absent, find and verify the official download URL and file size, try to download it, and note the result for the report. If it cannot be downloaded, leave the hand-only fallback and record the URL and size.
    - _Requirements: 9.13, 9.14, 9.15_

- [x] 6. Mirror Room components
  - [x] 6.1 Add Pose tracking and the mirror drawing
    - Extend `useHandTracker` (or add `usePoseHandTracker`) to load `PoseLandmarker` beside `HandLandmarker`, with the same session and cancellation guards. Detect a missing or failing pose model and use the larger fixed zones.
    - In `MirrorCamera`: mirror the video with `scaleX(-1)`, darken with `brightness(.7)`, add the antique-glass vignette, position zone spans from `poseZones`, and draw the `Fingertip_Dot` through a ref (no per-frame React state).
    - Keep the pentagram loader while models load, local-only processing, and track stop on unmount, `pagehide` and `visibilitychange`.
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.12, 9.14, 9.16, 9.18_

  - [x] 6.2 Add undo and mode switching to the page
    - `useMirrorTouches`: add `undoLast(touch)`. It pops only when the touch is the most recent.
    - `MirrorRoomPage`: replace `manual` with `mode: 'camera' | 'click'`. Camera failure sets `click`. Add "Use my camera after all" and "I don't have a camera" controls, the instruction line above the mirror, and "Start again" always visible in click mode. Show the reset message in a polite live region.
    - Add all copy to `MIRROR_COPY`.
    - _Requirements: 9.9, 9.10, 9.11, 9.17, 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8_

  - [x] 6.3 Write Mirror Room tests
    - `poseZones`: forehead above nose, chest below shoulder midpoint, shoulders on landmarks 11 and 12, left and right order in the mirrored preview.
    - `stepSign`: 400ms dwell, 12s window, wrong order resets with the message, Orthodox order accepted, Rite of Departure rejected.
    - `MirrorCamera` with a mocked tracker: tracks stop on unmount.
    - `MirrorRoomPage`: mode switching both ways, undo of the last lit light, no change when clicking an earlier lit light, "Start again" clears all four, controls are keyboard operable.
    - _Requirements: 9.3, 9.4, 9.5, 9.7, 9.8, 9.9, 9.10, 9.18, 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8_

- [x] 7. File order
  - [x] 7.1 Update `FILES` and the shell lists
    - `content/archive/lore.ts`: eight files in order I Membership, II Writings, III Rituals, IV The Shepherds, V The Lightbearers, VI Correspondence, VII The Exposed, VIII The Way Out. Remove Archives and Mirror Room from `FILES`.
    - `shell.ts`: `NAV_ITEMS = FILES.map(...)`; `ALL_ROOMS` keeps "The Window" and "Archives" unnumbered, then the files. Add an `isOpen` flag so File VIII shows sealed until six shards are found.
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7_

  - [x] 7.2 Read each page's file number from `fileLabel`
    - Update eyebrows in `WritingsPage`, `RitualsPage`, `ShepherdsPage`, `LightbearersPage`, `CorrespondencePage`, `ExposedPage` (`EXPOSED_HEADING.eyebrow`), `MembershipPage`, `WayOutPage` (`TRIAL_HUB_COPY.eyebrow`). Change the Mirror Room eyebrow to "Final test".
    - Update `ArchivesPage` so `SEALED = FILES` and the desk stays unnumbered, and the footer links follow the same list.
    - Change nothing else on these pages.
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.7_

  - [x] 7.3 Update existing tests and add the order test
    - Update `ArchiveHomePage.test.tsx`, `MembershipPage.test.tsx`, `orientation.test.tsx`, `trials.routes.test.tsx`, `joinReveal.integration.test.tsx` and any other hit on `File [IVX]+`.
    - Add a test that `FILES` titles and numbers equal the required order, nav, footer and desk derive from it, and File VIII is sealed until six shards and then open.
    - _Requirements: 11.1, 11.2, 11.5, 11.6, 11.8_

- [x] 8. The Exposed board
  - [x] 8.1 Extend Exposed content
    - In `content/archive/exposed.ts` add `WallPinId`, `CaseCard`, `CASE_CARDS` (exact text from `docs/exposed-and-clues.md`), `THREADS` with `colour: 'red' | 'black'` (five red, three black), and `MAP_PINS` (church, mill office, nursing college, Gazette office, hospital, Calloway Pond).
    - Add the Daniel Price caption "Daniel Price outside the church, June '84". The woman who got out has no photo.
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 13.4, 13.5_

  - [x] 8.2 Re-lay the wall geometry
    - Update `PINS` and `Exposed/wall.ts` so the Hub and the five-portrait strip with red circles sit in the centre and clues ring around them. Every straight thread runs from a brass pin to the Hub, and none crosses another card's text. Keep the knot just below the Hub.
    - Add a pure segment-rectangle intersection helper.
    - _Requirements: 13.1, 13.2, 13.3, 13.6, 13.7, 13.8_

  - [x] 8.3 Create `CaseCard`
    - Add `components/archive/Exposed/CaseCard.tsx`: `role="dialog"`, `aria-modal`, `aria-labelledby`, Special Elite, no blood. Escape closes and focus returns to the opener.
    - _Requirements: 12.6, 12.7, 12.8, 12.9, 12.10, 17.10_

  - [x] 8.4 Rebuild `ExposedPage` around the board
    - Items that open cards are `<button>`s (click and Enter), with one `useState<WallPinId | null>` and an `openerRef`. Replace the Lightbox path for clippings with the Case_Card.
    - Pin the three photos, the three scraps and the Ashford Cross map; draw red and black threads; add sticky notes, marker circles, pencil dates and the cork background.
    - Trial_Knot: faint glint on hover only; activating it awards `the-trial` through `ShardTrigger`.
    - Switch the 1931 and 1984 clipping `BloodEdge` calls to `BloodAsset`.
    - Below about 700px stack clues in one column and hide the SVG threads.
    - Self-host Special Elite.
    - _Requirements: 1.10, 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.10, 13.1, 13.2, 13.3, 13.4, 13.5, 13.8, 13.9, 13.10, 13.11, 13.12, 13.13_

  - [x] 8.5 Write Exposed tests
    - Case_Card opens on click and on Enter, only one open at a time, Escape closes and restores focus, `role="dialog"` with an accessible name, no blood in Case_Cards.
    - `wall.test.ts`: every thread ends at the Hub, five red and three black, no thread crosses another card's rectangle, knot below the Hub.
    - Knot activation awards `the-trial`; the Gazette clippings carry a blood asset.
    - _Requirements: 1.10, 12.6, 12.7, 12.8, 12.9, 12.10, 13.4, 13.5, 13.7, 13.8, 13.10_

- [x] 9. Martha's page
  - [x] 9.1 Add the clue timer rule
    - Create `rules/clueTimer.ts` with `ClueState`, `nextClueEnabled(state, now)` (60 000 ms, level below 3) and `advanceClue(state, now)`.
    - _Requirements: 14.4, 14.5, 14.6, 14.7_

  - [x] 9.2 Add Martha clue content
    - Create `content/archive/marthaClues.ts` with `{ id, name, riddle, nudge, place }` for the six `PanelId`s, with exact text from `docs/exposed-and-clues.md`.
    - _Requirements: 14.2, 14.3_

  - [x] 9.3 Create the `MarthaPage` dialog
    - Add `components/archive/Shards/MarthaPage.tsx`: `role="dialog"` with an accessible name, Reenie Beanie, blue ink, torn paper, no blood, no occult marks. Show every unfound riddle at once; "Another hint" and "Show me" are `disabled` until the timer rule enables them; found shards are crossed with `<s>`.
    - A 1s `setInterval` runs only while open and is cleared on close and unmount. State stays in React only.
    - Escape and a visible close button close it and return focus to the opener.
    - _Requirements: 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8, 14.9, 14.10, 14.11, 14.12, 14.13_

  - [x] 9.4 Wire the Martha page into the shell
    - In `PageShell`, open `MarthaPage` from the `ShardCounter` and from a new "Martha's page" tab beside it, and return focus to the opener.
    - _Requirements: 14.1, 14.10_

  - [x] 9.5 Write Martha page tests
    - Fake timers: "Another hint" disabled at 59s and enabled at 60s; "Show me" enabled 60s after the nudge appears.
    - Found shards are crossed through; Escape closes and returns focus; dialog role and name; no blood asset; the six names are listed.
    - _Requirements: 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8, 14.10, 14.11, 14.12_

- [x] 10. Peter's Cross
  - [x] 10.1 Move the trigger to Elias's neck cross
    - In `ShepherdsPage.tsx`, give the `ShardTrigger` the class `am-shepherds__neck-cross`, a transparent button positioned by percentages over the cross at the neck in the last portrait, with a faint hover glint only and an accessible name that does not name the shard.
    - Remove the `am-shepherds__shadow` element and styles. Keep `peters-cross` in `panels.ts`.
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5_

  - [x] 10.2 Update every description of the old location
    - Grep `shadow` in `content/archive/*`, `docs/exposed-and-clues.md`, `docs/escape-games.md`, `docs/lore-files.md` and tests. Replace with "the cross at Elias's neck in the last portrait".
    - _Requirements: 15.6_

  - [x] 10.3 Write Peter's Cross tests
    - The trigger sits inside the last portrait and awards `peters-cross`, no `am-shepherds__shadow` remains, it is keyboard operable, and the old wording is absent from content.
    - _Requirements: 15.1, 15.2, 15.3, 15.5, 15.6_

- [x] 11. Daylight page
  - [x] 11.1 Hide the sound toggle and Escape for `morning`
    - In `PageShell.tsx`, hide the sound toggle and the Escape or Leave control when `morning` is set. Change nothing for other pages.
    - _Requirements: 16.1, 17.13_

  - [x] 11.2 Restyle `DaylightPage`
    - CSS: headline Cormorant Garamond 600 large; essay Inter 1.125rem and line-height 1.7; large italic serif pull quote; soft dot grid, warm gradients and paper grain background; zero transitions under reduced motion.
    - TSX: warning signs become an `<ol>` of numbered cards with `aria-hidden` line icons. Keep the text, `crossNote` and "To morning" button unchanged. No church or cult imagery, sigil or blood.
    - _Requirements: 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8, 16.9, 16.10, 16.11_

  - [x] 11.3 Write Daylight tests
    - No sound toggle and no Escape control; "To morning" navigates to `/`; five numbered cards; no `BloodAsset` or sigil.
    - Other archive pages still show the sound toggle.
    - _Requirements: 16.1, 16.5, 16.7, 16.8, 16.11, 17.13_

- [x] 12. Safety and regression tests
  - [x] 12.1 Add cross-cutting safety tests
    - New decorative elements are `aria-hidden`; no new `fetch` or analytics calls (grep test); join-first redirect to `/join` still works and judge mode bypasses it.
    - Existing `GlitchController` and `atmosphere.exclusions.test.tsx` suites still pass; Martha content and scripture carry no blood.
    - Scripture text is unchanged except Lucia's deliberate misquotes.
    - _Requirements: 17.1, 17.2, 17.5, 17.7, 17.9, 17.11, 17.13, 17.14, 17.15, 18.3_

- [x] 13. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 14. Run `tsc`, tests, lint and build, then report
  - Run `npx tsc -b`, `npx vitest --run`, `npm run lint` and `npm run build`. Fix every failure caused by this batch.
  - Review `git diff --stat` to confirm no unnamed area changed.
  - Report the result of each command, every file this batch could not finish, and every asset still missing (including `pose_landmarker_lite.task` URL and size if absent).
  - _Requirements: 9.15, 18.1, 18.5, 18.6_

## Notes

- Every task and sub-task is required, including tests. There are no optional markers.
- Property-based testing is not used, because the design has no Correctness Properties section. Tests are example-based and table-driven.
- Do not run dev servers from the agent. Use `--run` for vitest.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "2.1", "3.1", "3.2", "5.1", "5.2", "7.1", "8.1", "9.1", "9.2", "10.1", "11.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "3.3", "4.1", "6.1", "8.2", "8.3", "9.3", "10.2", "11.2"] },
    { "id": 3, "tasks": ["3.4", "7.2"] },
    { "id": 4, "tasks": ["6.2", "7.3", "8.4", "9.4"] },
    { "id": 5, "tasks": ["2.4", "3.5", "4.2", "6.3", "8.5", "9.5", "10.3", "11.3"] },
    { "id": 6, "tasks": ["12.1"] },
    { "id": 7, "tasks": ["13"] },
    { "id": 8, "tasks": ["14"] }
  ]
}
```
