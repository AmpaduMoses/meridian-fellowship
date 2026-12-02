# Implementation Plan: Phase 3: The Antimeridian archive

## Overview

Build the dark-side archive as a lazily loaded `antimeridian/*` route group inside the existing `src/App.tsx`, with no change to any existing light-side file other than that one new route. Work proceeds foundation-first: route scaffolding and pure rule modules, then shared chrome and ornaments, then each room in file order, then the escape trials and endings, then the cross-cutting test suites (content fixtures, routing, accessibility, privacy). Property-based tests sit next to the rule module they cover so regressions in the game logic are caught immediately.

## Tasks

- [x] 1. Add `fast-check` and scaffold the archive module tree
  - Add `fast-check` as a dev dependency in `package.json`
  - Create the empty directory structure: `src/features/archive/`, `src/features/archive/rules/`, `src/features/archive/audio/`, `src/components/archive/`, `src/content/archive/`, `src/pages/archive/`, `src/styles/`
  - Copy `lovable-reference/public/fonts/PrinceValiant.ttf` to `public/fonts/PrinceValiant.ttf`
  - _Requirements: 3.3_

- [x] 2. Pure rule module: shattered window
  - [x] 2.1 Create `src/features/archive/rules/shatteredWindow.ts` with `PanelId` (`'the-wolf' | 'the-last-supper' | 'the-kiss' | 'the-denial' | 'the-trial' | 'peters-cross'`), `isPanelId`, `windowProgress`
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8_
  - [ ]* 2.2 Write unit tests for `windowProgress` porting the reference cases (0 of 6, 5 of 6 unrestored, 6 of 6 restored) and asserting the six kebab-case ids and the panel display-name order: The Wolf, The Last Supper, The Kiss, The Denial, The Trial, Peter's Cross
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_
  - [ ]* 2.3 Write property test for window progress (generating ids from the six kebab-case `PANEL_IDS` plus junk strings)
    - **Property 1: Window progress counts only valid panels**
    - **Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7**
  - [ ]* 2.4 Write property test for the junk-id metamorphic property (junk is never one of the six kebab-case ids)
    - **Property 2: Adding junk ids never changes window progress (metamorphic)**
    - **Validates: Requirements 7.7**

- [x] 3. Pure rule module: mirror rite
  - [x] 3.1 Create `src/features/archive/rules/mirrorRite.ts` with `Touch`, `RiteOutcome`, `TRUE_SIGN`, `RITE_OF_DEPARTURE`, `riteOutcome`
    - _Requirements: 21.10, 21.11, 21.12, 21.13, 21.14, 21.15_
  - [ ]* 3.2 Write unit tests porting the reference's four cases (true sign, rite of departure, any other four touches, fewer than four)
    - _Requirements: 21.11, 21.12, 21.13, 21.14_
  - [ ]* 3.3 Write property test for rite outcome
    - **Property 4: Rite outcome is a total, exact-match function**
    - **Validates: Requirements 21.11, 21.12, 21.13, 21.14**

- [x] 4. Pure rule module: the three trials
  - [x] 4.1 Create `src/features/archive/rules/wayOut.ts` with `ExaminationState`, `answerExamination`, `BELL_ECHOES`, `bellAnswer`, `watchersProgress` (the `EXAMINATION` question data moves to a content file in task 6)
    - _Requirements: 25.3, 25.4, 25.6, 25.7, 26.6, 27.8, 27.9, 27.10_
  - [ ]* 4.2 Write unit tests porting the reference's Examination, Bell and Watchers cases
    - _Requirements: 25.3, 25.4, 25.6, 25.7, 26.6, 27.8, 27.9, 27.10_
  - [ ]* 4.3 Write property test for examination state transitions
    - **Property 5: Examination advances only on a correct answer and resets on any wrong answer**
    - **Validates: Requirements 25.3, 25.4, 25.6, 25.7**
  - [ ]* 4.4 Write property test for the passed-state fixed point
    - **Property 6: A passed examination is a fixed point**
    - **Validates: Requirements 25.7**
  - [ ]* 4.5 Write property test for bell answer
    - **Property 7: Bell answer requires exactly one more finger than the round's echoes**
    - **Validates: Requirements 26.6**
  - [ ]* 4.6 Write property test for watchers progress
    - **Property 8: Watchers progress is bounded and follows the hold/eye rule**
    - **Validates: Requirements 27.8, 27.9, 27.10**

- [x] 5. Pure rule module: member formatting
  - [x] 5.1 Create `src/features/archive/rules/member.ts` with `DEFAULT_FULL_NAME`, `formatJoinedAt`, `normalizeName`
    - _Requirements: 9.4, 9.5, 9.6, 9.10_
  - [ ]* 5.2 Write unit tests porting the reference's sample-name and formatting cases
    - _Requirements: 9.6_
  - [ ]* 5.3 Write property test for name normalisation
    - **Property 9: Name normalisation strips and rejects blank input**
    - **Validates: Requirements 9.4, 9.5**
  - [ ]* 5.4 Write property test for joined-time formatting
    - **Property 10: Joined-time formatting is a faithful, stable rendering of the Date**
    - **Validates: Requirements 9.6**

- [x] 6. Checkpoint — rule modules
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Routing scaffold and archive-wide content
  - [x] 7.1 Create `src/features/archive/routes.ts` with `ARCHIVE_BASE`, `ArchiveRouteKey` and `archivePath`
    - _Requirements: 1.9_
  - [x] 7.2 Create `src/features/archive/cx.ts` (tiny class-name joiner) and `src/features/archive/playerName.ts` (`readPlayerName` reading `sessionStorage` key `meridian.playerName` inside a try/catch)
    - _Requirements: 9.2, 34.3_
  - [x] 7.3 Create `src/content/archive/lore.ts` with `FILES` (9 entries), `SHEPHERDS` (5 entries), `DOSSIER_HEADINGS` (5 entries), `VISITOR`, `CHURCH_HOME`
    - _Requirements: 11.4, 14.6, 19.2, 28.10, 31.4_
  - [x] 7.4 Create `src/content/archive/verses.ts` with the `ScriptureVerse` type and `VERSES` for the 12 KJV references used as Scripture blocks plus Ruth 1:16-17, and `src/content/archive/verses.fixture.ts` with an independently transcribed copy of the same 13 texts for the exact-wording test
    - _Requirements: 15.11, 31.5, 32.1, 32.4_
  - [x] 7.5 Create `src/content/archive/panels.ts` with `Panel`, `PANELS` (6 entries in window order: The Wolf `the-wolf` (Lightbearers), The Last Supper `the-last-supper` (Correspondence), The Kiss `the-kiss` (Correspondence), The Denial `the-denial` (Lightbearers), The Trial `the-trial` (The Exposed), Peter's Cross `peters-cross` (The Shepherds), each with room, route and glass token) and `PANEL_IDS`; the old ids `vigil`, `harvest`, `garden`, `deep`, `veil` and `dawn` are not used anywhere
    - _Requirements: 6.1, 6.8_
  - [x] 7.6 Write a content test asserting each `VERSES` entry equals its `verses.fixture.ts` counterpart character for character, and that `VERSES` Ruth 1:16-17 equals the exact string in Requirement 15.11 (required, not optional)
    - **Validates: Requirements 32.1, 32.2, 32.4**
  - [ ]* 7.7 Write a content test asserting `PANELS` ids are exactly `the-wolf`, `the-last-supper`, `the-kiss`, `the-denial`, `the-trial`, `peters-cross` in that order with the display names The Wolf, The Last Supper, The Kiss, The Denial, The Trial, Peter's Cross, and that each id is used by exactly one `ShardTrigger` in the page sources
    - **Validates: Requirements 6.1, 36.4, 36.9**

- [x] 8. Dark stylesheet: tokens, fonts and utilities
  - [x] 8.1 Create `src/styles/antimeridian.css` with the `@import` for the Google Fonts request, the Prince Valiant `@font-face`, and the `.am-root` token block (dark palette and all font tokens) from the design's Tokens and Fonts sections
    - _Requirements: 2.1, 2.5, 2.9, 2.10, 3.1, 3.2, 3.4, 3.7, 3.8, 3.9, 3.10, 10.1_
  - [x] 8.2 Add the `.am-root.am-morning` override block and the `am-body` rule
    - _Requirements: 2.6, 28.1, 28.2_
  - [x] 8.3 Add the `am-` utility classes (engraved, engraved-sm, paper, airmail, cream, lucia-script, shard-trigger, daylight-glow, dawn-reveal, frame-void, to-white, gold-rule, brass, plaque, wax, candle-glow, fade-line, shard, stone-wall, stone-floor, fog, dust, light-flood, flood-flash, door-leaf, door-light, btn-rite, scene-fade, scene-rise, scene-calm, exhibit, gilt, smoke) and their keyframes, all `am-`-prefixed
    - _Requirements: 2.2, 2.3, 2.4, 2.8_
  - [x] 8.4 Add the `@media (prefers-reduced-motion: reduce)` block disabling candle flicker, smoke, fog, dust, shard pulse and fade-up, and softening the flood-flash per Requirement 11.9
    - _Requirements: 33.3, 11.9, 11.10_
  - [ ]* 8.5 Write a test that no file under `src/`, `public/` or `index.html` contains the string "UnifrakturMaguntia"
    - **Validates: Requirements 3.5**

- [x] 9. Checkpoint — stylesheet loads without touching the light side
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Shards context and trigger
  - [x] 10.1 Create `src/components/archive/Shards/ShardsContext.tsx` (`ShardsProvider`, `useShards`) and `ShardTrigger.tsx` (a native `button` with a caller-supplied neutral `aria-label`, `data-shard-target` set to the kebab-case Panel id, no resting highlight)
    - _Requirements: 6.2, 6.3, 6.4, 6.5, 6.6, 6.7_
  - [x] 10.2 Create `src/components/archive/Shards/ShardCounter.tsx` rendering the `windowProgress` label with `aria-live="polite"`, and `Shards.css` with a faint hover glint of 200ms or less on `ShardTrigger` (no resting glow or pulse; instant and static under `prefers-reduced-motion`)
    - _Requirements: 6.7, 6.10, 6.11_
  - [ ]* 10.3 Write unit tests: `recover` is idempotent, `reset` clears, `useShards` throws outside its provider, and `ShardTrigger` renders a keyboard-activatable button whose accessible name does not contain "shard"
    - _Requirements: 6.2, 6.3, 6.4_
  - [ ]* 10.4 Write property test for recover idempotence
    - **Property 3: Recovering a panel twice is the same as once (idempotence)**
    - **Validates: Requirements 6.3**

- [x] 11. Member context
  - [x] 11.1 Create `src/components/archive/Member/MemberContext.tsx` (`MemberProvider` accepting `seedName`, `useMember`) and `JoinedLine.tsx`
    - _Requirements: 9.1, 9.2, 9.3, 9.7, 9.8, 9.9_
  - [ ]* 11.2 Write unit tests: seeds from `seedName` when present else `DEFAULT_FULL_NAME`, `issueCard` with blank input is a no-op, `JoinedLine` shows "recording…" before `joinedAt` is set
    - _Requirements: 9.2, 9.4, 9.5, 9.7_

- [x] 12. Sound context and bell audio
  - [x] 12.1 Create `src/features/archive/audio/SoundContext.tsx` (`SoundProvider` defaulting to enabled, `useSound`) and `src/features/archive/audio/bell.ts` (`ringBell`, constructing `AudioContext` only when called and only if supported)
    - _Requirements: 33.4, 33.5, 26.9_
  - [ ]* 12.2 Write unit tests: no `AudioContext` constructed on import, `ringBell` schedules the requested number of strikes, `ringBell` no-ops when `AudioContext` is undefined
    - _Requirements: 26.4, 26.9, 33.4_

- [x] 13. Ornaments
  - [x] 13.1 Create `src/components/archive/Ornaments/` with `Sigil.tsx`, `InvertedCross.tsx`, `WaxSeal.tsx`, `EmptyFrame.tsx` (with the `image`/`imageAlt`/`onError`-fallback behaviour), `PaperFrame.tsx`, `Paperclip.tsx`, `Rules.tsx` (`GoldRule`, `DiamondRule`, `SigilDivider`), `Scripture.tsx`, `index.ts`, and `Ornaments.css`
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 30.2_
  - [ ]* 13.2 Write unit tests: `Sigil` flips with `inverted`, `EmptyFrame` falls back to the void placeholder on image error, `Scripture` renders the reference verse and attribution format
    - _Requirements: 5.2, 5.6, 5.8_

- [x] 14. Checkpoint — shards, member, sound and ornaments
  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. StainedWindow component
  - [x] 15.1 Create `src/components/archive/StainedWindow/geometry.ts` with the pure geometry builders ported from the reference (`buildGeometry`, `quarries`, `remnants`, `SPLINTERS`, `DUST`, `CANDLES`)
    - _Requirements: 8.1_
  - [x] 15.2 Create `src/components/archive/StainedWindow/StainedWindow.tsx` and `StainedWindow.css` drawing the SVG from the geometry, fading in recovered panels and oculi, with the reduced-motion rule
    - _Requirements: 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8_
  - [ ]* 15.3 Write a unit test asserting the `aria-label` lists all six panel names and the restored count

- [x] 16. ChurchGrounds component
  - [x] 16.1 Create `src/content/archive/grounds.ts` with the title, caption, map labels, aria-label and paragraph copy
    - _Requirements: 29.3, 29.4, 31.1_
  - [x] 16.2 Create `src/components/archive/ChurchGrounds/ChurchGrounds.tsx` and `.css` drawing the 400×300 map from that content
    - _Requirements: 29.1, 29.2_

- [x] 17. PageShell chrome
  - [x] 17.1 Create `src/content/archive/shell.ts` with `BRAND`, `NAV_ITEMS`, `FOOTER`, `A11Y_LABELS`
    - _Requirements: 4.1, 4.2, 4.5, 4.9, 4.10, 31.1_
  - [x] 17.2 Create `src/components/archive/PageShell/Brand.tsx`, `Scene.tsx`, `SoundToggle.tsx`, `LeaveControl.tsx`
    - _Requirements: 4.1, 4.9, 4.10, 4.13, 4.14_
  - [x] 17.3 Create `src/components/archive/PageShell/PageShell.tsx` assembling header, nav with `aria-current`, DiamondRule, main, footer, candle-glow/smoke/dust layers, `ShardCounter`, `SoundToggle`, `LeaveControl`, and the `morning` branch that omits chrome per Requirement 4.8
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.11, 35.6, 35.7_
  - [x] 17.4 Create `src/components/archive/PageShell/PageHeading.tsx` and `Exhibit.tsx`
    - _Requirements: 4.12_
  - [x] 17.5 Create `src/features/archive/usePageMeta.ts`
    - _Requirements: 1.8_
  - [ ]* 17.6 Write unit tests: nav link gets `aria-current="page"` on match, `morning` mode omits header/footer/candle-glow but keeps SoundToggle and LeaveControl, `LeaveControl` navigates to `/`
    - _Requirements: 4.3, 4.8, 4.11, 35.4, 35.5_

- [x] 18. Archive layout and router
  - [x] 18.1 Create `src/features/archive/ArchiveLayout.tsx`: mounts `SoundProvider > MemberProvider > ShardsProvider`, adds/removes `am-body` on `document.body`, seeds `MemberProvider` from `readPlayerName()`, scrolls to top or to the URL hash on route change, renders `<Outlet />`
    - _Requirements: 1.2, 1.6, 2.6, 9.2, 35.5_
  - [x] 18.2 Create `src/pages/archive/ArchiveNotFoundPage.tsx` (archive-styled, link to `/antimeridian`)
    - _Requirements: 1.4_
  - [x] 18.3 Create `src/features/archive/ArchiveRoutes.tsx` importing `antimeridian.css` once and declaring the 14 core lazy page routes (the Bell and Watchers routes are added only by optional tasks 39.2 and 40.2) plus the not-found route, wrapped in `ArchiveLayout`
    - _Requirements: 1.1, 1.3, 2.9_
  - [x] 18.4 Edit `src/App.tsx` to add one lazy `Route path="antimeridian/*"` sibling to the existing light-side layout route, inside a `Suspense`
    - _Requirements: 1.2, 1.3, 1.5_
  - [ ]* 18.5 Write `src/features/archive/ArchiveRoutes.test.tsx` rendering each of the 14 core paths in a `MemoryRouter` and asserting a heading renders and the not-found heading does not; add a 15th case for an unknown path asserting the not-found heading does render (the `the-bell` and `the-watchers` paths are included only WHERE those pages are built)
    - **Validates: Requirements 1.1, 1.4, 36.3**

- [x] 19. Checkpoint — archive mounts and routes without touching the light side
  - Ensure all tests pass, ask the user if questions arise.

- [x] 20. Home page (the shattered window)
  - [x] 20.1 Create `src/content/archive/home.ts` with the intro sentence, title, fading lines, door copy, reset label and sealed text
    - _Requirements: 11.2, 11.3, 11.7, 31.1_
  - [x] 20.2 Create `src/pages/archive/ArchiveHomePage.tsx` and `.css`: stone-wall hero with `StainedWindow`, fading title block, `SigilDivider`, seven doorways from `FILES.slice(0, 7)`, "Shatter it again" button, the gated Way Out door with the softened light flood, and the closing `Scripture` for Luke 8:17
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8, 11.9, 11.10_
  - [ ]* 20.3 Write unit tests: door is sealed and link-less while `restored` is false, door opens and links to Way Out once all six kebab-case Panel ids are in `found`, reduced-motion renders the final door/flood state with no transition
    - _Requirements: 11.7, 11.8, 11.10_

- [x] 21. Archives page (File I)
  - [x] 21.1 Create `src/content/archive/archives.ts` with the heading copy, four object Exhibits, six ledger lines and the admitted-row template
    - _Requirements: 12.1, 12.3, 12.4, 31.1_
  - [x] 21.2 Create `src/pages/archive/ArchivesPage.tsx` and `.css`: eight tilted folder cards from `FILES.slice(1)`, the four Exhibits, the "Files issued" ledger Exhibit with the live `fullName`/`joinedAt` row, `ChurchGrounds`, and `Scripture` for 1 Corinthians 13:12
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7_

- [x] 22. Writings page (File II)
  - [x] 22.1 Create `src/content/archive/writings.ts` with the record fields, labels and the three Observations paragraphs
    - _Requirements: 13.2, 13.3, 13.5, 31.1_
  - [x] 22.2 Create `src/pages/archive/WritingsPage.tsx` and `.css`: the typed form with the stamp, the definition list reading `fullName`/`joinedAt` from `useMember()`, the empty portrait `PaperFrame`, the Observations paragraphs, the "BOUND" seal and the "Collect your card →" link
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5, 13.6, 13.7_

- [x] 23. Rituals page (File III)
  - [x] 23.1 Create `src/content/archive/rituals.ts` with the four instruments (`image: string | null`), the five vigil steps, and the three 1931 register names
    - _Requirements: 14.2, 14.3, 14.6, 31.1_
  - [x] 23.2 Create `src/pages/archive/RitualsPage.tsx` and `.css`: four instrument cards (image or Placeholder), the Order of the Midnight Vigil, the `#rite-of-departure` article with `InvertedCross`, the four `RITE_OF_DEPARTURE` touches and the "Perform the rite" link to Kept, the 1931 register table, and `Scripture` for Psalm 139:12
    - _Requirements: 14.1, 14.2, 14.3, 14.4, 14.5, 14.6, 14.7, 14.8_

- [x] 24. Checkpoint — Files I to III render end to end
  - Ensure all tests pass, ask the user if questions arise.

- [x] 25. Lucia's notes component (user-specified typography)
  - [x] 25.1 Add `LUCIA_NOTES` to `src/content/archive/correspondence.ts` with the three notes' paragraphs and scripture lines copied verbatim from the reference `NOTES` array
    - _Requirements: 16.9, 31.1_
  - [x] 25.2 Create `src/components/archive/LuciaNotes/LuciaNotes.tsx` and `.css` implementing the single-column 600px-max-width cards with the exact padding, font-size, line-height, letter-spacing and paragraph/scripture/inter-note gaps from Requirement 16, keeping the per-note tilt as a static transform
    - _Requirements: 16.1, 16.2, 16.3, 16.4, 16.5, 16.6, 16.7, 16.8, 16.10, 16.11_
  - [x] 25.3 Confirm the shared `am-lucia-script` utility (22px, used for "Received by: L.B." and Door 4) is unchanged and add a separate `am-lucia-note` class for the note typography so the two never collide
    - _Requirements: 16.12_
  - [ ]* 25.4 Write a unit test asserting the three notes' paragraph and scripture text equal the reference strings character for character
    - **Validates: Requirements 16.9, 36.4**

- [x] 26. Correspondence page (File IV)
  - [x] 26.1 Add Ruth's letter, Earl's ledger rows, the Wren letter, Martha's 15 notebook entries and the minutes/table-objects copy to `src/content/archive/correspondence.ts`
    - _Requirements: 15.2, 15.3, 15.4, 15.6, 15.7, 15.8, 15.9, 31.1_
  - [x] 26.2 Create `src/pages/archive/CorrespondencePage.tsx` and `.css`: the heading, Ruth's airmail letter in `--am-font-ruth`, Earl's ledger table with blotted empty cells, Thomas Wren's letter to Lucia (Miss Benedetti) on cream paper with the `the-kiss` (The Kiss) `ShardTrigger` on the upside-down brass seal (accessible name "Brass seal"), the `LuciaNotes` component with pressed-herb ornaments, Martha's two-column `cream` notebook with the `the-last-supper` (The Last Supper) `ShardTrigger` on "one place more" in the Wednesday supper line (accessible name "one place more") and the exact-KJV verse entries, the minutes paper, the "Left on the table" Exhibits, and the Ruth 1:16-17 `Scripture` block placed after Ruth's letter caption; neither trigger has a resting highlight
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 15.10, 15.11, 15.12_
  - [ ]* 26.3 Write a unit test asserting the `the-kiss` and `the-last-supper` shard triggers call `recover` with their kebab-case panel ids, are keyboard activatable, have no "shard" in their accessible names, and that Martha's notebook renders Matthew 7:15, 2 Corinthians 11:14, Hebrews 13:8, 1 John 4:1 and John 8:32 with their exact KJV text
    - _Requirements: 15.6, 15.7, 32.1, 32.4_

- [x] 27. Checkpoint — Correspondence and Lucia's notes
  - Ensure all tests pass, ask the user if questions arise.

- [x] 28. Shepherds page (File V)
  - [x] 28.1 Add the Shepherds page copy (eyebrow, intro, "One shepherd. Many names." line) to `src/content/archive/shepherds.ts`
    - _Requirements: 19.1, 19.5, 31.1_
  - [x] 28.2 Create `src/pages/archive/ShepherdsPage.tsx` and `.css`: five `EmptyFrame`s with brass plaques from `SHEPHERDS`, the `peters-cross` (Peter's Cross) `ShardTrigger` (accessible name "Shadow in the portrait frame", no resting highlight) over Elias's shadow in the lower third of the Pastor Elias Wren frame, the hover/focus-revealed hidden line, and `Scripture` for John 10:11
    - _Requirements: 19.1, 19.2, 19.3, 19.4, 19.5, 19.6_
  - [ ]* 28.3 Write unit tests: the hidden line is present in the DOM but visually hidden until focus, and visible under reduced motion; the `peters-cross` trigger calls `recover('peters-cross')` and is keyboard activatable

- [x] 29. Lightbearers data and dossier modal
  - [x] 29.1 Create `src/content/archive/lightbearers.ts` with `LightbearerRecord`, `buildLightbearers(about)` and the `ORDER` mapping table from the design (seven Lightbearers: Pastor Elias Wren plus the six `aboutContent.team` members, no one else), including the pastor's "High Lightbearer" title and the dossier copy: Elias's Lore file deliberately almost empty (header, name, role and the investigator note "Nobody has anything on him.", no headings), and for the other six the five headings' placeholder text, the two filled-in entries for Dmitri's "Known for" and Oluwatosin's "The story", and "[ Note to be written in. ]"
    - _Requirements: 20.3, 20.4, 20.8, 20.9, 20.15, 31.1_
  - [x] 29.2 Create `src/components/archive/DossierModal/DossierModal.tsx` and `.css` following the `Lightbox` focus-trap pattern (portal, `role="dialog"`, focus in on open, Tab trapped, Escape and close button close it, scroll lock, focus returned on close)
    - _Requirements: 20.7_
  - [ ]* 29.3 Write unit tests: focus moves to the close control on open, Tab stays inside the dialog, Escape closes it, focus returns to the opener on close
    - **Validates: Requirements 20.7, 36.7**
  - [ ]* 29.4 Write property test for `buildLightbearers`
    - **Property 11: Lightbearer roles always mirror `revealedRole`, and a missing member always throws**
    - **Validates: Requirements 20.3, 20.4, 20.15**

- [x] 30. Lightbearers page (File VI)
  - [x] 30.1 Create `src/pages/archive/LightbearersPage.tsx` and `.css`: Elias alone on the top row, centred and larger (about 1.4 times the others' portrait width), the six others in a 3-column grid, each `Bearer` with a dark `EmptyFrame` portrait, a brass plaque, a "Lore" button opening `DossierModal`, with the `the-wolf` (The Wolf) `ShardTrigger` on "volk" in Dmitri's "Known for" entry (accessible name "volk") and the `the-denial` (The Denial) `ShardTrigger` on "Not yet." in Oluwatosin's "The story" entry (accessible name "Not yet."), neither with a resting highlight, and `Scripture` for John 1:5
    - _Requirements: 20.1, 20.2, 20.5, 20.6, 20.10, 20.11, 20.13, 20.14_
  - [ ]* 30.2 Write unit tests: each of the six members' rendered role text equals its `aboutContent.team[i].revealedRole` (Whitlock: Keeper of Records; Volkov: Choirmaster of the Vigil; Akintola: The Hand of the Shepherd; Ji-hoon: Keeper of the Way In; Ji-hyun: Keeper of the Way Out; Benedetti: Intake); exactly seven portraits render with Elias alone on the top row; Elias's dossier shows only the header, his name and role, and "Nobody has anything on him."; the two shard triggers call `recover` with `the-wolf` and `the-denial`; and run the existing `About.test.tsx` suite unmodified to confirm the light side still hides every `revealedRole`
    - **Validates: Requirements 20.3, 20.12, 36.5**

- [x] 31. Checkpoint — Files V and VI
  - Ensure all tests pass, ask the user if questions arise.

- [x] 32. The Exposed page and the SAME MAN card
  - [x] 32.1 Add `PINS`, `THREADS` (exactly five pin-to-pin threads in date order: 1931 to 1958, 1958 to 1983, 1983 to SAME MAN, SAME MAN to 1984, 1984 to 2009), `CLIPPINGS`, `SAME_MAN` (headline "HE IS THE SAME MAN", body "Five pastors. The same eyes. The same ring.", hint "SOMETHING GLINTS WHERE THE THREADS MEET"; no shard fields) and `THREAD_KNOT` (labels "A knot in the red thread" and "A knot in the red thread. Shard recovered.", panel id `the-trial`) to `src/content/archive/exposed.ts` per the design's data model
    - _Requirements: 17.2, 17.3, 17.5, 17.8, 17.10, 18.2, 18.3, 18.4, 18.8, 31.1_
  - [x] 32.2 Create `src/components/archive/Exposed/wall.ts` with the pure helpers `pinPoint(pin)` and `knotPoint(from, to)` (midpoint of the 1984 to 2009 thread), so the Thread_Knot position is computed from the pins and not hard-coded
    - _Requirements: 17.5, 17.6_
  - [x] 32.3 Create `src/pages/archive/ExposedPage.tsx` and `.css`: the five pinned Gazette clippings in reading order, the `SAME_MAN_Card` between the 1983 (Ruth) and 1984 (Daniel Price) clippings using the shared `am-paper` class with the headline/body/hint styling and no shard, no glass graphic, no glow and no interactive control, the red-thread SVG overlay drawing exactly five threads from `THREADS`, the Thread_Knot (the `the-trial` (The Trial) `ShardTrigger`, accessible name "A knot in the red thread", no resting highlight, at most a faint hover glint, static under reduced motion) at the midpoint of the 1984 to 2009 thread and reachable by keyboard, the narrow-screen stacked fallback that keeps the knot as its own control between 1984 and 2009, the three table Exhibits, and `Scripture` for Matthew 10:26
    - _Requirements: 17.1, 17.2, 17.3, 17.4, 17.5, 17.6, 17.7, 17.8, 17.9, 17.10, 17.11, 17.12, 17.13, 18.1, 18.5, 18.6, 18.7_
  - [ ]* 32.4 Write unit tests: the SAME_MAN_Card headline/body/hint render the Requirement 18 text exactly and the card contains no `button` and no `[data-shard-target]`; it sits between the 1983 and 1984 clippings in DOM order; `THREADS` has exactly five entries and the wall SVG renders five threads; the knot (`data-shard-target="the-trial"`) sits between the 1984 and 2009 clippings, is reachable by Tab, activates with Enter and Space, calls `recover('the-trial')` and updates the counter label, and a second activation does not double-count
    - **Validates: Requirements 17.5, 17.6, 17.8, 17.9, 17.10, 18.2, 18.3, 18.4, 18.5, 36.4**

- [x] 33. Membership page (File IX)
  - [x] 33.1 Add the Membership page copy and helper text to `src/content/archive/membership.ts`
    - _Requirements: 22.1, 22.4, 22.6, 31.1_
  - [x] 33.2 Create `src/pages/archive/MembershipPage.tsx` and `.css`: the "Full name" form calling `issueCard`, the three list lines, the black-and-gold card with the Sigil, `fullName`, "Member No. 1204", `JoinedLine` and "Received by: L.B." in the `am-lucia-script` class, and the "kept in this tab only" helper text
    - _Requirements: 22.1, 22.2, 22.3, 22.4, 22.5, 22.6, 22.7_

- [x] 34. Mirror Room page (File VIII): click fallback first, then the webcam sign of the cross
  - [x] 34.1 Add the Mirror Room copy (including "No camera? Touch the four lights.") and the four `LIGHTS` positions to `src/content/archive/mirror.ts`
    - _Requirements: 21.1, 21.2, 21.4, 31.1_
  - [x] 34.2 Create `src/pages/archive/MirrorRoomPage.tsx` and `.css` (the click fallback, built first and always present): the oval brass mirror with the four light buttons, the touch sequence with order numbers, the live region text, navigation to Daylight/Kept via `riteOutcome`, the "Nothing answers." message, and "Lower your hand and begin again"
    - _Requirements: 21.1, 21.2, 21.3, 21.4, 21.5, 21.6, 21.7, 21.8, 21.9, 21.16_
  - [ ]* 34.3 Write unit tests for the three outcomes (true sign navigates to Daylight, Rite of Departure navigates to Kept, any other four touches shows "Nothing answers." and stays) using `MemoryRouter`
    - **Validates: Requirements 21.6, 21.7, 21.8, 36.3**
  - [x] 34.4 Create the pure camera rule module `src/features/archive/rules/signOfCross.ts` (no React, DOM or MediaPipe imports): `HandSample`, `Zone`, `ZONES` (ellipses centred on the four `LIGHTS`, `rx` 0.12, `ry` 0.16), `DWELL_MS` (400), `IDLE_RESET_MS` (10000), `SignState`, `INITIAL_SIGN`, `zoneAt`, `stepSign` (dwell counting, no immediate repeat of the same zone, stops at four touches, idle reset) and `cameraTouches` (forehead, chest, right, left is rewritten to `TRUE_SIGN`; every other sequence unchanged)
    - _Requirements: 37.7, 37.8, 37.9, 37.10, 37.11, 37.12, 37.19_
  - [ ]* 34.5 Write unit tests for `signOfCross`: zone centres equal the `LIGHTS` positions, both accepted orderings give `TRUE_SIGN`, the Rite of Departure stays "kept" through `riteOutcome`, a 399ms dwell does not count and a 400ms dwell does, the idle reset clears after 10 seconds, and `cameraTouches` leaves click-style sequences unchanged
    - _Requirements: 37.8, 37.9, 37.10, 37.11, 37.12_
  - [ ]* 34.6 Write property test for the accepted camera orderings
    - **Property 12: Both accepted camera orderings map to the true sign**
    - **Validates: Requirements 37.8, 37.10, 37.11, 37.13**
  - [ ]* 34.7 Write property test for zone membership
    - **Property 13: A hand position belongs to at most one zone**
    - **Validates: Requirements 37.8, 37.9**
  - [ ]* 34.8 Write property test for dwell and sequence invariants
    - **Property 14: Brief passes never count and the sequence stays well formed**
    - **Validates: Requirements 37.8, 37.9, 37.12, 37.13**
  - [x] 34.9 Add the camera dependency and self-hosted assets: add `@mediapipe/tasks-vision` to `package.json`; add `scripts/copy-mediapipe-wasm.mjs` that copies `node_modules/@mediapipe/tasks-vision/wasm/` to `public/mediapipe/wasm/` and run it from `postinstall` and `prebuild`; git-ignore `public/mediapipe/wasm/`; place the Hand Landmarker model at `public/mediapipe/hand_landmarker.task`; append `MEDIAPIPE_WASM_PATH`, `MEDIAPIPE_MODEL_PATH` and `CAMERA_COPY` (Begin, Stop camera, guide line, "Camera on. Nothing is recorded or sent.", and the four fallback messages) to `src/content/archive/mirror.ts`
    - _Requirements: 37.4, 37.6, 37.14, 37.18, 31.1_
  - [x] 34.10 Create `src/features/archive/camera/useHandTracker.ts`: `CameraStatus`, `begin()` (the only place that calls `getUserMedia`, video only and `audio: false`; maps `NotAllowedError` and `SecurityError` to `denied`, `NotFoundError` and `OverconstrainedError` to `not-found`, a missing `mediaDevices` to `unsupported`), a dynamic `import('@mediapipe/tasks-vision')` after permission, `FilesetResolver.forVisionTasks(MEDIAPIPE_WASM_PATH)` and `HandLandmarker` (`numHands` 1, `runningMode` VIDEO, GPU delegate with a CPU retry, model from `MEDIAPIPE_MODEL_PATH`), a frame loop of about 15 fps that turns landmarks 0, 5, 9 and 17 into one mirrored `HandSample` per frame and keeps no frame, and an idempotent `stop()` that stops every track, cancels the loop, closes the landmarker and clears `srcObject`, also run on unmount, `pagehide` and hidden `visibilitychange`; any load failure stops the stream and sets `load-failed`
    - _Requirements: 37.2, 37.3, 37.4, 37.5, 37.6, 37.7, 37.14, 37.16_
  - [x] 34.11 Create `src/components/archive/MirrorCamera/MirrorCamera.tsx` and `.css` and wire it into `MirrorRoomPage.tsx`: a keyboard-operable "Begin" button (no permission request before it is activated), a mirrored muted `playsInline` preview with an `aria-label` and the four guide zones, a text status, a polite live region for the denied / not-found / load-failed / unsupported messages from `CAMERA_COPY`, a "Stop camera" button while running, camera touches appended through `stepSign` and `cameraTouches` to the same `touches` state as the clicks so `riteOutcome` decides Daylight, Kept or "Nothing answers.", the camera stopped when four touches are complete, and the four lights always working
    - _Requirements: 37.1, 37.2, 37.3, 37.13, 37.14, 37.15, 37.16, 37.17, 37.18, 35.1, 21.16_
  - [ ]* 34.12 Write a camera privacy and cleanup test with mocked `getUserMedia` and a mocked `@mediapipe/tasks-vision`: no `getUserMedia` call before "Begin"; denied, not-found and load-failed show their messages and leave the four lights working; every mocked track is stopped on "Stop camera", on unmount and after the fourth touch; spies on `fetch`, `navigator.sendBeacon`, `WebSocket`, `MediaRecorder` and canvas export record zero calls carrying video or landmarks
    - **Validates: Requirements 37.2, 37.6, 37.14, 37.16, 34.1, 34.5**

- [x] 35. Kept page (the binding ending)
  - [x] 35.1 Add the Kept page copy to `src/content/archive/kept.ts`
    - _Requirements: 23.1, 31.1_
  - [x] 35.2 Create `src/pages/archive/KeptPage.tsx` and `.css`: the certificate with the double border, `fullName` in red, `JoinedLine`, "Received by: L.B.", the "BOUND" `WaxSeal`, and "Return to your seat" linking to the Archive home
    - _Requirements: 23.1, 23.2, 23.3, 23.4_

- [x] 36. Checkpoint: Files VII to IX, the Mirror Room (click fallback and webcam check) and the Kept ending
  - Ensure all tests pass, ask the user if questions arise.

- [x] 37. The Way Out hub
  - [x] 37.1 Add the Way Out page copy and the four `DOORS` definitions (`open: true` for Door 1 and Door 4, `open: false` for Door 2 and Door 3 until their optional pages are built; sealed text "Not yet open.") to `src/content/archive/wayOut.ts`
    - _Requirements: 24.1, 24.2, 24.3, 24.6, 24.8, 31.1_
  - [x] 37.2 Create `src/pages/archive/WayOutPage.tsx` and `.css`: the four gothic-arch brass doors; Door 1 links to Examination; Door 4 is in `am-lucia-script` and links to Rituals with the `rite-of-departure` hash; a door with `open: false` renders sealed with "Not yet open.", no link, no tab stop and `aria-disabled="true"`; reachable regardless of shard count, and the Examination door alone or Door 4 alone must still reach the Mirror Room, Daylight and Kept
    - _Requirements: 24.1, 24.2, 24.3, 24.4, 24.5, 24.6, 24.7_

- [x] 38. Examination page (Door 1)
  - [x] 38.1 Add `EXAMINATION` (three questions, four answers each, correct indices 0/1/2, exact KJV wording) to `src/content/archive/wayOut.ts`
    - _Requirements: 25.2, 25.8, 31.1_
  - [x] 38.2 Create `src/pages/archive/ExaminationPage.tsx` and `.css`: the question/answer UI calling `answerExamination`, the "Ji-hyun has noticed you." assertive live region, and navigation to Mirror Room on `passed`
    - _Requirements: 25.1, 25.2, 25.3, 25.4, 25.5, 25.6, 25.7_

- [ ]* 39. Bell page (Door 2, deferred)
  - [ ]* 39.1 Create `src/pages/archive/BellPage.tsx` and `.css`: the "Ring the bell" and finger buttons, the round counter in a live region, sound-off visible echo count fallback, and navigation to Mirror Room after round 3
    - _Requirements: 26.1, 26.2, 26.3, 26.4, 26.5, 26.6, 26.7, 26.8, 26.9, 26.10_
  - [ ]* 39.2 Register the lazy `the-bell` route in `src/features/archive/ArchiveRoutes.tsx` and set Door 2 to `open: true` in `src/content/archive/wayOut.ts`; add the Bell path to the routing test
    - _Requirements: 1.1, 24.2, 24.6, 24.8, 26.11_

- [ ]* 40. Watchers page (Door 3, deferred)
  - [ ]* 40.1 Create `src/pages/archive/WatchersPage.tsx` and `.css`: the eye toggle (2400ms closed / 1300ms open) with `role="img"` and visible text state, the progressbar, the pointer/keyboard "Hold to move" handling, `watchersProgress` wiring, navigation to Mirror Room at 100%, and the reduced-motion cross-fade
    - _Requirements: 27.1, 27.2, 27.3, 27.4, 27.5, 27.6, 27.7, 27.11, 27.12, 27.13, 27.14_
  - [ ]* 40.2 Register the lazy `the-watchers` route in `src/features/archive/ArchiveRoutes.tsx` and set Door 3 to `open: true` in `src/content/archive/wayOut.ts`; add the Watchers path to the routing test
    - _Requirements: 1.1, 24.2, 24.6, 24.8, 27.15_

- [x] 41. Checkpoint: the Way Out hub and the Examination door (the Bell and Watchers doors only if their optional tasks were run)
  - Ensure all tests pass and that, with the Bell and Watchers pages unbuilt, Doors 2 and 3 show "Not yet open." while the Examination door and Door 4 still reach the Mirror Room, Daylight and Kept. Ask the user if questions arise.

- [x] 42. Daylight page (the escape ending)
  - [x] 42.1 Add the Daylight essay paragraphs, five warning signs and callout copy to `src/content/archive/daylight.ts`
    - _Requirements: 28.3, 31.1_
  - [x] 42.2 Create `src/pages/archive/DaylightPage.tsx` and `.css`: `PageShell morning`, the `Reveal` intersection-observer blocks, the dark-to-ivory cover cross-fade on mount, the "To morning" button fading to white over 1500ms before navigating to `CHURCH_HOME`, and the reduced-motion bypass of both fades
    - _Requirements: 28.1, 28.2, 28.3, 28.4, 28.5, 28.6, 28.7, 28.8, 28.9, 28.10, 28.11, 28.12_
  - [ ]* 42.3 Write a unit test asserting reduced motion shows every block immediately and skips both fades before navigating
    - _Requirements: 28.5, 28.9_

- [x] 43. Checkpoint — both endings complete
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 44. Cross-cutting test suites
  - [ ]* 44.1 Write axe-core accessibility tests for every built archive route (the 14 core routes, plus the Bell and Watchers routes WHERE built) following the `src/accessibility.test.tsx` pattern
    - **Validates: Requirements 35.1, 35.2, 35.3, 35.6, 35.7, 36.6**
  - [ ]* 44.2 Write a privacy test spying on `fetch` and `navigator.sendBeacon` across the Membership form submit and the full Mirror Room (click path) to Daylight/Kept flows, asserting zero calls (the camera path is covered by 34.12)
    - **Validates: Requirements 34.1, 34.2, 34.3, 36.8**
  - [ ]* 44.3 Write a keyboard-access test asserting every `ShardTrigger`, the four mirror lights, the camera Begin and Stop buttons, the Sound_Toggle and the Leave_Control are reachable by Tab and activatable by Enter/Space
    - **Validates: Requirements 35.1**

- [x] 45. Final checkpoint
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and are not implemented by the coding agent executing this plan; they are left for the user or a later pass to run. Most are test tasks. Two whole top-level tasks are also optional by owner decision: task 39 (Bell, Door 2) and task 40 (Watchers, Door 3), including all their sub-tasks.
- Bell and Watchers are deferred. Their pure rules (`bellAnswer`, `watchersProgress`) are still built in task 4.1 and covered by their tests there, but their pages and routes are not part of the required build. With them unbuilt, the Way Out hub (task 37) shows Doors 2 and 3 sealed as "Not yet open."; the Examination door (task 38) alone, or Door 4 (the rite of departure to Kept) alone, still reaches the Mirror Room, Daylight and Kept. Tasks 39.2 and 40.2 register each route and open each door if those tasks are run later.
- Task 7.6 (the verses fixture test, including the exact Ruth 1:16-17 string) is required, not optional.
- Task 34 builds the click fallback first (34.1 to 34.3) and then the webcam check (34.4 to 34.12). The camera implementation tasks (34.4, 34.9, 34.10, 34.11) are required; only their test sub-tasks are optional. The camera never replaces the four clickable lights.
- `src/App.tsx` is edited exactly once, in task 18.4, adding one lazy route; no other existing file is modified. `package.json` gains `fast-check` in task 1 and `@mediapipe/tasks-vision` in task 34.9.
- The design's open questions are all resolved with recorded decisions; nothing is waiting on the product owner.
- Every Content_File task (`*.ts` under `src/content/archive/`) must contain no JSX and no `any`, per Requirement 31.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "3.1", "4.1", "5.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "2.4", "3.2", "3.3", "4.2", "4.3", "4.4", "4.5", "4.6", "5.2", "5.3", "5.4"] },
    { "id": 3, "tasks": ["6"] },
    { "id": 4, "tasks": ["7.1", "7.2", "7.3", "7.4", "7.5", "8.1"] },
    { "id": 5, "tasks": ["7.6", "7.7", "8.2", "8.3", "8.4", "8.5"] },
    { "id": 6, "tasks": ["9"] },
    { "id": 7, "tasks": ["10.1", "11.1", "12.1", "13.1"] },
    { "id": 8, "tasks": ["10.2", "10.3", "10.4", "11.2", "12.2", "13.2"] },
    { "id": 9, "tasks": ["14"] },
    { "id": 10, "tasks": ["15.1", "16.1", "17.1"] },
    { "id": 11, "tasks": ["15.2", "16.2", "17.2"] },
    { "id": 12, "tasks": ["15.3", "17.3"] },
    { "id": 13, "tasks": ["17.4", "17.5"] },
    { "id": 14, "tasks": ["17.6"] },
    { "id": 15, "tasks": ["18.1"] },
    { "id": 16, "tasks": ["18.2", "18.3"] },
    { "id": 17, "tasks": ["18.4"] },
    { "id": 18, "tasks": ["18.5"] },
    { "id": 19, "tasks": ["19"] },
    { "id": 20, "tasks": ["20.1", "21.1", "22.1", "23.1"] },
    { "id": 21, "tasks": ["20.2", "21.2", "22.2", "23.2"] },
    { "id": 22, "tasks": ["20.3"] },
    { "id": 23, "tasks": ["24"] },
    { "id": 24, "tasks": ["25.1"] },
    { "id": 25, "tasks": ["25.2"] },
    { "id": 26, "tasks": ["25.3", "25.4"] },
    { "id": 27, "tasks": ["26.1"] },
    { "id": 28, "tasks": ["26.2"] },
    { "id": 29, "tasks": ["26.3"] },
    { "id": 30, "tasks": ["27"] },
    { "id": 31, "tasks": ["28.1", "29.1"] },
    { "id": 32, "tasks": ["28.2", "29.2"] },
    { "id": 33, "tasks": ["28.3", "29.3", "29.4"] },
    { "id": 34, "tasks": ["30.1"] },
    { "id": 35, "tasks": ["30.2"] },
    { "id": 36, "tasks": ["31"] },
    { "id": 37, "tasks": ["32.1"] },
    { "id": 38, "tasks": ["32.2"] },
    { "id": 39, "tasks": ["32.3"] },
    { "id": 40, "tasks": ["32.4"] },
    { "id": 41, "tasks": ["33.1", "34.1", "35.1"] },
    { "id": 42, "tasks": ["33.2", "34.2", "35.2"] },
    { "id": 43, "tasks": ["34.3", "34.4", "34.9"] },
    { "id": 44, "tasks": ["34.5", "34.10"] },
    { "id": 45, "tasks": ["34.6", "34.11"] },
    { "id": 46, "tasks": ["34.7", "34.12"] },
    { "id": 47, "tasks": ["34.8"] },
    { "id": 48, "tasks": ["36"] },
    { "id": 49, "tasks": ["37.1"] },
    { "id": 50, "tasks": ["37.2"] },
    { "id": 51, "tasks": ["38.1"] },
    { "id": 52, "tasks": ["38.2", "39.1", "40.1"] },
    { "id": 53, "tasks": ["39.2"] },
    { "id": 54, "tasks": ["40.2"] },
    { "id": 55, "tasks": ["41"] },
    { "id": 56, "tasks": ["42.1"] },
    { "id": 57, "tasks": ["42.2"] },
    { "id": 58, "tasks": ["42.3"] },
    { "id": 59, "tasks": ["43"] },
    { "id": 60, "tasks": ["44.1", "44.2", "44.3"] },
    { "id": 61, "tasks": ["45"] }
  ]
}
```
