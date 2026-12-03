# Design Document

## Overview

Batch D layers eleven small systems onto the existing light-side site and
Antimeridian archive without touching any file's existing behaviour beyond
what the brief lists. Every system is additive: new components, new content
modules, and a handful of call sites inside already-composed pages
(`HomePage.tsx`, `Navbar.tsx`, `Footer.tsx`, `Layout.tsx`, `App.tsx`,
`DaylightPage.tsx`, `RevealPage.tsx`, `KeptPage.tsx`, `ArchiveLayout.tsx`,
`PageShell.tsx`, `ShepherdsPage.tsx`, `LightbearersPage.tsx`,
`ArchiveHomePage.tsx`, `NewsletterCard.tsx`).

The eleven systems:

1. **Glitch_Controller** — one scheduler for five light-side Glitches plus the
   shared "scheduler events" used by the Logo_Flip (Requirement 12).
2. **Tab_Call_Title** — light-side `visibilitychange` title swap, parallel to
   the existing `useAbsenceTitle` hook but scoped to the light side only.
3. **Console_Layer** — `console.log` lines and `window.martha()`.
4. **Midnight_Mode** — reuses the existing `useLive`/`liveClock` machinery
   (already built for Watch Live) for a second, wider window.
5. **Jumpscare_Sequence** — a new stage appended to `DaylightPage`'s existing
   "To morning" flow.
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
    end

    subgraph Reveal["RevealPage"]
        SpeechReveal["useSpeakOnce('welcome')"]
    end

    subgraph Archive["Antimeridian (ArchiveLayout)"]
        ArchiveLayout --> PageShell
        ConsoleDark["useConsoleLayer('dark')"] -.mounted in.-> ArchiveLayout
        Pupils["PupilOverlay"] -.layered on.-> ArchiveHomePage & ShepherdsPage & LightbearersPage
        Mail["MailNotification + MailDialog"] -.mounted in.-> ArchiveLayout
        DaylightJS["Jumpscare_Sequence"] -.appended to.-> DaylightPage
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

Requirement 1.2 requires a shared 6-second minimum gap counted across "every
Glitch, Logo_Flip and shared scheduler event". The simplest way to guarantee
that invariant is one scheduler owning one clock, so the Logo_Flip
(Requirement 12.17-12.18) is scheduled by the same `GlitchController` that
fires the five Glitch_Catalogue entries, exposed as a second scheduler "slot"
with its own selection odds but the same shared cooldown timestamp. No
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
  | 'congregation-flash' | 'nav-flash' | 'lived-devil' | 'aged-flicker' | 'red-eyes-flash'

export type SchedulerEventId = GlitchId | 'logo-flip'

export interface SchedulerState {
  /** ms since page load when the next event may fire. */
  nextEligibleAt: number
  lastGlitchId: GlitchId | null
  logoFlipsUsed: number
}

export interface SchedulerDeps {
  now: () => number
  random: () => number // [0, 1)
}

/** Pure: given state + elapsed time, decide if/what fires next. No DOM, no timers. */
export function nextEvent(
  state: SchedulerState,
  elapsedMs: number,
  deps: SchedulerDeps,
  availableGlitches: readonly GlitchId[],
): { event: SchedulerEventId | null; nextState: SchedulerState }
```

`scheduler.ts` is plain, DOM-free TypeScript so it can run under
property-based tests. `GlitchContext.tsx` drives it with a `setInterval`
polling tick (e.g. every 500ms), checks `document.visibilityState` and
`prefers-reduced-motion`, checks "has the player joined" (`isJoined()`) and
"is a Join_Flow step active" (passed down as a context flag set by
`JoinPage`), and only then calls `nextEvent`.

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
```

Components consume `useGlitch()` and render their own corrupted state when
`active` matches their glitch id — this keeps `src/content` as the source of
the corrupted copy/image paths (Requirement 2.16) and keeps the controller
itself free of markup for five different unrelated elements. Concretely:

- `Hero.tsx` swaps `heroContent` background image for
  `GLITCH_CONTENT.congregationDark` while `active === 'congregation-flash'`.
- `Navbar.tsx` swaps its `<ul>` of links for `GLITCH_CONTENT.navFlash` text
  while `active === 'nav-flash'`, keeping the same element so focus/tab order
  is undisturbed (Requirement 2.17).
- `About.tsx`'s pastor tagline (`aboutContent.pastorTagline`, currently
  rendered at `About.tsx:52`) swaps the word via a small pure helper
  `glitchTagline()` when `active === 'lived-devil'`.
- `About.tsx`'s pastor bio line swaps to `GLITCH_CONTENT.agedFlicker` when
  `active === 'aged-flicker'`.
- `Shepherds.tsx` (the "shepherd portrait on the homepage") swaps one
  `shepherdPortraits` entry's `image`/`alt` for
  `GLITCH_CONTENT.redEyesFlash` (`/images/dark-elias.webp`) while
  `active === 'red-eyes-flash'`; per Requirement 2.14, this targets whichever
  shepherd image is present (Elias's, last in the list) and if `Shepherds` is
  not mounted the controller treats the element as absent (see "Element
  presence" below).
- `Navbar.tsx`'s `<Logo>` wraps in a span toggling `inverted` for 200ms when
  `logoFlipped` is true (reusing the existing `Logo` `inverted` prop already
  used by `RevealPage.tsx`).

**Element presence (Requirement 2.14).** Because `GlitchProvider` is mounted
at `Layout.tsx` and fires on any light-side page (Home, Join, Prayer), but
`congregation-flash`/`red-eyes-flash`/`lived-devil`/`aged-flicker` only have a
DOM target on the Homepage, the scheduler cannot query the DOM directly
(it's deliberately DOM-free and pollable from a plain interval). Instead each
consuming component registers its own id as "available" via a
`useGlitchTarget(id)` effect hook that adds/removes the id from a small
`Set<GlitchId>` held in the provider; the scheduler's `availableGlitches`
argument is this live set intersected with the catalogue. `nav-flash` is
always available (Navbar is present on every light-side page via `Layout`).
If the intersected set is empty when a tick is due, no event fires and the
cooldown is not consumed (so the next check can fire as soon as an element
appears) — matching Requirement 2.14's "fire none if no element is present"
without creating an unbounded backlog of skipped fires.

**Join_Flow and joined suppression (Requirement 2.4-2.5).** `GlitchProvider`
reads `isJoined()` (existing, `src/features/registration/storage.ts`) on
every tick, and accepts a `suspended` boolean prop. `JoinPage.tsx` renders
`<GlitchSuspend />` (a one-line effect component) for the duration of the
multi-step flow, which flips a ref the provider checks — no separate
timer, same scheduler clock, so the 6-second minimum global cooldown still
applies once resumed.

**Midnight scheduling curve (Requirement 2.18).** Requirement 2.18 only says
the *normal* curve of 2.7 continues outside Midnight_Mode — i.e. Midnight_Mode
does not alter glitch pacing, it only dims and shows the Live_Pill (Design
decision: no separate Midnight curve needs implementing, just confirming the
scheduler ignores `useMidnightMode()`'s value entirely).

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
  loaded for `MarthaNote.css` (Requirement 12.25 — no new font fetch).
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
and the members-banner numeric roll math. It does not apply to the inherently
UI/animation/one-shot parts (the jumpscare's fullscreen/vibration calls, the
BroadcastChannel wiring, the mail dialog's focus trap, CSS dimming) — those
get unit/integration tests per the Testing Strategy below.
