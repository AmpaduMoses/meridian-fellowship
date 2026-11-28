# Design Document

## Overview

The Meridian Fellowship homepage is a multi-section React single-page application that replaces the Vite starter template. It presents a fictional church with a professional aesthetic: ivory background, deep navy text, muted gold accents, Cormorant Garamond headings, and Inter body text. The site has two routes — a full homepage (`/`) and a placeholder join page (`/join`) — sharing a persistent Navbar and Footer. All copy lives in typed TypeScript content modules under `src/content/`. Animations use Framer Motion with `useReducedMotion` to respect the visitor's system preference.

The implementation deliberately avoids Tailwind. All styling is plain CSS using custom properties for design tokens and a BEM-like naming convention, with one CSS module file per component.

---

## Architecture

### Technology Choices

| Concern | Choice | Rationale |
|---|---|---|
| Framework | React 19 + TypeScript | Already in `package.json` |
| Build tool | Vite 8 | Already configured |
| Styling | Plain CSS (custom properties + BEM-like) | Requirement; avoids Tailwind |
| Animation | Framer Motion 14 | Already in `package.json` |
| Routing | react-router-dom v6 | Requirement 12 |
| Fonts | Google Fonts via `<link>` in `index.html` | Requirement 1 |

### Route Map

```
/        → Layout (Navbar + Footer)
              └─ HomePage (Hero → About → Gatherings → Testimonials)
/join    → Layout (Navbar + Footer)
              └─ JoinPage ("Registration opens soon")
```

`BrowserRouter` wraps the entire app. A shared `Layout` component renders `<Navbar>`, `<Outlet />`, and `<Footer>`. Two `<Route>` elements inside `<Routes>` point to `HomePage` and `JoinPage`.

A `vercel.json` rewrite and `public/_redirects` Netlify rule both map `/*` to `/index.html` so direct navigation to `/join` never 404s (Requirements 12.4–12.5).

### Scroll Anchor Strategy

Every anchor section (`#hero`, `#about`, `#gatherings`, `#testimonials`) applies `scroll-margin-top: 64px` in its component CSS. This is the fixed navbar height. Nav links use plain `<a href="#section-id">` within the same page, so the browser's native smooth-scroll handles the offset automatically (Requirements 13.1–13.3).

---

## Components and Interfaces

### File Structure

```
src/
├── main.tsx                    # BrowserRouter + App mount
├── App.tsx                     # Routes definition
├── index.css                   # Global reset, design tokens, base typography
│
├── content/
│   ├── nav.ts
│   ├── hero.ts
│   ├── about.ts
│   ├── gatherings.ts
│   ├── testimonials.ts
│   └── footer.ts
│
├── components/
│   ├── Logo/
│   │   └── Logo.tsx            # Inline SVG, reused in Navbar and Footer
│   │
│   ├── Navbar/
│   │   ├── Navbar.tsx
│   │   └── Navbar.css
│   │
│   ├── Hero/
│   │   ├── Hero.tsx
│   │   └── Hero.css
│   │
│   ├── About/
│   │   ├── About.tsx
│   │   └── About.css
│   │
│   ├── Gatherings/
│   │   ├── Gatherings.tsx
│   │   └── Gatherings.css
│   │
│   ├── Testimonials/
│   │   ├── Testimonials.tsx
│   │   └── Testimonials.css
│   │
│   └── Footer/
│       ├── Footer.tsx
│       └── Footer.css
│
├── pages/
│   ├── HomePage.tsx
│   └── JoinPage.tsx
│
└── layout/
    └── Layout.tsx              # Navbar + <Outlet /> + Footer
```

### Component Responsibilities

**`Logo.tsx`**
- Renders an inline SVG: a cross inside a rising sun arc, filled with `#B8954A` (muted gold).
- Accepts an optional `size` prop (number, default `32`) to scale `width`/`height`.
- No external file dependency — the SVG markup is authored inline.
- Reused by `Navbar` and `Footer` without duplication (Requirements 3.1, 8.5, 14.3).

**`Layout.tsx`**
- Renders `<Navbar />`, `<Outlet />` from react-router-dom, and `<Footer />`.
- Used as the `element` on the root `<Route>` so both child routes share it.

**`Navbar.tsx`**
- Reads content from `src/content/nav.ts`.
- Maintains a single `isOpen: boolean` state via `useState` for the mobile menu. No external state library needed.
- Desktop (≥768px): logo + site name on the left, nav links + CTA button on the right.
- Mobile (<768px): logo + site name on the left, hamburger button on the right; nav links + CTA expand into a full-width dropdown below the bar.
- `<nav aria-label="Main navigation">` wraps the interactive elements (Requirement 3.8).
- Hamburger button: `aria-expanded={isOpen}`, `aria-label` toggles between "Open navigation menu" / "Close navigation menu" (Requirements 3.9–3.10).
- Clicking any link inside the open mobile menu calls `setIsOpen(false)` (Requirement 3.7).
- CTA "Become a member" uses a react-router-dom `<Link to="/join">` (Requirement 12.6).
- Position: `position: fixed; top: 0; width: 100%; z-index: 100; height: 64px` (Requirement 3.4).

**`Hero.tsx`**
- Reads content from `src/content/hero.ts`.
- `id="hero"`, `scroll-margin-top: 64px` (Requirement 4.8, 13.1).
- Headline in `<h1>`, welcome line in `<p>`, scripture in a `<blockquote>` or styled `<figure>`.
- CTA uses `<Link to="/join">` (Requirement 4.4).
- Background placeholder: a `<div>` with a fixed background colour (`#2C3A5A` navy at 15% opacity) and `aspect-ratio: 16/9` constrained to viewport height — no external image service (Requirement 4.5).
- Animation: `motion.div` with `initial={{ opacity: 0, y: 24 }}`, `animate={{ opacity: 1, y: 0 }}`, `transition={{ duration: 0.6, ease: 'easeOut' }}` (Requirement 4.6).
- Reduced-motion: `useReducedMotion()` returns `true` → variants switch to `{ opacity: 1, y: 0 }` for both `initial` and `animate`, effectively a zero-transition render (Requirements 4.7, 11.1, 11.4).

**`About.tsx`**
- Reads content from `src/content/about.ts`.
- `id="about"`, `scroll-margin-top: 64px`.
- Section heading in `<h2>` (Requirement 5.5).
- Leadership card: portrait placeholder (a styled `<div>` with initials or silhouette, background `#D4C5A0`, `alt` text on a wrapping `<img>` or `role="img"` with `aria-label`), pastor name, title, tagline (Requirement 5.2–5.3).
- Desktop layout: body copy and leadership card side by side via CSS `display: grid; grid-template-columns: 1fr 1fr` at ≥768px (Requirement 9.4).

**`Gatherings.tsx`**
- Reads content from `src/content/gatherings.ts`.
- `id="gatherings"`, `scroll-margin-top: 64px`.
- Section heading in `<h2>` (Requirement 6.5).
- Renders each `GatheringItem` as a row: event name, day, time, and conditional "Members only" badge when `membersOnly: true` (Requirements 6.2–6.3).

**`Testimonials.tsx`**
- Reads content from `src/content/testimonials.ts`.
- `id="testimonials"`, `scroll-margin-top: 64px`.
- Section heading in `<h2>` (Requirement 7.4).
- Cards in a CSS grid: `grid-template-columns: repeat(3, 1fr)` at ≥768px, `grid-template-columns: 1fr` below (Requirements 7.5, 9.5).

**`Footer.tsx`**
- Reads content from `src/content/footer.ts`.
- `<footer>` semantic element (Requirement 8.4).
- Logo + site name identical to Navbar (Requirement 8.5).
- Renders address, service time summary, and fiction disclaimer (Requirements 8.1–8.3).

**`HomePage.tsx`**
- Composes `<Hero />`, `<About />`, `<Gatherings />`, `<Testimonials />` inside `<main id="main-content">`.

**`JoinPage.tsx`**
- Renders a `<main>` with centred "Registration opens soon" text (Requirement 12.3).

---

## Data Models

### Content Module Interfaces

**`src/content/nav.ts`**

```ts
export interface NavContent {
  siteName: string;
  links: Array<{ label: string; href: string }>;
  ctaLabel: string;
}

export const navContent: NavContent = { ... };
```

**`src/content/hero.ts`**

```ts
export interface HeroContent {
  headline: string;
  welcomeLine: string;
  scriptureText: string;
  scriptureReference: string;
  ctaLabel: string;
}

export const heroContent: HeroContent = { ... };
```

**`src/content/about.ts`**

```ts
export interface AboutContent {
  heading: string;
  body: string;
  pastorName: string;
  pastorTitle: string;
  pastorTagline: string;
}

export const aboutContent: AboutContent = { ... };
```

**`src/content/gatherings.ts`**

```ts
export interface GatheringItem {
  name: string;
  day: string;
  time: string;
  membersOnly?: boolean;
}

export const gatherings: GatheringItem[] = [ ... ];
```

**`src/content/testimonials.ts`**

```ts
export interface TestimonialItem {
  quote: string;
  attribution: string;
}

export const testimonials: TestimonialItem[] = [ ... ];
```

**`src/content/footer.ts`**

```ts
export interface FooterContent {
  addressLines: string[];
  serviceTimeSummary: string;
  disclaimer: string;
}

export const footerContent: FooterContent = { ... };
```

No content module may use `any`. All fields are concrete `string`, `string[]`, or `boolean` (Requirement 2.7).

### Design Tokens (CSS Custom Properties in `src/index.css`)

```css
:root {
  /* Colour */
  --color-bg: #F8F5EE;          /* ivory */
  --color-text: #1A2340;        /* deep navy */
  --color-text-muted: #4A5568;
  --color-accent: #B8954A;      /* muted gold */
  --color-accent-light: #D4C5A0;
  --color-surface: #FFFFFF;
  --color-border: #E2D9C8;

  /* Typography */
  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Inter', system-ui, sans-serif;

  /* Spacing */
  --navbar-height: 64px;
  --max-width: 1200px;
  --section-padding-y: 80px;
  --section-padding-x: 24px;
}
```

---

## Error Handling

**Font loading failure (Requirement 1.4):** The CSS font stack for `--font-heading` ends with `serif` and `--font-body` ends with `system-ui, sans-serif`. If Google Fonts is unreachable the page renders with the system fallback at the same size and line-height — layout is unaffected.

**Missing hero image (Requirement 4.5):** The hero background is a plain CSS `background-color` div with `aspect-ratio` set. There is no `<img>` to 404.

**Routing 404 (Requirements 12.4–12.5):** `vercel.json` and `public/_redirects` both rewrite all paths to `/index.html`, so a hard-refresh on `/join` reaches the app before the router runs.

**TypeScript strict mode:** `tsconfig.app.json` has `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax`. Deleting a file and leaving an orphaned import causes a compile error (Requirement 15.6).

**`prefers-reduced-motion` (Requirements 11.1, 11.4):** The `useReducedMotion` hook from Framer Motion is called at the top of every animated component. When it returns `true`, the `initial` variant is set to the same values as `animate`, so no visual transition occurs and no CSS transition runs. CSS transitions in `index.css` are wrapped in `@media (prefers-reduced-motion: no-preference)` so they also suppress automatically.

---

## Testing Strategy

### Why property-based testing does not apply

This feature is a React UI application. Its acceptance criteria cover HTML structure, CSS layout, accessibility attributes, routing configuration, and static text rendering. None of these involves a pure function over a large input space where 100 randomised iterations would discover additional defects compared with 2–3 targeted examples. Property-based testing is not appropriate here; it would add tooling overhead without meaningful coverage gain.

### Unit and Component Tests (Vitest + React Testing Library)

Each test references the requirement it covers.

**Content modules**
- Each content module exports a value that satisfies its TypeScript interface. TypeScript compilation itself enforces this — no runtime test needed beyond confirming the import resolves.

**Navbar**
- Renders Logo and site name (Requirement 3.1).
- Renders four nav links and the CTA button on desktop viewport (Requirement 3.2–3.3).
- Hides nav links and shows hamburger button at <768px (Requirement 3.5).
- Clicking the hamburger sets `aria-expanded="true"` and reveals the nav links (Requirement 3.6, 3.9).
- Clicking a nav link inside the open menu closes it (Requirement 3.7, aria-expanded returns `"false"`).
- `aria-label` on `<nav>` is "Main navigation" (Requirement 3.8).
- Hamburger `aria-label` toggles correctly (Requirement 3.10).

**Hero**
- Renders `<h1>` with the expected headline text (Requirement 4.1).
- Renders scripture text and reference (Requirement 4.3).
- Renders CTA button with correct label (Requirement 4.4).
- Animation wrapper has `opacity: 0` on mount when reduced motion is off; has `opacity: 1` immediately when `useReducedMotion` returns `true` (Requirements 4.6–4.7).

**Gatherings**
- Renders all three gathering items with correct name, day, and time (Requirement 6.2).
- The Friday Vigil item shows a "Members only" label (Requirement 6.3).

**Testimonials**
- Renders all three testimonial cards with correct quote and attribution (Requirement 7.2).

**Footer**
- Renders a `<footer>` element (Requirement 8.4).
- Contains the disclaimer text (Requirement 8.3).
- Contains Logo and site name (Requirement 8.5).

**Routing**
- Navigating to `/` renders `HomePage` content (Requirement 12.2).
- Navigating to `/join` renders "Registration opens soon" (Requirement 12.3).

### Accessibility Checks (axe-core via jest-axe or Vitest equivalent)

- Run axe against the full page render and assert zero violations (Requirement 10).
- Verify colour contrast passes 4.5:1 on the design tokens (Requirement 10.7) — can be validated statically with a contrast-ratio calculation in a test helper.

### Manual / Visual Checks

The following are verified manually or with browser DevTools, not automated:

| Check | Requirement |
|---|---|
| Fonts load from Google Fonts in network panel | 1.1 |
| Page has no horizontal scroll at 360px viewport | 9.1 |
| Visible focus rings appear on all interactive elements | 10.1 |
| "Skip to main content" link is visible on focus and moves focus to `<main>` | 10.3–10.4 |
| Framer Motion animations run smoothly with `prefers-reduced-motion: no-preference` | 11.2 |
| All CSS transitions are absent with `prefers-reduced-motion: reduce` | 11.1 |
| Hard-refresh on `/join` returns the app (not a 404) in Vercel/Netlify preview | 12.4–12.5 |
| Browser tab shows "The Meridian Fellowship" and the gold SVG favicon | 14.1–14.3 |
