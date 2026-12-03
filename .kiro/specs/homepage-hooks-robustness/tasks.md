# Implementation Plan: Homepage, Hooks and Robustness (Batch C)

## Overview

The design is TypeScript with React and Vite, so no language question applies. Work starts with shared foundations (safe storage, fonts, pure logic, content files), then builds the light-side sections, wires them into the Homepage, Navbar, Layout and App, and then adds the robustness items (audio, judge mode, error boundary, camera timeout, CSS fallbacks), steering and hooks. The last tasks run `tsc`, the tests, `eslint` and `vite build`, and write a report with bundle sizes and anything not done.

Rules that apply to every task: all copy lives in `src/content`; no `any`; nothing the player types is sent or stored beyond what the design names; every animation respects `prefers-reduced-motion`; labelled values use `LabelledField` on the archive side.

## Tasks

- [x] 1. Safe storage foundation
  - [x] 1.1 Create `src/features/storage/safeStorage.ts` and migrate callers
    - Implement `createSafeStorage`, `safeSession` and `safeLocal` with a memory map fallback, as in the design
    - Switch `features/registration/storage.ts`, `features/archive/playerName.ts`, `features/archive/progress.ts`, `ShardsContext.tsx` and `ContentNote/contentNoteStorage.ts` to use it, keeping their public functions
    - _Requirements: 14.3, 14.4_
  - [ ]* 1.2 Write property test for safe storage
    - **Property 10: Safe storage never throws and keeps values**
    - **Validates: Requirements 14.3, 14.4**
  - [ ]* 1.3 Write `storageUsage.test.ts`
    - Fail if any file other than `safeStorage.ts` references `sessionStorage` or `localStorage`
    - _Requirements: 14.3_

- [x] 2. Self-hosted fonts
  - [x] 2.1 Add font files and `src/styles/fonts.css`
    - Add `@fontsource/*` devDependencies and `scripts/copy-fonts.mjs`; commit the woff2 files and OFL licence texts in `public/fonts/`
    - Write every `@font-face` with `font-display: swap`; move the Prince Valiant and Pirata One rules into it; import it first in `main.tsx`
    - Families and weights as listed in the design
    - _Requirements: 12.1, 12.4_
  - [x] 2.2 Remove Google Fonts references
    - Remove the Google `<link>` and `preconnect` lines from `index.html` and the `@import` from `antimeridian.css`
    - Drop `Grenze Gotisch` from the font stack
    - _Requirements: 12.2, 12.3_
  - [ ]* 2.3 Write `fonts.test.ts`
    - No `googleapis` or `gstatic` in `index.html` or any CSS; each named family has a `@font-face` and an existing file; each `@font-face` has `font-display: swap`
    - _Requirements: 12.1, 12.2, 12.4_

- [x] 3. Pure logic modules
  - [x] 3.1 Implement prayer logic in `src/features/prayer`
    - `prayerStorage.ts` (`normalisePrayer`, `isPrayerTextValid`, `savePrayer`, `parsePrayer`, `readPrayer`, key `meridian.prayer`) using `safeSession`
    - `ledgerNote.ts` (`ledgerNoteKind`)
    - _Requirements: 3.3, 3.6, 3.7, 3.8, 3.10, 4.3, 4.4, 4.5_
  - [ ]* 3.2 Write property test for whitespace rejection
    - **Property 1: Whitespace prayers are rejected**
    - **Validates: Requirements 3.3**
  - [ ]* 3.3 Write property test for prayer round trip
    - **Property 2: Prayer storage round trip**
    - **Validates: Requirements 3.6, 3.7, 3.10**
  - [ ]* 3.4 Write property test for malformed prayers
    - **Property 3: Malformed stored prayers are ignored**
    - **Validates: Requirements 3.8**
  - [ ]* 3.5 Write property test for ledger note selection
    - **Property 4: Ledger note selection**
    - **Validates: Requirements 4.3, 4.4, 4.5**
  - [x] 3.6 Implement live, email, FAQ and event-date logic
    - `features/live/liveWindow.ts`, `liveClock.ts` (shared 30 s timer store) and `useLive.ts`
    - `features/forms/email.ts` (`isEmailLike`)
    - `features/faq/faqReducer.ts`
    - `features/events/nextWeekday.ts` and `formatEventDate.ts`
    - _Requirements: 5.4, 5.6, 5.7, 5.8, 5.9, 7.5, 7.6, 7.7, 7.9, 8.10, 8.11_
  - [ ]* 3.7 Write property test for the live window
    - **Property 5: Live window boundary**
    - **Validates: Requirements 5.6, 5.7, 5.9**
  - [ ]* 3.8 Write property test for email validation
    - **Property 6: Email validation**
    - **Validates: Requirements 5.4**
  - [ ]* 3.9 Write property test for the FAQ reducer
    - **Property 8: FAQ has at most one open item**
    - **Validates: Requirements 7.6, 7.7, 7.9**
  - [ ]* 3.10 Write property test for next weekday
    - **Property 9: Next weekday is the nearest matching date on or after the reference**
    - **Validates: Requirements 8.10, 8.11**

- [x] 4. Content files
  - [x] 4.1 Add typed content under `src/content`
    - `homeVisits.ts`, `prayer.ts` (ten cards, six verbatim, four new), `stayConnected.ts`, `cookies.ts`, `faq.ts` (seven items, answers from brief section 1b), `events.ts`, `contactGrid.ts` (including `GIVING_AMOUNTS` and `SERMONS`), `judge.ts` (`JUDGE_NAME = '[unrecorded]'`), `archive/prayerLedger.ts`
    - Extend `nav.ts` with `kind` and the Prayer tab
    - _Requirements: 1.9, 2.5, 2.6, 2.7, 2.11, 3.1, 4.8, 5.2, 6.8, 7.3, 7.4, 7.10, 8.13, 9.17, 16.5_

- [x] 5. Modal and Home Visits
  - [x] 5.1 Create the light-side `Modal` in `src/components/Modal`
    - Portal, `role="dialog"`, focus into dialog, Tab trap, Escape, backdrop click, focus return, scroll lock, reduced-motion fades
    - _Requirements: 1.4, 1.7, 9.14_
  - [x] 5.2 Build `HomeVisits` and `VisitForm`
    - Headline, text, "Request a visit" button, four labelled inputs, state-only values, confirmation on submit, no network call
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9_
  - [ ]* 5.3 Write component tests for Home Visits and Modal
    - Copy, four labels, focus in and return on Escape, confirmation, `fetch` not called
    - _Requirements: 1.1 to 1.8_

- [x] 6. Prayer page, form and archive payoff
  - [x] 6.1 Build prayer components in `src/components/Prayer`
    - `Candle` (CSS flicker, static under reduced motion), `PrayerCard` (tick, optional Answered_Stamp), `PrayerWall`, `PrayerForm`, `PrayerHomeCard`
    - _Requirements: 2.3, 2.4, 2.8, 2.9, 2.10, 3.1 to 3.5, 3.11_
  - [x] 6.2 Create `src/pages/PrayerPage.tsx`
    - Read the saved prayer and bound state once; player card first; ten pre-existing cards otherwise
    - _Requirements: 2.1, 2.5, 3.4, 3.7, 3.8, 3.9, 3.11_
  - [x] 6.3 Create `PrayerLedgerPanel` and add it to `CorrespondencePage`
    - Place it after the Earl ledger article; return `null` without a prayer; three `LabelledField` rows; note chosen by `ledgerNoteKind(readAnswers()?.livesAlone)`
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8_
  - [ ]* 6.4 Write Prayer page tests
    - Ten cards, six verbatim strings, stamps on exactly two, candle and tick on all, years not in the future, empty submit error and focus, player card first, confirmation line, bound stamp, malformed storage ignored
    - _Requirements: 2.5 to 2.9, 3.3 to 3.8, 3.11_
  - [ ]* 6.5 Write ledger panel tests
    - Present with a prayer, absent without, each note, separate text nodes per labelled field
    - _Requirements: 4.1 to 4.7_

- [x] 7. Stay connected and Watch Live
  - [x] 7.1 Build `StayConnected`, `NewsletterCard`, `WatchLiveCard` and `LivePill`
    - Two columns from 768px; email check with `isEmailLike`; thank-you with no storage or network; `useLive()`; static pill
    - _Requirements: 5.1 to 5.8, 5.10_
  - [ ]* 7.2 Write Stay connected tests
    - Thank-you and invalid error, no request, single shared interval with fake timers, pill changes at 03:00
    - **Property 7: Newsletter email is never persisted**
    - **Validates: Requirements 5.3, 5.4, 5.5, 5.6, 5.7, 5.8**

- [x] 8. FAQ and Upcoming Events
  - [x] 8.1 Build `Faq` in `src/components/Faq`
    - Buttons with `aria-expanded` and `aria-controls`, panels with `hidden`, driven by `faqReducer`
    - _Requirements: 7.2 to 7.10_
  - [x] 8.2 Build `Events`, `EventCard` and `VigilCandle`
    - Order Sunday, Thursday, Saturday, Friday; dates from `nextWeekday` computed once; greyscale photos and footer band; vigil with inline-SVG candle and bound line; grid 4, 2x2, 1; no Wednesday card
    - _Requirements: 8.1 to 8.13_
  - [ ]* 8.3 Write FAQ and Events tests
    - FAQ order, answers, keyboard operation; Events order, lines, images, no vigil end time, bound line, no "Wednesday", no past date with mocked time
    - _Requirements: 7.3 to 7.8, 8.3 to 8.12_

- [x] 9. Cookie banner
  - [x] 9.1 Build `CookieBanner`
    - Fixed bottom region, one "Accept" button of at least 44px, `safeSession` key `meridian.cookies`, no focus trap, no `inert`, body padding variable
    - _Requirements: 6.1 to 6.6, 6.8_
  - [ ]* 9.2 Write cookie banner tests
    - Accept flow, pre-set value hides, single button, no `aria-modal` or `inert`
    - _Requirements: 6.1 to 6.6_

- [x] 10. Footer contact grid
  - [x] 10.1 Build `ContactGrid`, `GivingModal` and `SermonsModal`, and extend `Footer`
    - Six columns (6, 3, 2 responsive); plain-text email and phone; modals on `Modal`; Watch Live via `useLive()`; keep "Est. 1906" and the disclaimer; 44px targets
    - _Requirements: 9.1 to 9.17_
  - [ ]* 10.2 Write footer tests
    - Six columns, no `mailto:` or `tel:`, giving flow, sermons list with no `<audio>`, Escape returns focus
    - _Requirements: 9.4 to 9.14_

- [ ] 11. Navbar, Homepage, Layout and App wiring
  - [-] 11.1 Update `Navbar`
    - Anchor links as `Link to={{ pathname: '/', hash }}`; `NavLink` for Prayer with `aria-current`; host `SoundToggleLight`
    - _Requirements: 2.2, 15.2_
  - [-] 11.2 Compose the Homepage and add hash scrolling
    - Section order: Gatherings, Events, HomeVisits, PrayerHomeCard, Testimonials, StayConnected, FAQ, Martha note
    - Scroll to `location.hash` after navigation; `behavior: 'auto'` under reduced motion
    - _Requirements: 1.1, 2.3, 5.1, 7.1, 8.1_
  - [-] 11.3 Render `CookieBanner` in `Layout`
    - Not on `/reveal` or `/antimeridian/*`
    - _Requirements: 6.1, 6.7_
  - [~] 11.4 Update `App.tsx`
    - Add the `/prayer` route under `Layout`; wrap routes in `JudgeProvider` and the hoisted `SoundProvider`; wrap lazy `ArchiveRoutes` in `ArchiveErrorBoundary`
    - _Requirements: 2.1, 13.1, 15.2, 16.1, 17.1_
  - [ ]* 11.5 Write Navbar and routing tests
    - Prayer tab `aria-current` on `/prayer`; anchor links resolve to `/#id` from `/prayer`; banner absent on Reveal and archive renders
    - _Requirements: 2.2, 6.7_

- [x] 12. Audio safety
  - [x] 12.1 Hoist sound state and add the light toggle
    - Add an `unlocked` flag set by a one-time first `pointerdown` or `keydown`; expose `canPlay`; add `features/archive/audio/playClip.ts`; create `SoundToggleLight`; update `MembershipPage` to use `canPlay`; show the light toggle in `RevealPage`
    - _Requirements: 15.1, 15.2, 15.3_
  - [ ]* 12.2 Write audio tests
    - No `Audio` or `AudioContext` before first click; toggle present in light, Reveal and archive layouts; missing file raises no error
    - _Requirements: 15.1, 15.2, 15.3_

- [x] 13. Judge mode
  - [x] 13.1 Create `JudgeProvider`, `JudgeBar` and wire the archive
    - Store `meridian.demo` through `safeSession`; "Demo: show shard locations" toggle and "Skip to The Way Out" link; `data-show-shards` outline rule in `antimeridian.css`
    - Replace the ad-hoc readers in `ArchiveLayout` and `EscapeControl`; seed the name `[unrecorded]` and record nothing
    - Add a "For judges" section to `README.md`
    - _Requirements: 16.1 to 16.6_
  - [ ]* 13.2 Write judge mode tests
    - Controls only when flagged, skip navigates to the Way Out, name is `[unrecorded]`, only `meridian.demo` written
    - _Requirements: 16.1 to 16.5_

- [x] 14. Archive error boundary
  - [x] 14.1 Create `ArchiveErrorBoundary` in `src/components/ErrorBoundary`
    - Class component; fallback "The archive is closed for now." with `<a href="/">`; own small stylesheet; no reporting
    - _Requirements: 17.1, 17.2, 17.3_
  - [ ]* 14.2 Write error boundary test
    - Throwing child shows the text and home link; `fetch` not called
    - _Requirements: 17.2, 17.3_

- [x] 15. Camera and MediaPipe loading
  - [x] 15.1 Add `camera/withTimeout.ts` and apply it in `useHandTracker`
    - Wrap model loading in a 10 s limit that starts after the permission answer; failures use `fail('load-failed')` and the click fallback; keep GPU then CPU order
    - _Requirements: 13.1, 13.2, 13.3_
  - [ ]* 15.2 Write camera tests
    - `getUserMedia` not called before Begin; never-resolving load fails at 10 s with fake timers; GPU failure falls back to CPU; unmount stops every track; no `fetch`
    - _Requirements: 13.1 to 13.5_

- [ ] 16. CSS fallbacks, touch targets and routing checks
  - [~] 16.1 Add fallbacks and touch target sizes across all stylesheets
    - Plain hex or rgba before every `oklch(` and `color-mix(`; `@supports` pattern for custom property tokens; `100vh` before `100dvh` and `svh`; move SVG attribute `color-mix` in `LuciaNotes.tsx` and `Paperclip.tsx` to hex plus a CSS class
    - `min-height` and `min-width` of 44px on new interactive controls
    - _Requirements: 14.5, 14.6, 14.7, 9.16_
  - [ ]* 16.2 Write `cssFallbacks.test.ts`
    - Scan every `*.css` under `src/` for missing fallbacks
    - _Requirements: 14.5, 14.6_
  - [ ]* 16.3 Write `touchTargets.test.ts`
    - Check 44px declarations for new interactive classes
    - _Requirements: 9.16, 14.7_
  - [ ]* 16.4 Write `routing.test.ts`
    - `vercel.json` rewrites to `/index.html`; `public/_redirects` exists; README has "For judges"
    - _Requirements: 14.1, 14.2, 16.6_

- [x] 17. Lore steering and hooks
  - [x] 17.1 Create `.kiro/steering/lore.md`
    - Front matter `inclusion: always`; contents as listed in requirement 10; prefer newer documents on conflict
    - _Requirements: 10.1 to 10.10_
  - [x] 17.2 Create six report-only hook files in `.kiro/hooks/`
    - `lore-guard`, `scripture-guard` (excluding Lucia), `encoding-guard`, `safety-guard`, `layout-guard`, `commit-reminder`; agent actions whose prompt starts "Report only. Do not edit any file."
    - _Requirements: 11.1 to 11.9_
  - [ ]* 17.3 Write `steering.test.ts` and `hooks.test.ts`
    - `lore.md` has the required dates, names, shard ids and file references; each hook parses with the expected trigger and a "Report only" agent prompt
    - _Requirements: 10.2 to 10.9, 11.1 to 11.9_

- [~] 18. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 19. Final verification and report
  - [~] 19.1 Run `tsc -b` and fix every type error
    - Confirm no `any` in new code
    - _Requirements: 18.1, 18.5_
  - [~] 19.2 Run `vitest --run` and fix every failure
    - Confirm the existing `encoding.test.ts` passes on new and changed files
    - _Requirements: 18.1, 18.2, 18.6_
  - [~] 19.3 Run `eslint .` and fix every error
    - _Requirements: 18.1, 18.5_
  - [~] 19.4 Run `vite build` and record the bundle sizes from its output
    - _Requirements: 18.1, 18.3_
  - [~] 19.5 Write `docs/batch-c-report.md`
    - List the bundle sizes from 19.4 and every brief item not completed, including optional tasks skipped and the manual layout check at 375, 768 and 1440 px
    - _Requirements: 14.8, 18.3, 18.4_

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "2.1", "3.6", "4.1", "14.1", "15.1", "17.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "2.2", "3.1", "3.7", "3.8", "3.9", "3.10", "5.1", "14.2", "15.2", "17.2"] },
    { "id": 2, "tasks": ["2.3", "3.2", "3.3", "3.4", "3.5", "5.2", "6.1", "7.1", "8.1", "8.2", "9.1", "10.1", "12.1", "17.3"] },
    { "id": 3, "tasks": ["5.3", "6.2", "6.3", "7.2", "8.3", "9.2", "10.2", "12.2", "13.1"] },
    { "id": 4, "tasks": ["6.4", "6.5", "11.1", "11.2", "11.3", "13.2"] },
    { "id": 5, "tasks": ["11.4", "11.5"] },
    { "id": 6, "tasks": ["16.1"] },
    { "id": 7, "tasks": ["16.2", "16.3", "16.4"] },
    { "id": 8, "tasks": ["18"] },
    { "id": 9, "tasks": ["19.1", "19.2", "19.3"] },
    { "id": 10, "tasks": ["19.4"] },
    { "id": 11, "tasks": ["19.5"] }
  ]
}
```
