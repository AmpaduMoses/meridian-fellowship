# Requirements Document

## Introduction

Batch C completes the light-side homepage of The Meridian Fellowship, adds Kiro lore steering and report-only hooks, and hardens the app for judges' machines. The full brief is `docs/prompts/batch-c-homepage-hooks-robustness.md`. Canon comes from `docs/concept-bible.md`, `docs/lore-files.md`, `docs/escape-games.md`, `docs/exposed-and-clues.md` and `src/content/about.ts`. Nothing outside this brief changes.

The work has four parts:

1. Missing light-side sections: Home Visits, the Prayer page, and Stay connected (brief section 1).
2. Cookie banner, FAQ, Upcoming Events and the footer contact grid (brief section 1b).
3. Lore steering and hooks, with no application code (brief section 2).
4. Robustness: self-hosted fonts, lazy MediaPipe, routing, safe storage, CSS fallbacks, touch targets, audio, judge mode and an error boundary (brief section 3).

Constraints that apply to every requirement: all copy lives in `src/content`; nothing the player types is sent anywhere; every animation respects `prefers-reduced-motion`; every control works by keyboard with a visible focus style; the light side keeps its existing typography (`.label-caps`, `.quote-italic`, `.label-meta`) and the `LabelledField` rule for labelled values.

## Glossary

- **Homepage**: The light-side page at `/`, rendered by `src/pages/HomePage.tsx`.
- **Light_Side**: The pre-reveal site (Homepage, Prayer_Page, Join page, light-side footer and navbar).
- **Archive**: The post-reveal Antimeridian routes under `/antimeridian`.
- **Reveal**: The cross transformation screen that precedes the Archive.
- **Home_Visits_Section**: The Homepage section headed "Nobody at Meridian is ever alone."
- **Visit_Form**: The modal form opened by the "Request a visit" button.
- **Prayer_Page**: The light-side page at `/prayer`, with its own Navbar tab.
- **Prayer_Card**: A small cream card on the Prayer_Page showing a request, a first name or initial, a date, a candle and a ledger tick.
- **Prayer_Home_Card**: The small "Leave a prayer request" card on the Homepage that links to the Prayer_Page.
- **Prayer_Form**: The form on the Prayer_Page with a textarea, an optional first name and a "Light a candle" button.
- **Player_Prayer**: The prayer request the player submits, stored in sessionStorage under `meridian.prayer`.
- **Candle**: A CSS flame on a Prayer_Card with a gentle flicker.
- **Answered_Stamp**: A small red "Answered" stamp on a Prayer_Card.
- **Prayer_Ledger_Panel**: The "Prayer requests received" block on the Archive Correspondence page, under Earl's ledger.
- **Stay_Connected_Section**: The Homepage section holding the Newsletter_Card and the Watch_Live_Card.
- **Newsletter_Card**: The email field, "Subscribe" button and small line in Stay_Connected_Section.
- **Watch_Live_Card**: A card showing either the Live_Pill or the next-stream line.
- **Live_Pill**: The red "LIVE NOW" pill.
- **Live_Window**: Local time from 00:00 up to and excluding 03:00.
- **Cookie_Banner**: The slim fixed bar at the bottom of Light_Side pages reading "We use cookies to remember you. Forever."
- **FAQ_Section**: The accordion headed "Questions newcomers ask".
- **Events_Section**: The "Upcoming Events" strip directly under the Gatherings section.
- **Event_Card**: One card in the Events_Section.
- **Vigil_Card**: The Friday Midnight Vigil Event_Card.
- **Contact_Grid**: The six-column band at the top of the Footer.
- **Giving_Modal**: The modal opened by "Give online".
- **Sermons_Modal**: The modal opened by "Listen".
- **Bound_State**: The state in which `meridian.bound` is set in sessionStorage.
- **Judge_Mode**: The mode enabled by the query string `?demo=1`.
- **Lore_Steering**: The file `.kiro/steering/lore.md`.
- **Hook**: A JSON file in `.kiro/hooks/` that reports findings and edits nothing.
- **Mojibake**: Corrupted text such as the sequences "Â" and "â€".
- **Safe_Storage**: A wrapper around sessionStorage that catches every exception and returns a default value.
- **Mirror_Room**: The archive screen where the player makes the sign of the cross.
- **MediaPipe_Loader**: The code that loads MediaPipe hand and face tracking.
- **Error_Boundary**: A React error boundary wrapping the Archive routes.
- **Touch_Target**: Any interactive control.
- **App**: The whole Meridian web application.

## Requirements

### Requirement 1: Home Visits section

**User Story:** As a visitor, I want to read about home visits and request one, so that the church feels caring and I can see how members are looked after.

#### Acceptance Criteria

1. THE Home_Visits_Section SHALL display the headline "Nobody at Meridian is ever alone."
2. THE Home_Visits_Section SHALL display the text "Our Pastoral Care team visits members at home, in hospital and after a loss. Volunteers bring soup when you're ill, drive you to appointments, and sit with you on hard days."
3. THE Home_Visits_Section SHALL display a button labelled "Request a visit".
4. WHEN the visitor activates the "Request a visit" button, THE App SHALL open the Visit_Form as a modal dialog and move keyboard focus into the dialog.
5. THE Visit_Form SHALL contain four labelled inputs: "Your address", "Who lives with you", "The best time to visit" and "Do you have family nearby who check on you?".
6. WHEN the visitor submits the Visit_Form, THE App SHALL replace the form with a gentle confirmation message and send no network request.
7. WHILE the Visit_Form is open, THE App SHALL close the dialog on the Escape key and return focus to the "Request a visit" button.
8. THE App SHALL keep the Visit_Form field values in component state only and discard them when the dialog closes.
9. THE App SHALL read all Home_Visits_Section and Visit_Form copy from `src/content`.

### Requirement 2: Prayer page, navigation and Homepage card

**User Story:** As a visitor, I want a calm prayer page reachable from the menu and the homepage, so that I can read and leave prayer requests.

#### Acceptance Criteria

1. THE App SHALL serve the Prayer_Page at the route `/prayer`.
2. THE Navbar SHALL include a "Prayer" tab that links to `/prayer` and shows the active state while the route is `/prayer`.
3. THE Homepage SHALL display the Prayer_Home_Card with the heading "Leave a prayer request" and a link to `/prayer`.
4. THE Prayer_Page SHALL render a warm, calm, candlelit wall of Prayer_Cards on a cream background that uses the Light_Side design tokens.
5. THE Prayer_Page SHALL display exactly ten pre-existing Prayer_Cards before the player submits a request.
6. THE Prayer_Page SHALL include the following six Prayer_Cards verbatim: "For my mum's operation on Tuesday." (Grace A., 2024); "That my brother stops worrying about me. I am happy here." (R., September 1983); "For the new girl at the welcome table, that she settles in." (Martha K., November 1998); "That I find work, and somewhere to stay." (D., 2019); "For my sister. She hasn't written." (anonymous, 2009); "Thank you for the casserole, Deacon Earl." (H., 2022).
7. THE Prayer_Page SHALL include four further Prayer_Cards written in the same short, gentle voice, covering illness, exams, loneliness and a new city, each with an initial or first name and a year no later than the current year.
8. THE Prayer_Page SHALL show a Candle and a small ledger tick on every Prayer_Card.
9. THE Prayer_Page SHALL show an Answered_Stamp on the card from "R., September 1983" and on the card from "anonymous, 2009".
10. WHERE the visitor has enabled `prefers-reduced-motion`, THE Candle SHALL render as a static flame with no flicker animation.
11. THE App SHALL read all Prayer_Page and Prayer_Home_Card copy from `src/content`.

### Requirement 3: Prayer form and player card

**User Story:** As a visitor, I want to leave my own prayer request and see it on the wall, so that the site feels responsive to me.

#### Acceptance Criteria

1. THE Prayer_Form SHALL display the heading "Leave a prayer request. We read every one."
2. THE Prayer_Form SHALL contain a required textarea, an optional first-name input and a submit button labelled "Light a candle".
3. IF the textarea is empty or contains only whitespace when the visitor submits, THEN THE Prayer_Form SHALL show an inline error message and keep keyboard focus on the textarea.
4. WHEN the visitor submits a non-empty Player_Prayer, THE App SHALL add the Player_Prayer as the first Prayer_Card on the wall with a lit Candle.
5. WHEN the visitor submits a non-empty Player_Prayer, THE App SHALL display the line "We'll be praying for you, and we'll remember."
6. WHEN the visitor submits a non-empty Player_Prayer, THE App SHALL save the text and the optional first name in sessionStorage under the key `meridian.prayer` through Safe_Storage.
7. WHEN the Prayer_Page loads and `meridian.prayer` holds a valid saved prayer, THE App SHALL show that prayer as the first Prayer_Card.
8. IF `meridian.prayer` holds malformed data, THEN THE App SHALL ignore the stored value and show only the ten pre-existing Prayer_Cards.
9. THE App SHALL send the Player_Prayer to no server and no third party.
10. FOR ALL valid Player_Prayer values, saving then loading through Safe_Storage SHALL produce an equal Player_Prayer (round-trip property).
11. WHILE the App is in Bound_State, THE Prayer_Page SHALL show an Answered_Stamp on the Player_Prayer card.

### Requirement 4: Archive prayer payoff

**User Story:** As a player, I want my prayer to reappear in the archive with Earl's note, so that the reveal feels personal.

#### Acceptance Criteria

1. WHERE a Player_Prayer exists, THE Archive Correspondence page SHALL display a Prayer_Ledger_Panel titled "Prayer requests received" under Earl's ledger.
2. THE Prayer_Ledger_Panel SHALL show the Player_Prayer text in a typed, record-style presentation.
3. WHERE the player answered "Yes" to "Do you live alone?", THE Prayer_Ledger_Panel SHALL show Earl's handwritten note "Lives alone? Check." beside the Player_Prayer.
4. WHERE the player answered "No" to "Do you live alone?", THE Prayer_Ledger_Panel SHALL show Earl's handwritten note "Family nearby. Patience." beside the Player_Prayer.
5. IF no answer to "Do you live alone?" is stored, THEN THE Prayer_Ledger_Panel SHALL show the note "Lives alone? Check."
6. IF no Player_Prayer exists, THEN THE Archive Correspondence page SHALL omit the Prayer_Ledger_Panel.
7. THE Prayer_Ledger_Panel SHALL present the player's prayer, the first name and Earl's note as separate labelled lines using `LabelledField`.
8. THE App SHALL read the Prayer_Ledger_Panel copy from `src/content`.

### Requirement 5: Stay connected and Watch Live

**User Story:** As a visitor, I want a newsletter signup and a live-stream card, so that I can stay in touch with the church.

#### Acceptance Criteria

1. THE Stay_Connected_Section SHALL display the Newsletter_Card beside the Watch_Live_Card on viewports of 768px width and above, and stacked on narrower viewports.
2. THE Newsletter_Card SHALL contain a labelled email input, a button labelled "Subscribe" and the line "We'll always know where to find you."
3. WHEN the visitor submits the Newsletter_Card, THE App SHALL show a short thank-you message and send no network request.
4. IF the email input holds a value that is not a syntactically valid email address when the visitor submits, THEN THE Newsletter_Card SHALL show an inline error message.
5. THE App SHALL discard the entered email address on submit and keep no copy in any storage.
6. WHILE the local time is inside the Live_Window, THE Watch_Live_Card SHALL display the Live_Pill reading "LIVE NOW".
7. WHILE the local time is outside the Live_Window, THE Watch_Live_Card SHALL display "Next stream: Sunday 10:00" and no Live_Pill.
8. WHILE the page is open, THE Watch_Live_Card SHALL re-evaluate the Live_Window at least once every 60 seconds using a single shared timer.
9. FOR ALL local times, THE live-window function SHALL return true for 00:00 through 02:59 inclusive and false otherwise (boundary property).
10. THE Live_Pill SHALL not flash or animate in a way that exceeds the flashing limits in `safety.md`.

### Requirement 6: Cookie banner

**User Story:** As a visitor, I want a cookie notice, so that the site looks like a normal church site, while the wording hints at the horror.

#### Acceptance Criteria

1. WHEN a visitor opens a Light_Side page and `meridian.cookies` is not "accepted", THE Cookie_Banner SHALL appear as a slim bar fixed to the bottom of the viewport.
2. THE Cookie_Banner SHALL display the text "We use cookies to remember you. Forever."
3. THE Cookie_Banner SHALL contain exactly one button, labelled "Accept", with a height of at least 44px, and no Decline button and no settings link.
4. WHEN the visitor activates "Accept", THE Cookie_Banner SHALL hide and THE App SHALL save the value "accepted" under `meridian.cookies` in sessionStorage through Safe_Storage.
5. WHEN a Light_Side page loads and `meridian.cookies` equals "accepted", THE App SHALL not show the Cookie_Banner.
6. THE Cookie_Banner SHALL not trap keyboard focus and SHALL not prevent interaction with the page behind it.
7. WHILE the visitor is on an Archive route or the Reveal, THE App SHALL not show the Cookie_Banner.
8. THE App SHALL read the Cookie_Banner copy from `src/content`.

### Requirement 7: FAQ section

**User Story:** As a newcomer, I want a FAQ, so that I can find answers about services, membership and the pastor.

#### Acceptance Criteria

1. THE FAQ_Section SHALL appear on the Homepage after the Testimonials section and before the Martha note.
2. THE FAQ_Section SHALL display the heading "Questions newcomers ask".
3. THE FAQ_Section SHALL contain seven items with these questions in this order: "What time are services?", "Do I need to be a member to come?", "I'm new to Ashford Cross and I don't know anyone. Is that all right?", "Is there a dress code?", "How old is Pastor Elias?", "Why does the Vigil start at midnight?", "How do I cancel my membership?".
4. THE FAQ_Section SHALL display the answer text for each item exactly as written in section 1b of the brief.
5. THE FAQ_Section SHALL render each question as a button with an `aria-expanded` attribute that reflects the open state.
6. WHEN the visitor activates a closed item, THE FAQ_Section SHALL open that item and close any other open item.
7. WHEN the visitor activates the open item, THE FAQ_Section SHALL close that item.
8. THE FAQ_Section SHALL allow every item to be operated with the Enter and Space keys.
9. FOR ALL sequences of item activations, THE FAQ_Section SHALL have at most one open item (invariant).
10. THE App SHALL read the FAQ_Section copy from `src/content`.

### Requirement 8: Upcoming Events section

**User Story:** As a visitor, I want to see the next events, so that I know when I can visit.

#### Acceptance Criteria

1. THE Events_Section SHALL appear directly under the Gatherings section with the heading "Upcoming Events" and a short centred rule beneath.
2. THE Events_Section SHALL show four Event_Cards in one row on wide viewports, a 2x2 grid on tablet viewports and one column on phone viewports.
3. THE Events_Section SHALL display Event_Cards in this order: Sunday Worship, Choir Practice, Youth Night, Friday Midnight Vigil.
4. THE Event_Card for Sunday Worship SHALL show the next Sunday, "10:00 to 11:30", the line "Come as you are." and the image `congregation-light.webp`.
5. THE Event_Card for Choir Practice SHALL show the next Thursday, "19:00 to 20:30", the line "Led by Brother Dmitri. No experience needed." and the image `life-choir.webp`.
6. THE Event_Card for Youth Night SHALL show the next Saturday, "18:00 to 21:00", the line "Come for dinner. Just once." and the image `life-prayer-field.webp`.
7. THE Vigil_Card SHALL show the next Friday, the time "00:00 to" with no end time, the line "Members only. Every week since 1906." and a dark background with a single candle drawn in CSS or inline SVG instead of a photo.
8. WHILE the App is in Bound_State, THE Vigil_Card SHALL show the line "We've saved you a seat." in place of "Members only. Every week since 1906."
9. THE Event_Card SHALL show a greyscale photo on top, a coloured footer band holding the title, a calendar icon and the date and time, and one short line.
10. THE Events_Section SHALL compute each date as the next occurrence of the stated weekday on or after today's local date, so that no displayed date is in the past.
11. FOR ALL reference dates and all four weekdays, THE next-weekday function SHALL return a date that is on or after the reference date, has the requested weekday, and is fewer than 7 days after the reference date (invariant).
12. THE Events_Section SHALL not include a Wednesday supper card or a Wednesday supper photo.
13. THE App SHALL read the Events_Section copy from `src/content`.

### Requirement 9: Footer contact grid

**User Story:** As a visitor, I want contact details and quick actions in the footer, so that I can reach the church.

#### Acceptance Criteria

1. THE Footer SHALL display the Contact_Grid at the top, above the existing address and disclaimer, on a dark grey band.
2. THE Contact_Grid SHALL show six columns on wide viewports, three on tablet viewports and two on phone viewports.
3. THE Contact_Grid SHALL give each column an inline-SVG line icon, a bold serif title and one small grey line.
4. THE Contact_Grid SHALL show the "Email" column with the plain text "office@meridianfellowship.church" and no mailto link.
5. THE Contact_Grid SHALL show the "Call Us" column with the text "(413) 555-0606" and no tel link.
6. THE Contact_Grid SHALL show the "Find Us" column with the text "Church Street, Ashford Cross, Massachusetts".
7. THE Contact_Grid SHALL show the "Giving" column with a "Give online" button.
8. WHEN the visitor activates "Give online", THE App SHALL open the Giving_Modal with the text "Give as the Lord has prospered you." and five amount options: "$10", "$25", "$50", "$100" and "Everything".
9. WHEN the visitor chooses an amount in the Giving_Modal, THE Giving_Modal SHALL display "Thank you. We'll be in touch." and process no payment and send no request.
10. THE Contact_Grid SHALL show the "Sermons" column with a "Listen" button.
11. WHEN the visitor activates "Listen", THE App SHALL open the Sermons_Modal listing, with dates, these titles: "Come As You Are", "The Lost Sheep", "Leaving Is a Kind of Dying", "Your Family Will Understand One Day", "A Seat Is Always Saved".
12. THE Sermons_Modal SHALL include no audio element.
13. THE Contact_Grid SHALL show the "Watch Live" column that follows the same Live_Window rule as the Watch_Live_Card, showing the Live_Pill inside the window and "Next stream: Sunday 10:00" outside it.
14. WHILE a modal from this requirement is open, THE App SHALL close the modal on the Escape key and return focus to the control that opened it.
15. THE Footer SHALL keep "Est. 1906" and the existing disclaimer.
16. THE App SHALL give every interactive control in the Contact_Grid and its modals a target size of at least 44 by 44 CSS pixels.
17. THE App SHALL read the Contact_Grid and modal copy from `src/content`.

### Requirement 10: Lore steering

**User Story:** As the developer, I want a lore steering file, so that future Kiro sessions follow the canon.

#### Acceptance Criteria

1. THE Lore_Steering SHALL exist at `.kiro/steering/lore.md` and be included in every Kiro session.
2. THE Lore_Steering SHALL summarise the setting (Ashford Cross, Massachusetts), the founding date of 6 June 1906 and the member counts 114,203 and 114,204.
3. THE Lore_Steering SHALL list the five shepherd names with years: Rev. Josiah Marlowe 1906, Rev. Augustin Hale 1931, Rev. Silas Crane 1958, Rev. Thomas Wren 1984, Pastor Elias Wren 2011.
4. THE Lore_Steering SHALL name `src/content/about.ts` as the source of truth for the Lightbearers.
5. THE Lore_Steering SHALL list the six shard ids (the-wolf, the-last-supper, the-kiss, the-denial, the-trial, peters-cross), their hiding places and name `docs/exposed-and-clues.md` as the source.
6. THE Lore_Steering SHALL state that scripture is quoted exactly from the KJV and that Lucia misquotes on purpose.
7. THE Lore_Steering SHALL state the labelled-field rule and the join-first rule.
8. THE Lore_Steering SHALL state the safety rules: glitches last 250ms or less, are at least 6 seconds apart, never flash rapidly, and respect reduced motion.
9. THE Lore_Steering SHALL state the privacy rules: nothing is sent anywhere and webcam video stays on the device.
10. THE Lore_Steering SHALL contain no statement that contradicts `docs/concept-bible.md`, `docs/lore-files.md` or `docs/escape-games.md`, and SHALL prefer the newer documents where they differ.

### Requirement 11: Kiro hooks

**User Story:** As the developer, I want narrowly scoped report-only hooks, so that I catch lore, scripture, encoding, safety and layout mistakes without automatic edits.

#### Acceptance Criteria

1. THE App SHALL provide six Hooks in `.kiro/hooks/`: lore guard, scripture guard, encoding guard, safety guard, layout guard and commit reminder.
2. THE lore guard SHALL run on save of files matching `src/content/**` and report contradictions with the Lore_Steering.
3. THE scripture guard SHALL run on save of `src/**/*.ts` and `src/**/*.tsx` files that contain KJV quotations and report quotations that differ from the KJV text.
4. THE scripture guard SHALL ignore Lucia's notes and Lucia's game, because those misquote on purpose.
5. THE encoding guard SHALL report any Mojibake found in a saved source file.
6. THE safety guard SHALL run on save of CSS files and animation files and report glitch durations above 250ms, glitch intervals below 6 seconds, more than 3 flashes per second, large bright full-screen flashes and animations without a `prefers-reduced-motion` fallback.
7. THE layout guard SHALL report labelled fields joined on one line, such as "Joined:" and "Leaves:" in one string.
8. WHEN the agent finishes a task, THE commit reminder SHALL summarise the changes and suggest a git commit message.
9. THE six Hooks SHALL only report findings and SHALL make no edit to any file.
10. THE App SHALL include no application code changes for requirement 10 or requirement 11.

### Requirement 12: Self-hosted fonts

**User Story:** As a judge, I want the site to work offline from other domains, so that it loads reliably on any machine.

#### Acceptance Criteria

1. THE App SHALL serve every web font from `public/fonts/` through `@font-face` rules with `font-display: swap`.
2. THE App SHALL remove every Google Fonts `<link>` and `@import` from `index.html` and the stylesheets.
3. WHEN a page loads, THE App SHALL make no network request to a domain other than its own origin.
4. THE App SHALL provide a local font file for each family used: Cormorant Garamond, Inter, Cinzel, IBM Plex Mono, Petit Formal Script and the other families already used by the existing styles.

### Requirement 13: MediaPipe loading and camera handling

**User Story:** As a player, I want the camera features to load only when I ask and to fall back gracefully, so that the Mirror Room always works.

#### Acceptance Criteria

1. THE MediaPipe_Loader SHALL begin loading only after the player activates "Begin" in the Mirror_Room.
2. WHEN the MediaPipe_Loader starts, THE MediaPipe_Loader SHALL try the GPU delegate first and the CPU delegate if the GPU delegate fails.
3. IF the MediaPipe_Loader raises any error or does not finish within 10 seconds, THEN THE Mirror_Room SHALL switch to the click fallback for the sign of the cross.
4. WHEN the player leaves the Mirror_Room, THE Mirror_Room SHALL stop every camera media track.
5. THE Mirror_Room SHALL keep video on the device and send no frame to any server.

### Requirement 14: Routing, storage and CSS fallbacks

**User Story:** As a judge, I want deep links, private browsing and older browsers to work, so that the experience never breaks.

#### Acceptance Criteria

1. THE App SHALL provide a `vercel.json` that rewrites every route to `/index.html`.
2. THE App SHALL keep `public/_redirects`.
3. THE App SHALL route every sessionStorage and localStorage access through Safe_Storage, wrapped in try/catch with a safe default.
4. IF storage is unavailable or throws, THEN THE App SHALL continue to work using in-memory values.
5. THE App SHALL declare a plain hex or rgba fallback value before every use of `color-mix()` or `oklch()`.
6. THE App SHALL declare `100vh` as a fallback before every use of `100dvh`.
7. THE App SHALL give every interactive Touch_Target a size of at least 44 by 44 CSS pixels.
8. THE App SHALL lay out without horizontal scrolling or clipped content at viewport widths of 375px, 768px and 1440px.

### Requirement 15: Audio safety

**User Story:** As a player, I want sound to wait for my click and be mutable, so that nothing startles me.

#### Acceptance Criteria

1. THE App SHALL start no sound before the player's first click.
2. THE App SHALL display a mute toggle at all times.
3. IF an audio file is missing or fails to load, THEN THE App SHALL continue without sound and show no error to the player.

### Requirement 16: Judge mode

**User Story:** As a judge, I want shortcuts, so that I can review the full experience quickly.

#### Acceptance Criteria

1. WHEN the URL contains `?demo=1`, THE App SHALL enable Judge_Mode and store the flag in sessionStorage through Safe_Storage.
2. WHILE Judge_Mode is enabled, THE App SHALL show a small toggle labelled "Demo: show shard locations".
3. WHILE Judge_Mode is enabled, THE App SHALL show a "Skip to The Way Out" link.
4. WHEN the judge activates "Skip to The Way Out", THE App SHALL navigate to the Way Out page.
5. WHILE Judge_Mode is enabled and no player name is stored, THE App SHALL use the name "[unrecorded]" and record nothing.
6. THE README SHALL document Judge_Mode under a heading "For judges".

### Requirement 17: Archive error boundary

**User Story:** As a player, I want a calm message if the archive crashes, so that I can get home.

#### Acceptance Criteria

1. THE Error_Boundary SHALL wrap every Archive route.
2. IF a rendering error occurs inside an Archive route, THEN THE Error_Boundary SHALL display the text "The archive is closed for now." and a link to the Homepage.
3. WHEN a rendering error occurs, THE Error_Boundary SHALL show the fallback and send no error report to any server.

### Requirement 18: Verification and reporting

**User Story:** As the developer, I want checks and an honest report at the end, so that I know what shipped.

#### Acceptance Criteria

1. THE App SHALL pass `tsc` with no errors, the test suite with no failures, `eslint` with no errors and `vite build` successfully.
2. THE App SHALL include unit tests for the Live_Window function, the next-weekday function, the FAQ single-open invariant, the Player_Prayer storage round-trip, the cookie banner accept flow, and the Prayer_Ledger_Panel note selection.
3. WHEN the build completes, THE final report SHALL list the bundle sizes from the build output.
4. THE final report SHALL list every item from the brief that was not completed.
5. THE App SHALL introduce no `any` type in new code.
6. THE App SHALL contain no mojibake in new or changed files.
