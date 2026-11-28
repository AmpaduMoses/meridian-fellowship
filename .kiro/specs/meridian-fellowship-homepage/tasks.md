# Implementation Plan: Meridian Fellowship Homepage

## Overview

Replaces the Vite starter template with a fully responsive, accessible, multi-section React church homepage. The build uses TypeScript, plain CSS (no Tailwind), Framer Motion for animations, and react-router-dom for routing. Tasks follow the agreed implementation order: project setup → static assets → content data → shared components → section components → pages → routing → accessibility polish → final cleanup.

## Tasks

- [x] 1. Project setup — dependencies, starter file removal, index.html, and global CSS
  - Install `react-router-dom` as a runtime dependency (`npm install react-router-dom`)
  - Remove Tailwind packages: run `npm uninstall tailwindcss @tailwindcss/vite` to drop both the runtime package and the Vite plugin from `package.json` and `node_modules`
  - Delete `src/App.css`, `src/assets/react.svg`, and `src/assets/vite.svg`
  - Update `index.html`: set `<title>` to "The Meridian Fellowship", replace the favicon `<link>` with `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`, and add Google Fonts `<link>` for Cormorant Garamond (weights 400, 600) and Inter (weights 400, 500)
  - Replace the entire contents of `src/index.css` with the global CSS reset, design-token custom properties, and base typography rules defined in the design document
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 14.1, 14.2, 15.1, 15.2, 15.4, 15.5_

- [ ] 2. Replace `public/favicon.svg` with the logo SVG
  - Overwrite `public/favicon.svg` with an inline SVG depicting a cross inside a rising sun arc, filled with `#B8954A`
  - Confirm the old generic Vite favicon reference is removed
  - _Requirements: 14.3, 14.4_

- [ ] 3. Add static rewrite config files for SPA routing
  - Create `vercel.json` at the project root with a rewrite rule mapping `"source": "/(.*)"` to `"destination": "/index.html"`
  - Create `public/_redirects` with the single line `/* /index.html 200`
  - _Requirements: 12.4, 12.5_

- [ ] 4. Create typed content modules in `src/content/`
  - [ ] 4.1 Create `src/content/nav.ts` — export `NavContent` interface and `navContent` object (siteName, links array, ctaLabel)
    - _Requirements: 2.1, 2.7_
  - [ ] 4.2 Create `src/content/hero.ts` — export `HeroContent` interface and `heroContent` object (headline, welcomeLine, scriptureText, scriptureReference, ctaLabel)
    - _Requirements: 2.2, 2.7_
  - [ ] 4.3 Create `src/content/about.ts` — export `AboutContent` interface and `aboutContent` object (heading, body, pastorName, pastorTitle, pastorTagline)
    - _Requirements: 2.3, 2.7_
  - [ ] 4.4 Create `src/content/gatherings.ts` — export `GatheringItem` interface and `gatherings` array with the three events (Sunday Worship, Wednesday Fellowship Supper, Friday Midnight Vigil with `membersOnly: true`)
    - _Requirements: 2.4, 2.7, 6.2_
  - [ ] 4.5 Create `src/content/testimonials.ts` — export `TestimonialItem` interface and `testimonials` array with the three entries (Daniel R., Grace A., Martha K.)
    - _Requirements: 2.5, 2.7, 7.2_
  - [ ] 4.6 Create `src/content/footer.ts` — export `FooterContent` interface and `footerContent` object (addressLines, serviceTimeSummary, disclaimer)
    - _Requirements: 2.6, 2.7, 8.3_

- [ ] 5. Create `src/components/Logo/Logo.tsx`
  - Implement as a React functional component with an optional `size` prop (number, default `32`)
  - Render an inline SVG (cross inside rising sun arc) using `width={size}` and `height={size}`, filled with `#B8954A`; no external file dependency
  - Export as named and default export so both Navbar and Footer can consume it without duplication
  - _Requirements: 3.1, 8.5, 14.3_

- [ ] 6. Create `src/layout/Layout.tsx`
  - Import `Navbar`, `Footer`, and `Outlet` from react-router-dom
  - Render `<Navbar />`, `<Outlet />`, `<Footer />` in order
  - This component is used as the `element` on the root `<Route>` so both child routes share the chrome
  - _Requirements: 12.1, 12.2, 12.3_

- [ ] 7. Create `src/components/Navbar/Navbar.tsx` and `Navbar.css`
  - [ ] 7.1 Implement desktop Navbar layout
    - Read content from `src/content/nav.ts`
    - Render `<Logo />` + site name on the left; nav links + CTA `<Link to="/join">` on the right
    - Wrap interactive content in `<nav aria-label="Main navigation">`
    - Apply `position: fixed; top: 0; width: 100%; z-index: 100; height: 64px` via `Navbar.css`
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.8_
  - [ ] 7.2 Implement mobile hamburger behaviour
    - Add `useState<boolean>` for `isOpen`
    - Below 768 px: hide nav links and CTA, show hamburger `<button>` with `aria-expanded={isOpen}` and toggling `aria-label`
    - Clicking the hamburger toggles `isOpen`; clicking any nav link inside the open menu calls `setIsOpen(false)`
    - _Requirements: 3.5, 3.6, 3.7, 3.9, 3.10_
  - [ ]* 7.3 Write unit tests for Navbar
    - Renders Logo and site name (Req 3.1)
    - Shows all nav links and CTA on desktop viewport (Req 3.2–3.3)
    - Hides nav links and shows hamburger at < 768 px (Req 3.5)
    - Clicking hamburger sets `aria-expanded="true"` and reveals links (Req 3.6, 3.9)
    - Clicking a nav link inside open menu closes the dropdown (Req 3.7)
    - `<nav>` has `aria-label="Main navigation"` (Req 3.8)
    - Hamburger `aria-label` toggles correctly (Req 3.10)
    - _Requirements: 3.1, 3.2, 3.3, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10_

- [ ] 8. Create `src/components/Footer/Footer.tsx` and `Footer.css`
  - [ ] 8.1 Implement Footer component
    - Read content from `src/content/footer.ts`
    - Render a `<footer>` element containing `<Logo />` + site name, address lines, service time summary, and the full disclaimer text
    - Mirror the logo/site-name styling used in the Navbar
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_
  - [ ]* 8.2 Write unit tests for Footer
    - Renders a `<footer>` element (Req 8.4)
    - Contains disclaimer text (Req 8.3)
    - Renders Logo and site name (Req 8.5)
    - _Requirements: 8.3, 8.4, 8.5_

- [ ] 9. Create `src/components/Hero/Hero.tsx` and `Hero.css`
  - [ ] 9.1 Implement Hero content and layout
    - Read content from `src/content/hero.ts`
    - Render `<h1>` headline, welcome `<p>`, scripture `<blockquote>` or `<figure>`, and CTA `<Link to="/join">`
    - Add background placeholder `<div>` with `background-color: rgba(44,58,90,0.15)` and `aspect-ratio: 16/9` constrained to viewport height
    - Set `id="hero"` and `scroll-margin-top: 64px` (via Hero.css)
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.8, 13.1_
  - [ ] 9.2 Implement Framer Motion fade-in with reduced-motion support
    - Call `useReducedMotion()` at component top
    - When false: wrap content in `motion.div` with `initial={{ opacity: 0, y: 24 }}`, `animate={{ opacity: 1, y: 0 }}`, `transition={{ duration: 0.6, ease: 'easeOut' }}`
    - When true: set both `initial` and `animate` to `{ opacity: 1, y: 0 }` (no visual transition)
    - Wrap any CSS transitions in `@media (prefers-reduced-motion: no-preference)` in `Hero.css`
    - _Requirements: 4.6, 4.7, 11.1, 11.2, 11.4_
  - [ ]* 9.3 Write unit tests for Hero
    - Renders `<h1>` with the expected headline text (Req 4.1)
    - Renders scripture text and reference (Req 4.3)
    - Renders CTA with correct label (Req 4.4)
    - Animation wrapper has `opacity: 0` on mount when reduced motion is off; `opacity: 1` immediately when `useReducedMotion` returns `true` (Req 4.6–4.7)
    - _Requirements: 4.1, 4.3, 4.4, 4.6, 4.7_

- [ ] 10. Create `src/components/About/About.tsx` and `About.css`
  - [ ] 10.1 Implement About component
    - Read content from `src/content/about.ts`
    - Set `id="about"` and `scroll-margin-top: 64px`
    - Render `<h2>` heading, body copy paragraph, and a Leadership Card containing: portrait placeholder `<div>` with `background: #D4C5A0`, `role="img"` with `aria-label` describing the placeholder, pastor name, title, and tagline "A faith that is truly lived."
    - Desktop layout (≥ 768 px): `display: grid; grid-template-columns: 1fr 1fr` via `About.css` media query
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 9.3, 9.4, 13.1_
  - [ ]* 10.2 Write unit tests for About
    - Renders `<h2>` heading (Req 5.5)
    - Renders pastor name "Pastor Elias Wren" (Req 5.2)
    - Leadership card placeholder has descriptive aria-label (Req 5.3)
    - _Requirements: 5.2, 5.3, 5.5_

- [ ] 11. Create `src/components/Gatherings/Gatherings.tsx` and `Gatherings.css`
  - [ ] 11.1 Implement Gatherings component
    - Read content from `src/content/gatherings.ts`
    - Set `id="gatherings"` and `scroll-margin-top: 64px`
    - Render `<h2>` heading and a list of rows, each showing event name, day, and time
    - Render a visible "Members only" badge when `item.membersOnly === true`
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 13.1_
  - [ ]* 11.2 Write unit tests for Gatherings
    - Renders all three gathering items with correct name, day, and time (Req 6.2)
    - Friday Midnight Vigil shows "Members only" label (Req 6.3)
    - _Requirements: 6.2, 6.3_

- [ ] 12. Create `src/components/Testimonials/Testimonials.tsx` and `Testimonials.css`
  - [ ] 12.1 Implement Testimonials component
    - Read content from `src/content/testimonials.ts`
    - Set `id="testimonials"` and `scroll-margin-top: 64px`
    - Render `<h2>` heading and a CSS grid of cards; each card shows quote text and attribution
    - Desktop (≥ 768 px): `grid-template-columns: repeat(3, 1fr)`; mobile: `grid-template-columns: 1fr`
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 9.3, 9.5, 13.1_
  - [ ]* 12.2 Write unit tests for Testimonials
    - Renders all three testimonial cards with correct quote and attribution (Req 7.2)
    - _Requirements: 7.2_

- [ ] 13. Create page components
  - [ ] 13.1 Create `src/pages/HomePage.tsx` — renders `<main id="main-content">` containing `<Hero />`, `<About />`, `<Gatherings />`, `<Testimonials />`
    - _Requirements: 10.2, 12.2_
  - [ ] 13.2 Create `src/pages/JoinPage.tsx` — renders `<main>` with centred "Registration opens soon" text
    - _Requirements: 12.3_

- [ ] 14. Rewrite `src/App.tsx` and update `src/main.tsx` for routing
  - [ ] 14.1 Wire up BrowserRouter and route tree
    - In `src/main.tsx`: wrap `<App />` in `<BrowserRouter>`
    - In `src/App.tsx`: replace all Vite starter content with `<Routes>`; define the root `<Route element={<Layout />}>` with two child routes: `index` → `<HomePage />` and `path="join"` → `<JoinPage />`
    - Remove the `import './App.css'` statement and all Vite starter imports
    - _Requirements: 12.1, 12.2, 12.3, 15.3, 15.4, 15.6_
  - [ ]* 14.2 Write routing tests
    - Navigating to `/` renders HomePage content (Req 12.2)
    - Navigating to `/join` renders "Registration opens soon" (Req 12.3)
    - _Requirements: 12.2, 12.3_

- [ ] 15. Add skip-to-content link and accessibility polish
  - [ ] 15.1 Implement skip link and focus styles
    - Insert a visually-hidden-until-focused "Skip to main content" `<a href="#main-content">` as the very first child of `<Layout />` before `<Navbar />`
    - In `src/index.css`, add `.skip-link` rule: visually hidden by default (`position: absolute; left: -9999px`), visible and positioned at top-left on `:focus`
    - Confirm every interactive element has a visible focus ring; add `outline` rules to `src/index.css` if needed
    - Confirm all images and icon-only controls carry `alt` or `aria-label`
    - Confirm colour contrast for `--color-text` on `--color-bg` meets 4.5:1 (can be verified statically)
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7_
  - [ ]* 15.2 Write accessibility tests
    - Run axe-core against full page render and assert zero violations (Req 10)
    - _Requirements: 10.1, 10.2, 10.3, 10.5, 10.6, 10.7_

- [ ] 16. Final cleanup and checkpoint
  - Confirm `src/App.css` does not exist and no file imports it
  - Confirm `src/assets/react.svg` and `src/assets/vite.svg` do not exist and no file imports them
  - Confirm `src/assets/hero.png` import has been removed from `App.tsx` (file may remain for future use)
  - Run `tsc --noEmit` to verify zero TypeScript errors; fix any orphaned imports caught by `noUnusedLocals`
  - Ensure all tests pass, ask the user if questions arise.
  - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.6_

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at logical breaks
- The design document intentionally excludes a Correctness Properties section (UI rendering / React components); no property-based tests are included — only unit and component tests
- Unit tests use Vitest + React Testing Library; accessibility tests use axe-core
- `react-router-dom` is not yet in `package.json` and must be installed in task 1 before any routing code is written

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2", "3"] },
    { "id": 2, "tasks": ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6"] },
    { "id": 3, "tasks": ["5"] },
    { "id": 4, "tasks": ["6"] },
    { "id": 5, "tasks": ["7.1"] },
    { "id": 6, "tasks": ["7.2"] },
    { "id": 7, "tasks": ["7.3", "8.1"] },
    { "id": 8, "tasks": ["8.2", "9.1"] },
    { "id": 9, "tasks": ["9.2"] },
    { "id": 10, "tasks": ["9.3", "10.1"] },
    { "id": 11, "tasks": ["10.2", "11.1"] },
    { "id": 12, "tasks": ["11.2", "12.1"] },
    { "id": 13, "tasks": ["12.2", "13.1", "13.2"] },
    { "id": 14, "tasks": ["14.1"] },
    { "id": 15, "tasks": ["14.2", "15.1"] },
    { "id": 16, "tasks": ["15.2"] },
    { "id": 17, "tasks": ["16"] }
  ]
}
```
