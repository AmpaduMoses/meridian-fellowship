# Implementation Plan

- [x] 1. Write bug condition exploration tests
  - **Property 1: Bug Condition** - Playtest defects present on unfixed code
  - **CRITICAL**: These tests MUST FAIL on unfixed code. Failure confirms the bugs exist.
  - **DO NOT attempt to fix the tests or the code when they fail**
  - **GOAL**: Surface counterexamples for the rules, copy and wiring defects (layout-only items are checked by hand in 3.10)
  - **Scoped approach**: Use concrete cases with seeded RNG loops, as `trials.test.ts` already does. No new PBT library.
  - In `src/features/archive/rules/trials.test.ts`: three wrong answers in a row should give `status = 'failed'`. Four right then two wrong should give `passed`. The state must not expose the correct index.
  - In the same file: `LUCIA_QUESTIONS.length === 6`, and the final label is "Question 7 of 6".
  - Copy checks: `TRIAL_HUB_COPY.rules`, `MARTHA_PAGE_COPY.title` and labels, `FOOTER.schedule`, the "Founded 06 · 06 · 06" line, and no "Ji-hyun" in any investigator copy.
  - Component checks: clicking `ShardCounter` navigates to archive home and does not open Martha's panel. Only one `.am-exposed__circle` renders. `s1918`, `s1967` and `s2003` render an `<img>`. `c1984` has no pinned photo. Clicking a shard trigger shows the shard image and name.
  - Run on UNFIXED code. **EXPECTED OUTCOME**: tests FAIL.
  - Document counterexamples (e.g. "wrong answer returns `{ index: 0, noticed: true }`", "footer reads Fridays 00:00 three times").
  - _Requirements: 1.2, 1.3, 1.7, 1.11, 1.13, 1.17, 1.18, 1.19, 1.22, 1.25, 1.26_

- [x] 2. Write preservation tests (BEFORE implementing the fix)
  - **Property 2: Preservation** - Unchanged behaviour outside the listed items
  - **IMPORTANT**: Follow observation-first methodology. Run the existing suite on UNFIXED code and record what passes.
  - Add or confirm assertions that pass today: an all-correct run of Martha's and the investigator's game wins and sets `trialWon`. Shuffled options are a permutation and `correctIndex` tracks the correct text. Lucia has no winning state and ends at the Rite of Departure, then `/kept`. `recover` is idempotent and six shards open The Way Out. Martha's riddles, nudges, places and timers are unchanged. `wall.test.ts` pin and hub tests pass. `labelledFields.test.tsx` passes on the card. The join gate redirects without `meridian.fullName`.
  - Run on UNFIXED code. **EXPECTED OUTCOME**: tests PASS.
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12_

- [ ] 3. Fix the playtest defects (sections 1 to 10)

  - [x] 3.1 Section 1: the three games (rules, copy, components)
    - In `src/features/archive/rules/trials.ts`: set `TrialState` to `status: 'playing' | 'passed' | 'failed'` with `wrong` and `correct`. Remove `noticed`. Add `PASS_MARK = 4` and `MAX_WRONG = 3`. `answerTrial` always advances, fails on the third wrong, and passes after question 6 with at least 4 correct. Add `restartTrial(source, rng)`.
    - In `src/content/archive/trials.ts`: add `TRIAL_HUB_COPY.rules` with the exact text from 2.1. Add `WRONG_LINES` and `FAIL_COPY` per owner with `{firstName}` filled via `fillTemplate`. Replace `DREAD_LINES` with the exact Q3 to Q6 text from 2.5 and 2.6, with `stamp: true` on the investigator's Q6. Remove every Ji-hyun mention from investigator copy.
    - Lucia: drop the first question (6 left). Add `LUCIA_COPY.warning`, `.begin`, `.tinyPrint`. Add an `intro` status. Update the file header comment.
    - `WinnableTrial.tsx`: render playing, pass sheet ("The door opens." plus Mirror Room link, no dread) and fail sheet ("Start again", "Back to the doors"). Call `setProgress('trialWon')` on `passed`. Show the wrong-answer line as an assertive alert. Never reveal the correct option. Show dread lines for Q3 to Q6 only.
    - `TrialLuciaPage.tsx`: render the warning card, "Begin" button and tiny print in `intro`.
    - `TrialGame.tsx` and `TrialGame.css`: put the number inline in the question `<h2>`. Keep "Question N of 6" above. Remove `Fingerprint` and `.am-trial-print`. Give `.am-trial__back` `position: relative; z-index: 5`.
    - Add a unit test for each new rule (third wrong fails, pass at 4 of 6, `restartTrial` reshuffles).
    - _Bug_Condition: isBugCondition(input) where input.surface IN {WinnableGame, LuciaGame, GameSheet}_
    - _Expected_Behavior: expectedBehavior(result) from design (failed on third wrong, passed iff 6 answered with correct >= 4, correct option never exposed)_
    - _Preservation: Lucia never wins; question text and shuffle unchanged; Mirror Room, Daylight and "To morning" unchanged_
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 3.2, 3.3, 3.4_

  - [~] 3.2 Section 2: The Way Out page
    - `WayOutPage.tsx`, `WayOutPage.css`, `DoorCover.css`: set door images to `object-fit: contain` so the subject is not cropped. Remove the purple override on the "Martha's notebook" label so it matches the other labels.
    - _Bug_Condition: isBugCondition(input) where input.surface = WayOut_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: other door behaviour and six-shard unlock unchanged_
    - _Requirements: 2.9, 2.10, 3.6_

  - [~] 3.3 Section 3: Martha's clues, dock and shard counter
    - `marthaClues.ts`: rename to "Martha's clues" (title, tab, aria labels). Add the new two-part intro, `hintLabel: 'Tell me more'`, `showLabel: 'Where exactly?'`, `waitNote: 'Martha is still writing…'`. Update doc comments.
    - `MarthaPage.tsx` and `MarthaPage.css`: byline then quote in blue biro. Riddles as round-bulleted items. Extra hints unbulleted, indented, lighter blue, with an `aria-hidden` "→". Show the wait note in small italic while the button is disabled. Keep timers and riddle content unchanged.
    - `PageShell.tsx`: `ShardCounter` `onOpen` navigates to archive home and scrolls to the stained-glass window (respect reduced motion). The Martha tab keeps `openMartha`. Update the counter aria label.
    - `PageShell.css` and `Shards.css`: put the four dock buttons in one flex container with equal gaps.
    - _Bug_Condition: isBugCondition(input) where input.surface = MarthaPanel_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: riddles, nudges, places, timers and found-crossing-through unchanged_
    - _Requirements: 2.11, 2.12, 2.13, 3.7_

  - [~] 3.4 Section 4: Martha's notebook
    - `CorrespondencePage.css` and `.tsx`: remove `font-weight: 700` from `.am-corr__name`, `.am-corr__missed` and any other bold, leaving only the "one place more" trigger bold. Dates: normal weight, underlined, in her biro colour.
    - _Bug_Condition: isBugCondition(input) where input.surface = Notebook AND boldTextCount > 1_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Requirements: 2.14, 3.1_

  - [~] 3.5 Section 5: Left on the table
    - `WritingsPage.tsx` and `.css`: wrap "Because." in `\u201C` and `\u201D` with a red span `#B3261E` on object four. Set the "Photographed without consent" frame to `/images/portrait-unknown.webp` and keep the caption.
    - _Bug_Condition: isBugCondition(input) where input.surface = LeftOnTable_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Requirements: 2.15, 2.16, 3.11_

  - [~] 3.6 Section 6: The Exposed
    - `content/archive/exposed.ts` and `ExposedPage.tsx`: `ScrapCard` renders `/images/gazette-1918.webp`, `-1967.webp`, `-2003.webp` (with alt, width, height) and opens the same `CaseCard` viewer with the investigator's note. Keep positions, pins, threads and the Ashford Cross map.
    - `ClippingCard`: remove the `am-exposed__circle` SVG from every clipping. Add one circle around "MISSING" on `c1958` and one hand-drawn red underline under "pastor dies" on the 1967 clipping (`aria-hidden`).
    - `PINNED_PHOTOS`: delete `c1984`. Point `c1983` at `/images/ruth-akintola-1982-college.webp` if the file exists in `public/images`, otherwise delete the entry. Keep `STICKY_NOTES`.
    - `wall.ts`: move `knotPoint` to the crossing of the 1984 and 2009 threads near the board's middle. Add a diagonal light sweep every 4 s on `.am-exposed__knot`. Under reduced motion: no animation, brighter edge. Update `wall.test.ts`.
    - _Bug_Condition: isBugCondition(input) where input.surface = Exposed_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: other clippings, pins, threads, sticky notes, case cards and map unchanged_
    - _Requirements: 2.17, 2.18, 2.19, 2.20, 2.21, 3.5_

  - [~] 3.7 Section 7: finding a shard
    - Add a `ShardFound` overlay in `components/archive/Shards/`, triggered next to `recover(id)` for a not-yet-found shard (leave `recover` unchanged). Show `/images/shards/shard-<id>.webp` centred at about 220px with a gold-red glow that pulses once, the shard name underneath, then a flight to the `ShardCounter`. Total under 1.5 s. Under reduced motion: fade in and out only. `pointer-events: none`, image `aria-hidden`, name still shown if the image 404s.
    - _Bug_Condition: isBugCondition(input) where input.surface = ShardClick_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: `recover` idempotent and sessionStorage-backed; count still increases if the overlay fails_
    - _Requirements: 2.22, 3.6, 3.9_

  - [~] 3.8 Section 8: membership card
    - `MembershipCard.tsx` and `MembershipPage.css`: even grid with at least 32px padding and inset corner ornaments. Header and "MEMBER" on the common top row, MEMBER right-aligned. BOUND seal centred in the right half and vertically centred on the card. Left column stack with at least 0.75rem between name and number (reduce font sizes slightly if needed). JOINED and LEAVES stay separate `LabelledField` lines clear of the bottom-left corner. "Received by: L.B." bottom right on LEAVES' baseline. Card width and height unchanged.
    - _Bug_Condition: isBugCondition(input) where input.surface = MembershipCard_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: labelled fields never share a text node_
    - _Requirements: 2.23, 3.8_

  - [~] 3.9 Section 9: Rituals
    - `RitualsPage.css`: keep the 4/2/1 column grid. Cap each instrument image at `max-width: 260px; width: 100%; height: auto; object-fit: contain`, centred in a frame that shows the whole object.
    - _Bug_Condition: isBugCondition(input) where input.surface = Rituals_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: `public/images/rituals/*.webp` files unchanged_
    - _Requirements: 2.24, 3.11_

  - [~] 3.10 Section 10: footers and 06/06/06
    - `content/archive/shell.ts`: `FOOTER.schedule = 'Fridays 00:00 (members) · every week since 06/06/06'`.
    - Archive home: add one engraved "Founded 06 · 06 · 06" line under the motto, in the motto font, small, gold at 70% opacity.
    - `Footer.tsx` and `content/footer.ts`: keep "Est. 1906". Make it focusable (`tabIndex={0}`) and cross-fade to "06/06/06" on hover and focus using opacity only (no flash).
    - Manual check at 375px and 1440px for the dock, membership card, Way Out doors and Rituals grid.
    - _Bug_Condition: isBugCondition(input) where input.surface IN {ArchiveFooter, ArchiveHome, LightFooter}_
    - _Expected_Behavior: expectedBehavior(result) from design_
    - _Preservation: no other footer text, no new network requests_
    - _Requirements: 2.25, 2.26, 2.27, 3.9_

  - [~] 3.11 Verify bug condition exploration tests now pass
    - **Property 1: Expected Behavior** - Playtest defects fixed
    - **IMPORTANT**: Re-run the SAME tests from task 1. Do NOT write new tests.
    - **EXPECTED OUTCOME**: tests PASS (confirms the bugs are fixed)
    - _Requirements: 2.1 to 2.27_

  - [~] 3.12 Verify preservation tests still pass
    - **Property 2: Preservation** - Unchanged behaviour outside the listed items
    - **IMPORTANT**: Re-run the SAME tests from task 2. Do NOT write new tests.
    - **EXPECTED OUTCOME**: tests PASS (confirms no regressions)

- [~] 4. Update existing tests that check old wording
  - Find tests asserting the old strings: "Martha's page", "Another hint", "Show me", "Ji-hyun has noticed you." in the investigator game, the triple "Fridays 00:00" footer, "Question 8 of 7", "The truth shall ___ you free" as question 1, the one-strike restart, and the old Exposed circle and scrap-lines assertions.
  - Update them to the new wording from bugfix.md section 2. Do not weaken unrelated assertions.
  - _Requirements: 3.13_

- [~] 5. Update `docs/escape-games.md`
  - Rewrite the game rules to match section 1: six questions, pass at 4, third wrong fails, no reveal, one door enough for the Mirror Room, per-game dread and wrong-answer lines, Lucia's warning card and 6 questions ending at "Question 7 of 6".
  - Keep the existing question and option text unchanged.
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 3.4_

- [~] 6. Run the full check suite
  - Run `npx tsc --noEmit` (or the project's tsc script).
  - Run `npx vitest --run`.
  - Run `npm run lint`.
  - Run `npm run build`.
  - Fix any failure caused by this batch. Report what passed and anything not done.
  - _Requirements: 3.13_

- [~] 7. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
