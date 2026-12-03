# Playtest Fixes Batch B2 Bugfix Design

## Overview

Playtesting the Antimeridian archive found 27 defects and gaps across ten areas: the three escape games, The Way Out page, Martha's clues panel, Martha's notebook, Left on the table, The Exposed, shard discovery, the membership card, Rituals, and the footers. Most fixes are copy, CSS, or small component changes. Two are behavioural and carry the risk: the game rules (pass mark, three-strike fail, no reveal, dread lines) and the shard-find animation. The strategy is to keep the pure-rules / content / component split already in the code. Rules go in `features/archive/rules/trials.ts`, copy in `content/archive/*`, and layout in the component CSS. Nothing outside the listed items changes.

## Glossary

- **Bug_Condition (C)**: Input or view state that hits one of the 27 listed defects (see `isBugCondition` below).
- **Property (P)**: The behaviour in bugfix.md section 2 for that input.
- **Preservation**: Behaviour in bugfix.md section 3 that must not change (Lucia never wins, Mirror Room to Daylight, KJV text, `LabelledField`, reduced motion, join gate).
- **`answerTrial` / `createTrial`**: Pure rules in `src/features/archive/rules/trials.ts` for Martha's and the investigator's games. Currently any wrong answer restarts at question 0.
- **`createLucia` / `answerLucia`**: Same file; Lucia's never-winning game.
- **`TRIAL_COPY`, `DREAD_LINES`, `LUCIA_COPY`, `TRIAL_HUB_COPY`**: Copy in `src/content/archive/trials.ts`.
- **`TrialGame`**: `src/components/archive/Trial/TrialGame.tsx`, the question sheet shared by all three games. `WinnableTrial.tsx` wraps it for Martha and the investigator. `TrialLuciaPage.tsx` wraps it for Lucia.
- **`MarthaPage`**: Martha's side panel, `src/components/archive/Shards/MarthaPage.tsx`; copy in `content/archive/marthaClues.ts` (`MARTHA_PAGE_COPY`).
- **`PageShell`**: `src/components/archive/PageShell/PageShell.tsx`; hosts `ShardCounter`, the Martha tab, and the archive footer (`FOOTER` in `content/archive/shell.ts`).
- **`ShardTrigger`**: `src/components/archive/Shards/ShardTrigger.tsx`; every shard click calls `recover(id)` from `ShardsContext`.
- **`ExposedPage`**: `src/pages/archive/ExposedPage.tsx`; wall data in `content/archive/exposed.ts`; geometry in `components/archive/Exposed/wall.ts`.

## Bug Details

### Bug Condition

The defects are not one code path. Each is a place where a view or interaction differs from bugfix.md section 2. They fall into three kinds:

1. **Rules defects** (1.2 to 1.8, 1.22): `answerTrial` resets to question 0 on any wrong answer. `TRIAL_COPY.noticed` is a single Ji-hyun line for both games. `createLucia` and `LUCIA_QUESTIONS` start with the "truth shall ___" question (7 questions, final label "Question 8 of 7"). `ShardTrigger.onClick` only calls `recover`, with no visual feedback.
2. **Copy defects** (1.1, 1.11, 1.25, 1.26, 1.27, 1.5 dread text): strings in `trials.ts`, `marthaClues.ts`, `shell.ts`, `footer.ts`, and the archive home page differ from the requirement.
3. **Layout and asset defects** (1.8 to 1.10, 1.12 to 1.24): CSS and JSX in the trial sheet, Way Out doors, dock, Correspondence, Writings, Exposed, `MembershipCard`, and Rituals.

**Formal Specification:**
```
FUNCTION isBugCondition(X)
  INPUT: X of type ViewOrInteraction
  OUTPUT: boolean

  RETURN (X.surface IN {WinnableGame, LuciaGame, GameSheet}
          AND X.state differs from requirements 2.1 to 2.8)
      OR (X.surface = WayOut AND X.doorImageCropped OR X.marthaLabelIsPurple)
      OR (X.surface = MarthaPanel AND X.copyOrBuildDiffers(2.11) OR X.dockGapsUneven OR X.counterClickOpensPanel)
      OR (X.surface = Notebook AND X.boldTextCount > 1)
      OR (X.surface = LeftOnTable AND (X.object4QuotesNotRed OR X.unconsentFrameEmpty))
      OR (X.surface = Exposed AND X.differs from 2.17 to 2.21)
      OR (X.surface = ShardClick AND NOT X.showsShardImageAndFlies)
      OR (X.surface = MembershipCard AND X.layoutDiffersFrom(2.23))
      OR (X.surface = Rituals AND X.instrumentImageWidth > 260 OR X.gridNot4_2_1)
      OR (X.surface IN {ArchiveFooter, ArchiveHome, LightFooter} AND X.textDiffers(2.25 to 2.27))
END FUNCTION
```

### Examples

- Martha's game, 3 wrong answers in a row: currently the sheet restarts at question 1 each time with "Ji-hyun has noticed you." and never ends. Expected: the 3rd wrong answer ends the game with a fail sheet and "Start again" / "Back to the doors".
- Martha's game, 4 right and 2 wrong: currently impossible to pass. Expected: pass sheet "The door opens." with a Mirror Room link.
- Lucia's game opened fresh: currently question 1 is "The truth shall ___ you free". Expected: warning card with her misquote, "Begin", and "There are no bugs in this game."; then 6 questions; the end label reads "Question 7 of 6".
- Clicking the Trial shard on The Exposed: currently the count changes silently. Expected: shard image pops up at about 220px with its name, then flies to the counter in under 1.5 s.
- Archive footer: currently "Fridays 00:00 · Fridays 00:00 · Fridays 00:00 (members)". Expected: "Fridays 00:00 (members) · every week since 06/06/06".
- Edge: with `prefers-reduced-motion`, the shard pop-up fades in and out without flight; the Trial shard shows no sweep and has a brighter edge.

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- Lucia's game has no winning answer, no progress write, and ends at the Rite of Departure then `/kept`. Her door stays scratched once bound (`isBound`).
- Question and option text for Martha's and the investigator's games is unchanged; options are shuffled on restart.
- Mirror Room, Daylight, and "To morning" flow, and `setProgress('trialWon')` on a pass.
- Six shards, the stained-glass window, and the `shatteredWindow` rules. `recover` stays idempotent and sessionStorage-backed.
- Martha's riddles, nudges, places, found-crossing-through, and the 60 s timers (`clueTimer.ts`).
- All other Exposed clippings, pins, threads, sticky notes, case cards, and the Ashford Cross map.
- `LabelledField` use (JOINED and LEAVES on separate lines), KJV text, join gate, and the files done by hand.
- Flash and motion rules: at most 3 flashes per second, glitches 250 ms or less, reduced motion falls back to cross-fades.

**Scope:**
Any input outside the listed surfaces is unaffected. In particular: all light-side pages except the footer hover, all other archive pages, and all game behaviour that is not a wrong answer, a pass, a fail, or an opening/ending screen.

## Hypothesized Root Cause

The cause of each defect is known from reading the code, so no investigation is open.

1. **Single-strike restart rule**: `answerTrial` returns `{ index: 0, noticed: true }` on any wrong answer, and `TrialState` has only `'playing' | 'won'`. No wrong count, no pass mark, no fail status.
2. **Shared, Ji-hyun-flavoured copy**: `TRIAL_COPY.noticed` is used for both games, and `DREAD_LINES` text is older wording. `WinnableTrial` passes `dreadLine(owner, n)` and the same alert to both.
3. **Lucia data shape**: `LUCIA_QUESTIONS` still holds the 7 old questions, and `createLucia` derives `total` from them; `progressLabel(total + 1, total)` yields "Question 8 of 7".
4. **Sheet layout**: `TrialGame` renders `Bulletin` (number), then progress, then `<h2>` question as separate blocks. `Fingerprint` is rendered inside `AtmosphereLayer`. `.am-trial__back` has no `z-index`/`position`, so blood and atmosphere layers can overlap it.
5. **Copy never updated**: `MARTHA_PAGE_COPY` still has the old title, intro, and button labels. `FOOTER.schedule` repeats the same string three times. `MOTTO` has no founded line.
6. **Counter wired to the wrong handler**: `PageShell` passes `onOpen={() => openMartha(...)}` to `ShardCounter`.
7. **Placeholder Exposed scraps**: `ScrapCard` renders `scrap-lines` instead of an image. `ClippingCard` always renders an `am-exposed__circle` SVG for every clipping. `PINNED_PHOTOS` still has `c1983` (Ruth, a Gazette-photo duplicate) and `c1984`. `knotPoint` places the knot just below the hub card, not where the 1984 and 2009 threads cross.
8. **No shard feedback layer**: nothing listens to `recover`; `ShardTrigger` has no visual.
9. **CSS defects**: door image `object-fit`, `.am-corr__*` bold rules (e.g. `.am-corr__name`, `.am-corr__missed` use `font-weight: 700`), membership card spacing and positions, and Rituals image size are plain CSS.

## Correctness Properties

Property 1: Bug Condition - Playtest defects fixed

_For any_ view or interaction where the bug condition holds (isBugCondition returns true), the fixed code SHALL produce the behaviour in bugfix.md section 2: the game rules (6 questions, pass at 4 correct, third wrong answer fails, correct option never revealed, dread and wrong-answer lines per game, Lucia's warning card and "Question 7 of 6" ending); the corrected Way Out, Martha's clues, notebook, Left on the table, and Exposed content; the shard pop-up and flight; the even membership card grid; the Rituals 4/2/1 grid at 260px or less; and the footer texts.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13, 2.14, 2.15, 2.16, 2.17, 2.18, 2.19, 2.20, 2.21, 2.22, 2.23, 2.24, 2.25, 2.26, 2.27**

Property 2: Preservation - Everything else unchanged

_For any_ view or interaction where the bug condition does NOT hold, the fixed code SHALL behave as the original: Lucia never wins and ends at the Rite of Departure then `/kept`; passing a game leads to the Mirror Room, Daylight, and "To morning"; question text and shuffling are unchanged; six shards still open The Way Out; Martha's riddles, nudges, and timers are unchanged; other Exposed items and the map render as before; labelled fields stay on separate lines; KJV text is exact; reduced-motion and flash limits hold; the join gate still redirects.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12, 3.13**

## Fix Implementation

### Changes Required

**1. Game rules** - `src/features/archive/rules/trials.ts`, `src/content/archive/trials.ts`
- `TrialState`: `status: 'playing' | 'passed' | 'failed'`, plus `wrong: number` and `correct: number`. Remove `noticed`.
- `answerTrial`: always advance. Wrong adds 1 to `wrong`; at `wrong === 3` set `failed`. After the last question, `passed` when `correct >= 4`. Never return or expose the correct index. Export `restartTrial(source, rng)` (reshuffled, counters zero) for "Start again".
- Pass mark and wrong limit as named constants (`PASS_MARK = 4`, `MAX_WRONG = 3`). A game ends early as passed only after question 6, so at most 2 wrong means `correct >= 4`.
- Replace `TRIAL_COPY.noticed` with per-owner wrong-answer lines: `WRONG_LINES.martha = ['Wrong. Ji-hyun has noticed you.', 'Wrong again. He is coming.']`, `WRONG_LINES.investigator = ['Incorrect. A page is missing now.', 'Incorrect. Pastor Elias knows your name, {firstName}.']`, and `FAIL_COPY` per owner (3rd line, "Start again", "Back to the doors"). `{firstName}` filled with `fillTemplate` and the member's first name via `playerName.ts`, as other copy does. Do not pass `firstName` anywhere but the rendered string.
- `DREAD_LINES`: replace with the exact text in 2.5 and 2.6 (Q3 to Q6, investigator Q6 has `stamp: true`). Remove every "Ji-hyun" from investigator data and from `LUCIA_*` copy. Check `TRIAL_PAGE_COPY` and option lists for stray mentions; the Q where "Ji-hyun Park" is an answer option is existing question text and stays (3.4).
- Lucia: drop the first entry of `LUCIA_QUESTIONS` (6 left). Add `LUCIA_COPY.warning`, `.begin`, `.tinyPrint`. `LuciaState` gains `status: 'intro'` before `playing`. Final label stays `progressLabel(total + 1, total)`, which now computes "Question 7 of 6". Update the `trials.ts` header comment.
- `TRIAL_HUB_COPY.rules` holds the rules line from 2.1.

**2. Game components** - `TrialGame.tsx`, `WinnableTrial.tsx`, `TrialLuciaPage.tsx`, `TrialGame.css`
- `WinnableTrial`: render playing, `passed` (pass sheet: "The door opens." and the Mirror Room link only; no dread), and `failed` (fail line, "Start again" calls `restartTrial`, "Back to the doors" navigates). Call `setProgress('trialWon')` on `passed`. Show the wrong-answer line (assertive alert) from `WRONG_LINES[owner][wrong - 1]`.
- Dread lines only for owner martha or investigator and question 3 to 6; none on the pass sheet.
- `TrialGame`: merge the number into the question line (`<h2><span class="am-trial__qnum">3.</span> text</h2>`), keep the progress label above, and remove `Bulletin`'s duplicate number if it only shows the number. Delete the `Fingerprint` import, its JSX, and `.am-trial-print`. Give `.am-trial__back` `position: relative; z-index: 5` (above the `.am-atmo` layer, which is `pointer-events: none`).
- `TrialLuciaPage`: render the warning card (`am-lucia-script` copperplate, "Begin", tiny print) in the `intro` state.

**3. Way Out page** - `WayOutPage.tsx`, `WayOutPage.css`, `DoorCover.css`
- Add the rules line under the heading intro (small type).
- Door images: `object-fit: contain`. Martha's notebook label: use the shared label colour; remove the purple override. (Find it in `DoorCover.css` or `WayOutPage.css`.)

**4. Martha's clues and dock** - `marthaClues.ts`, `MarthaPage.tsx`, `MarthaPage.css`, `PageShell.tsx`, `Shards.css`
- `MARTHA_PAGE_COPY`: title and tab "Martha's clues"; aria labels updated; new intro (two lines); `hintLabel: 'Tell me more'`, `showLabel: 'Where exactly?'`; add `waitNote: 'Martha is still writing…'`. Update the doc comments in `marthaClues.ts`.
- `MarthaPage`: render the intro as byline then quote; `ul` with round bullets for riddles; nudge and place as indented, lighter-blue lines with a "→" (CSS `::before` or a span with `aria-hidden`); show the wait note under the button while it is disabled.
- `PageShell`: `ShardCounter` `onOpen` navigates to archive home and scrolls to the stained-glass window (`archivePath('home')` plus an id/`scrollIntoView` on the window element; use a hash or router state and respect reduced motion for scrolling). The Martha tab keeps `openMartha`. Update `ShardCounter`'s aria label to say it goes to the window (not `openAriaLabel`).
- Dock spacing: even gaps across the bar. Inspect the actual bottom bar in `PageShell.css` and `Shards.css`; `.am-martha-tab` and `.am-shard-counter` are fixed with hard-coded `right` offsets, so move them (and the other dock buttons) into one flex container with `justify-content: space-evenly` or equal `gap`.

**5. Notebook and Left on the table** - `CorrespondencePage.css/.tsx`, `WritingsPage.tsx/.css`
- Remove `font-weight: 700` from `.am-corr__name` and `.am-corr__missed` and any other bold in the notebook except the "one place more" trigger. Dates: `font-weight: 400; text-decoration: underline` in her biro colour.
- Object four: wrap "Because." in `\u201C` `\u201D` with a red span (`#B3261E`).
- "Photographed without consent" frame: `<img src="/images/portrait-unknown.webp">` with the existing caption.

**6. The Exposed** - `ExposedPage.tsx`, `ExposedPage.css`, `content/archive/exposed.ts`, `wall.ts`
- `ScrapCard`: render the scan image like `ClippingCard`, opening the same `CaseCard` viewer with the investigator's note. Add `image`, `alt`, `width`, `height` for `s1918`, `s1967`, `s2003` (`/images/gazette-1918.webp`, `-1967`, `-2003`). Keep positions, pins, threads, and the map.
- Circles: remove the `am-exposed__circle` SVG from `ClippingCard`; add one circle around "MISSING" on `c1958` only, and a single hand-drawn red underline under "pastor dies" on the 1967 clipping (CSS-positioned SVG, `aria-hidden`).
- `PINNED_PHOTOS`: delete the `c1984` entry. Change `c1983` to `/images/ruth-akintola-1982-college.webp` only if the file exists in `public/images`; otherwise delete the entry. Decide at build time by checking the file, with no runtime fetch. Keep `STICKY_NOTES`.
- Trial shard: change `knotPoint` to the intersection of the 1984-to-hub and 2009-to-hub threads' visual crossing near the board's middle (compute from the two thread lines, not from the hub's bottom edge), and add a `::after` diagonal sweep animation every 4 s on `.am-exposed__knot`. Under `prefers-reduced-motion: reduce`: no animation, brighter edge. Update `wall.test.ts`.

**7. Shard find** - new `ShardFound` overlay in `components/archive/Shards/`, wired in `ShardsContext`/`ShardTrigger`
- On `recover(id)` for a not-yet-found shard, mount a fixed centred overlay: `<img src="/images/shards/shard-{id}.webp">` at about 220px, gold-red glow pulsing once, the shard name below, then a CSS/Framer Motion flight to the `ShardCounter` position and unmount, total under 1.5 s. Reduced motion: fade in, fade out, no flight. `aria-hidden` image; the counter's `aria-live` already announces the count. Pointer events none. Record state in React only. If the image 404s, still show the name.
- The count must still increase even if the overlay fails; keep `recover` unchanged and trigger the overlay beside it.

**8. Membership card** - `MembershipCard.tsx`, `MembershipPage.css`
- CSS grid with equal padding (at least 32px), corner crosses inset, header row on the common top margin with "MEMBER" right-aligned, `.am-membership__seal` centred in the right half and vertically centred on the card, left column stack with at least 0.75rem between name and number (slightly smaller font sizes if needed). Foot row: `JoinedLine` (labelled fields stay on separate lines via `LabelledField`) clear of the bottom-left corner; "Received by: L.B." right-aligned on LEAVES' baseline. Card width and height unchanged. Verify at 375px and 1440px.

**9. Rituals** - `RitualsPage.css`
- `.am-rituals__instruments` is already 1/2/4 columns. Add `max-width: 260px; width: 100%; height: auto; object-fit: contain` on the image, centred in its frame, with the frame sized to the whole object.

**10. Footers and 06/06/06** - `content/archive/shell.ts`, `content/archive/motto.ts`/`ArchiveHomePage.tsx`, `Footer.tsx`, `content/footer.ts`
- `FOOTER.schedule = 'Fridays 00:00 (members) · every week since 06/06/06'`.
- Archive home: one engraved line "Founded 06 · 06 · 06" under `<Motto />` in the motto font, small, gold at 70% opacity.
- Light footer: keep "Est. 1906". On hover and focus (the element needs `tabIndex={0}`), swap or overlay "06/06/06" with a slow cross-fade (opacity only, no flash, 3 per second limit). Make it keyboard reachable; no new network or analytics.

**Docs**: update `docs/escape-games.md` to the new game rules (section 1).

## Testing Strategy

### Validation Approach

Two phases: first show each defect on the unfixed code, then confirm the fix and that nothing else moved. Rules are pure, so most of the fix checking is property-based on `trials.ts`. Layout items (membership card, dock, Rituals, door images) are checked by CSS-level assertions where meaningful and by a manual pass at 375px and 1440px.

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples on the unfixed code.

**Test Plan**: Extend `src/features/archive/rules/trials.test.ts`, `src/features/archive/trials.games.test.tsx`, `MarthaPage.test.tsx`, `ExposedPage.test.tsx`, `MembershipPage.test.tsx`, `WayOutPage.test.tsx`, and `Footer.test.tsx`. Run on the current code.

**Test Cases**:
1. **Third wrong answer**: three wrong answers on `answerTrial` should give `failed`; the unfixed code stays `playing` at index 0 (will fail).
2. **Pass mark**: 4 right then 2 wrong should give `passed` (will fail).
3. **Lucia length**: `LUCIA_QUESTIONS.length === 6` and the final label is "Question 7 of 6" (will fail).
4. **Copy**: `MARTHA_PAGE_COPY.title`, `FOOTER.schedule`, `TRIAL_HUB_COPY.rules` match the new strings (will fail).
5. **Investigator has no "Ji-hyun" in any rendered text** (will fail).
6. **Counter click**: clicking `ShardCounter` does not open `MarthaPage` and navigates home (will fail).
7. **Exposed**: only one `.am-exposed__circle` renders; `s1918/s1967/s2003` render an `<img>`; no photo on `c1984` (will fail).
8. **Shard click**: clicking a trigger shows the shard image and name (will fail).
9. **Edge**: wrong answer never exposes the correct option in the DOM or state (may fail).

**Expected Counterexamples**:
- State resets to question 1 on a wrong answer; no `failed` state exists.
- Strings still hold the old wording.
- Possible causes: the rules model, un-updated content files, and component wiring, as listed above.

### Fix Checking

**Goal**: For every input where the bug condition holds, the fixed code produces the expected behaviour.

**Pseudocode:**
```
FOR ALL input WHERE isBugCondition(input) DO
  result := fixedBehaviour(input)
  ASSERT expectedBehavior(result)
END FOR
```

`expectedBehavior` for the rules, in the same form:
```
FUNCTION expectedBehavior(answers)
  INPUT: answers, a sequence of right/wrong for up to 6 questions
  OUTPUT: boolean

  wrongCount := count of wrong in answers up to the third wrong
  IF wrongCount >= 3 THEN RETURN status = 'failed' AND stoppedAtThirdWrong
  IF length(answers) = 6 THEN RETURN status = 'passed' AND correct >= 4
  RETURN status = 'playing' AND index = length(answers)
         AND correctOptionNotExposed
END FUNCTION
```

### Preservation Checking

**Goal**: For every input where the bug condition does not hold, the fixed code matches the original.

**Pseudocode:**
```
FOR ALL input WHERE NOT isBugCondition(input) DO
  ASSERT originalBehaviour(input) = fixedBehaviour(input)
END FOR
```

**Testing Approach**: Property-based tests are used for the rules (fast-check, if already a dev dependency; otherwise seeded-RNG loops as in `trials.test.ts`). Existing tests act as the preservation baseline and are only edited where they assert old wording.

**Test Plan**: Run the existing suite on the unfixed code first and record what passes, then keep those assertions after the fix.

**Test Cases**:
1. **All-correct run** still wins and sets `trialWon`, and the Mirror Room link target is unchanged.
2. **Shuffle**: options are a permutation of the source, `correctIndex` tracks the correct option, and `restartTrial` reshuffles.
3. **Lucia**: no state with a win; the end button targets the Rite of Departure; the reference hover texts remain.
4. **Shards**: `recover` idempotent; six shards open The Way Out; sessionStorage persists.
5. **Exposed**: other clippings, sticky notes, case cards, and the map render unchanged; `wall.test.ts` pin and hub geometry tests pass.
6. **Labelled fields**: `labelledFields.test.tsx` still passes on the card.
7. **Join gate** and judge-mode tests (`joinReveal.integration.test.tsx`) unchanged.

### Unit Tests

- `answerTrial`: wrong counts, third-wrong failure, pass at 4 of 6, 5 and 6 correct, ignored input after `passed` or `failed`, and `restartTrial`.
- `dreadLine`: none for Q1 and Q2; exact text and stamp flag for Q3 to Q6 per owner.
- Lucia: `intro` then 6 questions, "Question 7 of 6" label, no win state.
- Copy: hub rules line, Martha panel labels, footer strings, "Founded 06 · 06 · 06", investigator copy has no "Ji-hyun".
- `knotPoint` sits on the crossing of the 1984 and 2009 threads.
- Footer "Est. 1906" shows "06/06/06" on hover and focus.

### Property-Based Tests

- For any sequence of right/wrong answers and any seed, `answerTrial` ends `failed` on the third wrong, ends `passed` iff 6 answered with at most 2 wrong, and never exposes the correct index in the returned state.
- For any seed, shuffled options are a permutation and `correctIndex` points at the original correct text.
- For any number of answers to Lucia's game, the state is never a win and always reaches the altar after 6.

### Integration Tests

- Play Martha's game to a pass (4 right, 2 wrong), see the pass sheet with no dread, reach the Mirror Room, and leave the other doors open.
- Play the investigator's game to a fail, see "Pastor Elias has closed the file…", use "Start again" and "Back to the doors".
- Click a shard trigger on The Exposed: overlay appears with image and name, the counter increases, and with reduced motion there is no flight.
- Click the shard counter from a deep page: lands on archive home at the window; the Martha tab still opens "Martha's clues".
- Membership page at 375px and 1440px: no overlap; the card keeps its size.
- Full run: `tsc`, tests, lint, and build all pass.
