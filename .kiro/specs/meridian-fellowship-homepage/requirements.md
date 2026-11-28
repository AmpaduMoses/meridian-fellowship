# Requirements Document

## Introduction

Phase 1 of the Meridian Fellowship homepage: a fully professional, convincing church website with no horror elements. The page replaces the Vite starter template with a multi-section landing page including a navbar, hero, about, gatherings schedule, testimonials, and footer. All content is typed TypeScript data in `src/content`. The design follows the "before the reveal" aesthetic defined in the project steering files: ivory background, deep navy text, muted gold accents, Cormorant Garamond headings, and Inter body text. The site is fully responsive, keyboard-accessible, and respects `prefers-reduced-motion`.

## Glossary

- **App**: The root React component that composes all sections.
- **Navbar**: The top navigation bar containing the logo, site name, navigation links, and CTA button.
- **Hero**: The first full-width section below the navbar featuring the headline, welcome line, scripture quote, and CTA button.
- **About**: The section describing who the fellowship is, including a leadership card for the pastor.
- **Gatherings**: The section listing the weekly service schedule.
- **Testimonials**: The section displaying member quote cards.
- **Footer**: The bottom of the page containing the address, service times, and fiction disclaimer.
- **Content_Module**: A TypeScript file under `src/content/` exporting typed data consumed by a section component.
- **CTA_Button**: The "Become a member" call-to-action button that navigates to `/join`.
- **Logo**: An inline SVG depicting a cross inside a rising sun, rendered in muted gold (`#B8954A`).
- **Leadership_Card**: A UI card component displaying the pastor's name, title, and portrait placeholder.
- **Gathering_Item**: A single row in the gatherings schedule listing the event name, day, and time.
- **Testimonial_Card**: A UI card displaying a quote and the name of the member who gave it.
- **Hamburger_Menu**: A collapsed mobile navigation menu toggled by a button with a hamburger icon.

## Requirements

### Requirement 1: Typography and Font Loading

**User Story:** As a visitor, I want the site to load with the correct typography, so that the page feels warm and credible from the first paint.

#### Acceptance Criteria

1. THE App SHALL load Cormorant Garamond (weights 400 and 600) and Inter (weights 400 and 500) from Google Fonts via a `<link>` tag in `index.html`.
2. THE App SHALL apply Cormorant Garamond to all heading elements (`h1`–`h4`).
3. THE App SHALL apply Inter to all body text, navigation links, and button labels.
4. IF Google Fonts fails to load, THE App SHALL fall back to `serif` for headings and `system-ui, sans-serif` for body text.

---

### Requirement 2: Content Data Modules

**User Story:** As a developer, I want all site copy stored in typed TypeScript files, so that text is never hard-coded in components and can be updated in one place.

#### Acceptance Criteria

1. THE App SHALL store all navbar text, navigation link labels, and CTA label in `src/content/nav.ts` as a typed export.
2. THE App SHALL store all hero section text, including headline, welcome line, scripture text, scripture reference, and CTA label, in `src/content/hero.ts` as a typed export.
3. THE App SHALL store all about section text, including the section heading, body copy, pastor name, pastor title, and pastor tagline, in `src/content/about.ts` as a typed export.
4. THE App SHALL store all gatherings data, including event names, days, times, and any access notes, in `src/content/gatherings.ts` as a typed export of an array.
5. THE App SHALL store all testimonial data, including quote text and attribution name, in `src/content/testimonials.ts` as a typed export of an array.
6. THE App SHALL store all footer data, including address lines, service time summary, and fiction disclaimer, in `src/content/footer.ts` as a typed export.
7. WHEN a content module is imported, THE App SHALL accept no TypeScript `any` types in those modules.

---

### Requirement 3: Navbar

**User Story:** As a visitor, I want a persistent navigation bar, so that I can orient myself and reach any section from anywhere on the page.

#### Acceptance Criteria

1. THE Navbar SHALL display the Logo as an inline SVG to the left of the site name "The Meridian Fellowship".
2. THE Navbar SHALL display navigation links for Home, About, Gatherings, and Testimonials that scroll to the corresponding sections on the same page.
3. THE Navbar SHALL display a CTA_Button labelled "Become a member" that navigates to `/join`.
4. THE Navbar SHALL be fixed to the top of the viewport and remain visible during scroll.
5. WHEN the viewport width is below 768px, THE Navbar SHALL hide the navigation links and CTA_Button and display a Hamburger_Menu button instead.
6. WHEN the Hamburger_Menu button is activated, THE Navbar SHALL expand a full-width dropdown containing the navigation links and CTA_Button.
7. WHEN a navigation link inside the expanded Hamburger_Menu is activated, THE Navbar SHALL close the dropdown.
8. THE Navbar SHALL have an `aria-label="Main navigation"` on the `<nav>` element.
9. THE Hamburger_Menu button SHALL have an `aria-expanded` attribute that reflects the open or closed state of the menu.
10. THE Hamburger_Menu button SHALL have an `aria-label` of "Open navigation menu" when closed and "Close navigation menu" when open.
11. WHEN a user navigates by keyboard, THE Navbar SHALL show a visible focus ring on all interactive elements.

---

### Requirement 4: Hero Section

**User Story:** As a visitor, I want a welcoming hero section, so that I immediately understand what the fellowship is and feel invited to explore.

#### Acceptance Criteria

1. THE Hero SHALL display the headline "Find your place. Discover your purpose." as an `h1` element.
2. THE Hero SHALL display a short welcome line below the headline as a paragraph element.
3. THE Hero SHALL display the scripture quote "For now we see through a glass, darkly; but then face to face." attributed to "1 Corinthians 13:12 (KJV)" in a visually distinct styled block.
4. THE Hero SHALL display a CTA_Button labelled "Become a member" that navigates to `/join`.
5. THE Hero SHALL use a placeholder image of appropriate dimensions when a real hero background image is not available.
6. WHILE the page first loads, THE Hero SHALL animate the headline and body text into view with a soft fade-in transition.
7. WHERE `prefers-reduced-motion` is active, THE Hero SHALL skip the fade-in animation and render all content immediately at full opacity.
8. THE Hero SHALL have an `id="hero"` attribute to serve as a scroll anchor target.

---

### Requirement 5: About Section

**User Story:** As a visitor, I want to learn who the fellowship is and who leads it, so that I can decide whether to get involved.

#### Acceptance Criteria

1. THE About SHALL display a section heading and descriptive body copy drawn from `src/content/about.ts`.
2. THE About SHALL display a Leadership_Card for the pastor showing: a portrait placeholder image, the pastor name "Pastor Elias Wren", the pastor title, and the tagline "A faith that is truly lived."
3. THE Leadership_Card placeholder image SHALL have descriptive `alt` text.
4. THE About SHALL have an `id="about"` attribute to serve as a scroll anchor target.
5. THE About section heading SHALL use an `h2` element.

---

### Requirement 6: Gatherings Section

**User Story:** As a visitor, I want to see the weekly service schedule, so that I know when and where I can attend.

#### Acceptance Criteria

1. THE Gatherings SHALL display all Gathering_Items from `src/content/gatherings.ts`.
2. THE Gatherings SHALL render the following three events:
   a. "Sunday Worship" on Sunday at 10:00
   b. "Wednesday Fellowship Supper" on Wednesday at 18:30
   c. "Friday Midnight Vigil" on Friday at 00:00, labelled as "Members only"
3. WHEN a Gathering_Item is marked as members-only, THE Gatherings SHALL display a visible "Members only" label alongside that item.
4. THE Gatherings SHALL have an `id="gatherings"` attribute to serve as a scroll anchor target.
5. THE Gatherings section heading SHALL use an `h2` element.

---

### Requirement 7: Testimonials Section

**User Story:** As a visitor, I want to read experiences from current members, so that I feel confident the fellowship is genuine and welcoming.

#### Acceptance Criteria

1. THE Testimonials SHALL display all Testimonial_Cards from `src/content/testimonials.ts`.
2. THE Testimonials SHALL render the following three entries:
   a. Quote: "I came for one Sunday. I never wanted to leave." — Attribution: "Daniel R."
   b. Quote: "They found my family for me." — Attribution: "Grace A."
   c. Quote: "For the first time, someone knew exactly what I needed." — Attribution: "Martha K."
3. THE Testimonials SHALL have an `id="testimonials"` attribute to serve as a scroll anchor target.
4. THE Testimonials section heading SHALL use an `h2` element.
5. WHEN the page is viewed on a viewport narrower than 768px, THE Testimonials SHALL stack the Testimonial_Cards into a single column.

---

### Requirement 8: Footer

**User Story:** As a visitor, I want a footer with practical information, so that I can find the fellowship's location and confirm the site is a fiction project.

#### Acceptance Criteria

1. THE Footer SHALL display a fictional street address and city drawn from `src/content/footer.ts`.
2. THE Footer SHALL display a brief summary of service times.
3. THE Footer SHALL display the disclaimer text "The Meridian Fellowship is a fictional organisation created for creative purposes. No real church, person, or event is represented."
4. THE Footer SHALL use a `<footer>` semantic element.
5. THE Footer SHALL display the Logo and site name in the same style as the Navbar.

---

### Requirement 9: Responsive Layout

**User Story:** As a visitor on any device, I want the page to display correctly, so that I have a good experience whether I am on a phone, tablet, or desktop.

#### Acceptance Criteria

1. THE App SHALL render without horizontal scrolling on viewports from 360px wide.
2. THE App SHALL use a content maximum width of approximately 1200px, centred on the page.
3. WHEN the viewport width is below 768px, THE App SHALL display all multi-column sections in a single column.
4. WHEN the viewport width is 768px or above, THE App SHALL display the About section's body copy and Leadership_Card side by side.
5. WHEN the viewport width is 768px or above, THE App SHALL display the Testimonial_Cards in a row of up to three columns.

---

### Requirement 10: Keyboard Accessibility and ARIA

**User Story:** As a visitor who uses a keyboard or assistive technology, I want the site to be fully navigable, so that I can access all content and functionality without a pointer device.

#### Acceptance Criteria

1. THE App SHALL provide a visible focus ring on every interactive element when navigated by keyboard.
2. THE App SHALL use semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<article>`) appropriately throughout.
3. THE App SHALL include a "Skip to main content" link as the first focusable element on the page, visible on focus.
4. WHEN focus is on the "Skip to main content" link and the user activates it, THE App SHALL move focus to the `<main>` element.
5. THE App SHALL provide `aria-label` attributes on icon-only buttons and links.
6. THE App SHALL ensure every image has a non-empty `alt` attribute, or `alt=""` for purely decorative images.
7. THE App SHALL maintain a colour contrast ratio of at least 4.5:1 between body text and its background.

---

### Requirement 11: Motion and Animation

**User Story:** As a visitor who is sensitive to motion, I want animations to be suppressed when my system preference is set, so that the site does not cause discomfort.

#### Acceptance Criteria

1. WHEN `prefers-reduced-motion: reduce` is active, THE App SHALL disable all Framer Motion animations and CSS transitions, replacing them with instant state changes or zero-duration transitions.
2. WHEN `prefers-reduced-motion: no-preference` is set, THE App SHALL run soft fade and slide animations on section entry.
3. THE App SHALL not play audio automatically on page load.
4. WHERE Framer Motion `motion` components are used, THE App SHALL pass reduced-motion-aware variant configurations using the `useReducedMotion` hook.

---

### Requirement 12: Routing with react-router-dom

**User Story:** As a visitor, I want `/` to show the full homepage and `/join` to show a placeholder registration page, so that navigating or sharing the join URL works correctly without a 404.

#### Acceptance Criteria

1. THE App SHALL install and configure `react-router-dom` as a dependency and wrap the application in a `BrowserRouter`.
2. WHEN a visitor navigates to `/`, THE App SHALL render the full homepage composed of Navbar, Hero, About, Gatherings, Testimonials, and Footer.
3. WHEN a visitor navigates to `/join`, THE App SHALL render a page containing the Navbar and Footer with a centred message "Registration opens soon" between them.
4. THE App SHALL include a `vercel.json` file at the project root containing a rewrite rule that maps all paths to `/index.html`, so that a direct request to `/join` or a page refresh on `/join` does not return a 404.
5. THE App SHALL include a `public/_redirects` file containing a Netlify rewrite rule (`/* /index.html 200`) so that direct navigation to `/join` or a page refresh does not return a 404.
6. WHEN a CTA_Button labelled "Become a member" is activated, THE App SHALL navigate to `/join` using a `react-router-dom` `Link` component rather than a plain `<a>` tag.

---

### Requirement 13: Fixed Navbar — Scroll Anchor Offset

**User Story:** As a visitor, I want section headings to remain visible when I click an anchor link, so that the fixed navbar does not cover the top of the section I navigated to.

#### Acceptance Criteria

1. THE Hero, About, Gatherings, and Testimonials sections SHALL each apply a `scroll-margin-top` CSS property equal to the navbar height (64px) on the element that carries the corresponding `id` anchor attribute.
2. WHEN a desktop navigation link is activated and the page scrolls to its target section, THE App SHALL ensure the section heading is fully visible and not obscured by the fixed Navbar.
3. WHEN a navigation link inside the expanded Hamburger_Menu is activated and the page scrolls to its target section, THE App SHALL ensure the section heading is fully visible and not obscured by the fixed Navbar.

---

### Requirement 14: Page Title and Favicon

**User Story:** As a visitor, I want the browser tab to show the site name and a recognisable favicon, so that the tab is identifiable when multiple tabs are open.

#### Acceptance Criteria

1. THE App SHALL set the HTML `<title>` element in `index.html` to "The Meridian Fellowship".
2. THE App SHALL reference an SVG favicon in `index.html` using `<link rel="icon" type="image/svg+xml" href="/favicon.svg">`.
3. THE App SHALL replace the content of `public/favicon.svg` with an SVG depicting the Logo (cross inside a rising sun) rendered in muted gold (`#B8954A`).
4. THE App SHALL not reference the previous generic Vite favicon after this replacement.

---

### Requirement 15: Remove Vite Starter Files

**User Story:** As a developer, I want all Vite starter scaffolding removed, so that the codebase contains only project-relevant files and styles.

#### Acceptance Criteria

1. THE App SHALL delete `src/App.css` as part of this phase.
2. THE App SHALL delete `src/assets/react.svg` and `src/assets/vite.svg` as part of this phase.
3. WHEN any counter component or other Vite starter component file exists, THE App SHALL delete those files.
4. THE App SHALL remove any `import` statement that references `App.css` from all components.
5. THE App SHALL replace the contents of `src/index.css` with the project's global CSS reset, CSS custom properties (design tokens), and base typography styles, containing no Vite starter styles.
6. IF any component imports a deleted file after cleanup, THE App SHALL fail to compile, ensuring that deleted imports are not silently ignored.
