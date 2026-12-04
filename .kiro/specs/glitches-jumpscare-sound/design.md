# Design Document

## Overview

Batch D layers twelve small systems onto the existing light-side site and
Antimeridian archive without touching any file's existing behaviour beyond
what the brief lists. Every system is additive apart from one deliberate
removal (Martha_Note, folded into system 12 below, replaced by Fail_Note):
new components, new content modules, and a handful of call sites inside
already-composed pages (`HomePage.tsx`, `Navbar.tsx`, `Footer.tsx`,
`Layout.tsx`, `App.tsx`, `DaylightPage.tsx`, `RevealPage.tsx`,
`KeptPage.tsx`, `ArchiveLayout.tsx`, `PageShell.tsx`, `ShepherdsPage.tsx`,
`LightbearersPage.tsx`, `ArchiveHomePage.tsx`, `NewsletterCard.tsx`,
`ArchiveRoutes.tsx`, `RequireProgress.tsx`).

The twelve systems:

1. **Glitch_Controller** — one scheduler, driven by per-target
   IntersectionObserver dwell detection and a sessionStorage Played_List, for
   the five light-side Glitches plus the Logo_Flip, all six playing at most
   once per visit (Requirement 2).
2. **Tab_Call_Title** — light-side `visibilitychange` title swap, parallel to
   the existing `useAbsenceTitle` hook but scoped to the light side only.
3. **Console_Layer** — `console.log` lines and `window.martha()`.
4. **Midnight_Mode** — reuses the existing `useLive`/`liveClock` machinery
   (already built for Watch Live) for a second, wider window.
5. **Jumpscare_Sequence** — a new stage appended to `DaylightPage`'s existing
   "To morning" flow (escape ending only; see system 12 for the bound
   variant, which has no Jumpscare_Sequence).
6. **Audio_Manager** — wraps the existing `SoundContext` with a looping-audio
   layer; `playClip` stays as-is for one-shot stings.
7. **Pupil_Overlay** — a small presentational component layered over the three
   existing Elias_Portrait call sites.
8. **Speech (He says your name)** — two call sites, Reveal and Kept.
9. **Door_Channel** — one BroadcastChannel listener mounted near the app root.
10. **Subscriber email** — a module-level store plus a notification/dialog
    mounted on the Archive.
11. **Join hooks** — Sticky_Note, two-line hero button, counter roll, Logo_Flip,
    Footer_Line — all on the already-existing Hero/MemberCounter/Navbar/Footer.
12. **Fail_Note and bound Daylight** — removes `src/components/MarthaNote/`
    entirely and replaces its single homepage line with a new `FailNote`
    card (Requirement 15), plus a bound-only copy variant of `DaylightPage`
    and a bound-aware exception in the Archive's progress guard so that page
    stays reachable without the Jumpscare_Sequence or "To morning" button.

No component introduces its own timer for anything the brief assigns to the
Glitch_Controller (Requirement 2.1). No new audio or speech library is added
(Requirement 7.13, 9.6-9.7); Web Audio/`<audio>`/`speechSynthesis` are used
directly, the same way `thud.ts` and `playClip.ts` already do.

## Architecture

```mermaid
flowchart TD
    subgraph LightSide["Light side (App.tsx tree)"]
        Layout[Layout.tsx] --> Navbar
        Layout --> Footer
        Layout --> HomePage
        GlitchProvider["GlitchProvider\n(src/features/glitch)"] -.wraps.-> LightSide
        TabCall["useTabCallTitle()"] -.mounted in.-> Layout
        ConsoleLight["useConsoleLayer('light')"] -.mounted in.-> Layout
        Midnight["useMidnightMode()"] -.read by.-> HomePage
        FailNote["FailNote (bound only)"] -.mounted in.-> HomePage
    end

    subgraph Reveal["RevealPage"]
        SpeechReveal["useSpeakOnce('welcome')"]
    end

    subgraph Archive["Antimeridian (ArchiveLayout)"]
        ArchiveLayout --> PageShell
        ConsoleDark["useConsoleLayer('dark')"] -.mounted in.-> ArchiveLayout
        Pupils["PupilOverlay"] -.layered on.-> ArchiveHomePage & ShepherdsPage & LightbearersPage
        Mail["MailNotification + MailDialog"] -.mounted in.-> ArchiveLayout
        DaylightJS["Jumpscare_Sequence (escape only)"] -.appended to.-> DaylightPage
        BoundDaylight["boundDaylightContent (bound only, no Jumpscare_Sequence)"] -.read by.-> DaylightPage
        KeptSpeech["useSpeakOnce('kept')"] -.mounted in.-> KeptPage
    end

    App["App.tsx"] --> SoundProvider["SoundProvider (existing)"]
    SoundProvider --> AudioManager["AudioManager (new, inside SoundContext tree)"]
    AudioManager --> LightSide
    AudioManager --> Reveal
    AudioManager --> Archive

    DoorChannel["useDoorChannel()"] -.mounted once in.-> App
```

Everything new is a React context/provider or a hook, mounted either at
`App.tsx` (things that must span every route: Audio_Manager, Door_Channel) or
at `Layout.tsx` (light-side only: Glitch_Controller, Tab_Call_Title,
light-side Console_Layer) or inside `ArchiveLayout.tsx` (archive-only: dark
Console_Layer, Mail system). This mirrors the existing split, where
`SoundProvider`/`JudgeProvider` wrap everything in `App.tsx` and
`MemberProvider`/`ShardsProvider` wrap only the archive in `ArchiveLayout.tsx`.

### Why a single Glitch_Controller covers both the five Glitches and the Logo_Flip

Requirement 1.3 requires a shared 6-second minimum gap counted across "every
Glitch, Logo_Flip and shared scheduler event", and Requirement 2.4/2.7 require
each of the six Glitch_Catalogue entries (five Glitches plus the Logo_Flip) to
play at most once per visit, with the controller stopping for good once all
six have played. The simplest way to guarantee both the shared floor and the
shared "have we played them all" check is one scheduler owning one clock and
one Played_List, so the Logo_Flip (Requirement 12.17-12.18) is tracked by the
same `GlitchController` that fires the five Glitch_Catalogue entries, as a
sixth catalogue entry with its own Target_Element (the Navbar logo) but the
same shared Played_List and the same shared cooldown timestamp. No
Navbar-local timer exists.

## Components and Interfaces

### 1. Glitch system — `src/features/glitch/`

```
src/features/glitch/
  GlitchContext.tsx      // GlitchProvider, useGlitch()
  scheduler.ts            // pure scheduling logic (testable without DOM)
  GlitchStage.tsx         // renders whichever glitch is "live" via portals/CSS hooks
  glitch.css
```

```ts
// scheduler.ts
export type GlitchId =
  | 'congregation-flash' | 'nav-flash' | 'lived-devil' | 'aged-flicker'
  | 'red-eyes-flash' | 'logo-flip'

export const GLITCH_CATALOGUE: readonly GlitchId[] = [
  'congregation-flash', 'nav-flash', 'lived-devil', 'aged-flicker',
  'red-eyes-flash', 'logo-flip',
]

export interface SchedulerState {
  /** Ids already played this visit (read from/written to the Played_List). */
  played: ReadonlySet<GlitchId>
  /** ms since Page_Load_Time when the next event may fire (the 12s floor). */
  nextEligibleAt: number
}

/** A Target_Element id is "qualified" once it has satisfied the Dwell_Time. */
export interface QualifiedTarget {
  id: GlitchId
  /** ms since Page_Load_Time at which this target first became qualified. */
  qualifiedAt: number
}

/**
 * Pure: given the current state, the elapsed time, and the set of targets
 * that are currently qualified (visible >= 60%, continuously, for >= 2s),
 * decide which single Glitch fires, if any. No DOM, no timers, no randomness
 * — selection is deterministic (first-qualified-wins), matching Requirement
 * 2.13.
 */
export function nextEvent(
  state: SchedulerState,
  elapsedMs: number,
  qualifiedTargets: readonly QualifiedTarget[],
): { event: GlitchId | null; nextState: SchedulerState }
```

`scheduler.ts` is plain, DOM-free TypeScript so it can run under
property-based tests. It never generates randomness and never curves its
timing — the only temporal rule is the fixed 20s-after-load floor for the
first event (Requirement 2.11) and the fixed 12s floor between any two
events (Requirement 2.12, which is simply `Glitch_Spacing` applied per
Glitch; the global 6s floor in Requirement 1.3 is a looser bound subsumed by
this stricter 12s one). `nextEvent` never returns an id already in
`state.played`, and once `state.played` contains all six ids in
`GLITCH_CATALOGUE`, it always returns `{ event: null, ... }` (Requirement
2.7) — `GlitchContext.tsx` treats that as "stop scheduling for the rest of
the visit" and stops polling targets entirely, rather than keep calling a
function that always returns nothing.

`GlitchContext.tsx` drives this pure function with a `setInterval` polling
tick (e.g. every 250ms, so no fired Glitch is late by more than one flash's
duration), and is responsible for all of the DOM-facing and suspension logic
the pure function deliberately does not know about:

```tsx
// GlitchContext.tsx
export interface GlitchValue {
  /** The glitch currently live, or null. UI reads this to render the one-off visual. */
  active: GlitchId | null
  /** True for the ~200ms window the Logo_Flip should render upside down. */
  logoFlipped: boolean
}
export function GlitchProvider({ children }: { children: ReactNode }): ReactElement
export function useGlitch(): GlitchValue
/** Registers a Target_Element: tracks its own IntersectionObserver + 2s dwell timer. */
export function useGlitchTarget(id: GlitchId, elementRef: RefObject<Element>): void
```

Components consume `useGlitch()` and render their own corrupted state when
`active` matches their glitch id — this keeps `src/content` as the source of
the corrupted copy/image paths (Requirement 2.28) and keeps the controller
itself free of markup for six different unrelated elements. Concretely:

- `Hero.tsx` swaps `heroContent` background image for
  `GLITCH_CONTENT.congregationDark` while `active === 'congregation-flash'`,
  and calls `useGlitchTarget('congregation-flash', heroImageRef)` on the same
  element.
- `Navbar.tsx` swaps its `<ul>` of links for `GLITCH_CONTENT.navFlash` text
  while `active === 'nav-flash'`, keeping the same element so focus/tab order
  is undisturbed (Requirement 2.29), and calls
  `useGlitchTarget('nav-flash', navListRef)`.
- `About.tsx`'s pastor tagline (`aboutContent.pastorTagline`, currently
  rendered at `About.tsx:52`) swaps the word via a small pure helper
  `glitchTagline()` when `active === 'lived-devil'`, tracked via
  `useGlitchTarget('lived-devil', taglineRef)`.
- `About.tsx`'s pastor bio line swaps to `GLITCH_CONTENT.agedFlicker` when
  `active === 'aged-flicker'`, tracked via
  `useGlitchTarget('aged-flicker', bioLineRef)`.
- `Shepherds.tsx` (the "shepherd portrait on the homepage") swaps one
  `shepherdPortraits` entry's `image`/`alt` for
  `GLITCH_CONTENT.redEyesFlash` (`/images/dark-elias.webp`) while
  `active === 'red-eyes-flash'`, tracked via
  `useGlitchTarget('red-eyes-flash', portraitRef)` on whichever shepherd
  image is present (Elias's, last in the list).
- `Navbar.tsx`'s `<Logo>` wraps in a span toggling `inverted` for 200ms when
  `logoFlipped` is true (reusing the existing `Logo` `inverted` prop already
  used by `RevealPage.tsx`), tracked via
  `useGlitchTarget('logo-flip', logoWrapperRef)`.

**Per-target dwell tracking (Requirements 2.8-2.10, 2.31).** `useGlitchTarget`
mounts one `IntersectionObserver` on `elementRef.current` with
`threshold: 0.6` (the Visibility_Threshold). While the observer reports the
target at or above threshold, a `setTimeout(..., 2000)` (the Dwell_Time)
runs; if it completes, the hook calls `GlitchProvider`'s internal
`markQualified(id, now())`, which both adds `{ id, qualifiedAt }` to the live
`qualifiedTargets` list the scheduler reads and leaves it there until that id
is consumed (fired) or removed. If the target drops below threshold before
the 2s timer fires, the hook clears the timer (Requirement 2.10 — "reset that
Target_Element's dwell timer") and starts over the next time the target
re-crosses the threshold; an already-qualified target that scrolls out of
view is *not* un-qualified (it already satisfied its dwell; Requirement 2.8
only requires dwell before firing, not continuous visibility until firing,
and Requirement 2.13's first-qualified-wins ordering depends on
`qualifiedAt` being stable once set). If `typeof IntersectionObserver ===
'undefined'`, the hook calls `markQualified` for nothing and the target
simply never qualifies (Requirement 2.31 — no Glitch fires without one).

**Selection order (Requirement 2.13).** `nextEvent` picks, among
`qualifiedTargets` filtered to ids not yet in `state.played`, the one with
the smallest `qualifiedAt` (the Target_Element that satisfied its dwell
first) — this is what "fire the Glitch of the Target_Element that qualified
first, in the order the Target_Elements came into view" means precisely,
and it is why `QualifiedTarget` carries a timestamp rather than a boolean.

**Suspension (Requirements 2.3, 2.14-2.19, Requirement 1.5).** None of these
conditions touch the pure `nextEvent` function; they all gate whether
`GlitchContext.tsx`'s interval tick calls it at all, and — critically — gate
it in a way that never consumes the floor or the Played_List while
suspended:

- `document.visibilityState === 'hidden'` (tab hidden, Requirement 2.14):
  tracked via the existing `visibilitychange` pattern already used by
  `useAbsenceTitle`; the tick is skipped entirely while hidden.
- An `Open_Overlay` is open (Requirement 2.15): `GlitchProvider` exposes a
  `setOverlayOpen(boolean)` setter; the Mobile menu and any modal
  (`Modal.tsx`) call it on open/close via a small shared ref so no new
  provider prop drilling is needed beyond what `Modal.tsx` already composes.
- The Join_Flow is open (Requirement 2.16): `JoinPage.tsx` renders
  `<GlitchSuspend />`, a one-line effect component that flips the same
  overlay-style ref for the duration of the multi-step flow.
- The Reveal is showing (Requirement 2.17): moot in practice because
  `GlitchProvider` is only ever mounted inside `Layout.tsx`, and `RevealPage`
  renders outside `<Layout>` (confirmed in `App.tsx`), so the provider is
  simply not present there; no runtime flag is needed, matching how
  `useTabCallTitle`'s Archive/Reveal exclusion (Requirement 3.4) works.
- The player has joined (Requirement 2.18): checked via `isJoined()`
  (existing, `src/features/registration/storage.ts`) on every tick.
- `Reduced_Motion` is active (Requirement 1.5, 2.19): checked via
  `useReducedMotion()` every tick; while true, the tick does nothing at
  all — no dwell timers run, no event fires, and nothing is written to the
  Played_List, so a player who later disables reduced motion mid-session
  (rare, but not impossible to simulate in tests) starts from a clean slate
  rather than a partially-consumed one.

None of the suspension checks mutate `SchedulerState.nextEligibleAt`; a tick
that is suspended simply does not call `nextEvent`, so the 12-second floor
and the 20-second start floor are both measured in wall-clock time since
Page_Load_Time regardless of how much of that time was spent suspended —
this matches the requirements' wording exactly ("no sooner than 20 seconds
after Page_Load_Time", not "20 seconds of eligible time").

**Element presence.** A Target_Element that is never mounted on the current
page (for example `congregation-flash` while the player is on `/prayer`)
simply never registers via `useGlitchTarget`, so it can never appear in
`qualifiedTargets` and can never be selected — no explicit "is this element
present" check is needed in the scheduler itself, since absence from the
live target set already means absence of opportunity.

**Join_Flow step 7 is untouched (Requirement 2.30).** The existing "SUBJECT
RECORD 007" flash on Join step 7 is implemented entirely inside the
Join_Flow's own step component, outside `GlitchProvider`'s reach (the
provider is suspended for the whole flow per Requirement 2.16), so it
continues to fire exactly as it does today with no code change.

**Midnight pacing (Requirement 5.6).** Midnight_Mode does not change any
Glitch_Controller timing or selection rule — it only dims the Light_Side and
shows the Live_Pill (Section 4 below). The scheduler never reads
`useMidnightMode()`.

### 2. Tab title calls — `src/features/tabTitle/useTabCallTitle.ts`

```ts
export function useTabCallTitle(suppressed: boolean): void
```

Mounted once in `Layout.tsx` (so it only runs on light-side routes, matching
the existing split where `useAbsenceTitle` is mounted in `RevealPage.tsx` and
`ArchiveLayout.tsx` instead). Structurally identical to the existing
`useAbsenceTitle` (same `visibilitychange` + restore-on-return pattern,
Requirement 3.3/3.6), but with two timers: immediately on hide, set
`tabTitleContent.comeBack`; after 30s still hidden, set
`tabTitleContent.stillWaiting`. `suppressed` is true when a name exists and
the Reveal has happened (so `useAbsenceTitle`'s "Nobody would notice" always
wins per Requirement 3.5) — in practice this hook is simply never mounted on
`/reveal` or `/antimeridian/*`, so no runtime flag is even needed; Requirement
3.4/3.5 fall out of the mounting boundary rather than a branch.

### 3. Console layer — `src/features/console/`

```
src/features/console/
  consoleLayer.ts    // pure: builds the %c log args from content + state
  useConsoleLayer.ts // side-effecting: calls console.log once per mount, defines window.martha
```

```ts
// consoleLayer.ts
export function lightSideLogs(): readonly ConsoleCall[] // two %c calls, one deferred 4s
export function darkSideLogs(bound: boolean): readonly ConsoleCall[]
export function buildMarthaLog(
  found: ReadonlySet<PanelId>,
  bound: boolean,
  mailRead: boolean,
): string // "She can't help you now." | mail-prefixed riddle | "all found" line
```

`ConsoleCall` is `{ style: string; text: string; delayMs?: number }` — pure
data, no `console` call inside `consoleLayer.ts`, so it is unit-testable.
`useConsoleLayer('light' | 'dark')` is a tiny effect hook: on mount, iterates
`ConsoleCall[]` and calls `console.log('%c' + text, style)` for each
(immediately, or via `setTimeout` for the delayed one), runs once per page
load via the dependency array keyed on `pathname` (so navigating between
light-side pages logs the message again, matching "once per page load"
literally) and defines/deletes `window.martha` depending on side. The dark
variant takes `bound` (`isBound()`), `found` (`useShards().found`), and a
`mailRead` ref sourced from the mail feature (section 10) so it composes `He
writes to all of them. Don't answer.` ahead of the riddle. `window.martha`
returns `undefined` explicitly (`return undefined`) to satisfy Requirement
4.8/4.10's "no extra noise".

Mounted: `useConsoleLayer('light')` in `Layout.tsx`; `useConsoleLayer('dark')`
in `ArchiveLayout.tsx`'s `ArchiveFrame`.

### 4. Midnight mode — `src/features/midnight/useMidnightMode.ts`

```ts
export function isMidnightWindow(now: Date): boolean // 00:00–02:59, same shape as isLiveWindow
export function useMidnightMode(): boolean           // useSyncExternalStore, same pattern as useLive
```

This is a deliberate near-duplicate of the existing `liveWindow.ts` /
`liveClock.ts` / `useLive.ts` trio (`src/features/live/`), because that
trio's window (`isLiveWindow`, hours < 3) already matches the Midnight_Mode
window (00:00–03:00) exactly. Rather than overload `useLive()` — which is
semantically "is the Vigil stream live" and is read by `WatchLiveCard` for an
unrelated purpose (members-only lock copy) — Midnight_Mode gets its own
tiny hook so a change to one concept never silently changes the other, but it
reuses the identical polling-store shape (30s tick, matching Requirement
5.4's 60s-or-better responsiveness with margin) for consistency.

`HomePage.tsx` reads `useMidnightMode()` and sets a `data-midnight="true"`
attribute on a wrapping element; `index.css` (light-side only selector,
scoped under e.g. `body:has(main[data-midnight="true"])` or a class toggle on
`<body>` set by a one-line effect in `HomePage`) applies a slight
`filter: brightness(0.94)` / background-colour shift with a CSS `transition`
long enough (a few seconds) that it never reads as a flash, satisfying
Requirement 5.5. `EventCard`/`Events.tsx`'s existing Vigil card (`event.id ===
'vigil'`) renders `<LivePill>` (already built, Requirement 5.2) when
`useMidnightMode()` is true — reusing the existing `LivePill` component
rather than inventing new markup.

### 5. Jumpscare sequence — extends `DaylightPage.tsx`

`DaylightPage.tsx` already has a `leaving` boolean and a white-fade overlay
timed by `DAYLIGHT_TIMING.toMorningFadeMs` before calling
`navigate(CHURCH_HOME)`. The design adds one more stage between the white
hold and the navigate:

```ts
// content/archive/jumpscare.ts
export const JUMPSCARE_TIMING = {
  whiteFadeMs: 1200,   // Req 6.2 — was toMorningFadeMs (1500); brief specifies 1.2s, see note
  whiteHoldMs: 600,    // Req 6.3
  imageMs: 500,        // Req 6.4/6.6
  blackMs: 300,        // Req 6.8
  finalLineDelayMs: 4000, // Req 6.11
} as const
```

> **Design decision — timing source of truth.** The existing
> `DAYLIGHT_TIMING.toMorningFadeMs` (1500ms) is reused by `DaylightPage`'s own
> cover-fade logic elsewhere; Requirement 6.2 specifies 1.2s ± 0.2s for
> *this* fade. Rather than change the existing `DAYLIGHT_TIMING` constant
> (which Batch C already tuned and tests may assert on), the jumpscare
> introduces its own `JUMPSCARE_TIMING.whiteFadeMs = 1200` and `DaylightPage`
> uses *that* value for the post-click fade instead of
> `DAYLIGHT_TIMING.toMorningFadeMs` when the Jumpscare_Sequence is wired in.
> This satisfies Requirement 6.2 exactly and leaves `DAYLIGHT_TIMING` and its
> existing consumers (the `.am-daylight__white` transition duration) untouched
> in wiring but corrected in value, which is an acceptable, in-scope edit
> since the brief explicitly redefines the ending sequence's timings.

`toMorning()` becomes a small state machine (`'idle' | 'white' | 'hold' |
'image' | 'black'`) instead of the current single `leaving` boolean, with the
existing `am-daylight__white` overlay reused for the `'white'`/`'hold'`
stages (CSS opacity held at 1 across both) and a new `JumpscareOverlay`
component mounted for `'image'`:

```tsx
// src/features/jumpscare/JumpscareOverlay.tsx
export interface JumpscareOverlayProps {
  reduceMotion: boolean
  onDone: () => void // called after imageMs
}
export function JumpscareOverlay({ reduceMotion, onDone }: JumpscareOverlayProps): ReactElement
```

Internally: on mount, if `!reduceMotion`, call `document.documentElement
.requestFullscreen?.().catch(() => undefined)` inside try/catch and
`navigator.vibrate?.([90, 40, 160])` (Requirement 6.13/6.15/6.16 — both
skipped when `reduceMotion`); apply a CSS class with the zoom+shake keyframe
animation (`transform: scale(1) → scale(1.08)` plus a few px of translate
jitter, duration `imageMs`, `animation-iteration-count: 1`); render `<img
src={JUMPSCARE_IMAGE} ... />` full-bleed on a black backdrop; call
`playClip(STING_SRC)` once via the existing `playClip` helper if
`soundOn`. On unmount (or via its own internal timer firing `onDone` after
`imageMs`), call `document.exitFullscreen?.().catch(() => undefined)`
(Requirement 6.14) before transitioning to `'black'`.

`DaylightPage` holds the jumpscare's own `reduceMotion` ? still-image branch
(Requirement 6.6) directly in `JumpscareOverlay` (no animation class applied,
image shown for the same `imageMs`, no fullscreen/vibrate calls).

The Homepage receiving `navigate(CHURCH_HOME)` after `'black'` needs to show
`Final_Line` 4s later (Requirement 6.11) — this is state that must survive a
full navigation (DaylightPage unmounts, HomePage mounts fresh), so it is
carried via `location.state` (`navigate(CHURCH_HOME, { state: { showFinalLine:
true } })`), read once by a tiny `useFinalLine()` hook in `HomePage.tsx` that
sets a `setTimeout` and renders `tabTitleContent` -style content (actually
`jumpscareContent.finalLine`) in the existing `Footer`/Hero area — concretely,
reusing the `MarthaNote`-style small fade-in paragraph pattern, added to
`HomePage.tsx` as a new tiny component `FinalLine.tsx` placed after
`<Faq />`/`<MarthaNote />` in the existing render order. `MarthaNote` already
renders nothing when its condition is false, so `FinalLine` follows the same
"render nothing, else render a fading `<p>`" shape.

`Content_Note` (`src/content/archive/shell.ts`'s `CONTENT_NOTE.text`) is
updated in place (same key, same storage key, so already-dismissed judges
still see the new text next session only — acceptable, it's copy, not a
schema change) per Requirement 6.12.

### 6. Audio Manager — extends `src/features/archive/audio/`

The existing `SoundContext` (`enabled`, `toggle`, `unlocked`, `canPlay`) is
kept exactly as-is — `SoundToggleLight`, `SoundToggle`, and every existing
`canPlay`/`playClip`/`playThud` call site keeps working unchanged. A new
sibling module adds the *looping* layer the brief calls the Audio_Manager,
built on top of `useSound()` rather than replacing it:

```
src/features/archive/audio/
  SoundContext.tsx     // unchanged
  playClip.ts          // unchanged (one-shot stings: flip-sting, jumpscare sting, mail chime)
  thud.ts              // unchanged
  loopManager.ts        // NEW: module-level <audio> loop lifecycle, side-effect-only
  useLightChoir.ts       // NEW: mounts/unmounts the light-choir loop based on canPlay + route
  useAntiChoir.ts         // NEW: mounts/unmounts the anti-choir loop based on canPlay + route
  crossfade.ts            // NEW: pure helper computing volume-over-time for the 2s fade
```

```ts
// loopManager.ts
export interface LoopHandle { stop(): void }
/** Starts a looping <audio>, fails silently like playClip. Caller owns lifecycle. */
export function startLoop(src: string, volume: number): LoopHandle | null
```

`useLightChoir()` is mounted once in `Layout.tsx`; it starts the loop when
`canPlay` first becomes true and the route is light-side, and stops it when
`canPlay` goes false or the route becomes the Reveal/Archive (handled by the
crossfade below, not a hard stop, to satisfy Requirement 7.5's 2s fade).
`useAntiChoir()` is mounted once in `ArchiveLayout.tsx`'s `ArchiveFrame`; it
starts at full target volume (0.3) immediately on mount unless the current
page is the Daylight_Page (Requirement 7.3/7.6 — `DaylightPage` passes a
`silent` flag up via a context value already available from `useLocation()`
inside `ArchiveFrame` itself, since the Daylight route is known there,
avoiding a prop drilled from the page).

The **crossfade** (Requirement 7.4-7.5: Flip_Sting plays once, then light
fades out/anti fades in over 2s) is driven from `RevealPage.tsx` at the
existing `stage === 'draining'` transition (`setStage('draining')` is already
called when the Accept Cross button is pressed): a new effect in `Reveal()`
calls `playClip(FLIP_STING_SRC)` once and calls a new
`crossfadeChoirs(2000)` export from `loopManager.ts` that ramps the shared
light-choir `HTMLAudioElement.volume` from 0.25 → 0 and starts (or ramps) an
anti-choir element from 0 → 0.3 over the same 2000ms window via
`requestAnimationFrame`, matching the existing `drainMs` (2000ms) the
`'draining'` stage already waits for — the fade and the colour drain finish
together by construction, no new constant needed.

**Mute_Toggle persistence (Requirement 7.8-7.10)** is already fully built:
`SoundContext.tsx`'s `enabled` state does not currently persist. Requirement
7.8 asks for it to be remembered via `Safe_Storage`. This is an in-scope edit
to the existing `SoundProvider`: its `useState<boolean>(true)` initializer
becomes `useState<boolean>(() => safeSession.get(MUTE_KEY) !== 'muted')`, and
the `toggle` callback also writes the new value through `safeSession.set` (or
`.remove` to keep the key absent = not muted, satisfying 7.10's "unavailable ⇒
not muted" default for free, since `safeSession.get` already returns the
fallback when storage throws). This is the one pre-existing-file edit the
Audio_Manager strictly requires; every other sound behaviour is additive.

### 7. Pupil overlay — `src/components/archive/PupilOverlay/`

```tsx
export interface PupilOverlayProps {
  /** The rendered width/height of the Elias_Portrait <img>, in CSS pixels. */
  containerRef: React.RefObject<HTMLElement>
}
export function PupilOverlay({ containerRef }: PupilOverlayProps): ReactElement | null
```

Renders two absolutely-positioned SVG `<circle>`s (near-black, r = 0.22% of
the container's measured width, 0.5px blurred edge via `filter`) at the rest
coordinates from Requirement 8.2, inside a wrapper `position: absolute; inset:
0; pointer-events: none` sibling to the `<img>`. An internal
`IntersectionObserver` (Requirement 8.5/8.12 — if unavailable, the component
renders the rest-position circles and never starts the loop) gates a
`requestAnimationFrame` loop that lerps toward
`clamp(cursor-relative-offset, ±3px)` at `0.08`/frame; pointer position comes
from a single shared `window.addEventListener('pointermove', ...)` registered
once at module scope the first time any `PupilOverlay` mounts (so three
instances on the same page — Archive home, Shepherds, Lightbearers dossier —
never attach three listeners; a tiny ref-count guards add/remove). Device
tilt uses `window.addEventListener('deviceorientation', ...)` only when
`typeof DeviceOrientationEvent.requestPermission !== 'function'` (i.e. no
permission prompt would be required — Android/desktop); when that function
exists (iOS 13+) the component simply never requests it and stays at rest
(Requirement 8.7). `useReducedMotion()` (already imported everywhere else in
this codebase via `framer-motion`) gates the whole animation loop
(Requirement 8.8).

`role="presentation"`/`aria-hidden="true"` on the wrapper satisfies
Requirement 8.11 (hidden from AT, portrait's own `alt` from `DARK_PORTRAITS`
untouched).

Mounting: `ArchiveHomePage.tsx`'s twin-photo block, `ShepherdsPage.tsx`'s
`EmptyFrame` for the Elias list item only (`shepherd.name === ELIAS`, a check
the file already performs for the `ShardTrigger`), and
`LightbearersPage.tsx`'s `Bearer` component only when `bearer.id === 'elias'`.
Each wraps its existing `<EmptyFrame>`/`<img>` in a `position: relative`
container and renders `<PupilOverlay containerRef={ref} />` beside it — no
existing markup is removed, only a sibling is added, and `DARK_PORTRAITS.elias
.alt` is passed through unchanged.

### 8. Speech — `src/features/speech/useSpeakOnce.ts`

```ts
export function pickVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null
export function useSpeakOnce(line: string | null, opts: { enabled: boolean }): void
```

`pickVoice` is pure (filters `lang.startsWith('en')` and a heuristic on
`voice.name`/`voiceURI` for a male-sounding voice; falls back to the first
English voice; returns `null` if none). `useSpeakOnce`:

- Does nothing if `line === null`, `!opts.enabled` (not `Sound_On`), or
  `typeof window.speechSynthesis === 'undefined'` (Requirement 9.6/9.9).
- Waits for `speechSynthesis.getVoices()` to be non-empty, polling via the
  `voiceschanged` event, with a 1.5s `setTimeout` bail-out (Requirement 9.7).
- Speaks at most once per mount via a `useRef<boolean>` guard (Requirement
  9.4) — since both call sites (`RevealPage`, `KeptPage`) mount once per
  session already (Reveal is a one-time transition, Kept loads once), this
  guard plus unmount-cancel is sufficient; no sessionStorage flag is needed.
- Cancels (`speechSynthesis.cancel()`) on unmount and whenever `opts.enabled`
  flips to false (covers both navigation-away and mute, Requirement 9.5/9.9 —
  `enabled` is derived from `useSound().canPlay`, so muting already flips it).

Call sites:
- `RevealPage.tsx`'s `Reveal()`: after the lines-reveal timers finish and
  `stage` becomes `'card'`, call `useSpeakOnce(speechContent.welcomeHome(firstName), { enabled: canPlay })`.
  The on-screen text for this already exists as `copy.welcomeLine` (rendered
  in `lines`), satisfying Requirement 9.11 without new markup.
- `KeptPage.tsx`: `useSpeakOnce(speechContent.oneOfUs(firstName), { enabled: canPlay })`
  on mount; the existing `copy.thanks`/`copy.bound` text on screen again
  covers Requirement 9.11.

### 9. Door Channel — `src/features/doorChannel/useDoorChannel.ts`

```ts
export type Side = 'light' | 'dark'
export function useDoorChannel(side: Side): { showToast: boolean; dismissToast: () => void }
```

One `BroadcastChannel('meridian')` is opened lazily (module-level singleton,
created on first hook call, never if `typeof BroadcastChannel === 'undefined'`
— Requirement 10.7) and posts `{ side }` (Requirement 10.9 — no player data)
whenever the hook's `side` argument changes (route change) or on mount.
`useDoorChannel` is mounted once at the app shell level with the current
side computed from `useLocation()` — concretely, a tiny
`<DoorChannelMount />` rendered inside `App.tsx` *outside* the `<Routes>` so
it survives route changes, reading `useLocation().pathname.startsWith
('/antimeridian')` to derive `side`.

Internal logic (`onmessage` handler), run once per tab per session
(`sessionStorage` guards `meridian.doorToastShown` /
`meridian.doorTitleShown`, both via `safeSession`, satisfying Requirement
10.4-10.5 across remounts within the same tab):

- If the incoming message's side is `'dark'` and *this* tab's current side is
  also `'dark'` → show `Door_Toast` (6s, typewriter unless reduced motion —
  Requirement 10.8) via local state.
- If the incoming side is `'dark'` and this tab's side is `'light'` → set
  `document.title` to `doorChannelContent.otherRoomTitle` until focus
  (`window.addEventListener('focus', ...)`, once).
- If the incoming side is `'light'` and this tab is `'dark'` → no title
  change is specified for that direction in the requirements (only
  light-tab-sees-dark-tab is specified), so nothing happens — this keeps the
  implementation exactly as specified rather than inventing a symmetrical
  case.

**Title precedence (Requirement 10.11).** Because `useTabCallTitle` is only
ever mounted on light-side routes (`Layout.tsx`) and the Door Channel's title
override also only applies to a light-side tab, the two can compete. The Door
Channel's title effect is given priority by having `useTabCallTitle` check a
small shared ref (`doorChannelActiveRef`, exported from the door-channel
module) before setting its own "Come back…"/"We're still waiting" title; if
the Door title is active, `useTabCallTitle` simply skips that cycle's write
and defers to it, restoring its own saved title only once the Door title
clears. This is simpler than threading new provider state through `Layout`
and keeps both hooks independently mountable/testable.

### 10. Subscriber email — `src/features/newsletter/` + `src/components/archive/MailNotification/`

```ts
// src/features/newsletter/subscriber.ts
let email = '' // module-level, never persisted
export function setSubscriberEmail(value: string): void
export function getSubscriberEmail(): string
```

`NewsletterCard.tsx`'s existing `onSubmit` (currently: validate, clear input,
`setStatus('done')`) gets two additional lines when valid: `setSubscriberEmail
(email)` (before `setEmail('')` clears local state) and
`safeSession.set(SUBSCRIBED_KEY, '1')` wrapped implicitly by `safeSession`'s
own try/catch (Requirement 11.1-11.2). No other behaviour of
`NewsletterCard.tsx` changes — the existing `issue`/`name` preview block stays
exactly as-is (it already calls `readFirstName()`), it just now also seeds the
module store.

```
src/components/archive/MailNotification/
  MailNotification.tsx   // the slide-in card
  MailDialog.tsx          // reuses Modal.tsx composition pattern, LabelledField rows
  useMailTrigger.ts        // the "3 pages or 90s, not on a Blocked_Screen" timing logic
```

`useMailTrigger()` encapsulates Requirement 11.6-11.9's trigger condition as
one hook, mounted in `ArchiveLayout.tsx`'s `ArchiveFrame` (so it has access to
route changes via `useLocation()` already destructured there):

```ts
export interface MailTriggerValue {
  ready: boolean       // true once the notification should render
  markShown: () => void // call once shown, sets Mail_Shown_Flag
}
export function useMailTrigger(pathname: string): MailTriggerValue
```

Internally tracks a `Set<string>` of distinct archive pathnames visited (count
→ 3 triggers "page" condition) and a `startedAt` timestamp (90s timer) in
`useRef`/`useState`, both reset-proof against remounts via lazy `useState`
initializers reading nothing from storage (session-only, acceptable to lose on
a hard refresh — the brief does not require surviving a reload for this
timer). A pathname is classified as a `Blocked_Screen` by a pure helper
`isBlockedScreen(pathname)` checking against `/antimeridian/way-out/*`,
`/antimeridian/mirror-room`, `/antimeridian/daylight`, `/reveal` (not actually
reachable from here but included for completeness) — if the *current*
pathname is blocked when the trigger condition becomes true, `ready` stays
false until pathname changes to a non-blocked one (Requirement 11.7).

`ready` only ever becomes true when `safeSession.get(SUBSCRIBED_KEY) === '1'`
and `safeSession.get(MAIL_SHOWN_KEY)` is unset (Requirement 11.6/11.9).
`MailNotification` calls `markShown()` the moment it renders (not on
dismissal), satisfying "appears once per session" (Requirement 11.8) even if
the player reloads before reading it.

`MailDialog` is built like `Modal.tsx` (same focus-trap/Escape/restore
pattern — in fact it can wrap `<Modal>` directly, passing children styled as
the desktop-mail chrome) with three `LabelledField`s ("From", "To",
"Subject") per Requirement 11.25, and the body/signature as plain paragraphs.
Reading it sets a module-level `mailRead` flag (exported getter, read by the
Console_Layer's `buildMarthaLog`, Requirement 4.13/11.23) — in-memory only,
matching the "record in memory" wording of 11.23.

### 11. Join hooks — Hero, MemberCounter, Navbar, Footer

- **Sticky_Note**: new `src/components/MarthaStickyNote/MarthaStickyNote.tsx`,
  rendered inside `Hero.tsx` beside `heroContent.ctaLabel`'s `<Link>`, gated on
  `!isJoined()`. A `<button>` toggling a second line, ≥44px tall, rotated via
  CSS `transform: rotate(-4deg)`, repositioned under the button at phone
  widths via a media query (mirroring the existing `Hero.css` 600px
  breakpoint). Uses the same `'Reenie Beanie'` handwriting font already
  loaded via `src/styles/fonts.css` and already used for Martha's biro style
  elsewhere (`--am-font-biro` in `src/styles/antimeridian.css`,
  `MarthaPage.css`) — Requirement 12.25's "no new font fetch" is satisfied by
  that existing `@font-face`, not by the since-removed `MarthaNote.css`
  (Section 12 below removes that component entirely).
- **Hero_Join_Button copy**: `heroContent.ctaLabel` becomes a two-line label;
  `Hero.tsx`'s existing `<Link className="hero__cta">` wraps the text in two
  `<span>`s (main line + `.hero__cta-sub`) instead of a bare string — still one
  `<Link to="/join">`, so no routing change.
- **Members_Banner roll**: `MemberCounter.tsx` already has an
  `IntersectionObserver` + `requestAnimationFrame` count-up for the joined
  case. The design extends the *unjoined* path: on first intersection, wait
  12s (a `setTimeout`, Requirement 12.11), then run the existing easing
  animation from `content.baseCount` (114202, per Requirement 12.10 — note
  `memberCounterContent.baseCount` is currently `114203`; see data model
  changes below) to 114203, run once per visit via the existing `phase`
  state machine extended with a `'rolling'` step, and fade in/out a
  `"Someone just joined."` line for 4s (`content.rollNote`) under the number.
  Reduced motion sets the number directly with no animation frame
  (Requirement 12.14), matching the existing `canAnimate` branch.
- **Logo_Flip**: see Section 1 above — `Navbar.tsx` reads
  `useGlitch().logoFlipped`.
- **Footer_Line**: new line rendered at the top of `Footer.tsx`'s
  `<footer>`, above `<ContactGrid />`, reading `footerContent.leavingSoon` or
  (`isBound()` ? `footerContent.weKnewYoudStay(firstName)` : default).

**Archive/Reveal exclusion (Requirement 12.23)**: all of section 11's
components only ever render from `HomePage.tsx`'s tree (`Hero`,
`MemberCounter`) or `Layout.tsx`'s tree (`Navbar`, `Footer`), neither of which
is mounted on `/reveal` or `/antimeridian/*` (confirmed in `App.tsx`: `Reveal`
and `ArchiveRoutes` render independently of `<Layout>`). No extra guard is
needed; the exclusion is structural.

**Post-reveal treated as joined (Requirement 12.24)**: `isJoined()` already
returns true once `saveSignup` has run (at the end of the Join_Flow, before
the Reveal is ever reached), so a player who has passed the Reveal is already
"joined" by the time they could see the Homepage again. No special-casing
needed beyond the existing `isJoined()` check used for the Sticky_Note gate.

### 12. Failure note and the bound Daylight page

**Removing Martha_Note (Requirement 15.1).** `src/components/MarthaNote/`
(`MarthaNote.tsx`, `MarthaNote.css`) is deleted outright, along with its
import and `<MarthaNote />` usage in `HomePage.tsx` (currently the last line
of the fragment, after `<Faq />`) and its content entries in
`src/content/signup.ts` (`boundContent.marthaLine`, `marthaDelayMs`). The one
existing test that exercises it,
`src/features/archive/joinReveal.integration.test.tsx`'s `"fades in Martha's
handwritten line after a few seconds, linking to The Way Out"` test (and the
`Not like that, child. Try again.` assertion inside the "leaves the homepage
normal" test), is replaced by new assertions against `FailNote` in the same
file — the brief's "remove that line and its section completely" extends to
its test coverage, not just its runtime code.

**FailNote component** — `src/components/FailNote/FailNote.tsx`:

```tsx
export function FailNote(): React.ReactElement | null
```

Mounted in `HomePage.tsx` where `<MarthaNote />` used to sit. Renders `null`
unless `isBound()` (Requirement 15.26) and
`!safeSession.get(FAIL_NOTE_CLOSED_KEY)` (`meridian.failNoteClosed`,
Requirement 15.23). Internally:

- A `setTimeout(..., 4000)` (Requirement 15.2) gates a `visible` state flip,
  mirroring `MarthaNote`'s existing delayed-reveal shape but rendering a full
  card instead of a single `<p>`.
- `useReducedMotion()` selects the entrance class: slide-in from the right
  (translateX, Requirement 15.3) vs. a plain opacity fade (Requirement
  15.4) — both apply only once, to the whole card, never flashing.
- Layout is `position: fixed`, `right`, vertically centred, `width: ~300px`
  above `768px`-ish (desktop/tablet) via a media query; at phone widths
  (Requirement 15.6) it switches to `position: fixed; bottom; inset-inline`
  margins, full width minus margins, and sits **above** the Cookie_Bar by
  reading the existing `--cookie-banner-height` CSS custom property that
  `CookieBanner.tsx` already publishes onto `<body>` (confirmed at
  `CookieBanner.tsx`'s `HEIGHT_VAR` effect) — `FailNote.css` sets
  `bottom: calc(1rem + var(--cookie-banner-height, 0px))` at the phone
  breakpoint, so it automatically sits above the bar whether or not the bar
  is currently showing, with no JS coordination needed between the two
  components.
- Styling is deliberately plain and out-of-story (Requirement 15.7): an
  off-white (`#F8F5EE`-family) card, a thin dark border, the site's normal
  body font (`Inter`, not any archive/horror font), no red, no blood
  imagery — this is the one moment the fourth wall briefly drops.
- Heading "You didn't get out.", the First_Name line, the Look_Around_List,
  and the two action controls plus close button all come from
  `failNoteContent` in `src/content` (Requirement 15.27).

**Look_Around_List conditionality (Requirements 15.10-15.16).** A small pure
helper decides which items apply:

```ts
// src/content/failNote.ts (or src/features/failNote/buildLookAroundList.ts)
export interface LookAroundItem {
  readonly id: 'testimonial' | 'members' | 'vigil' | 'prayer' | 'luciasDoor'
  readonly label: string
  readonly action: 'scroll-testimonial' | 'scroll-members' | 'scroll-vigil' | 'open-prayer' | 'open-way-out'
}
export function buildLookAroundList(hasPrayer: boolean): readonly LookAroundItem[]
```

`hasPrayer` is computed once via `readPrayer() !== undefined`
(`src/features/prayer/prayerStorage.ts`, already used identically by
`PrayerForm.tsx`'s own "one candle per visitor" check). The four
always-present items plus the conditional prayer item are rendered in the
fixed order given by the brief; `FailNote.tsx` maps each item's `action` to
a handler:

- `scroll-testimonial` / `scroll-members` / `scroll-vigil`: call
  `document.getElementById('testimonials' | 'members' (new id, see below) |
  'gatherings')?.scrollIntoView(...)` then apply the Highlight_Outline (next
  paragraph) to that same element. `MemberCounter.tsx`'s root `<section>`
  currently has no `id`; this design adds `id="members"` to it — a
  one-line, additive change, since nothing else needs to reference it and no
  existing anchor/test depends on its absence. `Testimonials.tsx`'s
  `<section id="testimonials">` and `Gatherings.tsx`'s `<section
  id="gatherings">` already exist and are reused as-is (confirmed in both
  files' current markup).
- `open-prayer`: `navigate('/prayer')` (Requirement 15.14).
- `open-way-out`: `navigate(archivePath('way-out'))` (Requirement 15.16);
  since this leaves the Light_Side, no Highlight_Outline applies to it (there
  is nothing on this page left to highlight once the player has navigated
  away) — the Highlight_Outline behaviour is scoped to the three in-page
  scroll targets only.
- **Highlighting the testimonial card without touching it (per the
  instruction to leave `Testimonials.tsx` unchanged).** Rather than add a
  prop or markup to `Testimonials.tsx`, `FailNote.tsx` targets the existing
  bound card's own stable class, `.testimonials__card--bound` (already
  rendered unconditionally for a bound player, confirmed in
  `Testimonials.tsx`), via `document.querySelector('.testimonials__card
  --bound')` scoped under `#testimonials`. This reads an existing, already
  user-facing CSS hook rather than inventing a new `id`/`ref`/prop on the
  hand-built component, so `Testimonials.tsx` and `Testimonials.css` need no
  edit at all — the Highlight_Outline is applied purely from `FailNote.tsx`
  by toggling a short-lived class (`.fail-note-highlight`, defined in
  `FailNote.css`, not `Testimonials.css`, keeping the hand-built file
  untouched) on the located element for 2 seconds, then removing it
  (Requirement 15.17-15.18, with `Reduced_Motion` skipping the CSS
  transition on that class and applying the outline as an instant
  show/hide).

**Primary/secondary/close controls:**

- Primary button "What really happened →" (Requirement 15.19): a
  `<Link to={archivePath('daylight')}>` styled as a button — reaching
  Bound_Daylight requires no special query param; the Daylight route reads
  `isBound()` itself (see below) to choose which copy to show.
- Secondary text button "Try another door" (Requirement 15.20): a
  `<Link to={archivePath('way-out')}>` styled as a plain text link.
  Requirement 15.21 ("Lucia's door stays scratched shut, the other two still
  playable") requires no new work: `WayOutPage.tsx` already derives its
  scratched-through state from `isBound()` (confirmed at `WayOutPage.tsx`'s
  `const [bound] = useState(isBound)`), so arriving there from the Fail_Note
  shows exactly the same already-correct state as arriving there any other
  way.
- Close (×) button (Requirements 15.22-15.23): on click, sets `visible` to
  false and calls `safeSession.set(FAIL_NOTE_CLOSED_KEY, '1')`. On next
  mount this visit, the component's initial state check
  (`!safeSession.get(FAIL_NOTE_CLOSED_KEY)`) already prevents it from
  showing again.
- Non-modal (Requirement 15.24): no focus trap, no `role="dialog"`, no
  backdrop — just a `<section role="complementary" aria-label="…">`
  (or similar) positioned fixed, exactly like `CookieBanner` already does.
- Keyboard/touch-target (Requirement 15.25): every link/button is a real
  `<a>`/`<button>` with the project's existing visible focus style and a
  minimum 44px tap target, matching the Sticky_Note's own requirement in
  Section 11.

**Bound Daylight variant — extends `DaylightPage.tsx` and
`src/content/archive/daylight.ts`.** `DaylightPage.tsx` reads `isBound()`
once on mount (`const [bound] = useState(isBound)`, the same pattern already
used by `WayOutPage.tsx` and `Testimonials.tsx`) and selects copy from either
the existing `daylightContent` (Escape_Daylight, unchanged — Requirement
15.39) or a new `boundDaylightContent` (Requirement 15.38) that overrides
only the four fields the brief lists:

```ts
// src/content/archive/daylight.ts — additive export, existing daylightContent untouched
export const boundDaylightContent: Pick<DaylightContent, 'eyebrow' | 'title' | 'introParagraphs'> = {
  eyebrow: 'YOU DIDN\u2019T GET OUT',                         // Requirement 15.30
  title: 'It felt like a way out. It was a trap.',          // Requirement 15.31
  introParagraphs: [
    'Meridian isn\u2019t real. The people who build places like it are.',
    'Look at how it ended. A kind voice offered you a quicker way out, and you took it. That is the fifth warning sign below: a \u201cway out\u201d that is really another trap. In real life, it works because by then you\u2019re tired, frightened and grateful to anyone who seems to help.',
    daylightContent.introParagraphs[2], // kept verbatim, Requirement 15.33
  ],
}
```

`DaylightPage.tsx` computes `const copy = bound ? { ...daylightContent,
...boundDaylightContent } : daylightContent` so every field the brief says
stays the same (`warningSignsHeading`, `WARNING_SIGNS`, `callout`, `closing`,
`beThatPerson`, `crossNote` — Requirement 15.33) is read from the untouched
`daylightContent` object, and only the three overridden fields change. The
actions block becomes conditional:

- `bound === false`: unchanged — the existing "To morning" button, the
  existing `toMorning()` state machine (Section 5, the Jumpscare_Sequence)
  and the existing white-fade/cover markup, exactly as today (Requirement
  15.39, 6.19).
- `bound === true`: no "To morning" button, no fade overlays, no
  `toMorning()` call ever happens (Requirement 15.34). Instead two
  `<Link>`s styled as the existing `.am-daylight__button`: "Try another
  door" → `archivePath('way-out')`, and "Back to the church" →
  `CHURCH_HOME` (`/`) (Requirement 15.35). Arriving at the Homepage this way
  needs no special flag for "show the Bound_Testimonial" (Requirement
  15.36) because `Testimonials.tsx` already renders it unconditionally from
  `isBound()`, independent of navigation history.

**Progress guard (Requirement 15.37).** `RequireProgress` currently redirects
to `way-out` or `home` whenever `hasProgress(flag)` is false, with no
exception for Bound_State. A bound player who has not passed the Mirror Room
(`mirrorPassed`) would otherwise be redirected away from `/antimeridian
/daylight`. The fix is scoped to the Daylight route only — rather than
loosen `RequireProgress` globally (which also guards `mirror-room` and
`kept` and must keep doing so), the Daylight route in `ArchiveRoutes.tsx`
gains a second, bound-aware condition:

```tsx
// ArchiveRoutes.tsx — Daylight route, additive change
<Route
  path="daylight"
  element={
    <RequireProgress flag="mirrorPassed" allowBound>
      <DaylightPage />
    </RequireProgress>
  }
/>
```

`RequireProgress` gains one new optional prop, `allowBound?: boolean`, and
one additional check: `if (allowBound && isBound()) return <>{children}</>`
evaluated alongside the existing `hasProgress(flag)` check, before the
redirect. This is a minimal, additive change to an existing file (one new
prop, one new early return) rather than a rewrite, and only the Daylight
route opts in — `mirror-room` and `kept` keep their current, unmodified
behaviour.

## Data Models

```ts
// src/content/glitch.ts
export interface GlitchContent {
  readonly congregationDark: { src: string; alt: string }
  readonly navFlash: string // "ARCHIVE · SUBJECTS · INITIATION"
  readonly livedWord: string   // "lived"
  readonly devilWord: string   // "devil"
  readonly agedFlicker: string // "Why hasn't he aged?"
  readonly redEyes: { src: string; alt: string }
}

// src/content/tabTitle.ts
export interface TabTitleContent {
  readonly comeBack: string          // "Come back…"
  readonly stillWaiting: string      // "We're still waiting."
  readonly stillWaitingDelayMs: number // 30000
}

// src/content/console.ts
export interface ConsoleContent {
  readonly lightWelcome: string
  readonly lightWatching: string
  readonly lightWatchingDelayMs: number // 4000
  readonly darkWarning: string
  readonly darkStuck: string
  readonly boundLine: (memberNumber: string) => string
  readonly marthaCantHelp: string
  readonly marthaAllFound: string
  readonly marthaMailFirst: string
}

// src/content/archive/jumpscare.ts (also JUMPSCARE_TIMING above)
export interface JumpscareContent {
  readonly finalLine: string
  readonly finalLineDelayMs: number
}

// src/content/speech.ts
export interface SpeechContent {
  welcomeHome(firstName: string): string
  oneOfUs(firstName: string): string
}

// src/content/doorChannel.ts
export interface DoorChannelContent {
  readonly toastLine: (firstName: string) => string
  readonly otherRoomTitle: string
  readonly toastDurationMs: number // 6000
}

// src/content/archive/mail.ts
export interface MailContent {
  readonly notificationTitle: string   // "1 new message"
  readonly notificationSender: string  // "The Meridian Messenger"
  readonly dialogTitleBar: string      // "Inbox: The Meridian Messenger"
  readonly from: string                // "Pastor Elias Wren"
  readonly subject: string             // "We noticed you were reading."
  body(firstName: string): string
  readonly signed: string              // "E.W."
  readonly closeLabel: string
  readonly toFallback: string          // "you"
}

// src/content/joinHooks.ts
export interface JoinHooksContent {
  readonly stickyNote: string
  readonly stickyNoteFollowUp: string
  readonly heroCtaMain: string   // "Find where you belong"
  readonly heroCtaSub: string    // "2-minute welcome"
  readonly rollNote: string      // "Someone just joined."
  readonly footerLeavingSoon: string
  footerWeKnewYoudStay(firstName: string): string
}

// src/content/failNote.ts
export interface FailNoteContent {
  readonly heading: string              // "You didn't get out."
  lead(firstName: string): string       // "{firstName}, Lucia's "secret way" was the trap. You were kept."
  readonly lookAroundHeading: string    // "Look around. Things have changed:"
  readonly items: {
    readonly testimonial: string
    readonly members: string
    readonly vigil: string
    readonly prayer: string
    readonly luciasDoor: string
  }
  readonly primaryLabel: string         // "What really happened →"
  readonly secondaryLabel: string       // "Try another door"
  readonly closeLabel: string
  readonly delayMs: number              // 4000
  readonly highlightMs: number          // 2000
}

// src/content/archive/daylight.ts — additive export alongside DaylightContent
export type BoundDaylightContent = Pick<DaylightContent, 'eyebrow' | 'title' | 'introParagraphs'>
```

**Existing data model changes:**

- `memberCounterContent.baseCount` is retargeted: the brief's Requirement
  12.10 wants unjoined visitors to *start* at 114,202 and roll to 114,203
  after 12s, whereas today `baseCount` (114203) is shown immediately with no
  roll. `memberCounterContent` gains `preRollCount: 114202` alongside the
  existing `baseCount: 114203` (now read as the post-roll value) and
  `rollDelayMs: 12000`; `joinedCount` (114204) and `startCount` (count-up
  floor) are untouched, preserving Requirement 12.16's fixed membership-card
  number.
- `SoundContext.tsx`'s `enabled` initializer and `toggle` gain the
  `safeSession` read/write described in Section 6; the exported `SoundValue`
  shape does not change, so no consumer needs edits.
- `MemberCounter.tsx`'s root `<section>` gains `id="members"` (currently
  unset) so the Fail_Note's `scroll-members` action has a stable anchor;
  purely additive, no existing behaviour changes.
- `src/content/signup.ts`'s `boundContent` loses `marthaLine` and
  `marthaDelayMs` (Requirement 15.1); `src/components/MarthaNote/` is deleted
  in full (`MarthaNote.tsx`, `MarthaNote.css`), its import/usage is removed
  from `HomePage.tsx`, and the two `MarthaNote`-specific assertions in
  `src/features/archive/joinReveal.integration.test.tsx` are replaced with
  equivalent `FailNote` assertions (delayed visibility, link target) in the
  same file.
- `RequireProgress` (`src/features/archive/RequireProgress.tsx`) gains one
  optional prop, `allowBound?: boolean`, and one additional early return for
  `allowBound && isBound()`; its default behaviour for every other caller
  (`mirror-room`, `kept`) is unchanged.
- `ArchiveRoutes.tsx`'s `daylight` route passes `allowBound` to its
  `RequireProgress` wrapper; no other route changes.
- `CONTENT_NOTE.text` (`src/content/archive/shell.ts`) is updated to append
  "and a jumpscare" per Requirement 6.12.
- `DaylightPage.tsx`'s `toMorning()` callback is restructured from a single
  boolean to the four-stage sequence; `DAYLIGHT_TIMING.toMorningFadeMs` is
  left in the content file but no longer driving this transition's CSS
  (replaced by `JUMPSCARE_TIMING.whiteFadeMs`) — the constant is kept only if
  another consumer still reads it (it does not, after this change, but
  removing it is an unnecessary edit the brief doesn't ask for, so it stays
  unused-but-present rather than being deleted).

## Correctness Properties

PBT applies to the parts of this batch that are pure, input-varying logic:
the glitch scheduler, the Midnight/Live window predicates, the voice-picking
heuristic, the Martha console riddle selection, the mail "To" fallback chain,
and the Door_Channel decision table. It does not apply to the inherently
UI/animation/one-shot parts (the jumpscare's fullscreen/vibration calls, the
BroadcastChannel wiring itself, the mail dialog's focus trap, CSS dimming,
the members-banner roll's timing/state-machine) — those get unit/integration
tests per the Testing Strategy below.

*A property is a characteristic or behavior that should hold true across all
valid executions of a system—essentially, a formal statement about what the
system should do. Properties serve as the bridge between human-readable
specifications and machine-verifiable correctness guarantees.*

### Property 1: The 12-second (and 6-second global) floor always holds

For any sequence of calls to the pure scheduler (`nextEvent` in
`scheduler.ts`), each built from a `SchedulerState` and a set of qualified
targets, whenever two Glitches are both fired, the gap between their start
times is always 12000ms or more — which also satisfies the looser 6000ms
global floor required of every scheduler event.

**Validates: Requirements 1.2, 1.3, 2.12**

### Property 2: Fires nothing once every Glitch has played

For any `SchedulerState` whose `played` set already equals the full
`GLITCH_CATALOGUE`, and any elapsed time and any set of qualified targets,
`nextEvent` always returns `{ event: null, ... }` and never mutates `played`
further.

**Validates: Requirements 2.4, 2.7**

### Property 3: No event before 20 seconds

For any `SchedulerState` and any set of qualified targets, if the elapsed
time since Page_Load_Time is less than 20000ms, `nextEvent` never returns an
event.

**Validates: Requirements 2.11**

### Property 4: Each Glitch fires at most once per visit, and never before it has qualified

For any `SchedulerState` and any set of qualified targets, `nextEvent` never
returns an id already present in `state.played`; and for any id it does
return, that id is present in the set of qualified targets passed in (i.e.
its Target_Element has satisfied the Visibility_Threshold and Dwell_Time —
`nextEvent` never fires an id that has not qualified).

**Validates: Requirements 2.4, 2.6, 2.8, 2.9**

### Property 5: Selection always picks the earliest-qualified eligible target

For any `SchedulerState` and any non-empty set of qualified targets whose ids
are not all already in `state.played`, the id `nextEvent` selects (when the
12-second floor and 20-second start floor both already hold) is the one
among the not-yet-played qualified targets with the smallest `qualifiedAt`
timestamp — ties broken by catalogue order.

**Validates: Requirements 2.13**

### Property 6: Martha's log always reflects shard state, bound state and mail state, in that order of precedence

For any set of found shard ids (a subset of the six `PanelId`s), any boolean
`bound`, and any boolean `mailRead`, `buildMarthaLog(found, bound, mailRead)`
satisfies:
- if `bound` is true, the result is exactly the "She can't help you now."
  line, regardless of `found` or `mailRead`;
- otherwise, if `found` covers all six panel ids, the result ends with the
  "You have them all. Now go, before the bell." line;
- otherwise, the result ends with the Riddle of the first `PanelId` (in
  Window_Order) not present in `found`;
- and in both of the non-bound cases, if `mailRead` is true, the result
  begins with the "He writes to all of them. Don't answer." line followed by
  the content above.

**Validates: Requirements 4.8, 4.10, 4.11, 4.12, 4.13**

### Property 7: Console name lines never contain more than the first name

For any non-empty string composed of one or more whitespace-separated words,
a function that builds a name-bearing console log line from that string
outputs text containing only the first word, and never the full original
string when the original string has more than one word.

**Validates: Requirements 4.14**

### Property 8: The midnight predicate matches the stated window exactly

For any `Date` value, `isMidnightWindow(date)` is true if and only if
`date.getHours()` is less than 3.

**Validates: Requirements 5.1, 5.2, 5.3**

### Property 9: The choir crossfade keeps both volumes within range and moves them in opposite directions

For any elapsed time `t` within `[0, 2000]` ms, the function computing the
light-choir and anti-choir volumes at `t` returns a light-choir volume that
is non-increasing as `t` grows (from 0.25 toward 0) and an anti-choir volume
that is non-decreasing as `t` grows (from 0 toward 0.3), with both volumes
always within `[0, 0.3]`.

**Validates: Requirements 7.5**

### Property 10: Pupil movement never exceeds the 3px limit regardless of cursor position

For any current pupil offset within the 3px limit and any target cursor
offset (including one far outside the limit), one lerp step moves the pupil
toward the clamped target by exactly `0.08` of the remaining distance, and
the resulting offset's distance from rest never exceeds 3px.

**Validates: Requirements 8.4**

### Property 11: Voice selection prefers an English male voice, then any English voice, then nothing

For any list of voice-like objects (each with a `lang` and a `name`), if the
list contains at least one voice whose `lang` starts with `en` and whose
`name` matches the male-voice heuristic, `pickVoice` returns one such voice;
otherwise, if the list contains at least one voice whose `lang` starts with
`en`, `pickVoice` returns one such voice; otherwise `pickVoice` returns
`null`.

**Validates: Requirements 9.3**

### Property 12: The door-channel decision table is total and matches the specified four cases

For any combination of this tab's side (`'light' | 'dark'`) and an incoming
message's side (`'light' | 'dark'`), the decision function returns exactly
one of `{ toast, title, none }`, matching: `dark` tab + `dark` message →
`toast`; `light` tab + `dark` message → `title`; any case with a `light`
message → `none`.

**Validates: Requirements 10.2, 10.3**

### Property 13: The door-channel message never carries anything but the side

For any side value passed to the message-building function, the resulting
object has exactly one key, `side`, and no other property, for every
possible input.

**Validates: Requirements 10.9**

### Property 14: The mail "To" and body name resolve through the same fallback chain

For any combination of an optional typed address, an optional first name,
both possibly absent, `resolveMailRecipient(address, firstName)` returns:
the address when present; otherwise the first name when present; otherwise
the literal `"you"`. The mail body built from the same two inputs contains
exactly this resolved value (or `"you"` when both are absent) in the
greeting position.

**Validates: Requirements 11.19, 11.21**

### Property 15: The subscriber store is a faithful round trip

For any string set via `setSubscriberEmail`, calling `getSubscriberEmail`
immediately afterward returns that exact string, until a different string is
set, at which point it returns the new string.

**Validates: Requirements 11.4**

### Property 16: The Look_Around_List includes the prayer item if and only if a prayer was left

For any boolean `hasPrayer`, `buildLookAroundList(hasPrayer)` always includes
the `testimonial`, `members`, `vigil` and `luciasDoor` items exactly once
each, in that fixed order, and includes the `prayer` item, in its fixed
position, if and only if `hasPrayer` is true.

**Validates: Requirements 15.10, 15.11, 15.12, 15.13, 15.14, 15.15, 15.16**

## Error Handling

Every new browser-feature integration follows the same fail-silent shape
already established by `playClip.ts` and `thud.ts`: wrap the call in
try/catch, never call `console.error`/`console.warn`, never render a visible
error, and let the surrounding feature continue to work.

- **Audio (loops, speech, vibration, fullscreen).** `loopManager.startLoop`
  mirrors `playClip`: construct the `<audio>` inside try/catch, attach an
  `error` listener that does nothing, swallow the `play()` promise
  rejection. `useSpeakOnce` checks `typeof window.speechSynthesis ===
  'undefined'` before doing anything, and the 1.5s voice-list timeout is a
  bounded wait rather than an indefinite hang. `navigator.vibrate` and
  `requestFullscreen`/`exitFullscreen` are called through optional chaining
  (`?.`) and wrapped in try/catch so a refusal, an unsupported browser, or an
  iframe restriction never throws past the call site (Requirement 1.12,
  6.13-6.14).
- **DeviceOrientation.** The permission-prompt branch (Requirement 8.7) is
  decided once by checking whether `DeviceOrientationEvent.requestPermission`
  exists as a function; if it does, the feature is simply never engaged
  (no prompt is ever shown), rather than calling it and catching a denial.
- **BroadcastChannel.** `typeof BroadcastChannel === 'undefined'` short-circuits
  the whole feature at the module level (Requirement 10.7); once created, the
  channel's own `postMessage`/`onmessage` cannot throw for the small literal
  payload used here, so no further try/catch is needed beyond construction.
- **IntersectionObserver.** Both `PupilOverlay` and the existing
  `MemberCounter`/`DaylightPage` pattern check `typeof IntersectionObserver
  === 'undefined'` and fall back to the "always at rest" / "always visible"
  state (Requirement 8.12, consistent with the codebase's existing
  `DaylightPage.tsx` `Reveal` component).
- **Storage.** Every new sessionStorage read/write (`meridian.subscribed`,
  `meridian.mailShown`, the mute key, the door-toast/door-title "shown"
  flags) goes exclusively through the existing `safeSession` wrapper
  (`src/features/storage/safeStorage.ts`), which already guarantees a
  try/catch boundary and an in-memory fallback — no new storage access
  pattern is introduced (Requirement 7.10, 1.11).
- **Missing images.** The jumpscare image and the glitch's dark-twin images
  reuse plain `<img>` tags; a 404 degrades the same way any other image in
  this codebase already does (broken image icon, no thrown error), which is
  acceptable because every referenced asset (`congregation-dark.webp`,
  `dark-elias.webp`, `jumpscare-elias.webp`, the four audio files) was
  confirmed present under `public/` during design research.
- **Martha_Function and console calls.** `window.martha` and every
  `console.log` call are pure-data-in, `console.log`-out; there is no I/O to
  fail, so no error handling is required beyond `buildMarthaLog` always
  returning a string and `useConsoleLayer` only ever calling `console.log`
  (never `.error`/`.warn`, per Requirement 4.5).

## Testing Strategy

**Property-based tests** (fast-check, already a dependency — see
`package.json`), one test per property above, each tagged with a comment
referencing its design property and configured for a minimum of 100 runs:

```ts
// Feature: glitches-jumpscare-sound, Property 1: for any sequence of
// scheduler states and qualified-target sets, two fired Glitches are always >= 12000ms apart
test.prop([...], { numRuns: 100 })('...', () => { ... })
```

Each pure module introduced for this batch (`scheduler.ts`,
`consoleLayer.ts`'s `buildMarthaLog`, `liveWindow`-style `isMidnightWindow`,
`crossfade.ts`, the pupil `clampedLerpStep` helper, `pickVoice`, the
door-channel decision function, the mail fallback-chain function,
`subscriber.ts`, and `buildLookAroundList`) is written with no DOM/React
dependency specifically so it can be driven directly by fast-check
generators, following the same separation already used by this codebase's
`shatteredWindow.ts`, `liveWindow.ts`, and `email.ts`.

**Unit and integration tests** (Vitest + Testing Library, matching the
existing `*.test.tsx` convention in this codebase) cover everything the
Correctness Properties section excludes:

- Glitch visual swaps render the correct content/markup per id
  (`Hero`, `Navbar`, `About`, `Shepherds` each get one example test per
  glitch they own), and that accessible name/structure is unchanged.
- `GlitchContext`/`useGlitchTarget` integration: a target that crosses the
  0.6 `IntersectionObserver` threshold and stays for the full 2s Dwell_Time
  qualifies; one that drops below threshold before 2s resets its dwell
  timer and does not qualify on that pass; a qualified-but-unfired target
  survives going back out of view; the controller stops polling once
  `meridian.glitchesPlayed` (via mocked `safeSession`) already contains all
  six ids on mount; no Glitch fires while the tab is hidden, an Open_Overlay
  is open, the Join_Flow is active, or the player has joined, verified with
  fake timers so the 12s/20s floors are exercised deterministically.
- Tab title sequence (`useTabCallTitle`) with fake timers: hide → "Come
  back…" → 30s → "We're still waiting." → focus → restored title; and that
  it never fires on `/reveal` or `/antimeridian/*` routes (structural, by
  checking the hook is simply not mounted there, matching how
  `useAbsenceTitle`'s existing tests are structured).
- Console layer mount/unmount: exactly one `console.log` (plus the delayed
  second one) per light-side page load, `window.martha` defined only on
  Archive routes, never `console.error`/`console.warn` called.
- Midnight dimming: a fixed-colour contrast assertion (reusing the same
  computed-contrast approach the existing codebase comments reference in
  `Hero.css`) confirms 4.5:1 is met at the dimmed values; `LivePill` renders
  on the Vigil `EventCard` only when `useMidnightMode()` is true.
- Jumpscare sequence: fake-timer-driven assertions of stage order and
  duration (`white` 1200ms → `hold` 600ms → `image` 500ms → `black` 300ms →
  navigate), matching the existing `DaylightPage.test.tsx` style; a reduced
  motion variant asserting no zoom/shake class and no fullscreen/vibrate
  calls; a mocked `requestFullscreen` rejection asserting no throw.
- Audio Manager: mocked `Audio` constructor asserting `.loop`/`.volume` per
  route (light choir only unlocked+light-side, anti-choir on every Archive
  route except Daylight), and `SoundProvider`'s new mute-persistence
  initializer/toggle against `safeSession` (reusing the existing
  `safeStorage.test.ts` mocking approach).
- Pupil overlay: rendered circle position/radius at rest matches the
  percentages in Requirement 8.2; `IntersectionObserver`/`reducedMotion`
  gating keeps the animation loop from starting; mounted only on the three
  specified pages and only for Elias's portrait.
- Speech: mocked `speechSynthesis`/`SpeechSynthesisUtterance` asserting
  `speak()` called exactly once per session at each of the two call sites,
  cancelled on unmount/mute, rate/pitch/volume constants correct, and that
  the 1.5s voice-timeout path skips cleanly when `getVoices()` stays empty.
- Door channel: two simulated "tabs" via two `BroadcastChannel` instances in
  the same test (jsdom supports same-realm BroadcastChannel) confirming the
  toast/title/no-op outcomes end-to-end, and the once-per-session guard via
  `safeSession`.
- Subscriber email + Mail: `NewsletterCard` submit seeds the store and the
  flag; `useMailTrigger` fires at the 3-page/90s boundary and withholds while
  on a Blocked_Screen; `MailDialog` focus trap/Escape/restore (reusing the
  `Modal.tsx` test patterns already in this codebase) and its `LabelledField`
  rows never share a text node (reusing the existing
  `labelledFields.test.tsx` house rule).
- Join hooks: Sticky_Note toggle/hide-when-joined/responsive placement;
  two-line hero button links to `/join`; Members_Banner roll fires once per
  visit, skips the roll under reduced motion, and the post-roll/joined
  numbers match 114,203/114,204 exactly; Footer_Line swaps to the bound
  variant; Logo_Flip renders upside-down only while `logoFlipped` is true and
  never under reduced motion.
- FailNote: renders only when bound and `meridian.failNoteClosed` is unset;
  appears after the 4s delay (fake timers); slides in by default and fades
  under reduced motion; phone-width layout sits above the Cookie_Bar via the
  `--cookie-banner-height` variable; each Look_Around_List link scrolls to
  (or navigates to) its target and applies/removes the Highlight_Outline
  class within 2s; the prayer item is present only when `readPrayer()`
  returns a value; close button hides the note and persists
  `meridian.failNoteClosed`; it is not a dialog (no focus trap, Escape does
  nothing special); `Testimonials.tsx`/`Testimonials.css` are asserted
  byte-for-byte unchanged (a regression guard, since Requirement 14
  forbids touching the hand-built component).
- Bound Daylight: `DaylightPage` renders `boundDaylightContent`'s eyebrow,
  title and first two intro paragraphs when `isBound()` is true, the
  existing `daylightContent` fields otherwise unchanged; no "To morning"
  button, no fade overlays and no `toMorning()` timer registered while
  bound; the two bound-only links navigate to The_Way_Out and the Homepage;
  `RequireProgress`'s new `allowBound` path lets a bound player without
  `mirrorPassed` reach `/antimeridian/daylight`, while `mirror-room` and
  `kept` keep redirecting an unprogressed player exactly as before.
- Removal regression: `src/components/MarthaNote/` no longer exists, and a
  search-based assertion (or TypeScript's own unresolved-import failure)
  confirms nothing in `src` still imports it.
- Safety-budget regression test (extending the existing pattern seen in
  `batchB.safety.test.tsx`, which already scans source for safety-rule
  violations): assert every new glitch/flash-style CSS transition/animation
  duration referenced by this batch's content constants is `<= 250`ms where
  applicable, and that every new animated component checks
  `useReducedMotion()`/`prefers-reduced-motion` before animating.

Per the project's existing balance (seen throughout this codebase: pure logic
gets a property test, UI/timing gets a handful of concrete examples), unit
tests here stay focused on one or two representative examples per behaviour
rather than exhaustively re-deriving what the property tests above already
guarantee for the underlying pure functions.
