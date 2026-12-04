# Implementation Plan: Glitches, Jumpscare and Sound (Batch D)

## Overview

Implementation is TypeScript (React + Vite, Vitest, fast-check), matching the design. Each top-level task adds new files first, then wires them into existing pages, so the app compiles after every top-level task. Pure logic (scheduler, console riddles, crossfade, voice picking, door decisions, mail fallback, subscriber store, look-around list) is built DOM-free and gets property tests. UI and timing get unit tests. All copy lives in `src/content`. Every animated piece checks `prefers-reduced-motion`. No new libraries.

The Glitch_Controller follows the design: one scheduler, per-target IntersectionObserver dwell detection (60% visible for 2s), a once-per-visit Played_List in sessionStorage (`meridian.glitchesPlayed`), a 20s first-event floor and a 12s Glitch_Spacing. The Logo_Flip is the sixth Glitch_Catalogue entry and is wired together with the other glitch consumers.

## Tasks

- [x] 1. Add content modules and content edits
  - [x] 1.1 Create new typed content files
    - Create `src/content/glitch.ts`, `tabTitle.ts`, `console.ts`, `speech.ts`, `doorChannel.ts`, `joinHooks.ts`, `src/content/archive/jumpscare.ts` (with `JUMPSCARE_TIMING`) and `src/content/archive/mail.ts`, following the Data Models in the design
    - Console content holds the six per-shard Riddles in Window_Order, consistent with `docs/exposed-and-clues.md`, none naming the exact place
    - No `any`; export the interfaces
    - _Requirements: 2.28, 3.6, 4.15, 4.16, 4.9, 6.17, 9.10, 11.26, 12.22_
  - [x] 1.2 Edit existing content
    - Update `CONTENT_NOTE.text` in `src/content/archive/shell.ts` to "Contains horror imagery: blood, occult symbols and a jumpscare."
    - Add `preRollCount: 114202`, `rollDelayMs: 12000` and `rollNote` to `memberCounterContent`, keeping `baseCount` 114203 and `joinedCount` 114204
    - Update the hero CTA content to the two-line label (main plus sub)
    - Fix any existing tests that assert the old note text
    - _Requirements: 6.12, 12.8, 12.10, 12.16_

- [x] 2. Build the Glitch_Controller
  - [x] 2.1 Implement the pure scheduler
    - Create `src/features/glitch/scheduler.ts` with `GlitchId`, `GLITCH_CATALOGUE` (congregation-flash, nav-flash, lived-devil, aged-flicker, red-eyes-flash, logo-flip), `SchedulerState` (`played`, `nextEligibleAt`), `QualifiedTarget` (`id`, `qualifiedAt`) and `nextEvent(state, elapsedMs, qualifiedTargets)`
    - Deterministic, no DOM, no timers, no randomness: no event before 20s, 12s spacing between events, never an id already played, never an id that has not qualified, earliest `qualifiedAt` wins (ties by catalogue order), always null once all six have played
    - _Requirements: 1.2, 1.3, 2.4, 2.6, 2.7, 2.8, 2.9, 2.11, 2.12, 2.13, 12.17_
  - [ ]* 2.2 Write property tests for the spacing floor, completion and start delay
    - **Property 1: The 12-second (and 6-second global) floor always holds**
    - **Property 2: Fires nothing once every Glitch has played**
    - **Property 3: No event before 20 seconds**
    - **Validates: Requirements 1.2, 1.3, 2.4, 2.7, 2.11, 2.12**
  - [ ]* 2.3 Write property tests for once-only and selection order
    - **Property 4: Each Glitch fires at most once per visit, and never before it has qualified**
    - **Property 5: Selection always picks the earliest-qualified eligible target**
    - **Validates: Requirements 2.4, 2.6, 2.8, 2.9, 2.13**
  - [x] 2.4 Implement GlitchProvider, dwell tracking and mount it
    - Create `src/features/glitch/GlitchContext.tsx` (`GlitchProvider`, `useGlitch` returning `active` and `logoFlipped`, `useGlitchTarget(id, ref)`, `GlitchSuspend`, overlay-open setter) and `glitch.css`
    - `useGlitchTarget` mounts one IntersectionObserver at threshold 0.6 and a 2s dwell timer that resets when the target drops below threshold; a qualified target stays qualified until fired; no IntersectionObserver means the target never qualifies
    - Read the Played_List from `meridian.glitchesPlayed` via `safeSession` on start, write each fired id back, and stop polling for good once all six are played
    - Single polling interval (about 250ms) that skips the tick while the tab is hidden, an Open_Overlay or the Join_Flow is open, the player has joined (`isJoined()`) or Reduced_Motion is on; skipped ticks write nothing to the Played_List
    - Each glitch lasts 250ms or less (Red_Eyes 150ms, Logo_Flip 200ms); no repeated flashing
    - Mount `GlitchProvider` in `Layout.tsx`, `GlitchSuspend` in `JoinPage.tsx`, and call the overlay setter from the mobile menu and `Modal.tsx`
    - _Requirements: 1.1, 1.5, 2.1, 2.2, 2.3, 2.5, 2.8, 2.9, 2.10, 2.14, 2.15, 2.16, 2.17, 2.18, 2.19, 2.26, 2.27, 2.30, 2.31_
  - [x] 2.5 Wire the six glitch consumers, including the Logo_Flip
    - `Hero.tsx` (congregation flash), `Navbar.tsx` links (nav flash, same element so tab order is unchanged), `About.tsx` (lived-to-devil via a `glitchTagline()` helper, and aged flicker), `Shepherds.tsx` (red eyes on Elias's portrait)
    - `Navbar.tsx` logo wrapper reads `useGlitch().logoFlipped` and inverts `Logo` for 200ms (never under Reduced_Motion), registered with `useGlitchTarget('logo-flip', ...)`
    - Each registers via `useGlitchTarget`; copy and image paths come from `src/content/glitch.ts`; accessible names and reading order stay unchanged
    - _Requirements: 2.20, 2.21, 2.22, 2.23, 2.24, 2.25, 2.28, 2.29, 12.17, 12.18, 12.19_
  - [ ]* 2.6 Write unit tests for glitch rendering and provider behaviour
    - Each consumer swaps content for its id and keeps its accessible name; the Logo_Flip inverts the logo only while `logoFlipped` is true
    - Dwell: crossing 0.6 for 2s qualifies, dropping early resets the timer, a qualified target survives leaving view; fake timers check the 20s and 12s floors
    - Provider stops when all six ids are already in `meridian.glitchesPlayed`, and fires nothing when hidden, in an overlay, in the Join_Flow, after joining, under Reduced_Motion or without IntersectionObserver
    - _Requirements: 2.4-2.19, 2.29, 2.31, 12.17-12.19_

- [x] 3. Add the Tab_Call_Title
  - [x] 3.1 Implement `useTabCallTitle` and mount it in `Layout.tsx`
    - Create `src/features/tabTitle/useTabCallTitle.ts`: "Come back…" on hide, "We're still waiting." after 30s, restore on return
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  - [ ]* 3.2 Write unit tests with fake timers
    - Sequence, restore, and not mounted on Reveal or Archive routes
    - _Requirements: 3.1-3.5_

- [x] 4. Add the subscriber store
  - [x] 4.1 Create the Subscriber_Store and mail-read flag
    - Create `src/features/newsletter/subscriber.ts` with `setSubscriberEmail`, `getSubscriberEmail` (memory only) and an in-memory `markMailRead`/`wasMailRead` pair
    - _Requirements: 11.2, 11.3, 11.4, 11.23_
  - [ ]* 4.2 Write property test for the store
    - **Property 15: The subscriber store is a faithful round trip**
    - **Validates: Requirements 11.4**

- [x] 5. Add the Console_Layer
  - [x] 5.1 Implement pure console builders
    - Create `src/features/console/consoleLayer.ts` with `lightSideLogs`, `darkSideLogs(bound)`, `buildMarthaLog(found, bound, mailRead)` and a first-name helper
    - _Requirements: 4.1-4.4, 4.8-4.14_
  - [ ]* 5.2 Write property test for Martha's log
    - **Property 6: Martha's log always reflects shard state, bound state and mail state, in that order of precedence**
    - **Validates: Requirements 4.8, 4.10, 4.11, 4.12, 4.13**
  - [ ]* 5.3 Write property test for first-name-only lines
    - **Property 7: Console name lines never contain more than the first name**
    - **Validates: Requirements 4.14**
  - [x] 5.4 Implement `useConsoleLayer` and mount it
    - `useConsoleLayer('light')` in `Layout.tsx`; `useConsoleLayer('dark')` in `ArchiveLayout.tsx`; define `window.martha` on Archive only and remove it on unmount; `console.log` only
    - _Requirements: 4.1-4.7, 4.15_
  - [ ]* 5.5 Write unit tests
    - One log per page load plus the delayed one, `window.martha` lifecycle, no `console.error` or `console.warn`
    - _Requirements: 4.5, 4.6, 4.7_

- [x] 6. Add Midnight_Mode
  - [x] 6.1 Implement `isMidnightWindow` and `useMidnightMode`
    - Create `src/features/midnight/useMidnightMode.ts` using the same polling-store shape as `useLive`, 30s tick
    - _Requirements: 5.1, 5.4_
  - [ ]* 6.2 Write property test for the window predicate
    - **Property 8: The midnight predicate matches the stated window exactly**
    - **Validates: Requirements 5.1, 5.2, 5.3**
  - [x] 6.3 Wire dimming and the Live_Pill
    - `HomePage.tsx` sets `data-midnight`; light-side CSS dims with a slow transition and 4.5:1 contrast; the Vigil card renders `LivePill` only in Midnight_Mode; Archive unaffected
    - _Requirements: 5.1, 5.2, 5.3, 5.5, 5.6_
  - [ ]* 6.4 Write unit tests
    - Pill shown or hidden by mode, contrast of dimmed values, Archive untouched
    - _Requirements: 5.1-5.6_

- [x] 7. Add the Audio_Manager
  - [x] 7.1 Create loop and crossfade modules
    - Create `crossfade.ts` (pure volumes over 0-2000ms), `loopManager.ts` (`startLoop`, `crossfadeChoirs`, fail-silent), `useLightChoir.ts` and `useAntiChoir.ts` in `src/features/archive/audio/`
    - _Requirements: 1.7, 1.9, 7.1, 7.2, 7.3, 7.5, 7.11, 7.13_
  - [ ]* 7.2 Write property test for the crossfade
    - **Property 9: The choir crossfade keeps both volumes within range and moves them in opposite directions**
    - **Validates: Requirements 7.5**
  - [x] 7.3 Persist the Mute_Toggle
    - In `SoundContext.tsx` read the initial state from `safeSession` and write on toggle; the exported `SoundValue` shape is unchanged; muting stops loops and cancels speech
    - _Requirements: 1.8, 7.7, 7.8, 7.9, 7.10, 7.12_
  - [x] 7.4 Mount the choir hooks
    - `useLightChoir()` in `Layout.tsx`; `useAntiChoir()` in `ArchiveFrame` in `ArchiveLayout.tsx`, silent on the Daylight route
    - _Requirements: 7.2, 7.3, 7.6_
  - [x] 7.5 Trigger Flip_Sting and crossfade in the Reveal
    - In `RevealPage.tsx` at the `draining` stage call `playClip(FLIP_STING_SRC)` once and `crossfadeChoirs(2000)`
    - _Requirements: 7.4, 7.5_
  - [ ]* 7.6 Write unit tests
    - Mocked `Audio`: loop and volume per route, silent on Daylight, no sound before first click, mute persistence and sessionStorage failure fallback
    - _Requirements: 1.7, 7.2, 7.3, 7.6, 7.8-7.10_

- [x] 8. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Add the Jumpscare_Sequence (escape Daylight only)
  - [x] 9.1 Implement the overlay, staged ending and Final_Line
    - Create `src/features/jumpscare/JumpscareOverlay.tsx` (zoom 1.08 and shake once, still image under reduced motion, guarded fullscreen and `navigator.vibrate([90, 40, 160])`, exit fullscreen, sting via `playClip`)
    - Convert `DaylightPage.tsx` `toMorning` to stages white 1200ms, hold 600ms, image 500ms, black 300ms, then `navigate(CHURCH_HOME, { state: { showFinalLine: true } })`
    - Add `FinalLine.tsx` to `HomePage.tsx`, shown 4s after arrival
    - _Requirements: 1.6, 6.1-6.11, 6.13-6.16, 6.18, 6.19_
  - [ ]* 9.2 Write unit tests with fake timers
    - Stage order and durations, reduced-motion variant, rejected fullscreen does not throw, Final_Line delay, image shown once
    - _Requirements: 6.2-6.11, 6.13-6.16_

- [x] 10. Add the Pupil_Overlay
  - [x] 10.1 Implement the component and lerp helper
    - Create `src/components/archive/PupilOverlay/` with `clampedLerpStep`, rest positions from Requirement 8.2, shared pointer listener, IntersectionObserver gating, DeviceOrientation only without a permission prompt, aria-hidden
    - _Requirements: 8.1-8.8, 8.11, 8.12_
  - [ ]* 10.2 Write property test for pupil movement
    - **Property 10: Pupil movement never exceeds the 3px limit regardless of cursor position**
    - **Validates: Requirements 8.4**
  - [x] 10.3 Mount on the three Elias portraits
    - `ArchiveHomePage.tsx`, `ShepherdsPage.tsx` (Elias only), `LightbearersPage.tsx` (Elias only); alt text unchanged
    - _Requirements: 8.9, 8.10, 8.11_
  - [ ]* 10.4 Write unit tests
    - Rest coordinates, no loop when reduced motion or out of view, only on Elias
    - _Requirements: 8.2, 8.3, 8.5, 8.8, 8.9_

- [x] 11. Add speech
  - [x] 11.1 Implement `pickVoice` and `useSpeakOnce`
    - Create `src/features/speech/useSpeakOnce.ts`: rate 0.7, pitch 0.3, volume 0.8, 1.5s voice timeout, once per mount, cancel on unmount or mute
    - _Requirements: 9.3-9.9_
  - [ ]* 11.2 Write property test for voice choice
    - **Property 11: Voice selection prefers an English male voice, then any English voice, then nothing**
    - **Validates: Requirements 9.3**
  - [x] 11.3 Wire into Reveal and Kept pages
    - `RevealPage.tsx` at the `card` stage; `KeptPage.tsx` on mount; First_Name only; the same text already shown on screen
    - _Requirements: 9.1, 9.2, 9.8, 9.11_
  - [ ]* 11.4 Write unit tests
    - Mocked `speechSynthesis`: single speak, cancel on unmount and mute, skipped when missing or no voices
    - _Requirements: 9.4-9.7, 9.9_

- [x] 12. Add the Door_Channel
  - [x] 12.1 Implement decision function, message builder and hook
    - Create `src/features/doorChannel/useDoorChannel.ts`: `decideDoorAction(tabSide, messageSide)`, `buildDoorMessage(side)`, lazy singleton channel, per-session guards via `safeSession`, skip if unsupported
    - _Requirements: 10.1-10.7, 10.9_
  - [ ]* 12.2 Write property tests
    - **Property 12: The door-channel decision table is total and matches the specified four cases**
    - **Property 13: The door-channel message never carries anything but the side**
    - **Validates: Requirements 10.2, 10.3, 10.9**
  - [x] 12.3 Mount and add toast and title precedence
    - Render `DoorChannelMount` and the red typewriter `Door_Toast` (fade under reduced motion) in `App.tsx`; make `useTabCallTitle` defer while the door title is active
    - _Requirements: 10.2, 10.3, 10.8, 10.10, 10.11_
  - [ ]* 12.4 Write integration tests
    - Two BroadcastChannel instances: toast, title, no-op, once per session
    - _Requirements: 10.2-10.5, 10.7_

- [x] 13. Add the subscriber email
  - [x] 13.1 Build the mail trigger, notification and dialog
    - Create `src/components/archive/MailNotification/` (`MailNotification`, `MailDialog` built on `Modal` with `LabelledField` rows, `useMailTrigger`, `isBlockedScreen`, `resolveMailRecipient`)
    - 3 pages or 90s trigger, held on Blocked_Screens, shown once per session, chime via existing audio, fade under reduced motion
    - _Requirements: 11.6-11.22, 11.25, 11.26_
  - [ ]* 13.2 Write property test for the recipient fallback
    - **Property 14: The mail "To" and body name resolve through the same fallback chain**
    - **Validates: Requirements 11.19, 11.21**
  - [x] 13.3 Mount in the Archive and seed from the Newsletter_Card
    - Mount in `ArchiveFrame`; `NewsletterCard.tsx` calls `setSubscriberEmail` and sets the Subscribed_Flag on success; mark mail read when the dialog opens
    - _Requirements: 11.1, 11.2, 11.5, 11.8, 11.9, 11.23_
  - [ ]* 13.4 Write unit tests
    - Trigger boundaries, blocked-screen hold, no flag means no mail, focus trap and Escape restore, labelled rows never share a text node
    - _Requirements: 11.6-11.9, 11.15, 11.16, 11.25_

- [x] 14. Add the join hooks
  - [x] 14.1 Add Sticky_Note and two-line Hero_Join_Button
    - Create `src/components/MarthaStickyNote/`; edit `Hero.tsx`; hidden when joined; 44px height; reuses the existing handwriting font; navbar button unchanged
    - _Requirements: 12.1-12.9, 12.24, 12.25_
  - [x] 14.2 Add the Members_Banner roll
    - Edit `MemberCounter.tsx`: start 114,202, roll to 114,203 after 12s in view, once per visit, "Someone just joined." for 4s, instant under reduced motion; joined count unchanged
    - _Requirements: 12.10-12.16_
  - [x] 14.3 Add the Footer_Line
    - `Footer.tsx` shows the Footer_Line above the contact grid, with the bound variant using First_Name (Logo_Flip is already wired in task 2.5)
    - _Requirements: 12.20, 12.21, 12.23_
  - [ ]* 14.4 Write unit tests
    - Sticky toggle and joined hiding, link to `/join`, one-time roll, 114,204 on the card, footer variants
    - _Requirements: 12.1-12.16, 12.20, 12.21_

- [x] 15. Build the Fail_Note (new files only)
  - [x] 15.1 Add Fail_Note content and `buildLookAroundList`
    - Create `src/content/failNote.ts` (`FailNoteContent`, `delayMs` 4000, `highlightMs` 2000, heading, lead, list heading, five item labels, primary, secondary and close labels) and `buildLookAroundList(hasPrayer)` returning the fixed order testimonial, members, vigil, prayer (only when `hasPrayer`), luciasDoor with an `action` per item
    - _Requirements: 15.8-15.16, 15.19, 15.20, 15.27_
  - [ ]* 15.2 Write property test for the list
    - **Property 16: The Look_Around_List includes the prayer item if and only if a prayer was left**
    - **Validates: Requirements 15.10, 15.11, 15.12, 15.13, 15.14, 15.15, 15.16**
  - [x] 15.3 Implement the FailNote component
    - Create `src/components/FailNote/FailNote.tsx` and `FailNote.css`: renders null unless `isBound()` and `meridian.failNoteClosed` is unset; shows after 4s; slides in from the right, or fades under Reduced_Motion
    - Fixed right and vertically centred (about 300px) on wider screens; on phones fixed at the bottom with `bottom: calc(1rem + var(--cookie-banner-height, 0px))` so it sits above the Cookie_Bar; plain off-white card, body font, no red
    - Look-around links: scroll to `.testimonials__card--bound` inside `#testimonials`, `#members` and `#gatherings` and apply a `.fail-note-highlight` Highlight_Outline (defined in `FailNote.css`) for 2s, instant under Reduced_Motion; the prayer item navigates to `/prayer`; Lucia's door item navigates to The_Way_Out
    - Primary `Link` to the Daylight route and secondary `Link` to The_Way_Out; close (×) hides the note and sets the Fail_Note_Closed_Flag through `safeSession`; no focus trap, no dialog role; 44px targets and visible focus
    - Do not edit `Testimonials.tsx` or `Testimonials.css`
    - _Requirements: 14.2, 15.2-15.7, 15.10-15.14, 15.16-15.25, 15.26_
  - [ ]* 15.4 Write unit tests for the FailNote
    - Hidden unless bound, shown after 4s (fake timers), slide versus fade, prayer item only with a saved prayer, each link scrolls or navigates and the outline class is removed after 2s, close persists the flag, not a dialog, Escape does nothing special
    - _Requirements: 15.2-15.4, 15.10-15.18, 15.22-15.26_

- [x] 16. Replace Martha_Note with the Fail_Note and guard the bound testimonial
  - [x] 16.1 Remove MarthaNote completely and mount FailNote
    - Delete `src/components/MarthaNote/` (`MarthaNote.tsx`, `MarthaNote.css`), remove its import and usage from `HomePage.tsx`, and remove `marthaLine` and `marthaDelayMs` from `boundContent` in `src/content/signup.ts`
    - Mount `<FailNote />` in `HomePage.tsx` where `<MarthaNote />` was
    - Add `id="members"` to the `MemberCounter.tsx` root section
    - In `src/features/archive/joinReveal.integration.test.tsx` remove the Martha_Note test and the "Not like that, child. Try again." assertion, and add equivalent FailNote assertions (delayed visibility, link target); search `src` so nothing still references MarthaNote
    - _Requirements: 15.1, 15.2, 15.26, 14.2_
  - [x] 16.2 Add a regression test that the bound testimonial is untouched
    - Test in `src/components/Testimonials/` renders the bound state and asserts the saved-seat photo, the player's name on the place card, the bio line "Came for one evening · member since tonight" and the `.testimonials__card--bound` hook are still present
    - Add a guard that `Testimonials.tsx` and `Testimonials.css` do not reference any Batch D identifier (FailNote, highlight class, glitch hooks)
    - _Requirements: 14.1, 14.2, 15.36_

- [x] 17. Add the bound Daylight page
  - [x] 17.1 Add bound Daylight content and the DaylightPage branch
    - Add `boundDaylightContent` (eyebrow "YOU DIDN'T GET OUT", title "It felt like a way out. It was a trap.", two replaced intro paragraphs plus the original third) to `src/content/archive/daylight.ts`, leaving `daylightContent` untouched
    - In `DaylightPage.tsx` read `isBound()` once and merge the bound copy over `daylightContent`; when bound render no "To morning" button, no fade overlays and no Jumpscare_Sequence, and show two links styled like `.am-daylight__button`: "Try another door" to The_Way_Out and "Back to the church" to the Homepage; the escape version stays exactly as built in task 9
    - _Requirements: 15.28-15.36, 15.38, 15.39, 6.19_
  - [x] 17.2 Allow bound players through the Daylight guard
    - Add the optional `allowBound` prop to `RequireProgress.tsx` (early return when `allowBound && isBound()`) and pass it only on the `daylight` route in `ArchiveRoutes.tsx`; `mirror-room` and `kept` keep their current behaviour
    - _Requirements: 15.37_
  - [ ]* 17.3 Write unit tests for the bound Daylight page and guard
    - Bound copy for eyebrow, title and first two paragraphs with the third, warning signs, callout and closing unchanged; no "To morning" and no jumpscare timers when bound; the two links navigate correctly; the escape version is unchanged; a bound player without `mirrorPassed` reaches Daylight while `mirror-room` and `kept` still redirect
    - _Requirements: 15.28-15.39_

- [x] 18. Update README and safety tests
  - [x] 18.1 Add "Credits" and "Hidden details" entries
    - Credit hardwareshaba "synthesised choir" (Freesound 427410), nomiqbomi "choir sting 10" (Freesound 578334) with licences, and the Prince Valiant font; list the subscriber email, console layer and other hidden features under "Hidden details"
    - _Requirements: 11.24, 13.1-13.5_
  - [ ]* 18.2 Write a safety regression test
    - Extend the `batchB.safety.test.tsx` pattern: new glitch durations are 250ms or less, spacing constants are at least 12s, and new animated components check reduced motion
    - _Requirements: 1.1, 1.2, 1.4, 1.10_

- [x] 19. Final verification
  - [x] 19.1 Run the TypeScript check
    - Run `npx tsc -b` (or the project's `tsc` script) and fix every error
    - _Requirements: 1.13_
  - [x] 19.2 Run the test suite
    - Run `npx vitest --run` and fix failures
    - _Requirements: 1.1-1.13_
  - [x] 19.3 Run lint
    - Run `npm run lint` and fix all errors and warnings
    - _Requirements: 1.13_
  - [x] 19.4 Run the production build
    - Run `npm run build` and confirm it succeeds
    - _Requirements: 1.12, 1.13_

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each top-level task leaves the app compiling; new files come before the edits that use them
- Property tests validate the 16 design properties; unit tests cover UI and timing
- The Testimonials regression test (16.2) is required because Requirement 14 forbids changing the hand-built component
- Files already hand-edited since Batch C keep their edits; change only what each task lists

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2"] },
    { "id": 2, "tasks": ["2.1", "4.1"] },
    { "id": 3, "tasks": ["2.2", "2.3", "4.2"] },
    { "id": 4, "tasks": ["2.4"] },
    { "id": 5, "tasks": ["2.5"] },
    { "id": 6, "tasks": ["2.6", "3.1"] },
    { "id": 7, "tasks": ["3.2", "5.1"] },
    { "id": 8, "tasks": ["5.2", "5.3", "5.4"] },
    { "id": 9, "tasks": ["5.5", "6.1"] },
    { "id": 10, "tasks": ["6.2", "6.3"] },
    { "id": 11, "tasks": ["6.4", "7.1"] },
    { "id": 12, "tasks": ["7.2", "7.3"] },
    { "id": 13, "tasks": ["7.4"] },
    { "id": 14, "tasks": ["7.5"] },
    { "id": 15, "tasks": ["7.6"] },
    { "id": 16, "tasks": ["8"] },
    { "id": 17, "tasks": ["9.1", "10.1"] },
    { "id": 18, "tasks": ["9.2", "10.2", "10.3"] },
    { "id": 19, "tasks": ["10.4", "11.1"] },
    { "id": 20, "tasks": ["11.2", "11.3", "12.1"] },
    { "id": 21, "tasks": ["11.4", "12.2", "12.3"] },
    { "id": 22, "tasks": ["12.4", "13.1"] },
    { "id": 23, "tasks": ["13.2", "13.3"] },
    { "id": 24, "tasks": ["13.4", "14.1"] },
    { "id": 25, "tasks": ["14.2"] },
    { "id": 26, "tasks": ["14.3"] },
    { "id": 27, "tasks": ["14.4", "15.1"] },
    { "id": 28, "tasks": ["15.2", "15.3"] },
    { "id": 29, "tasks": ["15.4", "16.1"] },
    { "id": 30, "tasks": ["16.2", "17.1"] },
    { "id": 31, "tasks": ["17.2"] },
    { "id": 32, "tasks": ["17.3", "18.1"] },
    { "id": 33, "tasks": ["18.2"] },
    { "id": 34, "tasks": ["19.1"] },
    { "id": 35, "tasks": ["19.2"] },
    { "id": 36, "tasks": ["19.3"] },
    { "id": 37, "tasks": ["19.4"] }
  ]
}
```
