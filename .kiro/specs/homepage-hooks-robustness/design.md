# Design Document

## Overview

Batch C finishes the light-side homepage, adds lore steering and report-only hooks, and hardens the app for judges' machines. The design adds no new dependencies at runtime. It reuses what the codebase already does:

- Copy in typed files under `src/content` (`gatherings.ts`, `footer.ts`, `signup.ts`).
- Light-side components with a co-located CSS file and BEM-style classes (`Gatherings`, `Footer`, `Navbar`).
- sessionStorage wrapped in try/catch (`features/registration/storage.ts`, `features/archive/progress.ts`).
- The bound check `isBound()` and `readFirstName()` already used by `Gatherings` for the Vigil seat line.
- The modal pattern in `Lightbox` and `DossierModal` (portal, focus to close button, Tab trap, Escape, focus returns to the opener, body scroll lock).
- `LabelledField` for every labelled value on the archive side.
- The Mirror Room hook `useHandTracker` and `MirrorCamera`, which already load MediaPipe lazily and try GPU then CPU.

Findings from the codebase inspection that shape the design:

| Finding | Consequence |
|---|---|
| `Layout` (Navbar, `<Outlet/>`, Footer) wraps only `/` and `/join`. `/reveal` and `/antimeridian/*` are separate routes. | The Cookie_Banner goes in `Layout`. That satisfies "not on the Archive or the Reveal" with no route checks. `/prayer` is added under `Layout`. |
| `Navbar` links are bare hash anchors (`#about`). On `/prayer` they would do nothing. | Nav links become router links to `/#about` etc., and `HomePage` scrolls to the hash. |
| Five modules touch `sessionStorage` directly (`registration/storage.ts`, `archive/playerName.ts`, `archive/progress.ts`, `ShardsContext.tsx`, `ContentNote/contentNoteStorage.ts`). All catch errors, but none share a fallback. | One `safeStorage` module. The five callers switch to it (Requirement 14.3). |
| `?demo=1` is read from the URL in `ArchiveLayout` (memory only) and `EscapeControl`. There is no toggle, no skip link, no `[unrecorded]` name, no README section. | A `JudgeProvider` stores the flag in sessionStorage and replaces the two ad-hoc readers. |
| `SoundProvider` is mounted only inside `ArchiveLayout`. `useSound()` throws elsewhere. The light side and Reveal have no toggle. `public/audio/*.mp3` are not referenced from `src`. | `SoundProvider` is hoisted to `App`. A light-side toggle is added. A first-click gate and silent-failure helper are added. |
| `antimeridian.css` imports Google Fonts. `index.html` links Google Fonts. Only Prince Valiant and Pirata One have local `@font-face`. | Self-host the remaining families (Requirement 12). |
| About 230 uses of `oklch(` / `color-mix(` across 23 files (105 in `antimeridian.css`, 35 of them token definitions). `dvh` appears in `RevealPage.css` (twice) and `svh` in `Hero.css` and `PageShell.css`. | A fallback audit test plus a mechanical conversion. This is the largest part of Requirement 14. |
| `useHandTracker.begin()` already loads MediaPipe by dynamic import after `getUserMedia`, tries GPU then CPU, and stops tracks in `release()`. There is no overall time limit. | Add a 10 second limit around the model-loading phase only. |
| `vercel.json` and `public/_redirects` already exist. | Requirement 14.1 and 14.2 need a test, not new files. |
| `.kiro/hooks/` does not exist. `.kiro/steering/` holds `design.md`, `product.md`, `safety.md`, `tech.md`. | Create six hook files and `lore.md`. |

Requirements 10 and 11 add no application code. Everything else is under `src/`.

## Architecture

### Route and layout tree

```mermaid
flowchart TD
    Main[main.tsx<br/>imports fonts.css, index.css] --> BR[BrowserRouter]
    BR --> App
    App --> JP[JudgeProvider]
    JP --> SP[SoundProvider - hoisted]
    SP --> Routes
    Routes --> L[Layout: Navbar, main, Footer, CookieBanner]
    Routes --> R[/reveal - RevealPage/]
    Routes --> A[/antimeridian/* - ArchiveErrorBoundary]
    L --> H[/ HomePage/]
    L --> J[/join JoinPage/]
    L --> P[/prayer PrayerPage - new/]
    A --> AR[ArchiveRoutes - unchanged route table]
    JP --> JB[JudgeBar: toggle + Skip link]
```

`JudgeBar` is rendered once by `JudgeProvider` so it appears on light, Reveal and archive routes.

### Homepage section order

```mermaid
flowchart LR
    Hero --> MemberCounter --> About --> Shepherds --> WindowSection --> Gatherings
    Gatherings --> Events[Events - new]
    Events --> HomeVisits[HomeVisits - new]
    HomeVisits --> PrayerHomeCard[PrayerHomeCard - new]
    PrayerHomeCard --> Testimonials
    Testimonials --> StayConnected[StayConnected - new]
    StayConnected --> FAQ[FAQ - new]
    FAQ --> MarthaNote
```

Requirements 7.1 and 8.1 fix two positions: Events directly under Gatherings, FAQ after Testimonials and before the Martha note. The brief does not place Home Visits, the Prayer card or Stay connected. The design puts Home Visits and the Prayer card after Events, and Stay connected between Testimonials and FAQ, so the FAQ stays last before the Martha note.

### Module layout

```
src/
  components/
    Modal/                 Modal.tsx, Modal.css           (light-side dialog)
    HomeVisits/            HomeVisits.tsx, VisitForm.tsx, *.css
    Prayer/                PrayerWall, PrayerCard, Candle, PrayerForm, PrayerHomeCard, *.css
    StayConnected/         StayConnected, NewsletterCard, WatchLiveCard, LivePill, *.css
    CookieBanner/          CookieBanner.tsx, .css
    Faq/                   Faq.tsx, .css
    Events/                Events.tsx, EventCard.tsx, VigilCandle.tsx, *.css
    Footer/                Footer.tsx (extended), ContactGrid.tsx, GivingModal, SermonsModal
    SoundToggleLight/      SoundToggleLight.tsx
    ErrorBoundary/         ArchiveErrorBoundary.tsx
    archive/PrayerLedger/  PrayerLedgerPanel.tsx, .css
  features/
    storage/               safeStorage.ts
    prayer/                prayerStorage.ts, ledgerNote.ts, validate.ts
    live/                  liveWindow.ts, liveClock.ts, useLive.ts
    events/                nextWeekday.ts, formatEventDate.ts
    faq/                   faqReducer.ts
    forms/                 email.ts
    judge/                 JudgeProvider.tsx, judgeStorage.ts
    archive/audio/         SoundContext.tsx (extended), playClip.ts
    archive/camera/        withTimeout.ts (new), useHandTracker.ts (edited)
  content/
    homeVisits.ts  prayer.ts  stayConnected.ts  cookies.ts  faq.ts
    events.ts  contactGrid.ts  judge.ts
    archive/prayerLedger.ts
  pages/PrayerPage.tsx
  styles/fonts.css
```

Pure logic lives in `features/*` with no React imports so it can be unit and property tested. Components only render.

## Components and Interfaces

### safeStorage (Requirement 14.3, 14.4)

`src/features/storage/safeStorage.ts` is the single place that touches `window.sessionStorage` or `window.localStorage`.

```ts
export type StorageKind = 'session' | 'local'

export interface SafeStorage {
  get(key: string, fallback?: string): string | undefined
  set(key: string, value: string): void
  remove(key: string): void
}

export function createSafeStorage(kind: StorageKind): SafeStorage
export const safeSession: SafeStorage
export const safeLocal: SafeStorage
```

Behaviour:

- Each instance holds a `Map<string,string>` memory copy.
- `set` writes to memory first, then tries the real store inside `try/catch`.
- `get` tries the real store inside `try/catch`. If it returns a string, that wins. On `null` or an exception it returns the memory value, then `fallback`.
- `remove` clears both.
- Accessing `window.sessionStorage` itself can throw in some private-browsing modes, so the property access is inside the `try`.

`features/archive/progress.ts` already has this memory-copy pattern. It is generalised, not duplicated. The five existing callers keep their public functions and swap the body for `safeSession.get/set/remove`. Their existing tests stay valid.

### Light-side Modal (Requirements 1.4, 1.7, 9.8, 9.11, 9.14)

`DossierModal` is archive-themed (`am-root`) and lives under `components/archive`. `Lightbox` is image-specific. A new `components/Modal/Modal.tsx` follows the same behaviour with light-side tokens.

```ts
export interface ModalProps {
  open: boolean
  title: string
  closeLabel: string
  onClose: () => void
  children: React.ReactNode
}
```

It renders through `createPortal` with `role="dialog"`, `aria-modal="true"` and `aria-labelledby`. On mount it records `document.activeElement`, locks body scroll, focuses the first focusable element (the close button), traps Tab, closes on Escape and on backdrop click, and restores focus to the opener on unmount. Fades use Framer Motion with `useReducedMotion()` (duration 0 when reduced). The existing `DossierModal` is not refactored.

### Home Visits (Requirement 1)

- `HomeVisits` renders the headline, text and a "Request a visit" button. It keeps a ref to the button.
- `VisitForm` is rendered inside `Modal`. Four `<label>`ed fields (`<input>` for address, who lives with you and best time, a `<select>` or two radios for family nearby). Values live in `useState` inside `VisitForm`, so they vanish when the dialog unmounts (1.8).
- Submit calls `preventDefault()` and swaps the form for a confirmation paragraph. No `fetch`, no storage.
- Copy: `content/homeVisits.ts`.

### Prayer (Requirements 2, 3, 4)

Types and pure logic in `features/prayer`:

```ts
export interface PlayerPrayer {
  text: string            // 1..500 chars after trim
  firstName?: string      // 1..40 chars after trim, optional
  createdAt: string       // ISO timestamp
}

export const PRAYER_STORAGE_KEY = 'meridian.prayer'

export function normalisePrayer(input: { text: string; firstName?: string }, now?: Date): PlayerPrayer | undefined
export function isPrayerTextValid(text: string): boolean         // trim().length > 0
export function savePrayer(p: PlayerPrayer): void
export function parsePrayer(raw: string | null | undefined): PlayerPrayer | undefined   // never throws
export function readPrayer(): PlayerPrayer | undefined

export type LedgerNoteKind = 'alone' | 'family'
export function ledgerNoteKind(livesAlone: string | undefined): LedgerNoteKind
```

`ledgerNoteKind` returns `'family'` only when the stored answer is exactly `"no"` (the option id in `content/signup.ts`). Every other value, including `undefined`, returns `'alone'` (Requirement 4.5). The answer comes from `readAnswers()?.livesAlone`.

Components:

- `PrayerPage` (`/prayer`): header, `PrayerForm`, then `PrayerWall`. It reads `readPrayer()` once into state and `isBound()` once.
- `PrayerWall` maps the ten cards from `content/prayer.ts`, with the player card first when present.
- `PrayerCard` props: `{ id, text, byline, dateLabel, answered }`. It always renders a `Candle` and a tick. The tick is an inline SVG with `aria-hidden` and a `title`-free visual, small and low contrast in the card corner, so it reads as a ledger mark and not as a feature.
- `Candle` is a CSS flame. The flicker is a CSS animation of `transform` and `opacity` only, at roughly 3 s per cycle, well under the flash limits. Under `@media (prefers-reduced-motion: reduce)` the animation is `none`.
- `PrayerForm`: required `<textarea>` (`maxLength` 500), optional first-name input, "Light a candle" button. On submit with empty or whitespace text it shows an inline `role="alert"` message and calls `textareaRef.current?.focus()`. On valid submit it calls `savePrayer`, lifts the prayer into `PrayerPage` state (the card appears first with a lit candle) and shows "We'll be praying for you, and we'll remember." in an `aria-live="polite"` region.
- `PrayerHomeCard`: heading "Leave a prayer request", a `Link to="/prayer"`.
- The player card shows the Answered_Stamp when `isBound()` is true (3.11).

Content (`content/prayer.ts`): ten cards as `{ id, text, by, year, month?, answered? }`. The six given in Requirement 2.6 are verbatim. The four additions are written in the same voice, for example illness ("For Mr. Okafor's chest, that he sleeps through the night." with an initial), exams, loneliness and a new city. Years are fixed numbers at most 2024, so none is after the current year. The date label is derived from `{month?, year}` and never uses `new Date()` for existing cards.

Archive payoff: `PrayerLedgerPanel` is rendered in `CorrespondencePage` directly after the Earl ledger `<article>` inside the same `am-corr__stack` column. It returns `null` when `readPrayer()` is undefined (4.6). It uses `LabelledField` for three separate lines: "Prayer" (typed record style, `am-field__value`), "First name" (or "[none given]" from content), and "Earl's note" (handwritten font `--am-font-biro`). Copy in `content/archive/prayerLedger.ts`.

### Live window (Requirement 5.6 to 5.10, 9.13)

```ts
// features/live/liveWindow.ts  (pure)
export function isLiveWindow(now: Date): boolean   // now.getHours() < 3
```

`features/live/liveClock.ts` is a tiny external store.

```ts
export function subscribeLive(listener: () => void): () => void
export function getLiveSnapshot(): boolean
```

- The first subscriber starts one `setInterval` (30 000 ms, within the 60 s limit). The last unsubscribe clears it.
- Each tick recomputes `isLiveWindow(new Date())` and notifies only when the boolean changes.
- `useLive()` is `useSyncExternalStore(subscribeLive, getLiveSnapshot, () => false)`.
- `WatchLiveCard` and the footer "Watch Live" column both call `useLive()`, so there is one timer however many consumers mount (5.8).
- `LivePill` is a static red pill with no animation (5.10). It does not pulse.

### Stay connected (Requirement 5)

`StayConnected` is a two-column grid at 768px and up (`@media (min-width: 768px)`), stacked below. `NewsletterCard` holds a labelled email input, "Subscribe" and the small line. `isEmailLike(value)` in `features/forms/email.ts` is a pure check: trimmed, no whitespace, exactly one `@`, non-empty local part, domain with a dot and non-empty labels. On invalid input it shows an inline error. On valid input it shows the thank-you and clears the field. The value is held only in `useState` and is never passed to storage or `fetch` (5.5).

### Cookie banner (Requirement 6)

`CookieBanner` is rendered at the end of `Layout`. It reads `safeSession.get('meridian.cookies')` in a lazy `useState` initialiser and renders `null` when the value is `'accepted'`. The banner is a `<div role="region" aria-label="Cookie notice">` fixed to the bottom with one `<button>` "Accept" of `min-height: 44px`. It has no `aria-modal`, no focus trap and does not set `inert` on the page. Accept writes `'accepted'` and hides it. To keep the banner from covering the footer's last controls, `Layout` adds bottom padding equal to the banner height while it is visible (a CSS variable set on `<body>` by the banner).

### FAQ (Requirement 7)

```ts
// features/faq/faqReducer.ts
export type FaqState = { openIndex: number | null }
export type FaqAction = { type: 'toggle'; index: number }
export function faqReducer(state: FaqState, action: FaqAction): FaqState
```

`toggle` on the open index closes it. `toggle` on any other index opens that index (so the previous one closes). The state holds a single index, so more than one open item cannot be represented. `Faq` renders each question as a `<button aria-expanded aria-controls>` inside an `<h3>`, with the answer in a `role="region"` panel hidden by the `hidden` attribute. Native buttons give Enter and Space for free. Copy: `content/faq.ts`, seven items, answers exactly as in brief 1b. The answer to question 1 names the Wednesday Fellowship Supper, as the brief specifies.

### Upcoming Events (Requirement 8)

```ts
// features/events/nextWeekday.ts  (pure)
export function nextWeekday(reference: Date, weekday: 0|1|2|3|4|5|6): Date
```

Implementation: `delta = (weekday - reference.getDay() + 7) % 7`, then `new Date(y, m, d + delta)` from the reference's local year, month and day. Constructing from calendar fields avoids adding 24-hour multiples, so daylight-saving changes cannot shift the date. The result is local midnight. `delta` is 0 when the reference already falls on that weekday ("on or after today").

`Events` computes the reference date once in a lazy `useState` initialiser, so the dates are stable during a visit. `content/events.ts` defines the four events: `{ id, title, weekday, time, line, image? }`. Order is Sunday, Thursday, Saturday, Friday. The Vigil has `time: '00:00 to'` and no `image`. `formatEventDate` uses `Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })`.

`EventCard` has a greyscale photo on top, a coloured footer band (title, `Calendar` icon from `lucide-react`, date and time) and one line. It reuses the greyscale filter already applied to light-side photos (the implementer copies the existing class). The Vigil card swaps the photo for `VigilCandle`, an inline SVG with a single flame on a dark background. The flame has no animation, which keeps it clear of the flashing rules. When `isBound()` the Vigil line is `"We've saved you a seat."` (8.8). Grid: four columns wide, 2 x 2 from 640px to 1023px, one column below 640px. There is no Wednesday card and no Wednesday image (8.12).

### Footer contact grid (Requirement 9)

`ContactGrid` is placed first inside `<footer>`. Six columns defined in `content/contactGrid.ts` (`{ id, title, line, icon, action? }`). Icons are inline SVG line icons. `Email` and `Call Us` render as plain text (no `<a>`). `Giving` and `Sermons` render a button that opens `GivingModal` or `SermonsModal`, both built on `Modal`. `GivingModal` lists five amount buttons; choosing one swaps the list for "Thank you. We'll be in touch." and nothing else happens. `SermonsModal` lists the five titles with dates, as a list, with no `<audio>`. `Watch Live` uses `useLive()`.

Each modal keeps its opener ref so `Modal` can return focus on close (9.14). All controls have `min-height: 44px; min-width: 44px` (9.16). Grid: six columns from 1024px, three from 640px, two below. The existing address, "Est. 1906", service-time summary and disclaimer stay below the grid.

### Navbar and routing (Requirement 2.1, 2.2)

- `content/nav.ts` gains `kind`. Section links use `kind: 'anchor'` with a `hash`. A new `{ label: 'Prayer', kind: 'route', href: '/prayer' }` is appended.
- Anchor links render `<Link to={{ pathname: '/', hash }}>`. Route links render `<NavLink to="/prayer">`, which sets `aria-current="page"` and the active class.
- `HomePage` gains a small effect: when `location.hash` is present after navigation, `document.getElementById(id)?.scrollIntoView()`. With `prefers-reduced-motion`, the scroll uses `behavior: 'auto'`.
- The brand link and the "Become a member" CTA are unchanged.
- The Navbar also hosts `SoundToggleLight` (see Audio).
- `App.tsx` adds `<Route path="prayer" element={<PrayerPage />} />` inside the `Layout` route.

### Self-hosted fonts (Requirement 12)

- `src/styles/fonts.css` holds every `@font-face`, each with `font-display: swap` and a `src: url('/fonts/<file>.woff2') format('woff2')`. `main.tsx` imports it before `index.css`.
- Files go in `public/fonts/`. They are Latin-subset woff2 files, copied once by `scripts/copy-fonts.mjs` from `@fontsource/*` packages (added as devDependencies). The script follows the shape of `scripts/copy-mediapipe-wasm.mjs`. The copied files are committed, so a normal build does not need the script.
- Each family's OFL licence text is added next to the font, as `PirataOne-OFL.txt` already is.
- Families and weights: Cormorant Garamond (400, 500, 600, italic 400 and 500), Inter (400, 500, 600), Cinzel (500, 600), EB Garamond (400, 500, italic 400 and 500), Special Elite (400), IM Fell English SC (400), Petit Formal Script (400), Pinyon Script (400), Cedarville Cursive (400), Reenie Beanie (400), Caveat (500). Prince Valiant and Pirata One keep their existing rules, which move from `antimeridian.css` into `fonts.css`.
- `Grenze Gotisch` appears only as the second fallback after Prince Valiant. It is dropped from the stack, leaving `"Prince Valiant", serif`.
- IBM Plex Mono is named in `design.md` but not used by any current style, so it is not bundled.
- Removed: the Google `<link>` and `preconnect` lines in `index.html`, and the `@import url("https://fonts.googleapis.com/...")` at the top of `antimeridian.css`.

### MediaPipe and camera (Requirement 13)

`useHandTracker.begin()` is only called from the "Begin" button (and `autoBegin` after the player chooses "Use my camera after all"), so loading starts after Begin (13.1). Changes:

- New `withTimeout<T>(promise: Promise<T>, ms: number): Promise<T>` in `camera/withTimeout.ts`. It rejects with a `TimeoutError` after `ms` and clears its timer on settle.
- The model-loading block (video play, dynamic import, `FilesetResolver`, hand landmarker with GPU then CPU) is wrapped as one async function and run through `withTimeout(load(), 10_000)`. The 10 second limit starts after the permission prompt is answered, so a slow human decision does not count. On rejection the existing `fail('load-failed')` path runs. `MirrorCamera` already calls `onUnavailable`, which switches the page to click mode (13.3).
- The pose landmarker stays optional and inside the same limit. A timeout there falls back to `FALLBACK_ZONES`, as now.
- `release()` already stops every track and closes both landmarkers. A test asserts that unmounting `MirrorCamera` calls `stop()` on each track (13.4).
- `fail()` and `stop()` already bump the session counter so a late-resolving load is discarded.

### Safe CSS fallbacks and viewport units (Requirement 14.5 to 14.7)

- Rule: for every declaration whose value contains `color-mix(` or `oklch(`, the same rule block must contain an earlier declaration of the same property with a plain `#hex`, `rgb()` or `rgba()` value.
- Custom properties are the exception, because a fallback declaration cannot protect `var()` consumers. The 35 oklch tokens in `antimeridian.css` are given a hex value in the base `:root` block, and the oklch value is applied again inside `@supports (color: oklch(0 0 0)) { :root { ... } }`.
- `color-mix(in oklab, var(--am-ink) 70%, transparent)` fallbacks are `rgba()` values computed from the token's hex and the stated percentage. A small script prints the conversions for review. Values that are part of gradients or multi-layer shadows get a fallback on the whole property.
- `100dvh` gets a preceding `100vh` in the same rule. The same applies to `svh` and `60dvh`. For example `Hero.css` and `PageShell.css` get a `vh` declaration first.
- Inline SVG attributes that use `color-mix(...)` (`LuciaNotes.tsx`, `Paperclip.tsx`) move to `fill`/`stroke` with a hex value plus a CSS class for the modern value, because an SVG presentation attribute cannot carry a fallback.
- An audit test (`cssFallbacks.test.ts`) parses every `*.css` under `src/` with a small declaration scanner and fails on any violation.

### Audio (Requirement 15)

- `SoundProvider` moves from `ArchiveLayout` to `App`, wrapping `Routes`. `useSound()` therefore works on every route, and `ArchiveLayout` drops its own provider.
- The provider gains a `unlocked` flag. A one-time `pointerdown`/`keydown` listener (capture, `once`) sets it. `useSound()` returns `{ enabled, toggle, canPlay }` where `canPlay = enabled && unlocked`. `MembershipPage` switches from `soundOn` to `canPlay`. Nothing may call `new Audio` or create an `AudioContext` while `canPlay` is false (15.1).
- `features/archive/audio/playClip.ts` is a helper for file sounds. It wraps `new Audio(src)` and `play()` in `try/catch`, ignores the returned promise's rejection and the `error` event, and does nothing else. A missing file produces no message (15.3). `thud.ts` already guards its constructor lookup.
- `SoundToggleLight` is a small button in the Navbar (always visible, because the Navbar is sticky). It uses the same context and the same labels as the archive `SoundToggle`. The archive keeps its existing toggle in `PageShell`. `RevealPage` renders the light toggle in its corner so the toggle is present on every screen (15.2).

### Judge mode (Requirement 16)

```ts
// features/judge/JudgeProvider.tsx
export interface JudgeValue {
  judge: boolean
  showShards: boolean
  setShowShards: (v: boolean) => void
}
export function useJudge(): JudgeValue
```

- On mount and on every location change the provider checks `new URLSearchParams(search).get('demo') === '1'`. If true it writes `safeSession.set('meridian.demo', '1')`. `judge` is the stored flag (16.1).
- When `judge` is true it renders `JudgeBar`: a small fixed panel with a checkbox "Demo: show shard locations" and a link "Skip to The Way Out" (`Link to="/antimeridian/way-out"`, 16.2 to 16.4).
- `showShards` sets `data-show-shards="true"` on `document.documentElement`. A rule in `antimeridian.css` outlines `.am-shard-trigger` and `[data-shard-target]` in that state with a dashed gold outline. Shard triggers are real `<button>`s, so the outline needs no markup change.
- `ArchiveLayout` replaces its `isDemoSearch` state with `useJudge().judge`. `EscapeControl` does the same. Both keep their current behaviour, but the flag now survives navigation to routes without `?demo=1`, which the Skip link needs.
- Name handling (16.5): a `JUDGE_NAME = '[unrecorded]'` constant in `content/judge.ts`. `ArchiveLayout` passes it to `MemberProvider` as `seedName` when `judge` is true and no stored name exists. No judge-mode path calls `saveSignup`, `setBound` or `setProgress`. A test asserts that `sessionStorage` holds only `meridian.demo` after a judge-mode archive visit.
- README gets a "For judges" heading that documents `?demo=1`, the toggle and the skip link.

### Error boundary (Requirement 17)

`ArchiveErrorBoundary` is a class component (`getDerivedStateFromError`) in `components/ErrorBoundary/`. Its fallback renders "The archive is closed for now." and `<a href="/">` back to the Homepage. A full navigation is used on purpose, because a render error can leave router or provider state broken. `componentDidCatch` does nothing, so no report is sent (17.3). `App.tsx` wraps the lazy `ArchiveRoutes` in the boundary, outside the archive providers, so it also catches a failed lazy chunk. The fallback has its own small stylesheet that does not depend on `antimeridian.css`.

### Lore steering and hooks (Requirements 10, 11)

`.kiro/steering/lore.md` has front matter `inclusion: always`, like the other steering files. It is a summary, not a copy. It points at `docs/concept-bible.md`, `docs/lore-files.md`, `docs/escape-games.md`, `docs/exposed-and-clues.md` and `src/content/about.ts` and states which wins when they differ (newer documents). Sections: setting and dates, shepherds, Lightbearers, shards and hiding places, scripture rule, labelled-field rule, join-first rule, safety rules, privacy rules.

Six files in `.kiro/hooks/`, one hook each, `version: "v1"`. All use `"type": "agent"` actions whose prompt starts with "Report only. Do not edit any file." This keeps them report-only without any command that could write.

| File | Trigger | Matcher | Report |
|---|---|---|---|
| `lore-guard.json` | `PostFileSave` | `^src/content/.*` | Contradictions with `lore.md` |
| `scripture-guard.json` | `PostFileSave` | `^src/.*\.(ts|tsx)$` | KJV quotes that differ from the KJV text. Ignore Lucia notes and Lucia's game |
| `encoding-guard.json` | `PostFileSave` | `^src/.*` | Mojibake sequences such as `Â` and `â€` |
| `safety-guard.json` | `PostFileSave` | `\.css$|animation|glitch` | Glitch over 250 ms, interval under 6 s, more than 3 flashes per second, large bright full-screen flashes, animation with no `prefers-reduced-motion` fallback |
| `layout-guard.json` | `PostFileSave` | `^src/.*\.(ts|tsx)$` | Two labelled fields in one string, such as "Joined:" and "Leaves:" |
| `commit-reminder.json` | `Stop` | none | Summary of changes and a suggested commit message |

The scripture guard's Lucia exclusion names the content file and component paths for Lucia's notes and game, which the implementer reads from `src/components/archive/LuciaNotes`, `src/pages/archive/TrialLuciaPage.tsx` and the Lucia entries in `src/content/archive/trials.ts`.

## Data Models

```ts
// content/prayer.ts
export interface PrayerCardContent {
  id: string
  text: string
  by: string          // "Grace A.", "R.", "anonymous"
  year: number
  month?: string      // "September"
  answered?: boolean  // true for R. (1983) and anonymous (2009)
}
export const PRAYER_CARDS: readonly PrayerCardContent[]   // length 10

// content/events.ts
export interface EventContent {
  id: 'sunday' | 'choir' | 'youth' | 'vigil'
  title: string
  weekday: 0 | 1 | 2 | 3 | 4 | 5 | 6
  time: string         // "10:00 to 11:30", vigil: "00:00 to"
  line: string
  boundLine?: string   // vigil only
  image?: string       // undefined for the vigil
}

// content/faq.ts
export interface FaqItem { id: string; question: string; answer: string }

// content/contactGrid.ts
export interface ContactColumn {
  id: 'email' | 'call' | 'find' | 'giving' | 'sermons' | 'live'
  title: string
  line: string
  action?: 'giving' | 'sermons' | 'live'
}
export const GIVING_AMOUNTS: readonly string[]           // "$10" ... "Everything"
export const SERMONS: readonly { title: string; date: string }[]
```

Storage keys (all in sessionStorage through `safeSession`):

| Key | Value | Written by |
|---|---|---|
| `meridian.prayer` | JSON `{ text, firstName?, createdAt }` | `savePrayer` |
| `meridian.cookies` | `"accepted"` | `CookieBanner` |
| `meridian.demo` | `"1"` | `JudgeProvider` |

Existing keys (`meridian.fullName`, `meridian.answers`, `meridian.bound`, `meridian.progress.*`, `meridian.shards`, content-note key) are unchanged. The newsletter email and the visit form values are never stored. Nothing is sent anywhere.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Reflection merged several overlapping criteria. The live-window criteria (5.6, 5.7, 5.9) are one boundary property. The FAQ criteria (7.6, 7.7, 7.9) are one invariant. The next-weekday criteria (8.10, 8.11) are one invariant. The storage criteria (14.3, 14.4) are one property. The note-selection criteria (4.3, 4.4, 4.5) are one property.

### Property 1: Whitespace prayers are rejected

For any string made only of whitespace characters (including the empty string), `isPrayerTextValid` returns false, and `normalisePrayer` returns `undefined` for that text. For any string with at least one non-whitespace character, `isPrayerTextValid` returns true.

**Validates: Requirements 3.3**

### Property 2: Prayer storage round trip

For any valid prayer text and optional first name (including Unicode, newlines and quote characters), `savePrayer(normalisePrayer(input))` followed by `readPrayer()` returns a prayer equal to the normalised input.

**Validates: Requirements 3.6, 3.7, 3.10**

### Property 3: Malformed stored prayers are ignored

For any string `raw`, `parsePrayer(raw)` does not throw, and returns either `undefined` or a prayer whose `text` is non-empty after trimming. For any JSON value that is not an object with a string `text`, it returns `undefined`.

**Validates: Requirements 3.8**

### Property 4: Ledger note selection

For any stored `livesAlone` value (`"yes"`, `"no"`, `undefined` or any other string), `ledgerNoteKind` returns `'family'` if and only if the value is exactly `"no"`, and `'alone'` otherwise.

**Validates: Requirements 4.3, 4.4, 4.5**

### Property 5: Live window boundary

For any `Date`, `isLiveWindow(date)` is true if and only if the local hour is 0, 1 or 2. In particular 00:00:00 through 02:59:59 are true, and 03:00:00 through 23:59:59 are false.

**Validates: Requirements 5.6, 5.7, 5.9**

### Property 6: Email validation

For any string containing whitespace, no `@`, more than one `@`, an empty local part, or a domain without a dot, `isEmailLike` returns false. For any generated `local@label.tld` with no whitespace, it returns true.

**Validates: Requirements 5.4**

### Property 7: Newsletter email is never persisted

For any valid email submitted to the Newsletter_Card, after submit no value in `sessionStorage` or `localStorage` contains that email.

**Validates: Requirements 5.5**

### Property 8: FAQ has at most one open item

For any sequence of `toggle` actions over any item indices, after every action `faqReducer` state has `openIndex` equal to `null` or a single index. After toggling index `i` on a state where `i` is closed, `openIndex` is `i`. After toggling the open index, `openIndex` is `null`.

**Validates: Requirements 7.6, 7.7, 7.9**

### Property 9: Next weekday is the nearest matching date on or after the reference

For any reference date between 1990 and 2100 and any weekday 0 to 6, `nextWeekday(reference, weekday)` returns a date whose local calendar day is on or after the reference's local calendar day, whose `getDay()` equals `weekday`, and which is fewer than 7 calendar days after the reference. This holds across daylight-saving transitions.

**Validates: Requirements 8.10, 8.11**

### Property 10: Safe storage never throws and keeps values

For any key and value, with a storage whose every method throws, `set` does not throw and a following `get` returns the value just set. For any key never set, `get` returns the supplied fallback. With a working storage, `set` then `get` returns the value, and `remove` then `get` returns the fallback.

**Validates: Requirements 14.3, 14.4**

## Error Handling

| Situation | Handling |
|---|---|
| `sessionStorage` or `localStorage` throws or is missing (private browsing, blocked cookies) | `safeStorage` falls back to its memory map. Cookie acceptance and the prayer then last until reload. |
| `meridian.prayer` holds invalid JSON, the wrong shape, an empty text or a non-string | `parsePrayer` returns `undefined`. The wall shows the ten pre-existing cards. |
| Prayer text empty or whitespace | Inline `role="alert"` message, focus returns to the textarea, nothing saved. |
| Newsletter email invalid | Inline error under the field. Nothing cleared. |
| No answer stored for "Do you live alone?" | Ledger shows "Lives alone? Check." (4.5). |
| No stored prayer | `PrayerLedgerPanel` returns `null` (4.6). |
| Camera denied, missing or unsupported | Existing messages and `onUnavailable`, which switches to the click fallback. |
| MediaPipe import, wasm or model fails, or takes more than 10 s | `fail('load-failed')`, tracks released, click fallback. A late result is discarded through the session counter. |
| Pose model fails or times out | Hand tracking continues with `FALLBACK_ZONES`. |
| Audio file missing, blocked or fails to decode | `playClip` swallows the rejection. No message, no thrown error. |
| Render error or failed lazy chunk under `/antimeridian/*` | `ArchiveErrorBoundary` shows "The archive is closed for now." and a link home. No report is sent. |
| Direct load of `/prayer` or `/antimeridian/...` | `vercel.json` and `public/_redirects` rewrite to `/index.html`. |
| A web font file fails to load | `font-display: swap` keeps the fallback stack. |
| Browser lacks `color-mix`, `oklch` or `dvh` | Plain fallback declarations apply. |
| `prefers-reduced-motion` | Candle static. Modal and banner fades have duration 0. No smooth scroll. |
| Visit form, giving or newsletter submit | No network call exists to fail. Confirmation shows immediately. |

## Testing Strategy

### Why PBT applies to only part of this feature

Most of the batch is UI rendering, static copy, CSS and config. Those use example tests, file-scanning tests and a manual layout check. PBT is used only for the ten pure functions above. It is not used for rendering, hooks, the camera path or the CSS audit, where input variation adds nothing.

### Property-based tests

- Library: `fast-check` (already a devDependency). No custom generator framework.
- Each property is one test with `numRuns: 100` at minimum.
- Each test carries a tag comment: `Feature: homepage-hooks-robustness, Property <number>: <text>`.
- Placement: next to the module, for example `features/live/liveWindow.test.ts`.
- Generators: `fc.date({ min: new Date('1990-01-01'), max: new Date('2100-12-31') })` for Properties 5 and 9; `fc.string()` and `fc.fullUnicodeString()` for 2, 3 and 6; `fc.array(fc.nat(6))` for 8; `fc.oneof(fc.constant('yes'), fc.constant('no'), fc.string(), fc.constant(undefined))` for 4. Property 10 stubs `window.sessionStorage` with `vi.stubGlobal` using an object whose methods throw.

### Example-based unit and component tests

Vitest with Testing Library and `user-event`, following the existing `*.test.tsx` files.

- Home Visits: copy, button, four labelled inputs, dialog opens and focus moves in, Escape returns focus, confirmation replaces the form, `fetch` spy not called (1.x).
- Prayer: ten cards, six verbatim strings, stamps on exactly two, every card has candle and tick, all years at most the current year, player card first, "We'll be praying for you, and we'll remember." shown, Answered_Stamp on the player card when `meridian.bound` is set (2.x, 3.x).
- Ledger: panel present with a stored prayer and absent without; each note; three `LabelledField` rows each in separate text nodes (4.x). The existing `labelledFields.test.tsx` pattern is reused.
- Newsletter and Watch Live: thank-you, no network, fake timers confirm one shared interval and a pill change at 03:00 (5.x).
- Cookie banner: one button named "Accept", accept hides and stores, pre-set value hides, no `inert` or `aria-modal`, absent from `/reveal` and `/antimeridian` renders (6.x).
- FAQ: seven questions in order, answers match the brief, `aria-expanded`, Enter and Space (7.x).
- Events: order, lines, images, no end time on the Vigil, bound line, no "Wednesday" text, no date in the past with a mocked system time (8.x).
- Footer: six columns, no `mailto:` or `tel:` links, Giving and Sermons modals, no `<audio>`, Escape returns focus for all three (9.x).
- Navbar: Prayer tab with `aria-current` on `/prayer`; anchor links resolve to `/#id` from `/prayer`.
- Camera: `getUserMedia` not called before Begin; a never-resolving load fails with `load-failed` at 10 s under fake timers; GPU rejection falls back to CPU; unmount stops every track; no `fetch` (13.x).
- Audio: no `Audio` or `AudioContext` constructed before the first click; toggle present in light, Reveal and archive layouts; missing file raises no error (15.x).
- Judge mode: toggle and Skip link only when the flag is set; skip navigates to the Way Out; name is `[unrecorded]`; only `meridian.demo` is written (16.x).
- Error boundary: a throwing child shows the text and the home link, and no `fetch` is made (17.x).

### File and config scanning tests

- `cssFallbacks.test.ts`: every `oklch(`, `color-mix(`, `dvh` and `svh` declaration has an earlier plain-value declaration of the same property in the same rule, and tokens are covered by the `@supports` pattern (14.5, 14.6).
- `fonts.test.ts`: no `googleapis` or `gstatic` in `index.html` or any CSS; every font family named in a stack has a `@font-face` and its file exists in `public/fonts/`; every `@font-face` has `font-display: swap` (12.x).
- `touchTargets.test.ts`: the CSS classes for new interactive controls declare `min-height` and `min-width` of at least 44px (9.16, 14.7). jsdom has no layout, so this checks declarations.
- `storageUsage.test.ts`: no file other than `safeStorage.ts` references `sessionStorage` or `localStorage` (14.3).
- `routing.test.ts`: `vercel.json` rewrites `/(.*)` to `/index.html` and `public/_redirects` exists (14.1, 14.2).
- `steering.test.ts` and `hooks.test.ts`: `lore.md` contains the required dates, names, shard ids and file references; each of the six hook files parses, has the expected trigger, and its action is `agent` with a prompt that begins "Report only" (10.x, 11.x).
- The existing `encoding.test.ts` continues to scan `src` for mojibake and covers new files (11.5, 18.6).
- `README.md` contains the heading "For judges" (16.6).

### Manual and tool checks

- Layouts at 375, 768 and 1440 px: no horizontal scroll or clipped content (14.8). jsdom cannot test this, so it is a manual pass, or a Playwright script if one is added later.
- Run `tsc -b`, `vitest --run`, `eslint .` and `vite build` at the end. The final report lists bundle sizes and every item from the brief that was not completed (18.x).
- No `any` in new code. ESLint with `typescript-eslint` strict rules already enforces this.
