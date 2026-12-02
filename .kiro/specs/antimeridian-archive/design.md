# Design Document

## Overview

Phase 3: The Antimeridian archive ports the dark side of the site, the secret archive behind The Meridian Fellowship, from the Lovable mock-up in `lovable-reference/` into our React 19 + TypeScript + Vite + react-router-dom v7 app. The mock-up is used only as a visual and content reference. Its TanStack Start router, Tailwind v4 utilities, shadcn/ui, `cn`/tailwind-merge, react-query, Lovable error reporting and bun config are not ported.

**Scope.** This spec is "Phase 3: The Antimeridian archive" in `product.md` and covers Acts 4 and 5 of the story: the archive, the escape and the ending. It builds the archive rooms, shards, escape trials and both endings in a standalone `/antimeridian` route group. It does not build the cross flip and reveal (product Phase 4) or the glitch system (product Phase 5). The Mirror Room does include its own optional webcam sign-of-the-cross check (see "Mirror Room: click fallback and webcam check"). The archive is therefore reachable and testable on its own before the reveal exists.

**What gets built.** 14 core routes plus 2 deferred trial routes (Bell and Watchers, optional tasks), 6 shared component groups, 5 pure rule modules, 1 dark stylesheet and a typed content layer:

| Area | Items |
|---|---|
| Routes | Home (shattered window), Archives, Writings, Rituals, Correspondence, Shepherds, Lightbearers, Exposed, Mirror Room, Membership, Way Out, Examination, Daylight, Kept; deferred (optional tasks 39 and 40): Bell, Watchers |
| Components | PageShell (+ PageHeading, Exhibit, Scene, Brand, SoundToggle, LeaveControl), Ornaments, Shards, Member, StainedWindow, ChurchGrounds, DossierModal, MirrorCamera |
| Rules | `shatteredWindow`, `mirrorRite`, `signOfCross` (camera pose rule), `wayOut` (Examination, Bell, Watchers), `member` |
| Styling | `src/styles/antimeridian.css` (tokens, utilities, keyframes, `.am-morning`) plus one plain CSS file per component and page |
| Content | `src/content/archive/*.ts` (every string, verse, quiz and lore record) |

**Key decisions.**

1. **Route prefix `/antimeridian`.** The reference uses `/` for its dark home; `/` is the light homepage in our app. Every reference path gets the prefix, resolved through one typed helper.
2. **Lazy mounting.** `src/App.tsx` gets one new sibling route `antimeridian/*` whose element is `React.lazy`. Light-side visitors never download archive code, CSS or fonts. This is the only change to an existing file.
3. **Scoped styling.** All dark CSS lives under `.am-root` or an `am-` class prefix, and all custom properties are `--am-*`. The light side defines `--font-label` (Cinzel) and `--color-accent`; the reference defines `--font-label` (IM Fell English SC) and `--accent`. A prefix prevents any collision. `src/index.css` is not touched.
4. **Pure rules, separate from content and UI.** Counter/door rule, mirror-rite order and the three trials are pure functions with property-based tests. Components only draw their results.
5. **Lightbearers derive from `aboutContent`.** The dark side builds its seven Lightbearers from `src/content/about.ts` (the six team members, plus Pastor Elias Wren, the Shepherd) and never edits that file. The light-side About keeps hiding `revealedRole`.
6. **Bell and Watchers are deferred.** Their pure rules (`bellAnswer`, `watchersProgress`) are built and tested, but their pages, routes and open doors are optional tasks. The Way Out hub shows those two doors sealed ("Not yet open.") until their pages exist, and the Examination alone or Door 4 alone reaches the Mirror Room, Daylight and Kept.
7. **Webcam sign of the cross is local and optional.** The Mirror Room keeps the four clickable lights as the always-working path and adds a MediaPipe hand-tracking check that feeds the same touch sequence. No video or landmark ever leaves the browser.
8. **Four owner fixes override the reference** (see "Owner-specified overrides" below).
7. **Safety fixes to the reference.** The reference `flood-flash` (a bone-coloured full-screen layer fading to 85% opacity) and its low-contrast small red text are replaced; a Sound_Toggle and a Leave_Control are added because `safety.md` requires them.

**Research summary.** The reference code was read in full (README, roadmap, AGENTS, styles, all 17 routes, all 6 antimeridian components, `lib/*`, tests, assets, fonts). The reference's own AGENTS.md rules are carried over: one PageShell for all pages, ornaments as inline SVG/CSS, tokens plus utilities for the look, `.morning` re-scoping the same tokens, shard data and the door rule in one tested source, canon in one lore file, mirror-rite order tested, handwriting as one font token per hand, and no invented characters, events or pages.

### Owner-specified overrides

| # | Topic | Reference behaviour | Decision in this spec |
|---|---|---|---|
| 1 | The Exposed wall | Pinned centre card with one italic line "Same eyes. Same ring."; five threads from the other pins to that card plus a sixth thread from 1984 to 2009; the `the-trial` shard (The Trial) sits on a knot on that sixth thread | Five red threads in date order: 1931 to 1958 to 1983 (Ruth) to the SAME MAN card to 1984 (Daniel Price) to 2009. The SAME MAN card (EB Garamond ~30px uppercase `#8B2A1F` "HE IS THE SAME MAN", Special Elite 13px "Five pastors. The same eyes. The same ring.", red hint "SOMETHING GLINTS WHERE THE THREADS MEET") has no shard. The `the-trial` shard stays in a knot on the 1984 to 2009 thread, with no highlight. |
| 2 | Title font | `--font-display: "UnifrakturMaguntia", "Grenze Gotisch", serif`, with UnifrakturMaguntia loaded from Google Fonts. A Prince Valiant `@font-face` exists but is not first in the stack | `--am-font-display: "Prince Valiant", "Grenze Gotisch", serif`. UnifrakturMaguntia is removed from the stack and from the font request, and a test fails if the string reappears. "The Hidden Archive" stays IM Fell English SC. |
| 3 | Lucia's notes | Three tilted cards in a 3-column grid, 22px, line-height 1.8, `px-7 pb-8 pt-12` | Single centred column, `max-width: 600px`, padding `56px 48px 44px` (`56px 28px 44px` at ≤600px), 20px (18px at ≤600px), line-height 2.1, letter-spacing 0.02em, 1.2em between paragraphs, 1.6em before the scripture line, ≥56px between notes. Wording, including the misquoted scripture, is copied verbatim. |
| 4 | Lightbearers | `LIGHTBEARERS` array in `lore.ts` with names and titles; empty frames | Titles come from `revealedRole` in `about.ts`; names, images and alts come from `aboutContent`. Elias sits alone on the top row, larger; his Lore file is deliberately almost empty ("Nobody has anything on him."). Portraits sit in the dark gilt frame. See Open question 1. |

## Architecture

### Route and provider structure

```mermaid
flowchart TD
    A[BrowserRouter in main.tsx] --> B[App.tsx Routes]
    B --> C[Route element Layout: light side, unchanged]
    B --> D["Route path 'antimeridian/*' (lazy)"]
    D --> E[ArchiveRoutes: nested Routes]
    E --> F[ArchiveLayout: providers, body class, scroll, title]
    F --> G[SoundProvider]
    G --> H[MemberProvider]
    H --> I[ShardsProvider]
    I --> J[Outlet: matched page]
    J --> K[Page wraps content in PageShell]
    K --> L[".am-root[.am-morning] header, main, footer, overlays"]
```

`ArchiveRoutes.tsx` is the lazy module. It imports `antimeridian.css` and the archive pages (each also `React.lazy`) so a visitor to `/antimeridian/rituals` downloads only the shell, rules and that page.

```tsx
// src/App.tsx (the only existing file that changes: one import and one Route)
const ArchiveRoutes = lazy(() => import('./features/archive/ArchiveRoutes'))
// ...
<Route path="antimeridian/*" element={<Suspense fallback={null}><ArchiveRoutes /></Suspense>} />
```

### Route map

| Path | Page component | File no. | Shards on page |
|---|---|---|---|
| `/antimeridian` | `ArchiveHomePage` | none | none (counter, door) |
| `/antimeridian/archives` | `ArchivesPage` | I | none |
| `/antimeridian/writings` | `WritingsPage` | II | none |
| `/antimeridian/rituals` | `RitualsPage` | III | none |
| `/antimeridian/correspondence` | `CorrespondencePage` | IV | `the-last-supper`, `the-kiss` |
| `/antimeridian/shepherds` | `ShepherdsPage` | V | `peters-cross` |
| `/antimeridian/lightbearers` | `LightbearersPage` | VI | `the-wolf`, `the-denial` (inside dossiers) |
| `/antimeridian/exposed` | `ExposedPage` | VII | `the-trial` (The Trial, in the thread knot) |
| `/antimeridian/mirror-room` | `MirrorRoomPage` | VIII | none |
| `/antimeridian/membership` | `MembershipPage` | IX | none |
| `/antimeridian/way-out` | `WayOutPage` | none | none |
| `/antimeridian/examination` | `ExaminationPage` | Door 1 | none |
| `/antimeridian/the-bell` | `BellPage` (deferred, optional task 39) | Door 2 | none |
| `/antimeridian/the-watchers` | `WatchersPage` (deferred, optional task 40) | Door 3 | none |
| `/antimeridian/daylight` | `DaylightPage` | none | none |
| `/antimeridian/kept` | `KeptPage` | none | none |
| `/antimeridian/*` | `ArchiveNotFoundPage` | none | none |

### Game flow

```mermaid
stateDiagram-v2
    [*] --> Home
    Home --> Rooms: browse Files I to VII
    Rooms --> Home: shards recovered (0 to 6)
    Home --> WayOut: window whole, door opens
    WayOut --> Examination: Door 1
    WayOut --> Bell: Door 2
    WayOut --> Watchers: Door 3
    WayOut --> Rituals: Door 4 (the secret way, a trap)
    Rituals --> Kept: Perform the rite
    Examination --> MirrorRoom: 3 correct answers
    Bell --> MirrorRoom: 3 rounds
    Watchers --> MirrorRoom: progress 100
    MirrorRoom --> Daylight: true sign
    MirrorRoom --> Kept: Rite of Departure
    MirrorRoom --> MirrorRoom: any other sign
    Daylight --> [*]: To morning (church homepage)
    Kept --> Home: Return to your seat
```

### CSS architecture

- `src/styles/antimeridian.css`: tokens (`--am-*` on `.am-root`), `@font-face`, the Google Fonts request, every reference `@utility` rewritten as an `am-` class, keyframes, and `.am-root.am-morning`. Imported once, by `ArchiveRoutes.tsx`.
- One plain CSS file per component or page (`PageShell.css`, `ExposedPage.css`, …), following the existing `About/About.css` convention. Selectors use BEM-like names with an `am-` prefix.
- No Tailwind. The reference's Tailwind class lists are translated to named CSS rules, not copied.
- `body.am-body` sets the page background while the archive is mounted so overscroll never shows the light ivory.
- The global resets in `src/index.css` (`* { margin:0; padding:0 }`, `h1..h4 { font-family: var(--font-heading) }`, `a { color: inherit }`, `img, svg { display:block }`) still apply inside the archive. Archive rules set their own font-family, colour and spacing, so they win by specificity (`.am-root h1`).
- Colours use `oklch()` and `color-mix()` as the reference does. Both are baseline-2023 features. Hex equivalents are noted beside each token for review.
- Light-side `:focus-visible` gold outline stays global. `.am-root :focus-visible` overrides it with gold-bright.

### Fonts

```css
/* src/styles/antimeridian.css, first rule (remote @import must come first) */
@import url("https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@400;600;800&family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Special+Elite&family=IM+Fell+English+SC&family=Inter:wght@400;500;600&family=Cormorant+Garamond:wght@500;600&family=Petit+Formal+Script&family=Pinyon+Script&family=Cedarville+Cursive&family=Reenie+Beanie&family=Caveat:wght@500&display=swap");

@font-face {
  font-family: "Prince Valiant";
  src: url("/fonts/PrinceValiant.ttf") format("truetype");
  font-display: swap;
}

.am-root {
  --am-font-display: "Prince Valiant", "Grenze Gotisch", serif;
  --am-font-serif: "EB Garamond", Georgia, serif;
  --am-font-type: "Special Elite", "Courier New", monospace;
  --am-font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --am-font-label: "IM Fell English SC", "EB Garamond", serif;
  --am-font-daylight: "Cormorant Garamond", "EB Garamond", serif;
  --am-font-copper: "Petit Formal Script", "Snell Roundhand", cursive; /* Lucia */
  --am-font-script: "Pinyon Script", "Snell Roundhand", cursive;       /* signatures */
  --am-font-ruth: "Cedarville Cursive", "Bradley Hand", cursive;
  --am-font-biro: "Reenie Beanie", "Bradley Hand", cursive;            /* Martha */
  --am-font-hand: "Caveat", "Bradley Hand", cursive;                   /* investigator */
}
```

The font file is copied byte-for-byte from `lovable-reference/public/fonts/PrinceValiant.ttf` (99,632 bytes) to `public/fonts/PrinceValiant.ttf`. No file in the archive may contain the string `UnifrakturMaguntia`.

### Tokens (dark and morning)

| Token | Dark value | Hex note |
|---|---|---|
| `--am-background` | `oklch(0.135 0.008 359.9)` | #0B0708 |
| `--am-foreground` | `oklch(0.909 0.023 84.6)` | #E8E0D0 bone |
| `--am-primary` | `oklch(0.423 0.15 26.6)` | #8E1B1B deep red |
| `--am-blood` | `oklch(0.554 0.217 27)` | #D4161E bright red; borders, glows, large display only |
| `--am-blood-text` | `oklch(0.68 0.18 25)` (6.41:1 on #0B0708) | small red text. New token, see Open question 8 |
| `--am-gold` | `oklch(0.477 0.067 85.4)` | #6E5A2E tarnished; borders only |
| `--am-gold-bright` | `oklch(0.72 0.09 87.9)` | readable gold for text |
| `--am-muted-foreground` | `oklch(0.74 0.03 82)` | secondary text |
| `--am-paper`, `--am-paper-stain`, `--am-ink`, `--am-candle`, `--am-abyss`, `--am-stone`, `--am-ink-blue`, `--am-biro` | as reference | |
| `--am-glass-ruby/amber/emerald/sapphire/violet/rose` | as reference | restored window only |
| `--am-shadow-deep` | `0 24px 50px -20px oklch(0 0 0 / 0.85)` | |

`.am-root.am-morning` overrides only these (reference values): `background oklch(0.973 0.009 85)`, `foreground oklch(0.235 0.014 55)`, `card oklch(0.99 0.004 91.5)`, `muted oklch(0.94 0.01 91.5)`, `muted-foreground oklch(0.43 0.02 65)`, `border oklch(0.84 0.025 80)`, `gold oklch(0.72 0.09 87.9)`, `gold-bright oklch(0.62 0.08 85)`, `candle oklch(0.93 0.07 92)`, and `color-scheme: light`.

### Reference-to-target file mapping

| Reference file | Target file(s) in our architecture | Notes |
|---|---|---|
| `src/styles.css` (tokens, `@utility`, keyframes, `.morning`) | `src/styles/antimeridian.css` | Rewritten as plain CSS, `am-` prefix, `--am-` tokens. `.morning` becomes `.am-root.am-morning`. UnifrakturMaguntia dropped. `flood-flash` softened. |
| `public/fonts/PrinceValiant.ttf` | `public/fonts/PrinceValiant.ttf` | Byte copy |
| `public/favicon.svg`, `robots.txt` | not ported | We keep our own favicon |
| `src/router.tsx`, `routeTree.gen.ts`, `server.ts`, `start.ts` | `src/App.tsx` (one lazy route), `src/features/archive/ArchiveRoutes.tsx` | TanStack router and SSR dropped |
| `src/routes/__root.tsx` | `src/features/archive/ArchiveLayout.tsx` (providers, body class, scroll, title), `src/pages/archive/ArchiveNotFoundPage.tsx` | `ErrorComponent`, `reportLovableError`, QueryClient dropped. Font `<link>` becomes the CSS `@import`. |
| `src/routes/README.md` | not ported | TanStack convention note |
| `src/routes/index.tsx` | `src/pages/archive/ArchiveHomePage.tsx` + `.css` | Door and flood re-styled in CSS; flood softened |
| `src/routes/archives.tsx` | `src/pages/archive/ArchivesPage.tsx` + `.css`; copy to `src/content/archive/archives.ts` | |
| `src/routes/writings.tsx` | `src/pages/archive/WritingsPage.tsx` + `.css`; `src/content/archive/writings.ts` | |
| `src/routes/rituals.tsx` | `src/pages/archive/RitualsPage.tsx` + `.css`; `src/content/archive/rituals.ts` | Instrument images become optional paths (null = Placeholder) |
| `src/routes/correspondence.tsx` | `src/pages/archive/CorrespondencePage.tsx` + `.css`; `src/content/archive/correspondence.ts` | Lucia notes restyled (Requirement 16); Ruth 1:16-17 added |
| `src/routes/shepherds.tsx` | `src/pages/archive/ShepherdsPage.tsx` + `.css`; `src/content/archive/shepherds.ts` | |
| `src/routes/lightbearers.tsx` | `src/pages/archive/LightbearersPage.tsx` + `.css`; `src/components/archive/DossierModal/`; `src/content/archive/lightbearers.ts` | shadcn Dialog replaced by DossierModal; data from `aboutContent` |
| `src/routes/exposed.tsx` | `src/pages/archive/ExposedPage.tsx` + `.css`; `src/content/archive/exposed.ts` | SAME_MAN_Card and red-thread chain added, `the-trial` stays on the thread knot (Requirements 17, 18) |
| `src/routes/mirror-room.tsx` | `src/pages/archive/MirrorRoomPage.tsx` + `.css`; `src/content/archive/mirror.ts`; `src/components/archive/MirrorCamera/`; `src/features/archive/camera/useHandTracker.ts`; `src/features/archive/rules/signOfCross.ts` | Click lights from the reference; the webcam check is new (Requirement 37) |
| `src/routes/membership.tsx` | `src/pages/archive/MembershipPage.tsx` + `.css`; `src/content/archive/membership.ts` | Adds helper text |
| `src/routes/kept.tsx` | `src/pages/archive/KeptPage.tsx` + `.css`; `src/content/archive/kept.ts` | |
| `src/routes/way-out.tsx` | `src/pages/archive/WayOutPage.tsx` + `.css`; `src/content/archive/wayOut.ts` | |
| `src/routes/examination.tsx` | `src/pages/archive/ExaminationPage.tsx` + `.css` | Questions in `content/archive/wayOut.ts` |
| `src/routes/the-bell.tsx` | `src/pages/archive/BellPage.tsx` + `.css`; `src/features/archive/audio/bell.ts` | Deferred (optional). Audio gated by Sound_Toggle and user gesture |
| `src/routes/the-watchers.tsx` | `src/pages/archive/WatchersPage.tsx` + `.css` | Deferred (optional) |
| `src/routes/daylight.tsx` | `src/pages/archive/DaylightPage.tsx` + `.css`; `src/content/archive/daylight.ts` | |
| `src/components/antimeridian/PageShell.tsx` | `src/components/archive/PageShell/{PageShell,Brand,Scene,PageHeading,Exhibit,SoundToggle,LeaveControl}.tsx` + `PageShell.css`; `src/features/archive/usePageMeta.ts` | `pageHead()` becomes `usePageMeta(title, description)` |
| `src/components/antimeridian/Ornaments.tsx` | `src/components/archive/Ornaments/{Sigil,InvertedCross,WaxSeal,EmptyFrame,PaperFrame,Paperclip,Rules,Scripture}.tsx` + `Ornaments.css`, `index.ts` | |
| `src/components/antimeridian/Shards.tsx` | `src/components/archive/Shards/{ShardsContext,ShardTrigger,ShardCounter}.tsx` + `Shards.css` | `isPanel` moves to the rule module |
| `src/components/antimeridian/Member.tsx` | `src/components/archive/Member/{MemberContext,JoinedLine}.tsx`; `src/features/archive/rules/member.ts` | `formatJoinedAt`, `DEFAULT_FULL_NAME` are pure, so they move to rules |
| `src/components/antimeridian/StainedWindow.tsx` | `src/components/archive/StainedWindow/{StainedWindow.tsx,geometry.ts}` + `.css` | Geometry builders are pure and unit-testable |
| `src/components/antimeridian/ChurchGrounds.tsx` | `src/components/archive/ChurchGrounds/ChurchGrounds.tsx` + `.css`; `src/content/archive/grounds.ts` | |
| `src/components/ui/*` (shadcn) | not ported | Only `dialog` was used (Lightbearers) |
| `src/hooks/use-mobile.tsx` | not ported | Unused by routes |
| `src/lib/lore.ts` | `src/content/archive/lore.ts` (FILES, SHEPHERDS, DOSSIER_HEADINGS, VISITOR, CHURCH_HOME); `src/content/archive/lightbearers.ts` | LIGHTBEARERS derived from `aboutContent` |
| `src/lib/shattered-window.ts` | `src/features/archive/rules/shatteredWindow.ts`; `src/content/archive/panels.ts` | Panel names and rooms are copy, so they live in content |
| `src/lib/mirror-rite.ts` | `src/features/archive/rules/mirrorRite.ts` | |
| `src/lib/way-out.ts` | `src/features/archive/rules/wayOut.ts`; `src/content/archive/wayOut.ts` (EXAMINATION data) | |
| `src/lib/utils.ts` (`cn`) | `src/features/archive/cx.ts` (tiny class joiner) | tailwind-merge not needed |
| `src/lib/error-capture.ts`, `error-page.ts`, `lovable-error-reporting.ts` | not ported | Lovable-specific |
| `src/assets/objects/*.jpg` (4), `src/assets/scenes/*.jpg` (8) | not copied. Content files carry `image: string \| null` slots, all `null` | Open question 2 |
| `src/test/shattered-window.test.ts` | `src/features/archive/rules/shatteredWindow.test.ts` (+ property test) | |
| `src/test/mirror-rite.test.ts` | `src/features/archive/rules/mirrorRite.test.ts` (+ property test) | |
| `src/test/way-out.test.ts` | `src/features/archive/rules/wayOut.test.ts` (+ property tests) | |
| `src/test/member.test.ts` | `src/features/archive/rules/member.test.ts` | |
| `src/test/app-routing.test.tsx` | `src/features/archive/ArchiveRoutes.test.tsx` | `MemoryRouter` replaces `matchRoutes` |
| `src/test/setup.ts` | `src/test-setup.ts` (append `scrollTo` and `matchMedia` stubs; the file currently only imports jest-dom) | Open question 10 |
| `README.md`, `roadmap.md`, `AGENTS.md`, `.lovable/`, `.prettierrc`, `bun.lock`, `components.json`, `eslint.config.js`, `package.json` | not ported | Roadmap "To morning → real homepage" is satisfied: `CHURCH_HOME = '/'` |

## Components and Interfaces

All components are function components with typed props, no `any`. The project uses `verbatimModuleSyntax` and `erasableSyntaxOnly`, so type imports use `import type` and no `enum` or constructor parameter properties appear.

### Routing and layout

```ts
// src/features/archive/routes.ts
export const ARCHIVE_BASE = '/antimeridian' as const
export type ArchiveRouteKey =
  | 'home' | 'archives' | 'writings' | 'rituals' | 'correspondence' | 'shepherds'
  | 'lightbearers' | 'exposed' | 'mirror-room' | 'membership' | 'way-out'
  | 'examination' | 'the-bell' | 'the-watchers' | 'daylight' | 'kept'
export function archivePath(key: ArchiveRouteKey, hash?: string): string
// archivePath('home') === '/antimeridian'; archivePath('rituals', 'rite-of-departure') === '/antimeridian/rituals#rite-of-departure'
```

`ArchiveLayout` adds `am-body` to `document.body` in an effect, scrolls to top or to `location.hash` on `location` change, and renders `<Outlet />` inside `SoundProvider > MemberProvider > ShardsProvider`.

`usePageMeta(title: string, description: string): void` sets `document.title` to `${title} — The Antimeridian` and the `meta[name=description]` content, and restores both on cleanup.

### PageShell

```ts
interface PageShellProps {
  children: ReactNode
  scene?: string | null      // image path; null/undefined renders the CSS gradient Placeholder
  morning?: boolean          // Daylight: Archive_Root gets am-morning; chrome omitted except Sound_Toggle and Leave_Control
}
```

Structure: `<div class="am-root [am-morning]">` → skip link → header (Brand, Main nav with `aria-current`, DiamondRule) → `<main id="archive-main">` → footer, candle-glow, smoke, 22 dust motes (deterministic positions from the reference formula), `ShardCounter`, `SoundToggle`, `LeaveControl`. `PageHeading({ eyebrow, title, children, className })` renders the one `h1`. `Exhibit({ label, title, children, className })` renders an `article` with an `h3`.

Chrome content (nav list, footer lines, disclaimer, brand strings) is in `src/content/archive/shell.ts`.

### Ornaments

`Sigil({ className, inverted = true })`, `InvertedCross`, `WaxSeal({ className, style, children })`, `EmptyFrame({ className, ratio, label, image?, imageAlt?, children })`, `PaperFrame({ className, label })`, `Paperclip`, `GoldRule`, `DiamondRule`, `SigilDivider`, `Scripture({ verse, children, className })`. `ratio` is a CSS `aspect-ratio` string (for example `"3 / 4"`), replacing the Tailwind class. `Scripture` takes a `ScriptureVerse` object from the content layer: `<Scripture verse={VERSES.luke8_17} />`.

### Shards

```ts
// ShardsContext.tsx
interface ShardsValue {
  found: ReadonlySet<PanelId>
  recover: (id: PanelId) => void
  reset: () => void
}
export function ShardsProvider({ children }: { children: ReactNode }): ReactElement
export function useShards(): ShardsValue

// ShardTrigger.tsx
interface ShardTriggerProps { id: PanelId; label: string; className?: string; children?: ReactNode }
// ShardCounter.tsx: <p aria-live="polite" class="am-shard-counter">{windowProgress(found).label}</p>
```

`recover` is idempotent (it adds to a `Set`). `useShards` throws outside the provider, as in the reference.

### Member

```ts
// rules/member.ts (pure)
export const DEFAULT_FULL_NAME = 'Sarah Collins'
export function formatJoinedAt(date: Date): string        // '1 December 2026, 00:51'
export function normalizeName(raw: string): string | null // trimmed non-empty, else null

// components/archive/Member/MemberContext.tsx
interface MemberValue { fullName: string; joinedAt: Date | null; issueCard: (name: string) => void }
export function MemberProvider({ children, seedName }: { children: ReactNode; seedName?: string })
export function useMember(): MemberValue
export function JoinedLine({ className }: { className?: string }): ReactElement
```

`ArchiveLayout` passes `seedName` read from the signup state when it exists. The signup phase is not finished, so the layout calls a small `readPlayerName()` in `src/features/archive/playerName.ts` that reads `sessionStorage` key `meridian.playerName` and returns `undefined` when absent (Open question 4).

### StainedWindow

```ts
interface StainedWindowProps { found: ReadonlySet<PanelId>; restored: boolean; className?: string }
```

`geometry.ts` exports pure builders (`buildGeometry(panels)`, `quarries(geo)`, `remnants(geo)`, `SPLINTERS`, `DUST`, `CANDLES`) from the reference. The component draws SVG only. All colour values are `var(--am-glass-*)` tokens. Reduced-motion: `@media (prefers-reduced-motion: reduce)` sets `transition: none` on the panel groups and stops `.am-shard` and `.am-dust` animations.

### ChurchGrounds

`ChurchGrounds()` takes no props. Its strings (title, caption, labels, aria-label, paragraph) come from `grounds.ts`.

### DossierModal

```ts
interface DossierModalProps {
  open: boolean
  title: string            // member name, used as accessible name
  subtitle: string         // role
  onClose: () => void
  children: ReactNode
  closeLabel: string
}
```

Follows the existing `Lightbox` pattern: `createPortal` to `document.body`, a host `div.am-root.am-modal-host` so the `--am-*` tokens apply, `role="dialog" aria-modal="true" aria-labelledby`, focus moves to the close button on open, Tab is trapped between the dialog's focusable elements, Escape and the close button call `onClose`, `document.body.style.overflow` is locked and restored, focus returns to the opener. Framer Motion `AnimatePresence` fades it in; with `useReducedMotion()` true the fade is skipped.

### Reduced motion

One hook, `useReducedMotion` re-exported from `framer-motion`, drives JS timers and Framer Motion variants. CSS animations are covered by `@media (prefers-reduced-motion: reduce)` in `antimeridian.css`. Framer Motion is used for: the dossier modal, the Home door leaves and light flood, the Daylight dark-to-ivory cover and white fade, and block reveals. Ambient decoration (candle glow, smoke, fog, dust, shard pulse) stays CSS.

### Audio

```ts
// features/archive/audio/SoundContext.tsx
interface SoundValue { enabled: boolean; toggle: () => void }
// features/archive/audio/bell.ts
export function ringBell(echoes: number): void   // creates AudioContext inside the click handler; no-op when unsupported
```

`SoundProvider` starts `enabled: true`. `ringBell` is called only from a click handler and only when `enabled`. No sound plays on load. `features/audio/AudioController` is listed in `tech.md` but does not exist yet. When it lands, `SoundProvider` is replaced by it (Open question 6).

### Pages

Every page: `usePageMeta`, one `PageShell`, one `PageHeading` (the `h1`), copy imported from `src/content/archive/*`. Page-specific behaviour:

- **ArchiveHomePage**: reads `found`, `reset` from `useShards()`, `windowProgress(found)`. Seven arched doorways from `FILES.slice(0, 7)`. Door markup has two leaves; when `restored`, CSS class `is-open` rotates the leaves (`rotateY(±66deg)`, 2200ms, delayed 2600ms) and fades `.am-door-light`. The flood is `.am-light-flood` at `opacity: 0 → 0.25` over 2500ms; no `flood-flash` layer. Reduced motion: final state instantly.
- **ArchivesPage**: eight folder cards (`FILES.slice(1)`), four object Exhibits, ledger Exhibit with the live last row, `ChurchGrounds`, `Scripture`.
- **CorrespondencePage**: sections 1 to 5 plus minutes and left-on-the-table, `PressedHerb` and `PaperLabel` as page-local components, `NotebookEntry` renders `ShardTrigger` (`the-last-supper`) for the `supper` entry, the Wren seal is a `ShardTrigger` (`the-kiss`). `LuciaNotes` is a separate component.
- **LightbearersPage**: Elias alone on the top row, centred and larger; the six team members in a 3-column grid below; each `Bearer` has `EmptyFrame` with the portrait, a brass plaque, a "Lore" button opening `DossierModal`.
- **ExposedPage**: five clippings, the SAME MAN card, five date-order threads and the Thread_Knot holding the `the-trial` shard; see "The Exposed wall, the red threads and the Trial knot".
- **MirrorRoomPage**: `touches` state, `riteOutcome(touches)`, `useEffect` navigates on `daylight` and `kept`. The click lights and the `MirrorCamera` both append to the same `touches` state.
- **ExaminationPage** (and, only WHERE built, **BellPage** / **WatchersPage**): `useState` plus the Trial_Rules; navigate to Mirror Room on completion.
- **WayOutPage**: renders the four `DOORS`. A door with `open: true` is a link; a door with `open: false` is a sealed, non-focusable block with the text "Not yet open." and `aria-disabled="true"`. Door 1 and Door 4 are always `open: true`; Door 2 and Door 3 start `open: false` and the optional Bell and Watchers tasks flip them to `true` when they register their routes. Decision: sealed rather than hidden, so the four-door story stays intact. The Examination door alone, or Door 4 (rite of departure, ends at Kept) alone, reaches an ending, so the hub never depends on the deferred pages.
- **DaylightPage**: `PageShell morning`, `Reveal` blocks with `IntersectionObserver`, "To morning" button.
- **MembershipPage / KeptPage / WritingsPage**: read `useMember()`.

### Mirror Room: click fallback and webcam check

The Mirror Room has two ways to produce the same four-touch sequence. Both append `Touch` values to one `touches` state in `MirrorRoomPage`, and one `riteOutcome(touches)` call decides the ending. The click fallback is built first and never depends on the camera.

```mermaid
flowchart LR
    L[Four clickable lights] --> T[touches state]
    C[MirrorCamera: Begin] --> H[useHandTracker]
    H -->|hand position per frame| P[signOfCross: stepSign]
    P -->|Touch| T
    T --> R[riteOutcome]
    R -->|daylight| D[Daylight]
    R -->|kept| K[Kept]
    R -->|nothing / unfinished| M[stay]
```

**Loading MediaPipe. Decision: npm `@mediapipe/tasks-vision`, with the WebAssembly files and the model self-hosted under `public/mediapipe/`.**

- `@mediapipe/tasks-vision` is a normal dependency and is loaded with a dynamic `import()` inside `useHandTracker`, only after the player activates "Begin". Vite puts it in its own chunk, so the archive bundle, the light side and visitors who never press "Begin" download none of it.
- `FilesetResolver.forVisionTasks('/mediapipe/wasm')` reads the `vision_wasm_*` files from `public/mediapipe/wasm/`. A small script `scripts/copy-mediapipe-wasm.mjs` copies them from `node_modules/@mediapipe/tasks-vision/wasm/` on `postinstall` and before `build`, and `public/mediapipe/wasm/` is git-ignored. This keeps the wasm version identical to the npm package version.
- The Hand Landmarker model `hand_landmarker.task` is committed at `public/mediapipe/hand_landmarker.task` (downloaded once by the developer, never at runtime) and passed as `modelAssetPath: '/mediapipe/hand_landmarker.task'`.
- Result: no runtime request goes to a CDN or to `storage.googleapis.com`, which keeps the privacy rule "no third-party requests" intact for the camera path.
- Trade-off: the repo and deploy gain a few megabytes of static files (the model is on the order of several MB, the wasm a few more), served only after "Begin". The alternative, loading wasm and model from Google's CDN, saves that weight but adds a runtime third-party fetch, so it was rejected. If the repo size becomes a problem, the model can move to a Vercel/Netlify asset path without code changes, because only the two path constants in `src/content/archive/mirror.ts` change.
- This app sets no Content-Security-Policy, so the wasm loads without extra headers. If a CSP is added later it needs `wasm-unsafe-eval`.

**Pose-detection approach. Decision: hand landmarks plus guide zones, not full body pose.**

- MediaPipe Hand Landmarker (`numHands: 1`, `runningMode: 'VIDEO'`, `delegate: 'GPU'` with a retry on `'CPU'`) gives 21 landmarks per hand per frame. It does not locate the forehead or shoulders, so the page overlays four on-screen guide zones that match the four mirror lights, and the player lines up their head and shoulders with the guide (a short instruction line says so).
- The hand position for a frame is the mean of landmarks 0, 5, 9 and 17 (wrist and three knuckles), which is steadier than a fingertip. x is mirrored (`x = 1 - rawX`) because the preview is mirrored, so the player's left shoulder is on the left of the view and the zones agree with the click lights.
- `signOfCross.ts` (pure) holds the four zones, the dwell rule and the ordering rule. The zones are ellipses centred on the `LIGHTS` positions (forehead 50% / 20%, left 27% / 40%, right 73% / 40%, chest 50% / 76%) with `rx = 0.12` and `ry = 0.16` of the view, which do not overlap. A unit test asserts the zone centres equal the `LIGHTS` positions so the two cannot drift apart.
- A Touch counts when the hand stays inside one zone for `DWELL_MS = 400` ms. Re-counting the same zone straight after itself is ignored. Positions outside all zones, and frames with no hand, reset the dwell. If no touch is counted for `IDLE_RESET_MS = 10000` ms, the sequence clears.
- Accepted orderings: forehead, chest, left, right (the sequence of `TRUE_SIGN`) and forehead, chest, right, left (the other tradition). `cameraTouches(touches)` rewrites the second into `TRUE_SIGN`, so `riteOutcome` returns `"daylight"` for both. Every other four-touch sequence passes through unchanged, so the Rite of Departure (chest, forehead, right, left) still returns `"kept"` and anything else returns `"nothing"`. The click path does not call `cameraTouches`, so clicking right then left stays "nothing", exactly as Requirement 21 says.
- Trade-off: a hand-only approach is lighter (one small model) and matches the owner request for MediaPipe hand tracking, but it relies on the player lining up with the guide. A Pose or Face Landmarker would find the real forehead and shoulders, at the cost of a second model; that is the upgrade path and needs no change to `signOfCross.ts` except the zone source.

```ts
// rules/signOfCross.ts (pure: no React, no DOM, no MediaPipe)
import type { Touch } from './mirrorRite'
export interface HandSample { x: number; y: number }            // mirrored, normalised 0..1
export interface Zone { cx: number; cy: number; rx: number; ry: number }
export const ZONES: Readonly<Record<Touch, Zone>>
export const DWELL_MS = 400
export const IDLE_RESET_MS = 10000
export interface SignState { zone: Touch | null; enteredAt: number; lastCounted: Touch | null; lastCountAt: number; touches: readonly Touch[] }
export const INITIAL_SIGN: SignState
export function zoneAt(p: HandSample): Touch | null
export function stepSign(state: SignState, sample: HandSample | null, nowMs: number): SignState  // stops adding at four touches
export function cameraTouches(touches: readonly Touch[]): readonly Touch[]
```

**`useHandTracker` (browser, `src/features/archive/camera/useHandTracker.ts`).**

```ts
export type CameraStatus = 'idle' | 'requesting' | 'loading' | 'running' | 'stopped' | 'denied' | 'not-found' | 'load-failed' | 'unsupported'
interface HandTracker {
  status: CameraStatus
  videoRef: RefObject<HTMLVideoElement | null>
  begin: () => Promise<void>   // the only place that calls getUserMedia
  stop: () => void             // idempotent
  onSample: (cb: (sample: HandSample | null, nowMs: number) => void) => void
}
```

- `begin()` runs only from the "Begin" click: check `navigator.mediaDevices?.getUserMedia` (else `unsupported`), call `getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 }, audio: false })` (`NotAllowedError` and `SecurityError` become `denied`, `NotFoundError` and `OverconstrainedError` become `not-found`), attach the stream to the video element, then `import('@mediapipe/tasks-vision')` and create the landmarker (any failure becomes `load-failed`, and the stream is stopped at once).
- Frames are read with `requestVideoFrameCallback` where available and `requestAnimationFrame` otherwise, throttled to about 15 fps, and only when `video.currentTime` has advanced. Each frame becomes one `HandSample` or `null`. No frame is copied to a canvas, kept, or exported.
- `stop()` stops every `MediaStreamTrack`, cancels the frame callback, calls `landmarker.close()`, sets `video.srcObject = null` and sets status `stopped`. It runs on the "Stop camera" button, when the fourth touch is counted, when the page unmounts (effect cleanup), and on `pagehide` and `visibilitychange` to hidden.
- The hook has no `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `MediaRecorder`, `toDataURL` or `toBlob` call, and writes nothing to storage.

**`MirrorCamera` component (`src/components/archive/MirrorCamera/`).** Renders the "Begin" button (native `button`), a mirrored `<video muted playsInline aria-label="Camera preview">` with a CSS `transform: scaleX(-1)` and the four guide zones drawn as outlines, a text status, a polite live region for errors, and a "Stop camera" button while running. It calls `onTouch(touch)` for every counted Touch and has no knowledge of `riteOutcome`. All strings come from `CAMERA_COPY` in `mirror.ts`:

| Situation | Message (live region) |
|---|---|
| denied | "The camera is blocked. Touch the four lights instead." |
| not-found | "No camera was found. Touch the four lights instead." |
| load-failed | "The camera check could not start. Touch the four lights instead." |
| unsupported | "This browser cannot open a camera. Touch the four lights instead." |
| running | "Camera on. Nothing is recorded or sent." |

The video element stays hidden until the stream is running. The true sign is never mocked in this copy.
### The Exposed wall, the red threads and the Trial knot

Wall geometry (percent of the wall box, from the reference, with the card renamed and given more room):

```ts
export interface WallPin { id: 'c1931' | 'c1958' | 'c1983' | 'sameMan' | 'c1984' | 'c2009'; l: number; t: number; w: number; tilt: number }
export const PINS: readonly WallPin[] = [
  { id: 'c1931',   l: 1,  t: 1,  w: 27, tilt: -2 },
  { id: 'c1958',   l: 36.5, t: 0, w: 27, tilt: 1 },
  { id: 'c1983',   l: 72, t: 2,  w: 27, tilt: -1 },   // Ruth
  { id: 'sameMan', l: 36, t: 39, w: 28, tilt: -1 },   // wider than the reference's 26 so the 30px headline wraps to two lines at most
  { id: 'c1984',   l: 3,  t: 56, w: 29, tilt: 2 },    // Daniel Price
  { id: 'c2009',   l: 68, t: 58, w: 29, tilt: -2 },
]
// Exactly five threads, pin to pin, in date order:
// 1931 -> 1958 -> 1983 (Ruth) -> SAME MAN card -> 1984 (Daniel Price) -> 2009
export const THREADS: readonly { from: WallPin['id']; to: WallPin['id'] }[] = [
  { from: 'c1931',   to: 'c1958' },
  { from: 'c1958',   to: 'c1983' },
  { from: 'c1983',   to: 'sameMan' },
  { from: 'sameMan', to: 'c1984' },
  { from: 'c1984',   to: 'c2009' },   // the Thread_Knot sits at the midpoint of this thread
]
```

`pinPoint(pin)` is `{ x: pin.l + pin.w / 2, y: pin.t + 1.4 }`. With these values the midpoint of the 1984 to 2009 thread is `(50, 58.4)`, which is where the reference placed its knot (`left: 50%; top: 58.4%`). The knot position is computed from the two pins, not hard-coded, so moving a pin moves the knot with it.

`SAME_MAN` and the knot copy live in `src/content/archive/exposed.ts`:

```ts
export interface SameManCard {
  headline: string       // 'HE IS THE SAME MAN'
  body: string           // 'Five pastors. The same eyes. The same ring.'
  hint: string           // 'SOMETHING GLINTS WHERE THE THREADS MEET'
}
export interface ThreadKnotCopy {
  label: string          // 'A knot in the red thread'
  labelRecovered: string // 'A knot in the red thread. Shard recovered.'
  panelId: 'the-trial'        // The Trial
}
```

The SAME MAN card is non-interactive. It has no shard, no glass graphic and no glow:

```tsx
<li className="am-exposed__pin am-exposed__pin--same-man" style={pinStyle}>
  <span className="am-pin" aria-hidden="true" />
  <article className="am-paper am-same-man">
    <h2 className="am-same-man__headline">{SAME_MAN.headline}</h2>
    <p className="am-same-man__body">{SAME_MAN.body}</p>
    <p className="am-same-man__hint">{SAME_MAN.hint}</p>
  </article>
</li>
```

```css
.am-same-man { padding: 32px 20px 20px; text-align: center; }               /* same am-paper background and inner shadow as the clippings */
.am-same-man__headline {
  font-family: "EB Garamond", Georgia, serif; font-weight: 500;
  font-size: 30px; line-height: 1.15; text-transform: uppercase;
  color: #8B2A1F; text-align: center;
}
.am-same-man__body { margin-top: 12px; font-family: var(--am-font-type); font-size: 13px; line-height: 1.6; color: var(--am-ink); }
.am-same-man__hint {
  margin-top: 14px; font-family: var(--am-font-type); font-size: 10px;
  letter-spacing: 0.22em; text-transform: uppercase; color: var(--am-primary); /* deep red on paper, ≥4.5:1 */
}
```

`--am-ink` is the dark brown-black of the reference (`oklch(0.22 0.025 30)`). The headline hex is the owner's `#8B2A1F` and is not a token because it is used once.

**The Thread_Knot (the `the-trial` shard, "The Trial").** The knot is a `ShardTrigger` drawn on the 1984 to 2009 thread. It is the reference's own placement; the reference's `ThreadKnot` and its label "A knot in the red thread" are kept.

```tsx
<li className="am-exposed__knot" style={{ left: `${knot.x}%`, top: `${knot.y}%` }}>
  <ShardTrigger id="the-trial" label={found.has('the-trial') ? KNOT.labelRecovered : KNOT.label} className="am-exposed__knot-button">
    <svg viewBox="0 0 24 24" className="am-exposed__knot-glyph" fill="none" stroke="var(--am-blood)" strokeWidth="2" aria-hidden="true">
      <path d="M2 12C7 12 5 5 10 6C15 7 8 17 14 18C20 19 17 12 22 12M6 12H18" />
    </svg>
  </ShardTrigger>
</li>
```

```css
.am-exposed__knot-button { width: 32px; height: 32px; padding: 4px; }       /* 32px hit area around a 24px glyph */
.am-exposed__knot-glyph  { width: 100%; height: 100%; }
/* Resting state: no glow, no pulse, no highlight. Hover only: a faint glint of 200ms. */
.am-exposed__knot-button:hover .am-exposed__knot-glyph { filter: drop-shadow(0 0 3px color-mix(in oklab, var(--am-blood) 60%, transparent)); transition: filter 200ms; }
@media (prefers-reduced-motion: reduce) { .am-exposed__knot-button:hover .am-exposed__knot-glyph { transition: none; } }
```

Design decisions for the knot:

- **Hidden on purpose.** The knot is stroked in the thread's own red, so it reads as a knot, not a button. The only clue is the card's hint line "SOMETHING GLINTS WHERE THE THREADS MEET" (the hint points at the knot, which sits on the thread that leaves the 1984 clipping).
- **Accessible name.** "A knot in the red thread" describes the object and does not say "shard", so a screen-reader user gets the same level of discovery as a sighted user. After recovery the name becomes "A knot in the red thread. Shard recovered." and the Shard_Counter live region also announces the new count. A second activation calls `recover('the-trial')` again, which leaves `found` unchanged (Property 3).
- **Keyboard.** `ShardTrigger` is a native `button`, so Tab reaches it, Enter and Space collect it, and the shared `.am-root :focus-visible` gold outline shows. In the wide layout the knot `li` sits after the 1984 clipping and before the 2009 clipping in the DOM, so Tab order follows the thread.
- **Narrow screens (<1024px).** Threads are hidden and the cards stack in reading order (1931, 1958, 1983, SAME MAN, 1984, 2009). The knot stays in the DOM between 1984 and 2009 as a small centred row (`display: flex; height: 20px`, as in the reference), so it stays reachable.
- **Reduced motion.** The hover glint is the only motion. Under `prefers-reduced-motion: reduce` it becomes an instant state change.

**Reconciling with the reference.** The reference drew five threads from the other five pins to its `centre` card ("Same eyes. Same ring.") and a sixth thread from 1984 to 2009 with the knot on it. This design changes the thread layout to a chain in date order (exactly five threads), replaces the centre card's content with the owner's SAME MAN card, and keeps the `the-trial` shard on the knot exactly as the reference does. The reference's centre line "Same eyes. Same ring." is dropped, not kept as a comment. `THREADS` is data, so the thread order is a one-line change per thread.

**Shard names, ids and hiding places (reconciled with the reference).** The six Panels, in window order, with stable kebab-case ids derived from the display names (the reference ids `vigil`, `harvest`, `garden`, `deep`, `veil`, `dawn` are not used anywhere in this spec):

| Order | Panel id | Display name | Room | Hiding place | Accessible name of the trigger |
|---|---|---|---|---|---|
| 1 | `the-wolf` | The Wolf | Lightbearers | the word "volk" in Dmitri's Lore dossier ("Known for") | "volk" |
| 2 | `the-last-supper` | The Last Supper | Correspondence | the words "one place more" in the Wednesday supper line of Martha's notebook | "one place more" |
| 3 | `the-kiss` | The Kiss | Correspondence | the upside-down brass seal on Thomas Wren's letter to Lucia | "Brass seal" |
| 4 | `the-denial` | The Denial | Lightbearers | "Not yet." in Tosin's Lore dossier ("The story") | "Not yet." |
| 5 | `the-trial` | The Trial | The Exposed | the knot in the red thread between the 1984 and 2009 clippings | "A knot in the red thread" |
| 6 | `peters-cross` | Peter's Cross | The Shepherds | Elias's shadow, the lower third of his portrait frame | "Shadow in the portrait frame" |

No trigger has a highlight, glow or pulse in its resting state. On hover, a faint drop-shadow glint of 200ms at most appears, and under `prefers-reduced-motion` it is an instant static change. Every trigger is a native `button`, so Tab, Enter and Space work and the shared gold focus outline shows. The accessible names name the object or place and never say "shard".

Differences from the reference, where the owner list wins: (a) the ids (above); (b) the reference seal label "Upside-down brass seal" becomes "Brass seal" and the reference shadow label "Portrait frame shadow" becomes "Shadow in the portrait frame", so neither tells a screen-reader user more than a sighted user sees; (c) the reference `shard-trigger` utility already said "glint only on direct contact", and this design also forbids any resting highlight and makes the hover state static under reduced motion; (d) the hiding places themselves match the reference in `lovable-reference/src/lib/shattered-window.ts` and the `correspondence`, `lightbearers`, `exposed` and `shepherds` routes, so no hiding place moves. The Wren letter is addressed to Miss Benedetti (Lucia), which is the "letter to Lucia" in the owner list.

Order in the DOM and reading order: 1931, 1958, 1983 (Ruth), SAME MAN, 1984 (Daniel Price), knot, 2009. Narrow screens (<1024px): a one-column (360px) or two-column stack with no threads, same order, card full width of its cell.
### Lucia's notes

`LuciaNotes` renders an ordered list in one centred column.

```ts
export interface LuciaNote { id: 'note1' | 'note2' | 'note3'; tiltDeg: number; paragraphs: readonly string[]; scripture: string }
```

```css
.am-lucia-notes { display: flex; flex-direction: column; align-items: center; gap: 56px; list-style: none; }
.am-lucia-note {
  width: 100%; max-width: 600px;
  padding: 56px 48px 44px;
  font-family: var(--am-font-copper); color: var(--am-ink);
  font-size: 20px; line-height: 2.1; letter-spacing: 0.02em;
}
.am-lucia-note p + p { margin-top: 1.2em; }
.am-lucia-note p.am-lucia-note__scripture { margin-top: 1.6em; }
@media (max-width: 600px) {
  .am-lucia-note { padding: 56px 28px 44px; font-size: 18px; }
}
```

The card uses the reference's `am-cream` paper. The `.am-lucia-script` utility keeps the reference's 22px / 1.8 for "Received by: L.B." (Membership and Kept) and Door 4 on the Way Out page. Note wording is exactly the reference `NOTES` text; a content test compares each string to a fixture. Notes keep tilts of -2°, 1° and -1°. At a 600px card width the tilt is a static transform and does not cause horizontal overflow because `PageShell` uses `overflow-x: clip`.

### Lightbearers data

`src/content/archive/lightbearers.ts` builds the seven records from `aboutContent`:

```ts
export interface LightbearerRecord {
  id: 'elias' | 'tosin' | 'lucia' | 'earl' | 'dmitri' | 'jihoon' | 'jihyun'
  name: string         // aboutContent.pastorName or team[i].name
  role: string         // 'High Lightbearer' (pastor) or team[i].revealedRole
  image: string        // aboutContent.pastorImage or team[i].image  (public/images/*)
  alt: string          // aboutContent.pastorAlt or team[i].alt   (never contains the role)
  source: 'pastor' | 'team'
}
const ORDER: readonly { id: LightbearerRecord['id']; teamName?: string }[] = [
  { id: 'elias' },
  { id: 'tosin',  teamName: 'Deacon Oluwatosin Akintola' },
  { id: 'lucia',  teamName: 'Sister Lucia Benedetti' },
  { id: 'earl',   teamName: 'Deacon Earl Whitlock' },
  { id: 'dmitri', teamName: 'Brother Dmitri Volkov' },
  { id: 'jihoon', teamName: 'Brother Park Ji-hoon' },
  { id: 'jihyun', teamName: 'Brother Park Ji-hyun' },
]
export function buildLightbearers(about: AboutContent): readonly LightbearerRecord[]
// throws Error(`Lightbearer "${teamName}" not found in aboutContent.team`) on a missing member
```

Mapping used (all verified against `src/content/about.ts`):

| Lightbearer | `aboutContent` source | Displayed role | Image |
|---|---|---|---|
| Pastor Elias Wren | `pastorName`, `pastorImage`, `pastorAlt` | "High Lightbearer" (archive content; `about.ts` has no revealed role for the pastor) | `/images/pastor.png` |
| Deacon Oluwatosin Akintola | `team[2]` | The Hand of the Shepherd | `/images/team-akintola.png` |
| Sister Lucia Benedetti | `team[5]` | Intake | `/images/team-benedetti.png` |
| Deacon Earl Whitlock | `team[0]` | Keeper of Records | `/images/team-whitlock.png` |
| Brother Dmitri Volkov | `team[1]` | Choirmaster of the Vigil | `/images/team-volkov.png` |
| Brother Park Ji-hoon | `team[3]` | Keeper of the Way In | `/images/team-park-jihoon.png` |
| Brother Park Ji-hyun | `team[4]` | Keeper of the Way Out | `/images/team-park-jihyun.png` |

The seven Lightbearers are Pastor Elias Wren (the Shepherd) and the six `aboutContent.team` members: Whitlock (Keeper of Records), Volkov (Choirmaster of the Vigil), Akintola (The Hand of the Shepherd), Park Ji-hoon (Keeper of the Way In), Park Ji-hyun (Keeper of the Way Out) and Benedetti (Intake). No one else is added. Layout: Elias alone on the top row, centred and larger (about 1.4 times the portrait width of the others); the other six in a 3-column grid below (2 columns under 900px, 1 column under 600px).

**Reconciliation with the reference.** `lovable-reference/src/lib/lore.ts` lists the same seven people and the same six titles. Differences, all resolved in favour of the owner list and `about.ts`: (a) the reference uses plain names ("Elias Wren", "Lucia Benedetti") and this design uses the `aboutContent` names with honorifics ("Pastor Elias Wren", "Sister Lucia Benedetti"); (b) the reference order is Elias, Tosin, Lucia, Earl, Dmitri, Ji-hoon, Ji-hyun and this design keeps that order for the six; (c) `about.ts` has no revealed role for the pastor, so "High Lightbearer" is archive-only content taken from the reference title; (d) the reference note for Elias is "I have nothing on him." and this design uses the owner wording "Nobody has anything on him."

**Dossier body.** Elias's Lore file is deliberately almost empty: header, name, role, and the investigator note "Nobody has anything on him." with no headings and no entries. The other six have the five headings from `DOSSIER_HEADINGS`, each "[ Entry to be typed in. ]" except Dmitri "Known for" (`volk`, shard `the-wolf`) and Oluwatosin "The story" (shard `the-denial`), and each has the note "[ Note to be written in. ]". `about.ts` is read-only here.

Frame: the dark `EmptyFrame` (gilt, abyss mat, brass edge, `frame-void`) with the portrait `<img>` inside, `object-fit: cover`, `alt` from `aboutContent`. The light-side `.about__frame` rules are not used or imported.

## Data Models

All types are exported from `src/content/archive/*.ts` or `src/features/archive/rules/*.ts`.

```ts
// panels.ts
export type PanelId = 'the-wolf' | 'the-last-supper' | 'the-kiss' | 'the-denial' | 'the-trial' | 'peters-cross'
export interface Panel { id: PanelId; name: string; room: string; route: ArchiveRouteKey; colorToken: string }
export const PANELS: readonly Panel[]            // 6 items; display names exactly The Wolf, The Last Supper, The Kiss, The Denial, The Trial, Peter's Cross
export const PANEL_IDS: readonly PanelId[]

// rules/shatteredWindow.ts
export interface WindowProgress { recovered: number; total: number; restored: boolean; label: string }
export function windowProgress(found: ReadonlySet<string>): WindowProgress
export function isPanelId(id: string): id is PanelId

// rules/mirrorRite.ts
export type Touch = 'forehead' | 'chest' | 'left' | 'right'
export type RiteOutcome = 'daylight' | 'kept' | 'nothing' | 'unfinished'
export const TRUE_SIGN: readonly Touch[]            // forehead, chest, left, right
export const RITE_OF_DEPARTURE: readonly Touch[]    // chest, forehead, right, left
export function riteOutcome(touches: readonly Touch[]): RiteOutcome

// rules/signOfCross.ts: see "Mirror Room: click fallback and webcam check"

// rules/wayOut.ts
export interface ExaminationQuestion { question: string; answers: readonly string[]; correct: number }
export interface ExaminationState { question: number; noticed: boolean; passed: boolean }
export function answerExamination(state: ExaminationState, answer: number, questions?: readonly ExaminationQuestion[]): ExaminationState
export const BELL_ECHOES: readonly [2, 3, 4]
export function bellAnswer(round: number, fingers: number): boolean
export function watchersProgress(progress: number, held: boolean, eyeOpen: boolean, elapsedSeconds: number): number

// content/archive/lore.ts
export interface ArchiveFile { numeral: string; title: string; route: ArchiveRouteKey; note: string }
export const FILES: readonly ArchiveFile[]       // 9 items: I Archives … IX Membership
export interface Shepherd { name: string; years: string }
export const SHEPHERDS: readonly Shepherd[]      // 5 items
export const DOSSIER_HEADINGS: readonly string[] // 5 items
export const VISITOR = 'Sarah Collins'
export const CHURCH_HOME = '/'
export interface ScriptureVerse { reference: string; text: string }
export const VERSES: Readonly<Record<string, ScriptureVerse>>
```

```ts
// content/archive/wayOut.ts
export interface DoorDef { key: 'examination' | 'the-bell' | 'the-watchers' | 'rite-of-departure'; title: string | null; route: ArchiveRouteKey; hash?: string; open: boolean; sealedText: string }
export const DOORS: readonly DoorDef[]   // 4 items. Doors 1 and 4: open true. Doors 2 and 3: open false until their optional tasks run. sealedText: "Not yet open."

// content/archive/mirror.ts
export interface MirrorLight { touch: Touch; label: string; top: string; left: string }
export const MEDIAPIPE_WASM_PATH = '/mediapipe/wasm'
export const MEDIAPIPE_MODEL_PATH = '/mediapipe/hand_landmarker.task'
export const CAMERA_COPY: { begin: string; stop: string; guide: string; running: string; denied: string; notFound: string; loadFailed: string; unsupported: string }
```

Other content files and their record types:

| File | Records |
|---|---|
| `shell.ts` | `BRAND`, `NAV_ITEMS`, `FOOTER`, `A11Y_LABELS` (sound toggle on/off labels, leave label, skip link, shard counter) |
| `home.ts` | `HOME` (intro sentence, title, lines, door copy, reset label, sealed text) |
| `archives.ts` | `ARCHIVES_HEADING`, `OBJECTS: Exhibit[4]`, `LEDGER: LedgerRow[6]` + admitted-row template |
| `writings.ts` | `RECORD_FIELDS`, `OBSERVATIONS`, `RECORD_LABELS` |
| `rituals.ts` | `INSTRUMENTS: { name; use; note; image: string \| null }[4]`, `VIGIL_ORDER: [string, string][5]`, `REGISTER_1931` |
| `correspondence.ts` | `RUTH_LETTER`, `EARL_ROWS`, `WREN_LETTER`, `LUCIA_NOTES: LuciaNote[3]`, `MARTHA: MarthaEntry[15]`, `MINUTES`, `TABLE_OBJECTS` |
| `shepherds.ts` | page copy and `HIDDEN_LINE` |
| `lightbearers.ts` | `buildLightbearers`, `LIGHTBEARERS`, dossier copy |
| `exposed.ts` | `CLIPPINGS: Clipping[5]`, `SAME_MAN`, `THREAD_KNOT`, `TABLE_EXHIBITS` |
| `mirror.ts` | `LIGHTS: MirrorLight[4]`, `CAMERA_COPY`, the two MediaPipe path constants, page copy |
| `membership.ts`, `kept.ts`, `wayOut.ts`, `daylight.ts`, `grounds.ts` | page copy; `EXAMINATION`; `WARNING_SIGNS`; `DOORS` |

```ts
export interface Clipping { id: 'c1931' | 'c1958' | 'c1983' | 'c1984' | 'c2009'; date: string; headline: string; body?: string }
export interface MarthaEntry { id?: string; date?: string; text: string; verse?: string }
export interface LedgerRow { when: string; entry: string }
```

**Verse fixtures.** `VERSES` holds the KJV text for the 12 verses the archive prints as Scripture or inside Martha's notebook, plus Ruth 1:16-17. `src/content/archive/verses.fixture.ts` (test-only, never imported by components) holds an independently typed copy of the expected text for the exact-wording test. Ruth 1:16-17 is not in the reference. It is stored once in `VERSES` as typed data with exactly this text, and every place the archive quotes it reads that record:

```ts
// src/content/archive/verses.ts
ruth1_16: {
  reference: 'Ruth 1:16-17',
  text: 'And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God: Where thou diest, will I die, and there will I be buried: the LORD do so to me, and more also, if ought but death part thee and me.',
},
```

A unit test asserts `VERSES.ruth1_16.text` is strictly equal to that string (the `verses.fixture.ts` copy is typed independently).

**Persistence.** None beyond React state. `sessionStorage` key `meridian.playerName` is read once (never written by the archive) to seed `MemberProvider`.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

PBT applies to the pure rule modules (`shatteredWindow`, `mirrorRite`, `signOfCross`, `wayOut`'s three functions, `member`'s formatting and name normalisation) and to `buildLightbearers`. The Bell and Watchers rules stay in scope even though their pages are deferred, because the rules are small, pure and cheap to keep correct. It does not apply to CSS values, timer-driven trial UIs, Web Audio side effects, or static page content; those get unit/example tests instead.

### Property 1: Window progress counts only valid panels

For any set of strings built by mixing zero to six of the real Panel ids with arbitrary junk strings, `windowProgress` SHALL report `recovered` equal to the number of real Panel ids present, `total` equal to 6, `restored` true if and only if `recovered` equals 6, and `label` equal to `` `Shards recovered: ${recovered} of 6` ``.

**Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7**

### Property 2: Adding junk ids never changes window progress (metamorphic)

For any set of recovered Panel ids and any additional arbitrary junk string not equal to a Panel id, `windowProgress` of the set with the junk string added SHALL equal `windowProgress` of the original set.

**Validates: Requirements 7.7**

### Property 3: Recovering a panel twice is the same as once (idempotence)

For any starting `found` set and any Panel id, calling `recover` on that id twice in sequence SHALL leave `found` equal to calling it once.

**Validates: Requirements 6.3**

### Property 4: Rite outcome is a total, exact-match function

For any array of Touch values: if its length is less than 4, `riteOutcome` SHALL return `"unfinished"`; if its length is 4 and it equals `TRUE_SIGN` element-wise, `riteOutcome` SHALL return `"daylight"`; if it equals `RITE_OF_DEPARTURE` element-wise, `riteOutcome` SHALL return `"kept"`; otherwise, for any other length-4 array of Touch values, `riteOutcome` SHALL return `"nothing"`.

**Validates: Requirements 21.11, 21.12, 21.13, 21.14**

### Property 5: Examination advances only on a correct answer and resets on any wrong answer

For any non-passed `ExaminationState` with a valid `question` index and any chosen answer index: if the chosen index equals that question's `correct` index and more questions remain, `answerExamination` SHALL return `question + 1` with `noticed` false and `passed` false; if it equals `correct` on the last question, it SHALL return `passed` true; if it does not equal `correct`, it SHALL return `{ question: 0, noticed: true, passed: false }` regardless of which question or wrong answer was given.

**Validates: Requirements 25.3, 25.4, 25.6, 25.7**

### Property 6: A passed examination is a fixed point

For any `ExaminationState` with `passed` true and any answer index, `answerExamination` SHALL return the input state unchanged.

**Validates: Requirements 25.7**

### Property 7: Bell answer requires exactly one more finger than the round's echoes

For any round index and any finger count, `bellAnswer` SHALL return true if and only if the round index is a valid index into `BELL_ECHOES` and the finger count equals `BELL_ECHOES[round] + 1`.

**Validates: Requirements 26.6**

### Property 8: Watchers progress is bounded and follows the hold/eye rule

For any current progress in [0, 100], any `held` and `eyeOpen` booleans, and any non-negative elapsed time, `watchersProgress` SHALL return 0 when `held` is true and `eyeOpen` is true; SHALL return the unchanged progress when `held` is false; SHALL otherwise return a value equal to `min(100, progress + elapsed * 25)` that is always within [0, 100] and never less than the input progress.

**Validates: Requirements 27.8, 27.9, 27.10**

### Property 9: Name normalisation strips and rejects blank input

For any string, `normalizeName` SHALL return `null` if and only if the string is empty after trimming whitespace, and SHALL otherwise return the trimmed string with no leading or trailing whitespace.

**Validates: Requirements 9.4, 9.5**

### Property 10: Joined-time formatting is a faithful, stable rendering of the Date

For any valid `Date`, `formatJoinedAt` SHALL return a string matching `"{day} {month name} {year}, {HH}:{MM}"` in which the day, year, hour and minute substrings parse back to the same numbers as the Date's local-time fields, and calling it twice on the same Date SHALL return the same string (idempotence).

**Validates: Requirements 9.6**

### Property 11: Lightbearer roles always mirror `revealedRole`, and a missing member always throws

For any `AboutContent`-shaped value whose `team` array is a permutation of the six required names each carrying an arbitrary `revealedRole` string, `buildLightbearers` SHALL return six team-sourced records whose `role` equals that member's `revealedRole` and whose `name`/`image`/`alt` equal that member's fields; for any such value with one required name removed, `buildLightbearers` SHALL throw an `Error` naming the missing member.

**Validates: Requirements 20.3, 20.4, 20.15**

### Property 12: Both accepted camera orderings map to the true sign

For any sequence of four hand samples that dwell for at least `DWELL_MS` inside the zones in the order forehead, chest, left, right, or in the order forehead, chest, right, left, with arbitrary in-zone jitter and arbitrary no-hand gaps between zones, stepping `stepSign` over the stream and applying `cameraTouches` SHALL yield `TRUE_SIGN`, and `riteOutcome` of that result SHALL be `"daylight"`.

**Validates: Requirements 37.8, 37.10, 37.11, 37.13**

### Property 13: A hand position belongs to at most one zone

For any hand position in [0, 1] x [0, 1], `zoneAt` SHALL return a Touch if and only if the position lies inside that zone's ellipse, SHALL return `null` otherwise, and for every zone its centre SHALL map to that zone.

**Validates: Requirements 37.8, 37.9**

### Property 14: Brief passes never count and the sequence stays well formed

For any stream of hand samples and times, the touches produced by `stepSign` SHALL never exceed four, SHALL never contain the same Touch twice in a row, and SHALL contain no Touch for a zone whose longest uninterrupted dwell in the stream is under `DWELL_MS`. For any four-touch result that is not one of the two accepted orderings, `cameraTouches` SHALL return it unchanged, so that `riteOutcome` of the camera result equals `riteOutcome` of the same touches given by clicks.

**Validates: Requirements 37.8, 37.9, 37.12, 37.13**
## Error Handling

- **Missing Lightbearer data.** `buildLightbearers` throws synchronously at module load if `aboutContent.team` is missing one of the six required names; this fails the test suite and the dev build loudly rather than silently rendering an empty dossier.
- **Unknown archive route.** `ArchiveRoutes` renders `ArchiveNotFoundPage` (styled, with a link back to `/antimeridian`) for any unmatched `antimeridian/*` path, instead of the app-level not-found page.
- **`useShards` / `useMember` outside their provider.** Both throw a descriptive `Error`, matching the reference; this can only happen from a programming mistake, not user input, so no UI catches it (an existing app-level error boundary, if later added, is out of scope).
- **Camera problems.** Permission denied, no camera, an unsupported browser and a MediaPipe load failure each set a `CameraStatus`, show the matching message from `CAMERA_COPY` in a polite live region, stop any stream already opened, and leave the four lights working. Nothing throws into React. A failure after "Begin" is never fatal to the Mirror Room.
- **Camera cleanup.** `stop()` is idempotent and runs on unmount, `pagehide`, hidden `visibilitychange`, the "Stop camera" button and the fourth touch, so the camera light goes out whichever way the player leaves.
- **Unsupported Web Audio.** `ringBell` checks for `window.AudioContext` and no-ops when absent (older browsers), without throwing, so the Bell trial stays completable through the visible echo count (Requirement 26.5).
- **`prefers-reduced-motion` media query unsupported.** `window.matchMedia` is assumed present in browsers and is stubbed in `src/test-setup.ts` for jsdom (Open question 10); if a real environment lacks it, `useReducedMotion` from Framer Motion treats it as `false`, which is the safe default (full motion, still within the flashing limits of Requirement 33).
- **Image load failure.** Lightbearer `<img>` elements get an `onError` fallback that swaps to the drawn `frame-void` Placeholder, so a bad path never shows a broken-image icon.
- **sessionStorage unavailable** (privacy mode). `readPlayerName` wraps the read in `try/catch` and returns `undefined`, falling back to the sample name.

## Testing Strategy

**Unit / example tests** (Vitest + Testing Library, mirroring `src/accessibility.test.tsx` and `src/components/About/About.test.tsx`):
- One render test per page asserting the `h1` text, key static copy, and that required Shards/links exist (ports `src/test/*.test.ts(x)` from the reference).
- `ArchiveRoutes.test.tsx`: for each of the 14 core paths (and the Bell and Watchers paths WHERE built), render with `MemoryRouter` and assert a heading renders and the not-found heading does not (ports `app-routing.test.tsx`).
- Lucia's notes: assert each note's paragraphs and scripture line equal the reference text verbatim, and assert the computed `max-width`/padding/font-size via `getComputedStyle` where jsdom supports it, otherwise assert the CSS rule text.
- SAME_MAN_Card: headline, body and hint text equal Requirement 18, DOM position between the 1983 and 1984 clippings, and the card contains no `button` and no `[data-shard-target]`.
- Exposed wall: `THREADS` has exactly five entries in date order; the wall SVG renders five `line` elements; the knot `ShardTrigger` (`data-shard-target="the-trial"`, accessible name "A knot in the red thread") sits between the 1984 and 2009 clippings in DOM order, is reachable by Tab, activating it with Enter and with Space calls `recover('the-trial')` and updates the counter label, and a second activation does not change the counter.
- Lightbearers: six roles equal `revealedRole`; existing `About.test.tsx` assertions still pass unmodified.
- DossierModal: focus moves in on open, Tab stays trapped, Escape and the close button close it, focus returns to the opener.
- Font guard: a repo-wide text search test asserts no file under `src/`, `public/` or `index.html` contains `"UnifrakturMaguntia"`.
- Scripture fixture test: each `VERSES` entry's `text` equals the matching entry in `verses.fixture.ts` (independently transcribed KJV text), excluding Lucia's notes.
- `signOfCross` unit tests: zone centres equal the `LIGHTS` positions; both accepted orderings give `TRUE_SIGN`; the Rite of Departure stays `"kept"`; a 399ms dwell does not count and a 400ms dwell does; the idle reset clears after 10 seconds.
- Camera and privacy (mocked `getUserMedia` and a mocked `@mediapipe/tasks-vision`): no `getUserMedia` call before "Begin"; denied, not-found and load-failed each show their message and leave the lights working; every mocked track is stopped on "Stop camera", on unmount and after the fourth touch; `fetch`, `sendBeacon`, `WebSocket`, `MediaRecorder` and canvas export spies record zero calls carrying video or landmarks.
- Way Out: Door 1 and Door 4 are links; with the Bell and Watchers pages unbuilt, Doors 2 and 3 render "Not yet open." with no link and no tab stop, and the Examination route still leads to the Mirror Room.
- Bell audio (only WHERE the Bell page is built): mock `AudioContext`/`OscillatorNode`, assert `ringBell(3)` schedules 3 strike pairs and that no `AudioContext` is constructed before a simulated click.
- Examination (and WHERE built, Bell and Watchers) navigation: simulate completing each trial and assert navigation to `/antimeridian/mirror-room`; simulate the two Mirror Room outcomes and assert navigation to `/antimeridian/daylight` and `/antimeridian/kept`.
- axe-core: one test per built archive route (`color-contrast` enabled, since the dark tokens are fixed values unlike the light side's live layout), following the pattern in `src/accessibility.test.tsx`.
- Privacy: a `fetch`/`navigator.sendBeacon` spy test over the Membership and Mirror Room flows asserts zero network calls.

**Property-based tests** (`fast-check`, ≥100 runs each, tagged with the design property they check):
- Properties 1–11 above, each as a single `fc.assert(fc.property(...))` test in the matching `*.test.ts` file next to its rule module.
- Generators: `fc.subarray(PANEL_IDS)` plus `fc.array(fc.string())` for junk ids (Properties 1–2); `fc.constantFrom(...TOUCHES)` arrays of varying length via `fc.array(fc.constantFrom('forehead','chest','left','right'), { maxLength: 6 })` (Property 4); `fc.record` for `ExaminationState` plus `fc.integer({min:0,max:3})` for the answer (Properties 5–6); `fc.integer({min:0,max:4})` and `fc.integer({min:0,max:10})` for round/fingers (Property 7); `fc.integer({min:0,max:100})`, `fc.boolean()`, `fc.boolean()`, `fc.float({min:0,max:5})` (Property 8); `fc.string()` including Unicode whitespace (Property 9); `fc.date()` restricted to a sane range (Property 10); `fc.shuffledSubarray`/`fc.string()` for the `AboutContent` team permutation and an omitted-member case (Property 11).

**Why not PBT elsewhere:** `StainedWindow`/`ChurchGrounds` geometry is deterministic SVG layout with no meaningful "for all inputs" beyond what Properties 1 and 3 already cover through `found`; page components are mostly static copy plus the already-tested rules, so example tests give better signal per test than randomised props over JSX.

## Open questions (all resolved)

Status: resolved. Every item below has a recorded decision, and none is waiting on the product owner. There is no separate Concept Bible file in the workspace, so "the lore" below means `lovable-reference/` (its `lore.ts`, `shattered-window.ts`, routes, README and AGENTS.md), together with `product.md` and the `safety.md` steering rules.

1. **Seven Lightbearers vs. six team members plus the pastor.** Decision: seven = the six `aboutContent.team` members plus Pastor Elias Wren (the Shepherd), Elias alone on the top row and larger, with the title "High Lightbearer". Reason: the reference `lore.ts` lists the same seven people and the same six titles, and the owner list matches `revealedRole` in `about.ts`. Differences from the reference (honorifics, Elias's note wording) are recorded under "Lightbearers data".
2. **Scene and instrument photography.** Decision: ship every scene and instrument image slot as `null` (CSS Placeholder) and copy none of the reference JPEGs. Reason: the reference lore lives in its copy, not in the photos, and `design.md` steering says to use tasteful placeholders until final images exist and never to show a real, identifiable person; the mock-up photos have no verified provenance.
3. **The Exposed thread diagram.** Decision: exactly five threads in date order (1931 to 1958 to 1983 to the SAME MAN card to 1984 to 2009), with the `the-trial` shard (The Trial) in a knot on the 1984 to 2009 thread. Reason: the owner chose this layout, and it keeps the reference's own placement of the `the-trial` shard on a thread knot.
4. **Player name hookup.** Decision: read `sessionStorage` key `meridian.playerName` (read-only, inside try/catch) and fall back to the sample name "Sarah Collins". Reason: the reference lore addresses the visitor as "Sarah Collins" by default, and `tech.md` allows `sessionStorage` for the current session only. The key is a single constant in `playerName.ts`, so the signup phase can rename it in one place.
5. **Ruth 1:16-17 exact text.** Decision: use the exact KJV string given by the owner (Requirement 15.11), stored once in `VERSES` in `src/content/archive/verses.ts` and asserted by a test. Reason: `product.md` and `safety.md` require KJV verses quoted exactly and never altered.
6. **AudioController.** Decision: keep the archive-scoped `SoundProvider` and `bell.ts` now, and fold them into the shared `AudioController` when it exists. Reason: `safety.md` requires a visible sound toggle and sound only after the first click, and the Bell trial in the reference needs sound now.
7. **Reference line removed by the SAME MAN redesign.** Decision: drop "Same eyes. Same ring." completely, with no comment or alt text. Reason: the SAME MAN card carries the same lore ("The same eyes. The same ring.") in its typewriter line, and the Lightbearers frame line already repeats it.
8. **`--am-blood-text` exact value.** Decision: `oklch(0.68 0.18 25)`. Reason: it computes to 6.41:1 against `#0B0708`, above the 4.5:1 floor in `safety.md`, and stays visibly the same blood red as `--am-blood`.
9. **Flood-flash softening.** Decision: a single fade-in to at most 0.25 opacity of a dark warm candle colour over 2500ms, with no fade-out flash. Reason: `safety.md` bans large bright flashes and prefers dark-to-dark changes, and a warm glow matches the reference lore of the window "lighting the door". This stays inside Requirement 11.9 (35% maximum).
10. **Test setup file.** Decision: append `window.matchMedia` and `window.scrollTo` stubs to `src/test-setup.ts` in task 1. Reason: the file currently holds only the jest-dom import, and jsdom implements neither function, while the layout scrolls on route change and Framer Motion reads `matchMedia`. The reference `setup.ts` stubs the same two functions.
11. **Shard ids, names and hiding places.** Decision: ids `the-wolf`, `the-last-supper`, `the-kiss`, `the-denial`, `the-trial`, `peters-cross`, display names exactly as written, neutral trigger names, no resting highlight. Reason: the owner list wins over the reference ids and labels, and the hiding places already match the reference (see "Shard names, ids and hiding places").
12. **Bell and Watchers.** Decision: both pages are deferred (optional tasks 39 and 40); their rules stay built and tested; the Way Out hub shows Doors 2 and 3 sealed with "Not yet open." until built. Reason: the Examination door and Door 4 already reach every ending, and sealed doors keep the four-door story intact instead of hiding it.
13. **Webcam sign of the cross.** Decision: npm `@mediapipe/tasks-vision`, self-hosted wasm and model under `public/mediapipe/`, hand landmarks plus four guide zones, click fallback always present. Reason: `tech.md` and `safety.md` forbid sending anything off the device, so no runtime third-party fetch is allowed. The trade-off is a few extra MB of static files.
