# Design Document

## Overview

Batch B polishes nine areas of the dark side without changing anything else. The design reuses the current structure: pages in `src/pages/archive`, shared pieces in `src/components/archive`, rules in `src/features/archive/rules`, copy in `src/content/archive`. All new copy goes in `src/content/archive`. All new components are typed with no `any`.

Property-based testing does not apply. The work is UI, content and layout, plus a few small pure rules (file order, dread-line lookup, clue timing, click-mode undo, pose zones). These are covered by example-based unit tests, component tests and file-existence checks (see Testing Strategy).

### Current state that drives the design

| Area | Today | Gap |
|---|---|---|
| Blood | `Atmosphere/Blood.tsx` draws procedural SVG drips, splatters and edges (`BloodDripsTop`, `BloodSplatter`, `BloodEdge`). `Motto.tsx` also draws its own SVG streaks. `TrialGame` places blood on Lucia and the investigator, and none on Martha. | Needs image-based blood from `public/images/blood/` and no streaks in the Motto. |
| Motto | `Motto.tsx` shows `dark-hands-raised.webp` with an SVG filter. `public/fonts/PirataOne-Regular.woff2` exists. | Check the `@font-face` rule, the image opacity (55-65%) and contrast. |
| Games | `TrialGame` (shared view) and `WinnableTrial` (Martha and investigator, state via `rules/trials.ts`). Lucia is in `TrialLuciaPage.tsx`. No back control, no bulletin, no dread lines. | Add all three. |
| Doors | `WayOutPage.tsx` renders `Link` doors with inline `Foxglove` and `HymnBook` SVGs. | Image covers with the SVG fallback. |
| Mirror Room | `MirrorRoomPage` + `MirrorCamera` + `useHandTracker` (hand only, `hand_landmarker.task`) + `rules/signOfCross.ts` (fixed ellipse zones, 400ms dwell, 10s idle reset) + `useMirrorTouches`. Lights are locked until the camera fails or the player opts out. | Needs Pose, body-anchored zones, fingertip dot, 12s window, "Begin again" message, mode switching and undo. `pose_landmarker_lite.task` is not in `public/mediapipe/`. |
| File order | `content/archive/lore.ts` `FILES` has nine entries (Archives is File I, Mirror Room is VIII, Membership IX). `NAV_ITEMS` and `ALL_ROOMS` in `shell.ts` derive from it. Pages hard-code eyebrows such as "File VII". | New eight-file order. |
| Exposed | `ExposedPage.tsx`: wall of six `Pinned` cards, five straight SVG threads to the hub, `ThreadKnot` (a `ShardTrigger`), clippings open in `Lightbox`. Geometry is in `Exposed/wall.ts`. | Needs Case_Cards, pinned photos, scraps, map, black threads and a ring layout. |
| Clues | `Shards/ShardCounter`, `ShardsContext` (sessionStorage). | Add Martha_Page. |
| Peter's Cross | `ShepherdsPage` puts a `ShardTrigger` in Elias's frame with class `am-shepherds__shadow`. | Move to the neck cross. |
| Daylight | `DaylightPage.tsx` uses `PageShell morning`, dark cover fade, `Reveal` blocks. | Restyle. The Escape and sound controls live in `PageShell`. |

## Architecture

No new routes. Existing routes in `features/archive/routes.ts` stay the same. The Martha_Page is a dialog, not a route.

```mermaid
flowchart TD
  Content[src/content/archive/*] --> Pages[pages/archive/*]
  Content --> Comps[components/archive/*]
  Rules[features/archive/rules/*] --> Pages
  Rules --> Comps
  Blood[BloodAsset image component] --> Pages
  Blood --> Comps
  Shell[PageShell] --> Pages
  Shell --> Martha[MarthaPage dialog]
  Shards[ShardsContext] --> Martha
  Shards --> Triggers[ShardTrigger: knot, neck cross]
```

Decisions:

- **Blood as images, one component.** Add `BloodAsset` in `components/archive/Atmosphere/`. It takes `kind` (`drips-top`, `splatter-1..3`, `smear`), `corner or edge`, `rotate`, `scale`. It renders `<img alt="" aria-hidden="true">` with `pointer-events: none` and no animation. Placement presets live in content (`content/archive/blood.ts`) so each placement has a distinct rotation and scale (R1.5). The existing procedural `Blood.tsx` exports stay for pages this batch does not name (R18.1).
- **Reuse `TrialGame` for all three games.** Add props for bulletin ornament, back control and dread line instead of forking components. The `owner` prop already drives styling.
- **Pure rules for everything testable.** New rule modules go in `features/archive/rules/` with unit tests: `dreadLines.ts`, `clueTimer.ts` (reducer), `mirrorUndo` (inside `useMirrorTouches`), `poseZones.ts`.
- **Fallbacks by `onError`.** Door images and Pirata One degrade without breaking layout.

## Components and Interfaces

### 1. Blood assets (R1)

- New `components/archive/Atmosphere/BloodAsset.tsx`.
  ```ts
  type BloodKind = 'drips-top' | 'splatter-1' | 'splatter-2' | 'splatter-3' | 'smear'
  interface BloodAssetProps { kind: BloodKind; className?: string; rotate: number; scale: number }
  ```
  Positioned by CSS classes (`--tl`, `--tr`, `--bl`, `--br`, `--edge-right`) in `Atmosphere.css`, placed in margins and corners only.
- `Motto.tsx`: delete `makeStreaks`, `STREAKS` and the `<svg className="am-motto__streaks">`. Replace `BloodDripsTop` with `BloodAsset kind="drips-top"` along the top edge (R1.1, R1.2).
- `TrialGame.tsx`: the blood block is replaced by presets. Lucia: drips-top, two splatters, one smear on one side. Investigator: one splatter and one smear on the folder edge. Martha: none (already skipped by `owner !== 'martha'`).
- Paper documents (ledger, register, Gazette clippings, initiation record): each gets at least one `BloodAsset` in a corner. Files: `ArchivesPage` (ledger and register), `WritingsPage` or `MembershipPage` (initiation record), `ExposedPage` clipping cards (`BloodEdge` calls on c1931 and c1984 switch to `BloodAsset`). Case_Cards and Martha_Page get none.

### 2. Motto and fonts (R2)

- Check `index.css` or `Motto.css` for the Pirata One `@font-face` (`src: url('/fonts/PirataOne-Regular.woff2')`, `font-display: swap`). Add it if missing. Stack: `'Pirata One', Georgia, serif`.
- `.am-motto__img` opacity 0.6. Keep `.am-motto__veil` so the text reaches 4.5:1. Verify by computing the worst case (veil colour over image at 0.6) in a test or by hand and record it in the PR.
- `Lightbearers` page: append `?v=2` to the `dark-elias.webp` URL in `content/archive/lightbearersPage.ts`.
- Test: `fonts.test.ts` reads `public/fonts/PirataOne-Regular.woff2` (exists) and greps the CSS for `@font-face` and `Pirata One`.

### 3. Game screens (R3 to R7)

Extend `TrialGameProps`:

```ts
interface TrialGameProps {
  // existing props...
  questionNumber: number          // 1-based
  total: number
  onBack: () => void
  dreadLine?: { text: string; stamp?: boolean }
}
```

- **Back control.** A `<button className="am-trial__back">← Back to the doors</button>` at the top of `TrialGame`, and also on end states in `WinnableTrial` and the Lucia page. `onBack` is `navigate(archivePath('way-out'))`. Pages hold their game state in `useState`, so leaving the page unmounts it and the game resets to question 1 (R3.2, R3.3). Copy lives in `TRIAL_UI_COPY.backLabel`. Focus style in `TrialGame.css`.
- **Layout (R4).** `.am-trial__question`, notes: `max-width: 60ch; line-height: 1.6`. Options: `display:block; width:100%; min-height:44px`, with a gap between question and options. Test at 360px with a CSS check (no fixed widths) rather than a visual test.
- **Bulletins (R5).** New `components/archive/Trial/Bulletin.tsx`: `<Bulletin owner number>` renders the ornament (`aria-hidden`) and number. Lucia gets a foxglove-bell SVG, Martha an SVG biro tick-box, investigator a "■" and `Q-${String(n).padStart(2,'0')}` (R5.4). The question text stays in the `h2`.
- **Lucia typography (R6).** `TrialGame.css` for `.am-trial--lucia`: question in Petit Formal Script, black, `-webkit-text-stroke` thin pale grey. Options in EB Garamond on cream. Load both fonts self-hosted only if not already available (check `index.html` and `public/fonts`; add `@font-face` files if absent, keeping the "no font host" rule from R2.2 in spirit). Questions and the "Question 8 of 7" ending stay as in `LUCIA_QUESTIONS`; no content edits. `referenceTexts` already shows KJV on hover and focus for questions 2 and 6.
- **Dread lines (R7).** `features/archive/rules/dreadLines.ts`:
  ```ts
  export function dreadLine(owner: 'martha' | 'investigator', question: number): { text: string; stamp: boolean } | null
  ```
  A lookup table in `content/archive/trials.ts` (`DREAD_LINES`), null for questions 1 and 2. `WinnableTrial` derives the question number from `state.index + 1`, so a restart (index back to 0) drops the line automatically (R7.13). Martha's line uses a shaky blue biro font (Reenie Beanie, also needed for the Martha_Page), the investigator's uses typed text, and "Now." gets a red stamp. It appears by a static change or an opacity fade of 400ms or more. Under `prefers-reduced-motion` the CSS drops to a slow cross-fade. No transforms, no flashing.

### 4. Door covers (R8)

- `WayOutPage.tsx`: extract `DoorCover` into `components/archive/Doors/DoorCover.tsx`. It renders `<img src="/images/doors/door-<id>.webp">` and on `onError` (or when a manifest says missing) swaps to an SVG fallback component. Check `public/images/doors/` contents before building; the folder exists.
- Fallbacks: `LuciaCover` (cream lace card, pressed foxglove, red wax drip, outlined copperplate "The secret way. Trust me."), `MarthaCover` (extends the current `HymnBook` SVG: leather, hollowed, blue biro, folded papers, "Martha's notebook."), `InvestigatorCover` (manila folder, paperclip, tab "The investigator's file.", coffee ring, red stamp).
- Door text sits over a dark gradient scrim for 4.5:1. The Link keeps its `aria-label` (for example "Door 1"), never "Lucia" (R8.6). The bound state keeps the existing scratched Lucia door.
- Copy goes in `TRIAL_DOORS` (`content/archive/trials.ts`).

### 5. Mirror Room (R9, R10)

State model in `MirrorRoomPage`: replace `manual: boolean` with `mode: 'camera' | 'click'`, starting in `camera`. Camera denial or failure (the existing `onUnavailable`) sets `click`.

- **Pose.** Extend `useHandTracker` (or add `usePoseHandTracker`) to load `@mediapipe/tasks-vision` `PoseLandmarker` from `/mediapipe/pose_landmarker_lite.task` alongside the current `HandLandmarker`, using the same session and cancellation guards. Add `MEDIAPIPE_POSE_MODEL_PATH` to `content/archive/mirror.ts`. Frames stay local (no change to the existing no-network guarantee).
- **Zones.** New pure `rules/poseZones.ts`:
  ```ts
  export function poseZones(pose: PoseLandmarks): Record<Touch, Zone>   // forehead above nose, chest below shoulder midpoint, shoulders on landmarks 11 and 12
  ```
  Mirrored x like `handSampleFromLandmarks`. Because the preview is mirrored, the person's left shoulder appears on the screen's right. Map landmark 11/12 to `left`/`right` so that the order forehead, chest, left, right matches the player's own left, and test this explicitly.
  If no Pose model is present or it fails to load, fall back to the existing fixed `ZONES` with larger radii (`RX`/`RY` x 1.5) (R9.14). Detect by a `HEAD` probe on the model URL or by catching the load error.
- **Sign rule.** `stepSign` takes a `zones` argument (default `ZONES`), uses the index fingertip (landmark 8) instead of the palm mean for `HandSample` (R9.7, the dot), keeps `DWELL_MS = 400`, and changes the sequence window: replace the 10s idle reset with a 12s total window from the first touch (`SIGN_WINDOW_MS = 12000`). Order-wrong touches reset: if the new touch is not the next in either accepted order, clear touches and set `message = "Begin again, as it was given."` (R9.10). Accepted orders stay `TRUE_SIGN` plus the Orthodox variant already normalised by `cameraTouches`. Note that `TRUE_SIGN` here must still not accept `RITE_OF_DEPARTURE`.
- **Drawing.** In `MirrorCamera`, mirror the video with `transform: scaleX(-1)`, add `filter: brightness(.7)` and an antique-glass vignette via a pseudo-element. Draw the zones (already DOM spans, now positioned from `poseZones`) and a `Fingertip_Dot` span. The dot position is set through a ref (no per-frame React state).
- **Loader.** The existing `PentagramLoader` already covers R9.12.
- **Cleanup.** `useHandTracker` already stops tracks on unmount, `pagehide` and `visibilitychange`.
- **Mode switching (R10).** Click mode shows "Use my camera after all" (sets `mode='camera'` and calls `begin()`). Camera mode shows "I don't have a camera" (calls `stop()`, sets `click`). Copy in `MIRROR_COPY`.
- **Undo.** In `useMirrorTouches`, add `undoLast(touch)`: when `touch === touches.at(-1)`, pop it. Other lit lights do nothing. The page changes the light `onClick` to `lit ? undoLast(light.touch) : addTouch(light.touch)`. "Start again" is the existing reset button, shown in click mode at all times, not only after a touch.
- **Report.** `pose_landmarker_lite.task` is absent, so the completion report states the download URL and size. Verify both before reporting (lite model is about 5.5 MB from the MediaPipe model storage; confirm at implementation time).

### 6. File order (R11)

- `lore.ts` `FILES`: replace with eight entries, in this order: I Membership, II Writings, III Rituals, IV The Shepherds, V The Lightbearers, VI Correspondence, VII The Exposed, VIII The Way Out. Archives and Mirror Room are not files.
- `shell.ts`: `NAV_ITEMS = FILES.map(...)` (no more `slice(0, 7)`); `ALL_ROOMS` keeps "The Window" and "Archives" as unnumbered leading items, then the files. Remove the Mirror Room filter (no longer in `FILES`).
- `ArchivesPage`: `SEALED = FILES.slice(1)` becomes `FILES` (the desk is unnumbered). Sealed/open state of File VIII follows `shatteredWindow` progress (`found.size === 6`) and is shown in nav and desk via a small `isOpen` flag on the nav item.
- Update each page's eyebrow to read its number from `fileLabel(to)` instead of a hard-coded string: `WritingsPage`, `RitualsPage`, `ShepherdsPage`, `LightbearersPage`, `CorrespondencePage`, `ExposedPage` (`EXPOSED_HEADING.eyebrow`), `MembershipPage`, `WayOutPage` (`TRIAL_HUB_COPY.eyebrow`), and `MIRROR_HEADING.eyebrow` (no file number: becomes "Final test"). Page designs do not change.
- Update every test that asserts a file number or order (`ArchiveHomePage.test.tsx`, `MembershipPage.test.tsx`, `orientation.test.tsx`, `trials.routes.test.tsx`, `joinReveal.integration.test.tsx`, and any grep hit on `File [IVX]+`).

### 7. The Exposed board (R12, R13)

- **Data.** Extend `content/archive/exposed.ts`:
  ```ts
  type WallPinId = 'c1931'|'c1958'|'c1983'|'c1984'|'c2009'|'sameMan'|'woman'|'s1918'|'s1967'|'s2003'|'map'
  interface CaseCard { id: WallPinId; title: string; paragraphs: readonly string[] }
  const CASE_CARDS: readonly CaseCard[]   // exact text from docs/exposed-and-clues.md
  const THREADS: readonly WallThread[]    // adds colour: 'red' | 'black'
  const MAP_PINS: readonly { label: string; x: number; y: number }[]  // church, mill office, nursing college, Gazette office, hospital, Calloway Pond
  ```
  Photos (`eleanor-marsh-1958`, `ruth-akintola-1983`, `daniel-price-1984`) are pinned beside their clippings. The "woman who got out" has no photo.
- **Layout.** Keep percent-based `PINS` (`l`, `t`, `w`, `tilt`) and `wall.ts` geometry. Re-lay `PINS` so the hub and the five-portrait strip with red circles sit in the centre and clues ring around them. Threads go straight from each outer pin to the hub, as `ExposedPage` does today via `pinPoint`/`hubPoint`. Black threads use a different CSS class. Add a pure check in `wall.test.ts` that no thread segment intersects another card's rectangle (R13.7), by testing segment-rectangle intersection over `PINS`.
- **Knot.** `knotPoint` stays. The knot is just below the hub, where the 1984 and 2009 threads meet. Hover shows a faint glint only. Activating it recovers `the-trial` through the existing `ShardTrigger`.
- **Case_Card.** New `components/archive/Exposed/CaseCard.tsx`: `role="dialog"`, `aria-modal`, `aria-labelledby`, Special Elite font, no blood. Only one open (`useState<WallPinId | null>`). `Escape` closes it and focus returns to the opener (store `openerRef`). Items that open cards are `<button>`s so click and Enter work. Replace the existing `Lightbox` path for clippings with the Case_Card, which may contain the scan image.
- **Narrow screens.** Below about 700px, `.am-exposed__list` becomes a single column in CSS and the SVG threads are hidden (as the ring cannot hold).
- **Fonts.** Special Elite self-hosted.

### 8. Martha's page (R14)

- **Component.** `components/archive/Shards/MarthaPage.tsx`, a dialog opened by the `ShardCounter` and a "Martha's page" tab beside it. Lives in `PageShell` next to `ShardCounter`. It takes `onClose` and returns focus to the opener, closes on Escape and by a visible close button.
- **Content.** `content/archive/marthaClues.ts`: for each of the six `PanelId`s, `{ riddle, nudge, place }` with exact text from `docs/exposed-and-clues.md`.
- **Timing rule.** Pure reducer in `rules/clueTimer.ts`:
  ```ts
  type ClueLevel = 1 | 2 | 3
  interface ClueState { level: ClueLevel; levelShownAt: number }
  function nextClueEnabled(state: ClueState, now: number): boolean   // now - levelShownAt >= 60_000 and level < 3
  function advanceClue(state: ClueState, now: number): ClueState
  ```
  The component keeps `Record<PanelId, ClueState>` in `useState`, with a 1s `setInterval` tick that runs only while the dialog is open. Nothing is persisted (R14.13). The riddle's timer starts when the page first shows it (R14.4). Found shards (`useShards().found`) are crossed through with `<s>`.
- **Styling.** Reenie Beanie, blue ink, torn paper. No blood, no occult marks. Hint buttons use `disabled` until enabled.

### 9. Peter's Cross (R15)

- `ShepherdsPage.tsx`: the `ShardTrigger` stays in Elias's frame but its class changes to `am-shepherds__neck-cross`, positioned in `ShepherdsPage.css` over the cross at the neck in `shepherd-...elias` portrait (the last `shepherdPortraits` image). The trigger is a transparent button, glint on hover only. Positions are percentages of the frame, so tune visually against the portrait. `copy.shardAriaLabel` must not name the shard. Check `content/archive/shepherds.ts`.
- Update every description of the old shadow location: grep for `shadow` in `content/archive/*`, `docs/exposed-and-clues.md`, `docs/escape-games.md`, `docs/lore-files.md` and the tests, and replace with "the cross at Elias's neck in the last portrait". `panels.ts` keeps `peters-cross` (source: `shepherds`).

### 10. Daylight page (R16)

- `PageShell` already takes `morning`. Check what `morning` shows: if it renders the sound toggle or Escape control, hide them for `morning` in `PageShell.tsx` (R16.1). That is the only change outside the page, and it is required by the requirement.
- `DaylightPage.css`: headline Cormorant Garamond 600 large; essay Inter 1.125rem / 1.7; `.am-daylight__callout` as the large italic serif pull quote; background of a soft dot grid (radial-gradient), warm linear gradients and a paper grain (inline SVG feTurbulence data URI at low opacity).
- `DaylightPage.tsx`: warning signs become numbered cards (`<ol>`, number badge, simple line-icon SVGs, `aria-hidden`). Text, `crossNote` and the "To morning" button stay as is. Under reduced motion the existing `still` flag already disables the cover fade and `Reveal`; also zero the CSS transitions.
- No church or cult imagery, sigil or blood.

## Data Models

```ts
// content/archive/trials.ts (additions)
interface DreadLine { readonly question: number; readonly text: string; readonly stamp?: boolean }
const DREAD_LINES: Record<'martha' | 'investigator', readonly DreadLine[]>

// content/archive/marthaClues.ts
interface MarthaClue { readonly id: PanelId; readonly name: string; readonly riddle: string; readonly nudge: string; readonly place: string }

// content/archive/exposed.ts (additions)
interface CaseCard { id: WallPinId; title: string; paragraphs: readonly string[] }
interface WallThread { from: WallPinId; to: 'sameMan'; colour: 'red' | 'black' }

// content/archive/lore.ts
interface ArchiveFile { file: 'I'|...|'VIII'; title: string; to: string; note: string }

// features/archive/rules/clueTimer.ts
interface ClueState { level: 1 | 2 | 3; levelShownAt: number }
```

State stays in React (`useState`) and `sessionStorage` through the existing `ShardsContext` and `progress.ts`. Nothing is sent over the network.

## Error Handling

- **Missing door image:** `onError` switches to the SVG cover; text and link keep working.
- **Pirata One fails:** font stack falls back to Georgia/serif; the Motto stays readable.
- **Pose model missing or fails:** use larger fixed zones (hand-only). Hand model failure still triggers `onUnavailable` and click mode.
- **Camera denied or absent:** switch to click mode with the existing messages from `CAMERA_COPY.fallback`.
- **Blood image fails:** decorative only, `alt=""`, no layout shift (absolute position).
- **Timers:** all `setInterval` and `setTimeout` calls are cleared on unmount and when the Martha_Page closes.
- **Wrong sign order:** touches clear and "Begin again, as it was given." shows in a polite live region.

## Testing Strategy

PBT is not used: the batch is UI rendering, content and configuration, which the workflow says suits example-based and snapshot-style tests. The few pure rules have small input spaces, so table-driven unit tests are enough.

Run with `npx tsc -b`, `npx vitest --run`, `npm run lint`, `npm run build`, then report the results (R18.5).

| Requirement | Test |
|---|---|
| R1 | Render Motto: contains `blood-drips-top.webp` img and no `.am-motto__streaks`. Render Lucia `TrialGame` with blood count 4 (drips, two splatters, smear); Martha with 0. Ledger, register, Gazette and initiation record each contain a `BloodAsset`. All blood imgs have `aria-hidden="true"`. |
| R2 | `fonts.test.ts`: file exists, CSS has `@font-face` with `Pirata One` and `font-display: swap`. Lightbearers image URL contains `?v=`. |
| R3 | Back control present on each game screen; click returns to the doors route; Martha resets to question 1 on remount. |
| R5 | Case numbers: question 3 shows `Q-03`; ornaments are `aria-hidden`. |
| R7 | Table test of `dreadLine(owner, q)` for q 1 to 6 for both games; restart returns to question 1 with no line; the stamp flag on investigator question 6. |
| R8 | Door `img` `error` event renders the fallback with the exact copy; no door has the accessible name "Lucia". |
| R9, R10 | `poseZones` unit tests (forehead above nose, chest below shoulder midpoint, shoulders on landmarks). `stepSign` tests: 400ms dwell, 12s window, wrong order resets with the message, Orthodox order accepted. `MirrorCamera` test with a mocked `useHandTracker` checks track stop on unmount. `MirrorRoomPage` tests for mode switching and for undo (last lit unlights, an earlier lit does nothing, "Start again" clears). |
| R11 | Test that `FILES` titles and numbers equal the required order; nav, footer and Archives desk derive from it; File VIII sealed until six shards, then open. Update existing tests that name file numbers. |
| R12, R13 | Case_Card opens on click and on Enter, one at a time, Escape closes and restores focus, `role="dialog"` with a name. `wall.test.ts`: every thread ends at the hub, colours (five red, three black), no thread crosses another card's rectangle, knot is below the hub. |
| R14 | `clueTimer` tests with fake timers: the hint is disabled at 59s and enabled at 60s; "Show me" after the nudge at 60s; found shards crossed out; Escape closes and returns focus. |
| R15 | `ShepherdsPage` test: the trigger sits inside the last portrait and awards `peters-cross`; no element with `am-shepherds__shadow` remains. A grep test confirms old wording is gone from content and docs. |
| R16 | Daylight page has no sound toggle, no Escape control, "To morning" still navigates to `/`, five numbered cards, no `BloodAsset`. |
| R17 | Existing `GlitchController` and `atmosphere.exclusions.test.tsx` suites still pass; new decorative elements checked for `aria-hidden`; no new `fetch` calls (grep). |
| R18 | Scope check by `git diff --stat` review; the completion report lists unfinished files and missing assets (for example `pose_landmarker_lite.task`). |

## Open points

- `public/mediapipe/pose_landmarker_lite.task` is not present. The implementation uses the hand-only fallback until the file is added, and the completion report must give the URL and size.
- Contents of `public/images/doors/` and `public/images/blood/` were not inspected in detail; the first implementation task should confirm filenames against R1 and R8.
- Petit Formal Script, EB Garamond, Special Elite and Reenie Beanie must be self-hosted if not already loaded; confirm in `index.html` before adding files.
