# Requirements Document

## Introduction

Phase 1.5 adds seven atmospheric extras to the Meridian Fellowship site. All features appear before the horror reveal and must look like plausible, well-made church-website touches. They lay groundwork for the archive phase: prayer text is stored in React context, member count is in context, and both are readable by later phases. No data is sent over the network, no real personal data is collected, and all animations respect `prefers-reduced-motion`.

## Glossary

- **Tab**: The browser tab showing the Meridian Fellowship page.
- **Midnight Window**: Local time between 00:00 (inclusive) and 03:00 (exclusive).
- **CookieBanner**: The fixed bottom panel that requests cookie consent.
- **PrayerRequest**: The form section where a visitor types a prayer.
- **PrayerContext**: React context that stores the last submitted prayer text for the current session.
- **MembersContext**: React context that stores and exposes the current member count.
- **Heritage Section**: The supplementary section in About that lists the founding date and succession of pastors.
- **GatheringItem**: A single row in the Gatherings list (defined in `src/content/gatherings.ts`).
- **LIVE NOW Badge**: The gold pulsing pill shown beside the Friday Midnight Vigil row during the Midnight Window.
- **midnight-mode**: CSS class applied to `<body>` during the Midnight Window.
- **System**: The Meridian Fellowship React application running in the visitor's browser.
- **Hook**: A React custom hook (`use*` function) that encapsulates a side effect or derived state.
- **Content file**: A TypeScript file under `src/content/` that exports typed data; it must contain no JSX.

---

## Requirements

### Requirement 1: Tab Callback

**User Story:** As a visitor who switches away from the tab, I want the page title to change while I am away, so that the site's personality carries through even when I am not looking at it.

#### Acceptance Criteria

1. WHEN the browser fires a `visibilitychange` event and `document.visibilityState` is `"hidden"`, THE System SHALL set `document.title` to `"Come back…"` immediately (0 ms delay).
2. WHEN the tab has been hidden for 30 seconds, THE System SHALL update `document.title` to `"We're still waiting."`.
3. WHEN the browser fires a `visibilitychange` event and `document.visibilityState` is `"visible"`, THE System SHALL restore `document.title` to `"The Meridian Fellowship"` and cancel any pending timeout.
4. THE System SHALL implement this behaviour in a single custom hook exported from `src/hooks/useTabCallback.ts`, invoked once inside `src/App.tsx`.
5. THE System SHALL not render any visible UI element for this feature.

---

### Requirement 2: Midnight Mode

**User Story:** As a visitor browsing the site between midnight and 3 AM, I want subtle environmental changes to heighten the atmosphere, so that the site feels aware of the hour.

#### Acceptance Criteria

1. THE System SHALL implement a custom hook exported from `src/hooks/useMidnightMode.ts` that checks `new Date()` once on mount and returns `{ isMidnight: boolean }`.
2. WHILE `isMidnight` is `true`, THE System SHALL add the CSS class `midnight-mode` to `document.body`.
3. WHEN `isMidnight` becomes `false` (component unmount), THE System SHALL remove the CSS class `midnight-mode` from `document.body`.
4. THE `midnight-mode` class in `src/index.css` SHALL apply `filter: brightness(0.92)` to the `body` element.
5. WHILE `isMidnight` is `true`, THE System SHALL render a `"LIVE NOW"` badge alongside the Friday Midnight Vigil row in the `Gatherings` component.
6. THE `"LIVE NOW"` badge SHALL be styled as a gold pill with a pulsing dot animation.
7. WHERE `prefers-reduced-motion` is active, THE System SHALL suppress the pulsing dot animation on the `"LIVE NOW"` badge.
8. THE hook SHALL check the time only once on mount; it SHALL NOT set an interval or timer of its own.
9. THE `Gatherings` component SHALL call `useMidnightMode` to read `isMidnight`; it SHALL NOT duplicate the midnight check with its own `Date` call.

---

### Requirement 3 — Console Message (F3)

**User Story:** As a curious developer who opens DevTools, I want to see a styled message in the console, so that the experience has an extra layer of personality for those who look under the hood.

#### Acceptance Criteria

1. WHEN the application mounts, THE System SHALL log the message `"We see you looking. Most people never do."` to `console.log` using the `%c` format specifier.
2. THE log call SHALL apply CSS styles: `color: #B8954A; font-size: 14px; font-family: serif; font-style: italic`.
3. THE log call SHALL be placed inside a `useEffect` with an empty dependency array in `src/App.tsx`.
4. THE System SHALL NOT create a separate file for this feature.

---

### Requirement 4 — Cookie Banner (F4)

**User Story:** As a visitor arriving for the first time, I want to see a cookie consent banner, so that the site presents a veneer of regulatory compliance.

#### Acceptance Criteria

1. WHEN the `CookieBanner` component mounts AND `localStorage.getItem('meridian_cookie_consent')` returns `"accepted"`, THE System SHALL render nothing.
2. WHEN the `CookieBanner` component mounts AND `localStorage.getItem('meridian_cookie_consent')` does not return `"accepted"`, THE System SHALL render a fixed banner positioned at the bottom of the viewport.
3. WHEN the visitor clicks the Accept button, THE System SHALL call `localStorage.setItem('meridian_cookie_consent', 'accepted')` and remove the banner from the DOM.
4. THE Accept button SHALL be reachable and operable by keyboard (Tab to focus, Enter or Space to activate).
5. WHERE `prefers-reduced-motion` is not active, THE System SHALL animate the banner entering the viewport with a `translateY` slide-up transition over 300 ms.
6. WHERE `prefers-reduced-motion` is active, THE System SHALL display the banner immediately with no animation.
7. THE banner copy SHALL be sourced from `src/content/cookie.ts`; no strings SHALL be hardcoded in the component.
8. THE System SHALL mount `<CookieBanner />` inside `src/layout/Layout.tsx`, after the `<Footer />` element.
9. THE `src/content/cookie.ts` file SHALL export a `CookieContent` interface and a `cookieContent` constant matching the values specified in the brief.

---

### Requirement 5 — Prayer Request Box (F5)

**User Story:** As a visitor who wants to engage with the site, I want to submit a prayer request, so that I feel heard — and so the site can reference my words later in the archive phase.

#### Acceptance Criteria

1. THE System SHALL render a `<section id="prayer">` element with `scroll-margin-top: 64px` in `src/components/PrayerRequest/PrayerRequest.tsx`.
2. THE section SHALL contain a `<textarea>` and a "Submit prayer" button sourced from `src/content/prayer.ts`.
3. WHEN the visitor submits a non-empty prayer, THE System SHALL clear the `<textarea>` and display the confirmation message from `src/content/prayer.ts`.
4. WHEN the visitor submits a prayer, THE System SHALL call `setPrayer` from `PrayerContext` with the submitted text, storing it in React context.
5. THE System SHALL NOT send the prayer text via `fetch`, `XMLHttpRequest`, or any network request.
6. THE System SHALL NOT write the prayer text to `localStorage`, `sessionStorage`, or any browser storage API.
7. THE `src/features/prayer/PrayerContext.tsx` file SHALL export a `PrayerProvider` component and a `usePrayer` hook providing `{ prayer: string; setPrayer: (v: string) => void }`.
8. THE `src/main.tsx` file SHALL wrap the application in `<PrayerProvider>`.
9. THE `src/pages/HomePage.tsx` file SHALL render `<PrayerRequest />` after `<Testimonials />`.
10. THE `src/content/prayer.ts` file SHALL export a `PrayerContent` interface and a `prayerContent` constant matching the values specified in the brief.
11. THE `<textarea>` and submit button SHALL be reachable and operable by keyboard.

---

### Requirement 6 — Members Counter (F6)

**User Story:** As a visitor reading the Hero section, I want to see a member count, so that the site conveys an established, active community.

#### Acceptance Criteria

1. THE System SHALL create `src/features/members/MembersContext.tsx` exporting a `MembersProvider` component and a `useMembers` hook providing `{ count: number; increment: () => void }`.
2. THE initial value of `count` SHALL equal `INITIAL_MEMBER_COUNT` from `src/content/members.ts`.
3. THE `src/content/members.ts` file SHALL export `INITIAL_MEMBER_COUNT` with value `1203`.
4. THE `src/main.tsx` file SHALL wrap the application in `<MembersProvider>`.
5. THE `src/components/Hero/Hero.tsx` component SHALL read `count` from `MembersContext` via `useMembers` and render it below the welcome `<p>` element using `count.toLocaleString()`.
6. THE rendered text SHALL follow the pattern `"{count} members and growing"`.
7. THE System SHALL NOT create a separate component for the counter line; it SHALL be rendered directly inside `Hero.tsx`.

---

### Requirement 7 — Heritage (F7)

**User Story:** As a visitor reading the About section, I want to learn about the church's founding history and leadership lineage, so that the institution feels credible and deep-rooted.

#### Acceptance Criteria

1. THE `src/content/about.ts` file SHALL export a `ShepherdItem` interface with `name: string` and `years: string` fields.
2. THE `AboutContent` interface in `src/content/about.ts` SHALL be extended with the fields: `foundingDate: string`, `foundedYear: string`, `communityLine: string`, `shepherdsHeading: string`, and `shepherds: ShepherdItem[]`.
3. THE `aboutContent` constant SHALL include the values: `foundingDate: "6 June 1906"`, `foundedYear: "1906"`, `communityLine: "Serving the community since 6 June 1906"`, `shepherdsHeading: "Our shepherds since 1906"`, and the five shepherd entries specified in the brief.
4. THE `FooterContent` interface in `src/content/footer.ts` SHALL be extended with `estYear: string` and `estLabel: string` fields.
5. THE `footerContent` constant SHALL include `estYear: "1906"` and `estLabel: "Est. 1906"`.
6. THE `src/components/About/About.tsx` component SHALL render a `<div className="about__heritage">` block below the existing two-column section.
7. THE `about__heritage` block SHALL contain: a `<p>` with `communityLine`, an `<h3>` with `shepherdsHeading`, and an `<ol>` listing each shepherd's `name` and `years`.
8. THE `src/components/Footer/Footer.tsx` component SHALL render `footerContent.estLabel` as small text near the brand or logo area.
9. THE System SHALL NOT hardcode any copy in `About.tsx` or `Footer.tsx`; all text SHALL come from the content files.
