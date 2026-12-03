# Implementation Plan: Glitches, Jumpscare and Sound (Batch D)

## Overview

Implementation is TypeScript (React + Vite, Vitest, fast-check), matching the design. Each task adds new files first, then wires them into existing pages, so the app compiles after every top-level task. Pure logic (scheduler, console riddles, crossfade, voice picking, door decisions, mail fallback, subscriber store) is built DOM-free and gets property tests. UI and timing get unit tests. All copy lives in `src/content`. Every animated piece checks `prefers-reduced-motion`. No new libraries.

## Tasks

- [ ] 1. Add content modules and content edits
  - [ ] 1.1 Create new typed content files
    - Create `src/content/glitch.ts`, `tabTitle.ts`, `console.ts`, `speech.ts`, `doorChannel.ts`, `joinHooks.ts`, `src/content/archive/jumpscare.ts` (with `JUMPSCARE_TIMING`) and `src/content/archive/mail.ts`, following the Data Models in the design
    - Console content holds the six per-shard Riddles in Window_Order, consistent with `docs/exposed-and-clues.md`, none naming the exact place
    - No `any`; export the interfaces
    - _Requirements: 2.16, 3.6, 4.15, 4.16, 4.9, 6.17, 9.10, 11.26, 12.22_
  - [ ] 1.2 Edit existing content
    - Update `CONTENT_NOTE.text` in `src/content/archive/shell.ts` to "Contains horror imagery: blood, occult symbols and a jumpscare."
    - Add `preRollCount: 114202`, `rollDelayMs: 12000` and `rollNote` handling to `memberCounterContent`, keeping `baseCount` 114203 and `joinedCount` 114204
    - Update the hero CTA content to the two-line label (main plus sub)
    - Fix any existing tests that assert the old note text
    - _Requirements: 6.12, 12.8, 12.10, 12.16_

- [ ] 2. Build the Glitch_Controller
  - [ ] 2.1 Implement the pure scheduler
    - Create `src/features/glitch/scheduler.ts` with `GlitchId`, `SchedulerEventId`, `SchedulerState`, `SchedulerDeps`, `nextEvent`, `curveIntervalMs` and a selection function
    - Enforce 6s shared floor, 20s initial delay, reduced-motion no-op, no repeat of last glitch, availability filtering, Logo_Flip cap of 3 at 25-50s intervals
    - _Requirements: 1.2, 1.4, 2.6, 2.7, 2.8, 2.14, 12.17, 12.18_
  - [ ]* 2.2 Write property tests for the scheduler floor, reduced motion and start delay
    - **Property 1: The 6-second floor always holds**
    - **Property 2: Reduced motion fires nothing**
    - **Property 3: No event before 20 seconds**
    - **Validates: Requirements 1.2, 1.4, 2.6**
  - [ ]* 2.3 Write property tests for the curve and selection
    - **Property 4: The scheduling curve never speeds past the floor and never slows down over time**
    - **Property 5: Glitch selection never repeats the last glitch and never picks an unavailable one**
    - **Validates: Requirements 2.7, 2.8, 2.14, 12.17, 12.18**
  - [ ] 2.4 Implement GlitchProvider and mount it
    - Create `GlitchContext.tsx` (`GlitchProvider`, `useGlitch`, `useGlitchTarget`, `GlitchSuspend`) and `glitch.css`
    - Single polling interval; check visibility, reduced motion, `isJoined()` and the Join_Flow suspend flag; each glitch lasts 250ms or less (Red_Eyes 150ms; Logo_Flip 200ms)
    - Mount `GlitchProvider` in `Layout.tsx` and `GlitchSuspend` in `JoinPage.tsx`
    - _Requirements: 1.1, 1.3, 2.1, 2.2, 2.3, 2.4, 2.5, 2.15, 2.18_
  - [ ] 2.5 Wire the five glitch consumers
    - `Hero.tsx` (congregation flash), `Navbar.tsx` (nav flash, same element, same tab order), `About.tsx` (lived-to-devil via `glitchTagline()` helper, aged flicker), `Shepherds.tsx` (red eyes)
    - Each registers via `useGlitchTarget`; keep accessible names unchanged
    - _Requirements: 2.9, 2.10, 2.11, 2.12, 2.13, 2.14, 2.17_
  - [ ]* 2.6 Write unit tests for glitch rendering and provider behaviour
    - Each consumer swaps content for its id and keeps its accessible name; provider fires nothing when joined, in Join_Flow or under reduced motion
    - _Requirements: 2.4, 2.5, 2.9-2.13, 2.17_

- [ ] 3. Add the Tab_Call_Title
  - [ ] 3.1 Implement `useTabCallTitle` and mount it in `Layout.tsx`
    - Create `src/features/tabTitle/useTabCallTitle.ts`: "Come back…" on hide, "We're still waiting." after 30s, restore on return
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_
  - [ ]* 3.2 Write unit tests with fake timers
    - Sequence, restore, and not mounted on Reveal or Archive routes
    - _Requirements: 3.1-3.5_

- [ ] 4. Add the subscriber store
  - [ ] 4.1 Create the Subscriber_Store and mail-read flag
    - Create `src/features/newsletter/subscriber.ts` with `setSubscriberEmail`, `getSubscriberEmail` (memory only) and an in-memory `markMailRead`/`wasMailRead` pair
    - _Requirements: 11.2, 11.3, 11.4, 11.23_
  - [ ]* 4.2 Write property test for the store
    - **Property 15: The subscriber store is a faithful round trip**
    - **Validates: Requirements 11.4**

- [ ] 5. Add the Console_Layer
  - [ ] 5.1 Implement pure console builders
    - Create `src/features/console/consoleLayer.ts` with `lightSideLogs`, `darkSideLogs(bound)`, `buildMarthaLog(found, bound, mailRead)` and a first-name helper
    - _Requirements: 4.1-4.4, 4.8-4.14_
  - [ ]* 5.2 Write property test for Martha's log
    - **Property 6: Martha's log always reflects shard state, bound state and mail state, in that order of precedence**
    - **Validates: Requirements 4.8, 4.10, 4.11, 4.12, 4.13**
  - [ ]* 5.3 Write property test for first-name-only lines
    - **Property 7: Console name lines never contain more than the first name**
    - **Validates: Requirements 4.14**
  - [ ] 5.4 Implement `useConsoleLayer` and mount it
    - `useConsoleLayer('light')` in `Layout.tsx`; `useConsoleLayer('dark')` in `ArchiveLayout.tsx`; define `window.martha` on Archive only and remove it on unmount; `console.log` only
    - _Requirements: 4.1-4.7, 4.15_
  - [ ]* 5.5 Write unit tests
    - One log per page load plus the delayed one, `window.martha` lifecycle, no `console.error` or `console.warn`
    - _Requirements: 4.5, 4.6, 4.7_

- [ ] 6. Add Midnight_Mode
  - [ ] 6.1 Implement `isMidnightWindow` and `useMidnightMode`
    - Create `src/features/midnight/useMidnightMode.ts` using the same polling-store shape as `useLive`, 30s tick
    - _Requirements: 5.1, 5.4_
  - [ ]* 6.2 Write property test for the window predicate
    - **Property 8: The midnight predicate matches the stated window exactly**
    - **Validates: Requirements 5.1, 5.2, 5.3**
  - [ ] 6.3 Wire dimming and the Live_Pill
    - `HomePage.tsx` sets `data-midnight`; light-side CSS dims with a slow transition and 4.5:1 contrast; the Vigil card renders `LivePill` only in Midnight_Mode; Archive unaffected
    - _Requirements: 5.1, 5.2, 5.3, 5.5, 5.6_
  - [ ]* 6.4 Write unit tests
    - Pill shown or hidden by mode, contrast of dimmed values, Archive untouched
    - _Requirements: 5.1-5.6_

- [ ] 7. Add the Audio_Manager
  - [ ] 7.1 Create loop and crossfade modules
    - Create `crossfade.ts` (pure volumes over 0-2000ms), `loopManager.ts` (`startLoop`, `crossfadeChoirs`, fail-silent), `useLightChoir.ts` and `useAntiChoir.ts` in `src/features/archive/audio/`
    - _Requirements: 1.6, 1.8, 7.1, 7.2, 7.3, 7.5, 7.11, 7.13_
  - [ ]* 7.2 Write property test for the crossfade
    - **Property 9: The choir crossfade keeps both volumes within range and moves them in opposite directions**
    - **Validates: Requirements 7.5**
  - [ ] 7.3 Persist the Mute_Toggle
    - In `SoundContext.tsx` read the initial state from `safeSession` and write on toggle; the exported `SoundValue` shape is unchanged; muting stops loops and cancels speech
    - _Requirements: 1.7, 7.7, 7.8, 7.9, 7.10, 7.12_
  - [ ] 7.4 Mount the choir hooks
    - `useLightChoir()` in `Layout.tsx`; `useAntiChoir()` in `ArchiveFrame` in `ArchiveLayout.tsx`, silent on the Daylight route
    - _Requirements: 7.2, 7.3, 7.6_
  - [ ] 7.5 Trigger Flip_Sting and crossfade in the Reveal
    - In `RevealPage.tsx` at the `draining` stage call `playClip(FLIP_STING_SRC)` once and `crossfadeChoirs(2000)`
    - _Requirements: 7.4, 7.5_
  - [ ]* 7.6 Write unit tests
    - Mocked `Audio`: loop and volume per route, silent on Daylight, no sound before first click, mute persistence and sessionStorage failure fallback
    - _Requirements: 1.6, 7.2, 7.3, 7.6, 7.8-7.10_

- [ ] 8. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 9. Add the Jumpscare_Sequence
  - [ ] 9.1 Implement the overlay, staged ending and Final_Line
    - Create `src/features/jumpscare/JumpscareOverlay.tsx` (zoom 1.08 and shake once, still image under reduced motion, guarded fullscreen and `navigator.vibrate([90, 40, 160])`, exit fullscreen, sting via `playClip`)
    - Convert `DaylightPage.tsx` `toMorning` to stages white 1200ms, hold 600ms, image 500ms, black 300ms, then `navigate(CHURCH_HOME, { state: { showFinalLine: true } })`
    - Add `FinalLine.tsx` to `HomePage.tsx`, shown 4s after arrival
    - _Requirements: 1.5, 6.1-6.11, 6.13-6.16, 6.18_
  - [ ]* 9.2 Write unit tests with fake timers
    - Stage order and durations, reduced-motion variant, rejected fullscreen does not throw, Final_Line delay, image shown once
    - _Requirements: 6.2-6.11, 6.13-6.16_

- [ ] 10. Add the Pupil_Overlay
  - [ ] 10.1 Implement the component and lerp helper
    - Create `src/components/archive/PupilOverlay/` with `clampedLerpStep`, rest positions from Requirement 8.2, shared pointer listener, IntersectionObserver gating, DeviceOrientation only without a permission prompt, aria-hidden
    - _Requirements: 8.1-8.8, 8.11, 8.12_
  - [ ]* 10.2 Write property test for pupil movement
    - **Property 10: Pupil movement never exceeds the 3px limit regardless of cursor position**
    - **Validates: Requirements 8.4**
  - [ ] 10.3 Mount on the three Elias portraits
    - `ArchiveHomePage.tsx`, `ShepherdsPage.tsx` (Elias only), `LightbearersPage.tsx` (Elias only); alt text unchanged
    - _Requirements: 8.9, 8.10, 8.11_
  - [ ]* 10.4 Write unit tests
    - Rest coordinates, no loop when reduced motion or out of view, only on Elias
    - _Requirements: 8.2, 8.3, 8.5, 8.8, 8.9_

- [ ] 11. Add speech
  - [ ] 11.1 Implement `pickVoice` and `useSpeakOnce`
    - Create `src/features/speech/useSpeakOnce.ts`: rate 0.7, pitch 0.3, volume 0.8, 1.5s voice timeout, once per mount, cancel on unmount or mute
    - _Requirements: 9.3-9.9_
  - [ ]* 11.2 Write property test for voice choice
    - **Property 11: Voice selection prefers an English male voice, then any English voice, then nothing**
    - **Validates: Requirements 9.3**
  - [ ] 11.3 Wire into Reveal and Kept pages
    - `RevealPage.tsx` at the `card` stage; `KeptPage.tsx` on mount; First_Name only; the same text already shown on screen
    - _Requirements: 9.1, 9.2, 9.8, 9.11_
  - [ ]* 11.4 Write unit tests
    - Mocked `speechSynthesis`: single speak, cancel on unmount and mute, skipped when missing or no voices
    - _Requirements: 9.4-9.7, 9.9_

- [ ] 12. Add the Door_Channel
  - [ ] 12.1 Implement decision function, message builder and hook
    - Create `src/features/doorChannel/useDoorChannel.ts`: `decideDoorAction(tabSide, messageSide)`, `buildDoorMessage(side)`, lazy singleton channel, per-session guards via `safeSession`, skip if unsupported
    - _Requirements: 10.1-10.7, 10.9_
  - [ ]* 12.2 Write property tests
    - **Property 12: The door-channel decision table is total and matches the specified four cases**
    - **Property 13: The door-channel message never carries anything but the side**
    - **Validates: Requirements 10.2, 10.3, 10.9**
  - [ ] 12.3 Mount and add toast and title precedence
    - Render `DoorChannelMount` and the red typewriter `Door_Toast` (fade under reduced motion) in `App.tsx`; make `useTabCallTitle` defer while the door title is active
    - _Requirements: 10.2, 10.3, 10.8, 10.10, 10.11_
  - [ ]* 12.4 Write integration tests
    - Two BroadcastChannel instances: toast, title, no-op, once per session
    - _Requirements: 10.2-10.5, 10.7_

- [ ] 13. Add the subscriber email
  - [ ] 13.1 Build the mail trigger, notification and dialog
    - Create `src/components/archive/MailNotification/` (`MailNotification`, `MailDialog` built on `Modal` with `LabelledField` rows, `useMailTrigger`, `isBlockedScreen`, `resolveMailRecipient`)
    - 3 pages or 90s trigger, held on Blocked_Screens, shown once per session, chime via existing audio, fade under reduced motion
    - _Requirements: 11.6-11.22, 11.25, 11.26_
  - [ ]* 13.2 Write property test for the recipient fallback
    - **Property 14: The mail "To" and body name resolve through the same fallback chain**
    - **Validates: Requirements 11.19, 11.21**
  - [ ] 13.3 Mount in the Archive and seed from the Newsletter_Card
    - Mount in `ArchiveFrame`; `NewsletterCard.tsx` calls `setSubscriberEmail` and sets the Subscribed_Flag on success; mark mail read when the dialog opens
    - _Requirements: 11.1, 11.2, 11.5, 11.8, 11.9, 11.23_
  - [ ]* 13.4 Write unit tests
    - Trigger boundaries, blocked-screen hold, no flag means no mail, focus trap and Escape restore, labelled rows never share a text node
    - _Requirements: 11.6-11.9, 11.15, 11.16, 11.25_

- [ ] 14. Add the join hooks
  - [ ] 14.1 Add Sticky_Note and two-line Hero_Join_Button
    - Create `src/components/MarthaStickyNote/`; edit `Hero.tsx`; hidden when joined; 44px height; reuses the existing handwriting font; navbar button unchanged
    - _Requirements: 12.1-12.9, 12.24, 12.25_
  - [ ] 14.2 Add the Members_Banner roll
    - Edit `MemberCounter.tsx`: start 114,202, roll to 114,203 after 12s in view, once per visit, "Someone just joined." for 4s, instant under reduced motion; joined count unchanged
    - _Requirements: 12.10-12.16_
  - [ ] 14.3 Add Logo_Flip and Footer_Line
    - `Navbar.tsx` reads `useGlitch().logoFlipped` and inverts `Logo` (never under reduced motion); `Footer.tsx` shows the Footer_Line, bound variant with First_Name
    - _Requirements: 12.17-12.21, 12.23_
  - [ ]* 14.4 Write unit tests
    - Sticky toggle and joined hiding, link to `/join`, one-time roll, 114,204 on the card, footer variants, logo flip gating
    - _Requirements: 12.1-12.21_

- [ ] 15. Update README
  - [ ] 15.1 Add "Credits" and "Hidden details" entries
    - Credit hardwareshaba "synthesised choir" (Freesound 427410), nomiqbomi "choir sting 10" (Freesound 578334) with licences, and the Prince Valiant font; list the subscriber email, console layer and other hidden features under "Hidden details"
    - _Requirements: 11.24, 13.1-13.5_
  - [ ]* 15.2 Write a safety regression test
    - Extend the `batchB.safety.test.tsx` pattern: new glitch durations are 250ms or less, and new animated components check reduced motion
    - _Requirements: 1.1, 1.4, 1.9_

- [ ] 16. Final verification
  - [ ] 16.1 Run the TypeScript check
    - Run `npx tsc -b` (or the project's `tsc` script) and fix every error
    - _Requirements: 1.12_
  - [ ] 16.2 Run the test suite
    - Run `npx vitest --run` and fix failures
    - _Requirements: 1.1-1.12_
  - [ ] 16.3 Run lint
    - Run `npm run lint` and fix all errors and warnings
    - _Requirements: 1.12_
  - [ ] 16.4 Run the production build
    - Run `npm run build` and confirm it succeeds
    - _Requirements: 1.11, 1.12_

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each top-level task leaves the app compiling; new files come before the edits that use them
- Property tests validate the 15 design properties; unit tests cover UI and timing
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
    { "id": 28, "tasks": ["15.2"] },
    { "id": 29, "tasks": ["16.1"] },
    { "id": 30, "tasks": ["16.2"] },
    { "id": 31, "tasks": ["16.3"] },
    { "id": 32, "tasks": ["16.4"] }
  ]
}
```
