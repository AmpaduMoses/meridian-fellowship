# Requirements Document

## Introduction

Phase 3: The Antimeridian archive. It covers Acts 4 and 5 of the story (the archive, the escape and the ending). This spec ports the dark side of the site, the secret archive of The Antimeridian, from the Lovable mock-up in `lovable-reference/` into our React + TypeScript + Vite + react-router-dom application. The mock-up is a visual and content reference only. Nothing from its TanStack, Tailwind, shadcn/ui, Lovable error-reporting or bun setup is carried over.

The archive is 14 core routes plus 2 deferred trial routes (16 in total), 6 shared component groups and 5 pure rule modules (`shatteredWindow`, `mirrorRite`, `wayOut`, `member`, `signOfCross`):

- Home (the shattered window), Archives, Writings, Rituals, Correspondence, Shepherds, Lightbearers, Exposed, Mirror Room, Membership.
- The Way Out hub and its three trials: Examination, Bell, Watchers. The Bell and Watchers trials are deferred (optional tasks): the Way Out hub, the Mirror Room and both endings work without them, using the Examination door or Door 4 alone.
- A Mirror Room with a click fallback and an optional local webcam check of the sign of the cross (Requirement 37).
- Two endings: Daylight (the escape) and Kept (the binding).
- Shared chrome, ornaments, six-shard counter, stained window, church grounds map, and member record.

Four fixes requested by the product owner override the reference where they differ: the Exposed wall (the SAME MAN card and the hidden Trial shard in the thread knot), the Antimeridian title font, Lucia's three notes, and the Lightbearers data source. Those are Requirements 17 and 18 (Exposed wall and SAME MAN card), 3 (title font), 16 (Lucia's notes) and 20 (Lightbearers) respectively, and are repeated where other requirements touch them.

All content is fiction. No real personal data is collected, no answers leave the browser, and the light side (Phase 1 homepage, Phase 1.5 extras, Phase 2 signup) is not changed.

## Glossary

- **Archive**: The set of dark-side routes mounted under the Archive_Base_Path.
- **Archive_Base_Path**: The URL prefix `/antimeridian`. The reference uses `/` for its dark home, which is already taken by the light-side homepage in our app.
- **Archive_Router**: The nested react-router-dom route group that serves the Archive inside the existing `src/App.tsx` route table.
- **Archive_Layout**: The route element that wraps every Archive route. It provides the Shard_Store, Member_Store and sound state, sets the `am-body` class on `document.body`, and renders the matched page.
- **Archive_Root**: The outermost element rendered by the Archive_Shell, carrying the CSS class `am-root`. All dark-side tokens and selectors are scoped to it.
- **Archive_Stylesheet**: `src/styles/antimeridian.css`. It holds dark-side tokens, `@font-face` rules, utility classes and keyframes. Every selector is scoped under `.am-root` or prefixed `am-`.
- **Archive_Shell**: The shared page chrome component (`PageShell`): header, footer, candle glow, smoke, dust, shard counter, sound toggle and leave control.
- **Light_Side**: Every existing page, component, content file and style of the Meridian Fellowship homepage, signup and extras, including `src/index.css`.
- **Content_Files**: Typed TypeScript data files under `src/content/archive/` that hold every string of archive copy, lore, verse and quiz data. They contain no JSX.
- **Reference**: The folder `lovable-reference/`.
- **Rules_Module**: A pure TypeScript module under `src/features/archive/rules/` with no React and no DOM access.
- **Window_Rule**: The Rules_Module function `windowProgress` that counts recovered shards and decides whether The Way Out opens.
- **Rite_Rule**: The Rules_Module function `riteOutcome` that maps four mirror touches to an outcome.
- **Trial_Rules**: The Rules_Module functions `answerExamination`, `bellAnswer` and `watchersProgress`.
- **Panel**: One of the six lancets of the stained window. Each Panel has an id, a name, a hiding room and one Shard.
- **Shard**: A concealed trigger on an archive page. Activating it recovers the matching Panel.
- **Shard_Store**: The React context that holds the set of recovered Panel ids in memory.
- **Shard_Counter**: The fixed on-screen text "Shards recovered: N of 6".
- **Member_Store**: The React context holding the visitor's full name and the time the visitor joined, in memory only.
- **Stained_Window**: The SVG component that draws the six-panel shattered window.
- **Church_Grounds**: The SVG map component of the church grounds.
- **SAME_MAN_Card**: The pinned card on The Exposed wall headed "HE IS THE SAME MAN". It carries no Shard.
- **Thread_Knot**: The small knot drawn in the red thread between the 21 Jun 1984 clipping and the 3 Apr 2009 clipping. It holds the `the-trial` Shard (The Trial).
- **Deferred_Trial**: The Bell (Door 2) or The Watchers (Door 3). Both are optional tasks. Their pure rules in `wayOut.ts` are still built and tested, but their pages and routes are built only when those optional tasks are run.
- **Camera_Check**: The optional Mirror Room feature that reads the player's sign of the cross from the webcam, entirely inside the browser.
- **Hand_Tracker**: The browser module that runs the MediaPipe Hand Landmarker (`@mediapipe/tasks-vision`) on the camera frames and returns one hand position per frame.
- **Pose_Rule**: The Rules_Module in `src/features/archive/rules/signOfCross.ts` that turns a stream of hand positions into a sequence of Touch values.
- **Lucia_Notes**: The three unsigned notes on the Correspondence page, written in Lucia's copperplate hand.
- **Lightbearer**: One of seven members of the inner circle: Pastor Elias Wren (the Shepherd) and the six members of `aboutContent.team`.
- **revealedRole**: The `revealedRole` string on each `TeamMember` in `src/content/about.ts`.
- **Morning_Scope**: The CSS class `am-morning` on the Archive_Root that re-scopes the dark tokens to a calm ivory look for the Daylight route.
- **Sound_Toggle**: The always-visible control that turns archive sound on or off.
- **Leave_Control**: The always-visible control in the Archive_Shell that exits the experience.
- **Reduced_Motion**: The user setting reported by the media query `prefers-reduced-motion: reduce`.
- **Placeholder**: A drawn empty frame or CSS gradient that stands where a picture will be supplied later.

## Requirements

### Requirement 1: Archive routing and light-side isolation

**User Story:** As a player who has crossed into the archive, I want every archive room reachable by its own address, so that I can move between rooms and reload without landing on the church homepage.

#### Acceptance Criteria

1. THE Archive_Router SHALL serve these 14 core routes under the Archive_Base_Path: `/antimeridian` (Home), `/antimeridian/archives`, `/antimeridian/writings`, `/antimeridian/rituals`, `/antimeridian/correspondence`, `/antimeridian/shepherds`, `/antimeridian/lightbearers`, `/antimeridian/exposed`, `/antimeridian/mirror-room`, `/antimeridian/membership`, `/antimeridian/way-out`, `/antimeridian/examination`, `/antimeridian/daylight`, and `/antimeridian/kept`. WHERE the deferred Bell and Watchers pages are built, THE Archive_Router SHALL also serve `/antimeridian/the-bell` and `/antimeridian/the-watchers`; until then those two paths render the archive-styled not-found screen.
2. THE Archive_Router SHALL be added to `src/App.tsx` as a route group that is a sibling of the existing Light_Side layout route.
3. THE Archive_Router SHALL load the Archive_Layout and all archive pages through `React.lazy` so that Light_Side visitors do not download archive code or the Archive_Stylesheet.
4. WHEN a URL under the Archive_Base_Path matches no archive route, THE Archive_Router SHALL render an archive-styled "Page not found" screen with a link to the Archive home.
5. THE Archive_Router SHALL NOT change any file under `src/pages/HomePage.tsx`, `src/pages/JoinPage.tsx`, `src/layout/`, `src/components/` (existing folders) or `src/index.css`.
6. WHEN the route changes inside the Archive, THE Archive_Layout SHALL scroll to the top of the page, or to the element whose id equals the URL hash when a hash is present.
7. THE Archive_Shell SHALL render a skip link to the main landmark before the header.
8. WHEN an archive page mounts, THE Archive_Layout SHALL set `document.title` to "{page title} — The Antimeridian" and SHALL restore the previous title when the page unmounts.
9. THE Archive_Router SHALL expose route paths through one typed helper in `src/features/archive/routes.ts` so that no component hard-codes a path string.

### Requirement 2: Dark-side style scoping and tokens

**User Story:** As a developer, I want the dark-side look defined once and fenced off from the light side, so that the church pages keep their exact appearance.

#### Acceptance Criteria

1. THE Archive_Stylesheet SHALL define the dark tokens as CSS custom properties prefixed `--am-` on `.am-root`, converting the reference tokens: background near-black `#0B0708`, foreground bone `#E8E0D0`, primary deep red `#8E1B1B`, blood bright red `#D4161E`, gold tarnished `#6E5A2E`, gold-bright, paper, paper-stain, ink, candle, abyss, stone, ink-blue, biro, the six glass colours and shadow-deep.
2. THE Archive_Stylesheet SHALL define every reference `@utility` class as a plain CSS class prefixed `am-`: engraved, engraved-sm, paper, airmail, cream, lucia-script, shard-trigger, daylight-glow, dawn-reveal, frame-void, to-white, gold-rule, brass, plaque, wax, candle-glow, fade-line, shard, stone-wall, stone-floor, fog, dust, light-flood, flood-flash, door-leaf, door-light, btn-rite, scene-fade, scene-rise, scene-calm, exhibit, gilt, smoke.
3. THE Archive_Stylesheet SHALL define the reference keyframes smoke-rise, fog-drift, dust-drift, flood-flash, fade-up, candle-flicker and shard-pulse with an `am-` name prefix.
4. THE Archive_Stylesheet SHALL NOT use Tailwind directives, `@apply`, `@theme` or `@utility`.
5. THE Archive_Stylesheet SHALL NOT redefine, override or read any Light_Side token (`--color-bg`, `--color-text`, `--color-accent`, `--font-heading`, `--font-body`, `--font-label`, `--font-quote` and the others declared in `src/index.css`).
6. WHILE the Archive_Layout is mounted, THE Archive_Layout SHALL add the class `am-body` to `document.body` and SHALL remove it when the Archive_Layout unmounts.
7. WHEN the Archive_Layout is not mounted, THE Light_Side SHALL render with the same computed styles as before this spec.
8. THE Archive_Stylesheet SHALL set the focus-visible outline of interactive elements inside `.am-root` to a 2px solid gold-bright outline with a 2px offset.
9. THE Archive_Stylesheet SHALL provide a contrast-safe small-text red token `--am-blood-text` (at least 4.5:1 on `#0B0708`) and SHALL use `--am-blood` for borders, glows and large display text only.
10. THE Archive_Stylesheet SHALL use `--am-gold` (tarnished gold) for borders and decoration only, and SHALL use `--am-gold-bright` for gold text.

### Requirement 3: Fonts and the Antimeridian title font

**User Story:** As the product owner, I want the Antimeridian title set in Prince Valiant with Grenze Gotisch as fallback, so that the dark brand has its own blackletter voice.

#### Acceptance Criteria

1. THE Archive_Stylesheet SHALL declare `--am-font-display` as `"Prince Valiant", "Grenze Gotisch", serif`.
2. THE Archive_Stylesheet SHALL declare an `@font-face` for "Prince Valiant" with `src: url("/fonts/PrinceValiant.ttf") format("truetype")` and `font-display: swap`.
3. THE Archive SHALL serve the font file from `public/fonts/PrinceValiant.ttf`, copied from `lovable-reference/public/fonts/PrinceValiant.ttf`.
4. THE Archive_Stylesheet SHALL load Grenze Gotisch from Google Fonts with `display=swap`.
5. THE Archive SHALL NOT reference the font family "UnifrakturMaguntia" in any CSS, TypeScript, HTML or font URL.
6. THE Archive_Shell SHALL render the brand text "The Antimeridian" with `--am-font-display` and the subtitle "The Hidden Archive" with `--am-font-label` (IM Fell English SC).
7. THE Archive_Stylesheet SHALL declare these font tokens with the reference fallbacks: `--am-font-serif` (EB Garamond, Georgia), `--am-font-type` (Special Elite, Courier New), `--am-font-sans` (Inter), `--am-font-label` (IM Fell English SC, EB Garamond), `--am-font-daylight` (Cormorant Garamond, EB Garamond).
8. THE Archive_Stylesheet SHALL load the Google Fonts families EB Garamond, Special Elite, IM Fell English SC, Inter, Cormorant Garamond, Petit Formal Script, Pinyon Script, Cedarville Cursive, Reenie Beanie, Caveat and Grenze Gotisch.
9. THE Archive_Stylesheet SHALL load these Google Fonts through a stylesheet that is imported only by the lazily loaded Archive_Layout, so that Light_Side pages request no dark-side fonts.
10. THE Archive_Stylesheet SHALL name the font tokens with the `--am-` prefix so that `--am-font-label` does not collide with the Light_Side `--font-label` (Cinzel).

### Requirement 4: Archive_Shell chrome

**User Story:** As a player, I want every archive page to share one header, footer and candlelit atmosphere, so that the archive feels like a single place.

#### Acceptance Criteria

1. THE Archive_Shell SHALL render a header containing the Brand (inverted Sigil, a 1px gold vertical divider, "The Antimeridian" in `--am-font-display`, and "The Hidden Archive" in `--am-font-label`) that links to the Archive home.
2. THE Archive_Shell SHALL render a main navigation labelled "Main" with the first seven files: Archives, Writings, Rituals, Correspondence, The Shepherds, The Lightbearers, The Exposed.
3. WHEN the current route matches a navigation link, THE Archive_Shell SHALL style that link in gold-bright and set `aria-current="page"` on it.
4. THE Archive_Shell SHALL render a DiamondRule under the header.
5. THE Archive_Shell SHALL render a footer with the Brand, the address "Beneath Church Street, Ashford Cross, Massachusetts", the schedule line from the Reference, a navigation labelled "All rooms" listing "The Window" and all nine files, the fictional-organisation disclaimer, a gold rule and the line "© 2026 The Antimeridian. All members reserved."
6. THE Archive_Shell SHALL render a fixed, non-interactive candle-glow layer, a smoke layer and 22 dust motes at the Reference's deterministic positions, all with `aria-hidden="true"` and `pointer-events: none`.
7. THE Archive_Shell SHALL render the Shard_Counter fixed at the bottom-right of the viewport with `aria-live="polite"`.
8. WHILE the Archive_Root has the Morning_Scope, THE Archive_Shell SHALL omit the header, footer, candle-glow, smoke, dust and Shard_Counter, as the Reference does for the Daylight page.
9. THE Archive_Shell SHALL render a Sound_Toggle that is visible on every archive page, keyboard operable, and labelled with its current state.
10. THE Archive_Shell SHALL render a Leave_Control that is visible on every archive page and navigates to the Light_Side homepage at `/`.
11. WHILE the Archive_Root has the Morning_Scope, THE Archive_Shell SHALL still render the Sound_Toggle and the Leave_Control.
12. THE Archive_Shell SHALL export `PageHeading` (eyebrow, blackletter title, typewriter intro) and `Exhibit` (label, title, body) exactly as the Reference defines them, in plain CSS.
13. THE Archive_Shell SHALL accept an optional `scene` prop and, WHERE a scene image path is supplied, render it fading from the top of the page and mirrored at the foot, decorative only with an empty `alt`.
14. WHERE no scene image path is supplied, THE Archive_Shell SHALL render a CSS gradient Placeholder with the same dimensions in place of the scene.

### Requirement 5: Ornaments

**User Story:** As a designer, I want the decorative marks defined once, so that the same sigil and seals recur on every page.

#### Acceptance Criteria

1. THE Ornaments module SHALL export `Sigil` as the Meridian sun-and-cross logo with six sun rays, drawn on a 64×44 viewBox, with an `inverted` prop that defaults to true.
2. WHEN `Sigil` receives `inverted` true, THE Sigil SHALL flip the artwork vertically, producing the setting sun with an inverted cross.
3. THE Ornaments module SHALL export `InvertedCross`, `WaxSeal`, `EmptyFrame`, `PaperFrame`, `Paperclip`, `GoldRule`, `DiamondRule`, `SigilDivider` and `Scripture`.
4. THE WaxSeal SHALL render a red wax disc with an inner ring and, by default, an InvertedCross, and SHALL accept children that replace the cross.
5. THE EmptyFrame SHALL render a gilded frame, a dark mat, a brass inner edge and an empty opening whose aspect ratio is a prop, with role "img" and an `aria-label`, and SHALL accept children rendered inside the opening.
6. WHERE an `image` prop is supplied, THE EmptyFrame SHALL render that image inside the opening with an `alt` supplied by the caller.
7. THE PaperFrame SHALL render a ruled empty box on paper with role "img" and an `aria-label`.
8. THE Scripture component SHALL render the verse text in curly quotes with the reference below it, and SHALL accept only text taken from a Content_File verse record.
9. THE Ornaments module SHALL draw the Sigil, InvertedCross, WaxSeal and Paperclip as inline SVG or CSS and SHALL NOT load any raster image.

### Requirement 6: Shard system and Shard_Counter

**User Story:** As a player, I want six hidden shards to find across the archive, so that exploring the rooms is rewarded and gates The Way Out.

#### Acceptance Criteria

1. THE Content_Files SHALL define exactly six Panels in this order: `the-wolf` (The Wolf, The Lightbearers), `the-last-supper` (The Last Supper, Correspondence), `the-kiss` (The Kiss, Correspondence), `the-denial` (The Denial, The Lightbearers), `the-trial` (The Trial, The Exposed), `peters-cross` (Peter's Cross, The Shepherds), each with its glass colour token. The Panel ids are stable kebab-case ids derived from the display names, and the display names are exactly as written here.
2. THE Shard_Store SHALL hold the set of recovered Panel ids in memory and SHALL expose `found`, `recover(id)` and `reset()`.
3. WHEN `recover(id)` is called with an id already recovered, THE Shard_Store SHALL leave `found` unchanged.
4. WHEN the Archive_Layout unmounts or the page is reloaded, THE Shard_Store SHALL discard its contents.
5. THE ShardTrigger SHALL render a `button` with a neutral `aria-label` that names the object or place and does not mention a shard or give away more than needed, a `data-shard-target` attribute holding the Panel id, and an onClick that calls `recover(id)`.
6. THE ShardTrigger SHALL be reachable and activatable with the keyboard and SHALL show a visible focus outline.
7. THE ShardTrigger SHALL carry no highlight, glow or pulse in its resting state, and WHEN the pointer hovers a ShardTrigger, THE ShardTrigger SHALL show at most a faint drop-shadow glint of 250ms or less, shown as an instant static state change WHILE Reduced_Motion is set.
8. THE Archive SHALL place exactly six Shards: `the-wolf` (The Wolf) on the word "volk" in Dmitri Volkov's "Known for" entry of his Lore dossier on the Lightbearers page; `the-last-supper` (The Last Supper) on the words "one place more" in the Wednesday supper line of Martha's notebook on the Correspondence page; `the-kiss` (The Kiss) on the upside-down brass seal on Thomas Wren's letter to Lucia on the Correspondence page; `the-denial` (The Denial) on "Not yet." in Oluwatosin Akintola's "The story" entry of his Lore dossier on the Lightbearers page; `the-trial` (The Trial) on the Thread_Knot in the red thread between the 1984 and 2009 clippings on The Exposed page; `peters-cross` (Peter's Cross) on Pastor Elias Wren's shadow in his portrait frame on The Shepherds page. The window panel order and names match these six names.
9. THE ShardTrigger accessible names SHALL be: "volk" (`the-wolf`), "one place more" (`the-last-supper`), "Brass seal" (`the-kiss`), "Not yet." (`the-denial`), "A knot in the red thread" (`the-trial`) and "Shadow in the portrait frame" (`peters-cross`), and none SHALL contain the word "shard".
10. THE Shard_Counter SHALL display the label returned by the Window_Rule, "Shards recovered: N of 6".
11. WHEN the Shard_Store changes, THE Shard_Counter SHALL update its text without a page reload.

### Requirement 7: Window_Rule (counter and door rule)

**User Story:** As a developer, I want the shard counting and door-opening logic in one tested pure function, so that The Way Out opens exactly when it should.

#### Acceptance Criteria

1. THE Window_Rule SHALL accept a set of Panel ids and return `recovered`, `total`, `restored` and `label`.
2. THE Window_Rule SHALL set `total` to 6.
3. THE Window_Rule SHALL set `recovered` to the number of the six Panel ids present in the input set.
4. WHEN `recovered` equals `total`, THE Window_Rule SHALL set `restored` to true.
5. WHILE `recovered` is less than `total`, THE Window_Rule SHALL set `restored` to false.
6. THE Window_Rule SHALL set `label` to `Shards recovered: {recovered} of {total}`.
7. IF the input set contains ids that are not Panel ids, THEN THE Window_Rule SHALL ignore them when counting.
8. THE Window_Rule SHALL live in `src/features/archive/rules/shatteredWindow.ts` and SHALL import nothing from React or the DOM.

### Requirement 8: Stained_Window component

**User Story:** As a player, I want to see the shattered window slowly come back to life as I recover shards, so that my progress is visible.

#### Acceptance Criteria

1. THE Stained_Window SHALL draw a 1200×860 SVG of six lancets under one pointed arch with five oculi, a stone arch frame, lead lines, a sill, six floor beams, six candles and tiny splinters, using the Reference geometry.
2. THE Stained_Window SHALL draw each unrecovered Panel as jagged glass remnants lit by red light in the cracks, with a title plate carrying the Panel name.
3. WHEN a Panel id is in `found`, THE Stained_Window SHALL fade in that Panel's coloured quarries, medallion and sheen, its light bloom and its floor beam.
4. WHEN `restored` is true, THE Stained_Window SHALL fade in the five oculi in amber.
5. THE Stained_Window SHALL set `role="img"` and an `aria-label` that lists the six Panel names and states how many panels are restored.
6. THE Stained_Window SHALL derive Panel names, colours and ids from the Content_Files and SHALL contain no copy of its own.
7. WHILE Reduced_Motion is set, THE Stained_Window SHALL apply every state change without opacity transitions, and SHALL stop the shard pulse and dust animations.
8. THE Stained_Window SHALL take only `found`, `restored` and `className` as props and SHALL NOT read the Shard_Store itself.

### Requirement 9: Member component

**User Story:** As a player, I want the archive to address me by the name I gave and show when I joined, so that the card, record and ledger feel personal.

#### Acceptance Criteria

1. THE Member_Store SHALL expose `fullName`, `joinedAt` and `issueCard(fullName)`.
2. THE Member_Store SHALL initialise `fullName` from the player name entered in the signup flow WHERE that name exists in session state, and otherwise from the sample name "Sarah Collins".
3. WHEN the Archive_Layout mounts and `joinedAt` is null, THE Member_Store SHALL set `joinedAt` to the visitor's device time.
4. WHEN `issueCard` receives a name that is empty after trimming, THE Member_Store SHALL leave `fullName` and `joinedAt` unchanged.
5. WHEN `issueCard` receives a non-empty name, THE Member_Store SHALL set `fullName` to the trimmed name and `joinedAt` to the current device time.
6. THE `formatJoinedAt` function SHALL format a Date as "{day} {long month} {year}, {HH:mm}" in en-GB with a 24-hour clock, so that `new Date(2026, 11, 1, 0, 51)` yields "1 December 2026, 00:51".
7. THE JoinedLine component SHALL render "Joined: {formatted time}. Leaves: never." and SHALL render "recording…" in place of the time while `joinedAt` is null.
8. THE Member_Store SHALL hold its values in React state only and SHALL NOT send them over the network.
9. THE Member_Store SHALL NOT request an email address, phone number, postal address or religious belief.
10. THE `formatJoinedAt`, the name-normalising function and the sample name constant SHALL live in `src/features/archive/rules/member.ts`, and the context in `src/components/archive/Member/`.

### Requirement 10: Handwriting fonts per writer

**User Story:** As a reader of the archive, I want each writer's hand to stay recognisable on every page, so that I can tell Ruth, Lucia, Martha and the investigator apart.

#### Acceptance Criteria

1. THE Archive_Stylesheet SHALL declare one font token per hand: `--am-font-ruth` (Cedarville Cursive), `--am-font-copper` (Petit Formal Script), `--am-font-script` (Pinyon Script), `--am-font-biro` (Reenie Beanie) and `--am-font-hand` (Caveat), each with the Reference fallbacks.
2. THE Archive SHALL set Ruth's letter in `--am-font-ruth` with blue ink on the airmail paper.
3. THE Archive SHALL set Lucia's notes and her "Received by: L.B." signature in `--am-font-copper` with `--am-ink`.
4. THE Archive SHALL set Martha's notebook in `--am-font-biro` with `--am-biro` blue ink.
5. THE Archive SHALL set the investigator's notes in `--am-font-hand`.
6. THE Archive SHALL set typed signatures (Rev. Thomas Wren, E. Whitlock, Rev. A. Hale) in `--am-font-script`.
7. THE Archive SHALL declare a reusable class per hand so that no page sets a handwriting font-family inline.

### Requirement 11: Home page, the window

**User Story:** As a player who has just crossed over, I want to arrive at the shattered window with the rooms around it, so that I know the archive and what I must repair.

#### Acceptance Criteria

1. WHEN the route `/antimeridian` is visited, THE Home page SHALL render the Stained_Window full width on a stone-wall background with a stone floor and drifting fog.
2. THE Home page SHALL render the sentence "Shattered outward, from the inside, in 2003. The window on the church's public site is a replica." above the title.
3. THE Home page SHALL render the title "TENEBRAE IN LUCE" and the lines "The door you came through is gone.", "You were expected, {fullName}." and "We have kept your seat since 1906." fading in at delays of 0.2s and 3s.
4. THE Home page SHALL render a SigilDivider and an ordered list of seven arched doorways, one per room for Files I to VII, each showing "File {number}", the title and the note, linking to that room.
5. THE Home page SHALL render the Scripture Luke 8:17 below a second SigilDivider.
6. WHILE at least one Shard is recovered, THE Home page SHALL render a "Shatter it again" button that calls `reset()`.
7. WHILE `restored` is false, THE Home page SHALL render The Way Out door as a sealed door with the text "Sealed until the window is whole." and no link.
8. WHEN `restored` becomes true, THE Home page SHALL open the door leaves, light the door, render a link "The Way Out" to the Way Out route, and fade in a warm light flood over the page.
9. THE Home page SHALL NOT render any full-screen flash. THE light flood SHALL be a cross-fade of at least 1500ms from dark to dark-warm and SHALL NOT exceed 35% opacity of a bright colour. (Overrides the Reference `flood-flash`, which fades a bone-coloured full-screen layer to 85% opacity.)
10. WHILE Reduced_Motion is set, THE Home page SHALL show the final state of the door and light flood with no transition and no fade-in delay.

### Requirement 12: Archives page (File I)

**User Story:** As a player, I want the archivist's desk with sealed folders and objects, so that I can choose where to look next.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/archives` is visited, THE Archives page SHALL render the heading eyebrow "File I · Beneath the church · Members only", the title "Archives" and the intro "Everything the Fellowship never showed you is kept on this desk, under seal. Break one."
2. THE Archives page SHALL render eight aged-paper folder cards, one for each of Files II to IX, with a tab "File {number}", the caption "The Antimeridian · Sealed", the title, the note, "Break the seal →" and a WaxSeal, each linking to its room and each with the Reference's small rotation.
3. THE Archives page SHALL render four Exhibits under "Also on the desk": The key, The engraving, The roll of members (with a link "Yours is on top →" to Membership), The unnumbered file.
4. THE Archives page SHALL render the Exhibit "Files issued" with the seven ledger lines: six dated lines from the Reference, and a final line that shows the Member_Store joined time and "{fullName} admitted. Seat confirmed."
5. THE Archives page SHALL render the Church_Grounds map in a centred column.
6. THE Archives page SHALL render the Scripture 1 Corinthians 13:12.
7. THE Archives page SHALL read all copy from the Content_Files.

### Requirement 13: Writings page (File II, initiation record)

**User Story:** As a player, I want to read my own typed initiation record, so that I see what the archive recorded before I arrived.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/writings` is visited, THE Writings page SHALL render the eyebrow "File II · Writings" and the title "Initiation Record".
2. THE Writings page SHALL render an aged-paper form headed "The Antimeridian", "Office of Records · Form 6-B", a stamp "Not to leave the archive" and the title "Subject Record 1204".
3. THE Writings page SHALL render a definition list with Subject no. "1204", Name (the Member_Store `fullName`), Admitted (the Member_Store joined time), Sponsor "Pastor E. Wren", Came for "One Sunday", and Status with "Visitor" struck through and "Bound" in red.
4. THE Writings page SHALL render an empty PaperFrame portrait captioned "Subject 1204".
5. THE Writings page SHALL render the three Observations paragraphs from the Reference, including the red "They never read the second page." and the wavy-underlined "Subject believes this was their own idea."
6. THE Writings page SHALL render the signature "Recorded by: E. Whitlock, Keeper of Records", "Witnessed by the Lightbearers.", and a brass seal reading "BOUND" rotated 180 degrees.
7. THE Writings page SHALL render a link "Collect your card →" to Membership.

### Requirement 14: Rituals page (File III)

**User Story:** As a player, I want to see the altar room, its four instruments and the rites, so that I understand what the Fellowship does at midnight.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/rituals` is visited, THE Rituals page SHALL render the eyebrow "File III · The altar room · Fridays, 00:00", the title "Rituals" and the intro from the Reference.
2. THE Rituals page SHALL render four instrument cards in this order: The Chalice, The Dagger, The Bell, The Hourglass, each with a numeral, a use, a note and an image slot.
3. WHERE a Content_File supplies an instrument image path, THE Rituals page SHALL render that image, and otherwise SHALL render a CSS Placeholder of 1:1 ratio with the instrument name as accessible text.
4. THE Rituals page SHALL render "Order of the Midnight Vigil" as five timed steps (00:00, 00:06, 00:19, 00:40, —) and the line "Members only. You are a member."
5. THE Rituals page SHALL render an article with id `rite-of-departure` titled "The Rite of Departure", the InvertedCross, the sentence "The sign of the cross made upside down, chest first.", the four touches from `RITE_OF_DEPARTURE` in order, and a button-styled link "Perform the rite" to the Kept route.
6. THE Rituals page SHALL render the "Register of members" paper for 1931 with three names (Walter Pryce, Agnes Holloway, Henry Doyle) each "One week before" and "Departed", the explanatory sentence, and the signature "Rev. A. Hale".
7. THE Rituals page SHALL render the Scripture Psalm 139:12.
8. THE Rituals page SHALL present the Rite of Departure as the false rite that binds, and SHALL NOT present it as the true sign of the cross.

### Requirement 15: Correspondence page (File IV)

**User Story:** As a player, I want to read the five hands of correspondence, so that I can piece together what happened to the people the archive kept.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/correspondence` is visited, THE Correspondence page SHALL render the eyebrow "File IV · Opened, read, kept", the title "Correspondence" and the Reference intro.
2. THE Correspondence page SHALL render Ruth's last letter on airmail paper in `--am-font-ruth`, dated "2nd October 1983." and addressed "My dear Brother Tosin,", with seven paragraphs and the close "Your sister always, Ruth", and the caption "Lined airmail paper, blue ink. There is no stamp. It was never posted."
3. THE Correspondence page SHALL render Earl's ledger for 1983 as a four-row table (Margaret Ellis, James Okoro, Ruth Akintola, Clara Venn) with columns Name, Address, Lives with, "Would anyone miss them?", showing a blotted bar in each empty cell.
4. THE Correspondence page SHALL render the Rev. Thomas Wren letter to Miss Benedetti dated "11th September 1997." with the church letterhead, the signature flourish, "P.S. Bring the book." and the upside-down brass seal that holds the `the-kiss` Shard.
5. THE Correspondence page SHALL render the three Lucia_Notes as defined in Requirement 16.
6. THE Correspondence page SHALL render Martha's notebook as a two-column cream page (one column on narrow screens) with the 15 entries from the Reference, including the `the-last-supper` Shard on the words "one place more".
7. THE Correspondence page SHALL render the verse entries in Martha's notebook with the exact KJV text: Matthew 7:15, 2 Corinthians 11:14, Hebrews 13:8, 1 John 4:1 and John 8:32.
8. THE Correspondence page SHALL render "The minutes" paper (with the struck numbers 42 and "from the inside"), the stamp "Approved for the daylight side" and a WaxSeal holding an inverted Sigil.
9. THE Correspondence page SHALL render "Left on the table" with four Exhibits: An envelope, The seal, Spectacles, A bundle, tied (ending with the red word "Because.").
10. THE Correspondence page SHALL render pressed-herb ornaments on the corner of each of the Lucia_Notes.
11. THE Correspondence page SHALL render Ruth 1:16-17 as a Scripture block, placed after Ruth's letter caption, with exactly this KJV text: "And Ruth said, Intreat me not to leave thee, or to return from following after thee: for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God: Where thou diest, will I die, and there will I be buried: the LORD do so to me, and more also, if ought but death part thee and me."
12. THE Archive SHALL render Ruth 1:16-17 with that same exact text at every place the Archive quotes it, reading it from the one typed `VERSES` record in `src/content/archive/verses.ts`.
13. THE Correspondence page SHALL read all copy from the Content_Files.

### Requirement 16: Lucia's three notes (user-specified typography)

**User Story:** As the product owner, I want Lucia's notes to be comfortable to read and unaltered in wording, so that her false scripture is clearly hers and clearly wrong.

#### Acceptance Criteria

1. THE Lucia_Notes SHALL be set in `--am-font-copper` (Petit Formal Script) with the ink colour `--am-ink`.
2. THE Lucia_Notes cards SHALL have `max-width: 600px`.
3. THE Lucia_Notes cards SHALL have `padding: 56px 48px 44px` on screens wider than 600px and `padding: 56px 28px 44px` on screens 600px wide or narrower.
4. THE Lucia_Notes text SHALL have `font-size: 20px` on screens wider than 600px and `font-size: 18px` on screens 600px wide or narrower.
5. THE Lucia_Notes text SHALL have `line-height: 2.1` and `letter-spacing: 0.02em`.
6. THE Lucia_Notes SHALL have a vertical gap of `1.2em` between consecutive paragraphs inside one note and `1.6em` before the scripture line.
7. THE Lucia_Notes SHALL have a vertical gap of at least 56px between one note and the next.
8. THE Lucia_Notes SHALL be laid out as a single centred column so that each card can reach 600px.
9. THE Lucia_Notes SHALL render the note text and scripture line character-for-character as in the Reference `NOTES` array (body one: "You are not the first to notice… Wait for my next note."; verse one: `'The truth shall set you free.' (John 8:32)`; body two ending "Do not look back."; verse two: `'Knock, and the door shall open for you.' (Matthew 7:7)`; body three ending "I will be waiting on the other side."; verse three: `'Whosoever shall lose his life shall find it.'`).
10. THE Lucia_Notes SHALL keep the Reference's misquoted scripture and SHALL present it as Lucia's handwriting, not as a Scripture block.
11. THE Lucia_Notes SHALL keep the Reference's slight tilts (-2°, 1°, -1°) as static transforms.
12. THE Archive_Stylesheet SHALL keep the shared `am-lucia-script` class at 22px for "Received by: L.B." on the Membership and Kept pages and for the Door 4 text on the Way Out page, and SHALL apply the note typography through a separate `am-lucia-note` class.

### Requirement 17: The Exposed page, red threads and the Trial shard knot (user-specified)

**User Story:** As a player, I want The Exposed wall to show the clippings joined by red thread in date order, with a card that says it is the same man, so that I make the connection the town nearly made.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/exposed` is visited, THE Exposed page SHALL render the eyebrow "File VII · The east corridor", the title "The Exposed" and the Reference intro.
2. THE Exposed page SHALL render five Gazette clippings on a pinned wall in this order: 14 Mar 1931, 2 Nov 1958, 9 Oct 1983 (Ruth Akintola, 19), 21 Jun 1984 (Daniel Price), 3 Apr 2009, each with a masthead line "The Ashford Cross Gazette · {date}", a headline, an empty PaperFrame photo slot, and a body line where the Reference has one.
3. THE Exposed page SHALL render the SAME_MAN_Card between the 9 Oct 1983 clipping and the 21 Jun 1984 clipping in reading order and in the wall layout.
4. THE Exposed page SHALL pin every card with a red pin.
5. THE Exposed page SHALL draw exactly five red threads in the wall SVG, each from one pin to the next in date order: 1931 to 1958, 1958 to 1983 (Ruth), 1983 (Ruth) to the SAME_MAN_Card, the SAME_MAN_Card to 1984 (Daniel Price), and 1984 (Daniel Price) to 2009.
6. THE Exposed page SHALL render the Thread_Knot on the 1984 to 2009 thread, at the midpoint of that thread, as a ShardTrigger for the `the-trial` Panel (The Trial).
7. THE Thread_Knot SHALL carry no highlight, glow or pulse in its resting state, and WHEN the pointer hovers it, THE Thread_Knot SHALL show at most a faint glint lasting 250ms or less.
8. THE Thread_Knot SHALL be reachable with the Tab key, SHALL be activatable with Enter and Space, SHALL show a visible focus outline, and SHALL have the accessible name "A knot in the red thread", which does not mention a shard.
9. WHEN the Thread_Knot is activated, THE Exposed page SHALL call `recover("the-trial")` and increase the Shard_Counter by one.
10. WHEN `the-trial` is already recovered, THE Thread_Knot SHALL set its accessible name to "A knot in the red thread. Shard recovered." and a second activation SHALL leave the Shard_Counter unchanged.
11. WHILE Reduced_Motion is set, THE Thread_Knot SHALL show its hover glint as an instant state change with no transition.
12. WHILE the viewport is narrower than 1024px, THE Exposed page SHALL stack the cards in one or two columns without threads, in the same reading order, and SHALL keep the Thread_Knot as its own reachable control between the 1984 clipping and the 2009 clipping.
13. THE Exposed page SHALL render the three table Exhibits "The thread", "The scissors" and "A tally" and the Scripture Matthew 10:26.

### Requirement 18: SAME_MAN_Card (user-specified design)

**User Story:** As the product owner, I want the SAME MAN card to be a proper evidence card that points the player toward the knot, so that it reads as the key revelation of the wall without giving the shard away.

#### Acceptance Criteria

1. THE SAME_MAN_Card SHALL use the same aged-paper background and inner shadow as the Gazette clippings, by using the shared `am-paper` class.
2. THE SAME_MAN_Card SHALL render the headline "HE IS THE SAME MAN" centred, uppercase, in EB Garamond at 30px, in dark red `#8B2A1F`.
3. THE SAME_MAN_Card SHALL render under the headline the typewriter text "Five pastors. The same eyes. The same ring." in Special Elite at 13px in a dark brown-black.
4. THE SAME_MAN_Card SHALL render under the typewriter text the hint "SOMETHING GLINTS WHERE THE THREADS MEET" in small, letter-spaced red Special Elite capitals, in a red that reaches at least 4.5:1 against the card's paper.
5. THE SAME_MAN_Card SHALL contain no ShardTrigger, no glass shard graphic, no glow and no other interactive control.
6. THE SAME_MAN_Card SHALL NOT render the Reference's single italic line "Same eyes. Same ring."
7. THE SAME_MAN_Card SHALL allow the headline to wrap onto two lines inside its width and SHALL keep its contents inside the card at a viewport width of 360px.
8. THE SAME_MAN_Card text SHALL come from `src/content/archive/exposed.ts`.
### Requirement 19: Shepherds page (File V)

**User Story:** As a player, I want to see the five pastors in their portrait hall, so that I notice they are the same man.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/shepherds` is visited, THE Shepherds page SHALL render the eyebrow "File V · The portrait hall", the title "The Shepherds" and the Reference intro.
2. THE Shepherds page SHALL render five EmptyFrames with brass plaques: Rev. Josiah Marlowe 1906–1931, Rev. Augustin Hale 1931–1958, Rev. Silas Crane 1958–1984, Rev. Thomas Wren 1984–2011, Pastor Elias Wren 2011–present.
3. THE Shepherds page SHALL render each portrait as an empty frame Placeholder and SHALL NOT render a photograph.
4. THE Shepherds page SHALL place the `peters-cross` ShardTrigger over the lower third of the Pastor Elias Wren frame.
5. THE Shepherds page SHALL render the line "One shepherd. Many names." with `tabIndex={0}`, hidden until hover or keyboard focus, visible on focus, and always visible while Reduced_Motion is set.
6. THE Shepherds page SHALL render the Scripture John 10:11.

### Requirement 20: Lightbearers page (File VI, user-specified data)

**User Story:** As the product owner, I want the Lightbearers page to use the existing team data, so that the dark side shows the same people as the light side with their hidden roles.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/lightbearers` is visited, THE Lightbearers page SHALL render the eyebrow "File VI · The portrait hall", the title "The Lightbearers", the line "In ceremonial dress." and "Seven frames. Every one of them wears the same gold signet ring."
2. THE Lightbearers page SHALL render seven portraits: Pastor Elias Wren (the Shepherd) alone on the top row, centred and larger than the other six, then the six `aboutContent.team` members in a 3-column grid below in the order Oluwatosin Akintola, Lucia Benedetti, Earl Whitlock, Dmitri Volkov, Park Ji-hoon, Park Ji-hyun. THE Lightbearers page SHALL NOT render any other person.
3. THE Lightbearers page SHALL read each member's name, image path and alt text from `aboutContent.team`, and SHALL read each member's displayed role from `revealedRole`: Whitlock "Keeper of Records", Volkov "Choirmaster of the Vigil", Akintola "The Hand of the Shepherd", Park Ji-hoon "Keeper of the Way In", Park Ji-hyun "Keeper of the Way Out", Benedetti "Intake".
4. THE Lightbearers page SHALL read the pastor's name, image path and alt text from `aboutContent.pastorName`, `pastorImage` and `pastorAlt`, and SHALL display the pastor's role "High Lightbearer" from a Content_File in `src/content/archive/`.
5. THE Lightbearers page SHALL render each portrait image from `public/images` inside the dark EmptyFrame.
6. THE Lightbearers page SHALL render a brass plaque under each portrait with the name and role, and a "Lore" button that opens that member's dossier.
7. WHEN the "Lore" button is activated, THE Lightbearers page SHALL open a modal dialog with focus moved into it, Tab focus kept inside it, close on Escape and on a visible close button, focus returned to the "Lore" button on close, and body scrolling locked while open.
8. THE dossier modal SHALL show "File VI · Dossier · Not to leave the archive", the member's name and role, the five headings "At a glance", "The story", "What they do in the church", "Known for", "Capable of" with "[ Entry to be typed in. ]" under each (except Elias, whose Lore file is deliberately almost empty and has no headings), and an Investigator's note.
9. THE dossier modal SHALL show the investigator note "Nobody has anything on him." for Elias and "[ Note to be written in. ]" for the others, and SHALL show no other text in Elias's Lore file beyond the header, his name and role, and that note.
10. THE dossier modal SHALL place the `the-wolf` ShardTrigger on "volk" under Dmitri Volkov's "Known for", and the `the-denial` ShardTrigger on "'Not yet.'" under Oluwatosin Akintola's "The story", the latter preceded by "Every year on 6 June he asks the Shepherd if this is the year. Every year the answer is".
11. THE Lightbearers page SHALL render the Scripture John 1:5.
12. THE Light_Side About section SHALL continue to never render, label or use `revealedRole` as text, alt, aria-label or title, and the existing About tests SHALL still pass.
13. THE Lightbearers page SHALL NOT edit `src/content/about.ts`.
14. THE Lightbearers page SHALL NOT use the Light_Side photo frame classes (`.about__frame` and related), and SHALL frame the portraits with the dark EmptyFrame.
15. IF a team member listed in the Lightbearers Content_File is not found in `aboutContent.team`, THEN THE Content_File builder SHALL throw an error that names the missing member, so that a content mismatch fails the build or test run.

### Requirement 21: Mirror Room page (File VIII) and Rite_Rule

**User Story:** As a player, I want to make the sign of the cross in the mirror, so that the true sign leads me out and the false sign binds me.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/mirror-room` is visited, THE Mirror Room page SHALL render the eyebrow "File VIII · Final test", the title "The Mirror Room", the intro "Make the sign of the cross, the true way." and an oval brass-framed mirror holding four points of light.
2. THE Mirror Room page SHALL place the four lights as forehead (20%, 50%), left (40%, 27%), right (40%, 73%) and chest (76%, 50%), each a button with `aria-pressed` and an accessible label.
3. WHEN a light is activated that has not been touched yet and fewer than four touches exist, THE Mirror Room page SHALL append that touch to the sequence and show its order number.
4. THE Mirror Room page SHALL render the lines "Forehead, chest, left shoulder, right shoulder." and "No camera? Touch the four lights."
5. WHILE one to three touches exist, THE Mirror Room page SHALL show "{n} of 4" in a polite live region.
6. WHEN four touches form the true sign, THE Mirror Room page SHALL navigate to the Daylight route.
7. WHEN four touches form the Rite of Departure, THE Mirror Room page SHALL navigate to the Kept route.
8. WHEN four touches form any other sequence, THE Mirror Room page SHALL show "Nothing answers. That was not a sign." and stay on the page.
9. WHILE at least one touch exists, THE Mirror Room page SHALL show a "Lower your hand and begin again" button that clears the touches.
10. THE Rite_Rule SHALL define `TRUE_SIGN` as forehead, chest, left, right and `RITE_OF_DEPARTURE` as chest, forehead, right, left.
11. WHEN `riteOutcome` receives fewer than four touches, THE Rite_Rule SHALL return "unfinished".
12. WHEN `riteOutcome` receives exactly `TRUE_SIGN`, THE Rite_Rule SHALL return "daylight".
13. WHEN `riteOutcome` receives exactly `RITE_OF_DEPARTURE`, THE Rite_Rule SHALL return "kept".
14. WHEN `riteOutcome` receives four touches that match neither sequence, THE Rite_Rule SHALL return "nothing".
15. THE Rite_Rule SHALL live in `src/features/archive/rules/mirrorRite.ts` and SHALL import nothing from React or the DOM.
16. THE Archive SHALL treat the true sign of the cross as the sign that saves the player, and SHALL NOT mock it in any copy, animation or sound.

### Requirement 22: Membership page (File IX)

**User Story:** As a player, I want a black and gold membership card with my name on it, so that I feel claimed.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/membership` is visited, THE Membership page SHALL render the eyebrow "File IX · Membership", the title "Your Card" and the intro "Issued the moment you joined. It cannot be lost, lent or handed back."
2. THE Membership page SHALL render a labelled "Full name" text input and an "Issue card" button.
3. WHEN the form is submitted, THE Membership page SHALL call `issueCard` with the input value.
4. THE Membership page SHALL render the three list lines "Carry it to every Friday vigil.", "It will be warm when you are expected.", "Renewal: not required." with "not required." in red.
5. THE Membership page SHALL render a black and gold card with a brass edge, the Sigil, "The Antimeridian", the label "Member", the Member_Store `fullName`, "Member No. 1204", the JoinedLine ("Joined: {time}. Leaves: never.") and "Received by: L.B." in Lucia's script.
6. THE Membership page SHALL show the helper text "Use a made-up name. It is kept in this tab only." under the input.
7. THE Membership page SHALL NOT send the typed name over the network.

### Requirement 23: Kept page (the binding ending)

**User Story:** As a player who made the false sign, I want a certificate that tells me I am bound, so that the wrong ending lands, with a clear way back.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/kept` is visited, THE Kept page SHALL render an aged-paper certificate with a double border, the Sigil, "The Antimeridian", the title "Certificate of Membership", a gold rule, "Awarded to", the Member_Store `fullName` in red, "Member No. 1204", "Thank you for completing the rite. You are bound.", and the JoinedLine.
2. THE Kept page SHALL render "Received by: L.B." in Lucia's script and a WaxSeal reading "BOUND" rotated -12 degrees.
3. THE Kept page SHALL render a link "Return to your seat" to the Archive home.
4. THE Kept page SHALL render the Archive_Shell chrome including the Leave_Control.

### Requirement 24: The Way Out hub

**User Story:** As a player who has restored the window, I want four doors to choose from, so that I can try to leave.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/way-out` is visited, THE Way Out page SHALL render the eyebrow "The window is whole", the title "The Way Out" and the intro "Four doors in candlelight. Pick one."
2. THE Way Out page SHALL render four doors: Door 1 "The Examination" linking to Examination, Door 2 "The Bell" linking to Bell WHERE the Bell page is built, Door 3 "The Watchers" linking to Watchers WHERE the Watchers page is built, and Door 4 linking to the Rituals route with hash `rite-of-departure`.
3. THE Way Out page SHALL render Door 4 with the handwritten text "The secret way. Trust me." in Lucia's script and no title.
4. THE Way Out page SHALL draw each door with a brass gothic-arch silhouette and the Reference door-leaf styling.
5. THE Way Out page SHALL be reachable by direct URL regardless of the shard count, as in the Reference. The Home page door is the only shard-gated entrance.
6. IF the page for Door 2 or Door 3 is not built, THEN THE Way Out page SHALL render that door as a sealed door with the text "Not yet open.", no link, no tab stop and `aria-disabled="true"`, and SHALL keep its title visible. Decision: sealed doors are shown, not hidden, so the four-door layout and the story stay intact.
7. THE Way Out page SHALL keep Door 1 and Door 4 working whether or not Door 2 or Door 3 is built, so that the Mirror Room, Daylight and Kept remain reachable through the Examination alone or through Door 4 alone.
8. THE Way Out content file SHALL mark each door `open: true` or `open: false`, and the optional Bell and Watchers tasks SHALL set their own door to `open: true` when they register their route.

### Requirement 25: The Examination (Door 1) and its rule

**User Story:** As a player, I want a three-question Bible quiz, so that I can prove I know the true Word.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/examination` is visited, THE Examination page SHALL render the eyebrow "Door 1", the title "The Examination" and the current question with "Question {n} of 3".
2. THE Examination page SHALL render the three Reference questions with four lettered answers each, with correct answers A, B and C respectively.
3. WHEN a correct answer is chosen and a question remains, THE `answerExamination` function SHALL advance to the next question and set `noticed` to false.
4. WHEN a wrong answer is chosen, THE `answerExamination` function SHALL return the state `{ question: 0, noticed: true, passed: false }`.
5. WHEN the wrong-answer state has `noticed` true, THE Examination page SHALL show "Ji-hyun has noticed you." in an assertive live region.
6. WHEN the third question is answered correctly, THE `answerExamination` function SHALL set `passed` to true and THE Examination page SHALL navigate to the Mirror Room route.
7. WHILE `passed` is true, THE `answerExamination` function SHALL return its input state unchanged.
8. THE Examination Content_File SHALL quote scripture with the exact KJV wording used in the Reference answers, including "And ye shall know the truth, and the truth shall make you free." and "the same yesterday, and to day, and for ever".

### Requirement 26: The Bell (Door 2, deferred) and its rule

**User Story:** As a player, I want to count bell echoes and show one more finger than I hear, so that I pass the second door.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/the-bell` is visited, THE Bell page SHALL render the eyebrow "Door 2", the title "The Bell", the intro "Count the echoes. Show them with your fingers." and a Placeholder "Camera panel" box.
2. THE Bell page SHALL render a "Ring the bell" button and five finger buttons labelled "Show {n} finger(s)".
3. THE Bell page SHALL render "Round {n} of 3", with the round announced in a polite live region.
4. WHEN "Ring the bell" is activated and the Sound_Toggle is on, THE Bell page SHALL play {echoes} bell strikes with the Web Audio API, 0.55 seconds apart, using the current round's echo count from `BELL_ECHOES` (2, 3, 4).
5. WHILE the Sound_Toggle is off, THE Bell page SHALL show a visible text echo count for the current round in place of the sound, so that the trial can be completed without audio.
6. THE `bellAnswer` function SHALL return true if and only if `fingers` equals `BELL_ECHOES[round] + 1`.
7. WHEN `bellAnswer` returns true, THE Bell page SHALL advance to the next round.
8. WHEN the third round is answered correctly, THE Bell page SHALL navigate to the Mirror Room route.
9. THE Bell page SHALL create the Web Audio context only after a user activation event.
10. THE Bell page SHALL render the line "Webcam hand tracking will be added in the final build."
11. THE Bell page is a Deferred_Trial: THE `bellAnswer` rule and its tests SHALL be built with the Trial_Rules, and the page, route and open door SHALL be built only when the optional Bell tasks are run.

### Requirement 27: The Watchers (Door 3, deferred) and its rule

**User Story:** As a player, I want to move only while the watching eye is closed, so that I pass the third door through patience.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/the-watchers` is visited, THE Watchers page SHALL render the eyebrow "Door 3", the title "The Watchers", the intro "Move only when his eye is closed." and a stone-wall panel containing two eyes.
2. THE Watchers page SHALL toggle the eyes between open and closed, staying closed for 2400ms and open for 1300ms.
3. THE Watchers page SHALL expose the eye state with `role="img"` and an `aria-label` of "His eyes are open" or "His eyes are closed", and SHALL repeat the state in visible text.
4. THE Watchers page SHALL render a progressbar with `aria-valuemin` 0, `aria-valuemax` 100 and `aria-valuenow` equal to the rounded progress.
5. THE Watchers page SHALL render a "Hold to move" button that sets held on pointer down, Space or Enter key down, and clears held on pointer up, pointer cancel and key up.
6. WHEN held is true and the eye is open, THE Watchers page SHALL set progress to 0 and clear held.
7. WHILE held is true and the eye is closed, THE Watchers page SHALL add `watchersProgress` increments every 50ms.
8. WHEN `watchersProgress` receives held true and the eye open, THE `watchersProgress` function SHALL return 0.
9. WHEN `watchersProgress` receives held false, THE `watchersProgress` function SHALL return the progress unchanged.
10. WHEN `watchersProgress` receives held true and the eye closed, THE `watchersProgress` function SHALL return `min(100, progress + elapsed × 25)`.
11. WHEN progress reaches 100, THE Watchers page SHALL navigate to the Mirror Room route.
12. THE eye toggle SHALL change a region no larger than 100px by 50px per eye and SHALL change state no more than once per 1300ms, within the flash limit of Requirement 33.
13. WHILE Reduced_Motion is set, THE Watchers page SHALL toggle the eyes with a cross-fade of at least 400ms in place of an instant swap.
14. THE Watchers page SHALL render the line "Webcam face tracking will be added in the final build."
15. THE Watchers page is a Deferred_Trial: THE `watchersProgress` rule and its tests SHALL be built with the Trial_Rules, and the page, route and open door SHALL be built only when the optional Watchers tasks are run.

### Requirement 28: Daylight page (the escape ending) and Morning_Scope

**User Story:** As a player who made the true sign, I want a calm morning page that explains the warning signs, so that the horror ends in something real and useful.

#### Acceptance Criteria

1. WHEN the route `/antimeridian/daylight` is visited, THE Daylight page SHALL render the Archive_Shell with the class `am-morning` on the Archive_Root so that the `--am-` tokens are re-scoped to the Reference values: background `oklch(0.973 0.009 85)`, foreground `oklch(0.235 0.014 55)`, card, muted, muted-foreground, border, gold, gold-bright and candle.
2. THE Archive_Stylesheet SHALL implement the Morning_Scope as `.am-root.am-morning { … }` custom-property overrides and SHALL NOT duplicate component styles.
3. THE Daylight page SHALL render the label "YOU GOT OUT", the title "It felt like love. It was a list." in `--am-font-daylight`, the Reference essay paragraphs, the heading "The warning signs are usually the same", the five warning-sign boxes, the callout paragraph, the closing paragraph and "Be that person."
4. THE Daylight page SHALL fade each block into view once, using an intersection observer.
5. WHILE Reduced_Motion is set, THE Daylight page SHALL show every block immediately.
6. WHEN the Daylight page mounts, THE Daylight page SHALL cross-fade from a dark cover to the ivory page over 2000ms.
7. THE Daylight page SHALL render a button "To morning".
8. WHEN "To morning" is activated, THE Daylight page SHALL fade to white over 1500ms and then navigate to the Light_Side homepage at `/`.
9. WHILE Reduced_Motion is set, THE Daylight page SHALL navigate without the fade and without the dark-to-ivory cross-fade.
10. THE Daylight page SHALL read the `CHURCH_HOME` target `/` from a Content_File constant.
11. WHEN a page other than Daylight renders, THE Archive_Shell SHALL render its Archive_Root without the class `am-morning`.
12. THE Daylight page text colour and background SHALL give a contrast ratio of at least 4.5:1 for body text.

### Requirement 29: Church_Grounds map component

**User Story:** As a player, I want to see the old survey of the church grounds, so that I notice the poison garden labelled "Hospitality".

#### Acceptance Criteria

1. THE Church_Grounds SHALL render an aged-paper article titled "The church grounds" with the caption "Old survey · Folded".
2. THE Church_Grounds SHALL draw a 400×300 SVG map with a double border, a faint dashed Calloway farm grid labelled "Calloway farm", a cruciform church footprint labelled "Church", a herb garden labelled "“Hospitality”" with plots labelled foxglove, hemlock and oleander and "herb garden", two dotted paths and a compass with "N".
3. THE Church_Grounds SHALL set `role="img"` with an `aria-label` describing the Calloway farm under the church foundation and the "Hospitality" herb garden.
4. THE Church_Grounds SHALL render the paragraph "The Calloway farm is drawn faintly, under the church foundation. The herb garden is labelled “Hospitality”: foxglove, hemlock and oleander."
5. THE Church_Grounds SHALL be rendered on the Archives page.

### Requirement 30: Images policy

**User Story:** As the product owner, I want no photographs added that I have not approved, so that the archive stays within the image rules.

#### Acceptance Criteria

1. THE Archive SHALL NOT add a photograph of a real person.
2. THE Archive SHALL render every picture slot that is not a Lightbearer portrait as a Placeholder: an EmptyFrame, a PaperFrame or a CSS gradient of the correct aspect ratio.
3. THE Archive SHALL render Lightbearer portraits only from the existing files in `public/images` (pastor.png, team-whitlock.png, team-volkov.png, team-akintola.png, team-park-jihoon.png, team-park-jihyun.png, team-benedetti.png).
4. THE Archive SHALL NOT copy the Reference files under `lovable-reference/src/assets/` into the project unless the product owner approves it (see the design's Open questions).
5. WHERE a Content_File lists an image path for a scene or instrument, THE Archive SHALL render the image, and WHERE the path is null, THE Archive SHALL render the Placeholder.

### Requirement 31: Copy in Content_Files

**User Story:** As a content editor, I want all text in typed data files, so that I can edit the story without touching components.

#### Acceptance Criteria

1. THE Content_Files SHALL be located in `src/content/archive/` and SHALL hold every user-visible string, aria-label text, verse, quiz question and lore record of the Archive.
2. THE archive components and pages SHALL NOT contain hard-coded user-visible copy, other than punctuation and numerals computed from data.
3. THE Content_Files SHALL be typed with exported interfaces, and the Archive code SHALL NOT use the type `any`.
4. THE Content_Files SHALL define the file list (nine files with numeral, title, route key and note), the five Shepherds, the seven Lightbearers (derived from `aboutContent` plus the archive-only fields), the five dossier headings, the verses, and the visitor default name.
5. THE Content_Files SHALL store every Scripture quotation as `{ reference, text }` in the King James Version with the exact wording and punctuation of the Reference or the KJV, whichever the product.md steering file requires.

### Requirement 32: Scripture and the true sign

**User Story:** As the product owner, I want scripture quoted exactly and the true sign of the cross always the thing that saves, so that the horror comes from context and never from mockery.

#### Acceptance Criteria

1. THE Archive SHALL quote each KJV verse (Luke 8:17, 1 Corinthians 13:12, Psalm 139:12, John 1:5, John 10:11, Matthew 10:26, Matthew 7:15, 2 Corinthians 11:14, Hebrews 13:8, 1 John 4:1, John 8:32, Ruth 1:16-17, Psalm 23:1, Psalm 46:10, John 11:35) with its exact KJV text.
2. THE Archive SHALL include an automated test that compares each verse in the Content_Files against a fixture of the expected KJV text. The test SHALL assert the Ruth 1:16-17 text equals the exact string in Requirement 15.11.
3. THE Lucia_Notes verses are in-fiction misquotations written by a character and SHALL be excluded from the exact-KJV test and from the Scripture component.
4. THE Archive SHALL NOT alter, abridge or paraphrase any KJV verse.
5. THE Archive SHALL NOT name or resemble a real church or a real person.

### Requirement 33: Motion, flashing and sound safety

**User Story:** As a player with photosensitivity or vestibular sensitivity, I want the archive to stay within safe motion limits, so that I can play it comfortably.

#### Acceptance Criteria

1. THE Archive SHALL NOT produce more than 3 flashes in any one second.
2. THE Archive SHALL NOT flash a large, bright or full-screen area. Any full-screen brightness change SHALL be a single cross-fade lasting at least 1000ms.
3. WHILE Reduced_Motion is set, THE Archive_Stylesheet SHALL disable the candle flicker, smoke, fog, dust, shard pulse and fade-up animations and SHALL set transitions to none or to a cross-fade of at least 400ms.
4. THE Archive SHALL start no sound before the player's first click, tap or key press, and SHALL start sound only through a Web Audio context created inside that user event.
5. THE Archive SHALL start with the Sound_Toggle in the on state, and WHEN the Sound_Toggle is off, THE Archive SHALL play no sound.
6. THE Archive SHALL NOT run an independent glitch timer. Any future glitch SHALL read its level from the central GlitchController, and this spec adds no glitch.
7. WHERE a CSS animation loops, THE Archive SHALL use a cycle of at least 4 seconds and an opacity change that does not drop below 0.7 of its peak.

### Requirement 34: Privacy

**User Story:** As a player, I want to know that nothing I type leaves my browser, so that I can play without worry.

#### Acceptance Criteria

1. THE Archive SHALL make no network request that carries a player's name, answers or touches.
2. THE Archive SHALL NOT include analytics, tracking pixels or third-party scripts, other than the font stylesheet requests.
3. THE Archive SHALL keep the player's name, touches, shard set and trial progress in React state, and MAY mirror the signup name through `sessionStorage` for the current tab only.
4. THE Archive SHALL NOT ask for an email address, phone number, postal address or real religious belief.
5. THE Archive SHALL NOT record, store or transmit camera video, camera frames or hand landmarks (see Requirement 37).

### Requirement 35: Keyboard access, contrast and a clear way out

**User Story:** As a player who uses the keyboard or a screen reader, I want every control reachable and every page leavable, so that I am never trapped.

#### Acceptance Criteria

1. THE Archive SHALL make every interactive element operable with the keyboard alone, including all shard triggers, mirror lights, the camera Begin and Stop controls, the dossier dialog, finger buttons, the Hold to move button, the Sound_Toggle and the Leave_Control.
2. THE Archive SHALL show a visible focus style on every interactive element.
3. THE Archive SHALL give small text a contrast ratio of at least 4.5:1 and large text at least 3:1 against its background in the dark look and in the Morning_Scope.
4. THE Archive SHALL show the Leave_Control on every archive page, including the endings.
5. WHEN the Leave_Control is activated, THE Archive SHALL navigate to `/` and SHALL discard Shard_Store and Member_Store state.
6. THE Archive SHALL provide an `aria-label` or visible text for every control and image that conveys meaning, and SHALL mark purely decorative layers `aria-hidden="true"`.
7. THE Archive SHALL render each page inside one `main` landmark with one `h1`.
8. THE Archive SHALL be responsive from 360px to large desktop widths with content no wider than 1280px.

### Requirement 36: Tests

**User Story:** As a developer, I want the pure rules and key behaviours covered by tests, so that regressions are caught early.

#### Acceptance Criteria

1. THE Archive SHALL include Vitest tests for the Window_Rule, Rite_Rule, Trial_Rules and member formatting that port the Reference tests in `lovable-reference/src/test/`.
2. THE Archive SHALL include property-based tests, using the `fast-check` library, for the Window_Rule, Rite_Rule, `answerExamination`, `bellAnswer` and `watchersProgress`, each running at least 100 iterations.
3. THE Archive SHALL include a routing test that renders every built archive path (the 14 core paths, plus the Bell and Watchers paths WHERE those pages are built) in a `MemoryRouter` and asserts that a page heading renders and the not-found screen does not.
4. THE Archive SHALL include a content test that asserts the Lucia_Notes strings equal the Reference strings, the SAME_MAN_Card strings equal the strings in Requirement 18 and the card contains no ShardTrigger, the wall draws exactly five threads, the `the-trial` ShardTrigger is the Thread_Knot, the Ruth 1:16-17 text equals the exact string in Requirement 15.11, no archive source file contains the text "UnifrakturMaguntia", and the six Panel ids are each used by exactly one ShardTrigger.
5. THE Archive SHALL include a Lightbearers test asserting that each of the six members' displayed role equals its `revealedRole` and that the Light_Side About output still hides every `revealedRole`.
6. THE Archive SHALL include axe-core accessibility tests for every archive route, following the pattern of `src/accessibility.test.tsx`.
7. THE Archive SHALL include a test that the dossier dialog moves focus in, closes on Escape and returns focus.
8. THE Archive tests SHALL run with `vitest --run` and SHALL pass together with the existing Light_Side tests.
9. THE Archive SHALL include a content test that asserts the Panel ids are exactly `the-wolf`, `the-last-supper`, `the-kiss`, `the-denial`, `the-trial` and `peters-cross` in that order, with the display names "The Wolf", "The Last Supper", "The Kiss", "The Denial", "The Trial" and "Peter's Cross".
10. THE Archive SHALL include a content test asserting the verses fixture test (task 7.6) runs as a required test, comparing every `VERSES` entry, including Ruth 1:16-17, to its independently typed fixture.

### Requirement 37: Mirror Room webcam sign of the cross

**User Story:** As a player, I want to make the sign of the cross in front of my camera, so that the true sign frees me by my own hand, while a click fallback always works for anyone without a camera.

#### Acceptance Criteria

1. THE Mirror Room page SHALL always render the four clickable lights of Requirement 21, whether or not the Camera_Check is available, so that the click fallback is fully working at all times.
2. THE Mirror Room page SHALL render a "Begin" button for the Camera_Check, operable with the keyboard, and SHALL NOT request camera permission, call `getUserMedia` or load the Hand_Tracker before the player activates "Begin".
3. WHEN the player activates "Begin", THE Mirror Room page SHALL request a video-only stream (no audio) and SHALL load the Hand_Tracker.
4. THE Hand_Tracker SHALL load `@mediapipe/tasks-vision` from the application bundle and the Hand Landmarker model and WebAssembly files from `public/mediapipe/` on the application's own origin, so that no runtime third-party request is made.
5. THE Camera_Check SHALL process every frame locally in the browser.
6. THE Archive SHALL NOT record, store or transmit camera video, frames or hand landmarks: no `MediaRecorder`, no canvas export, no `fetch`, `sendBeacon`, `WebSocket` or other network call carrying them, and no write of them to `localStorage`, `sessionStorage` or IndexedDB.
7. THE Hand_Tracker SHALL return one hand position per frame as normalised coordinates, mirrored horizontally so that the player's left shoulder is on the left of the on-screen view, and SHALL discard each frame after processing it.
8. THE Pose_Rule SHALL define four target zones matching the four mirror lights (forehead, left shoulder, right shoulder, chest) and SHALL count a Touch WHEN the hand position stays inside one zone for at least 400ms.
9. THE Pose_Rule SHALL ignore a second Touch of the same zone that follows immediately, and SHALL ignore hand positions outside all zones.
10. WHEN the hand touches forehead, chest, left shoulder, then right shoulder, THE Pose_Rule SHALL return the sequence equal to `TRUE_SIGN`.
11. WHEN the hand touches forehead, chest, right shoulder, then left shoulder, THE Pose_Rule SHALL return the sequence equal to `TRUE_SIGN`, so that both the Catholic and the Orthodox order are accepted.
12. WHEN the Camera_Check yields any other sequence of four Touch values, THE Pose_Rule SHALL return that sequence unchanged, so that `riteOutcome` decides the outcome exactly as for clicks.
13. THE Mirror Room page SHALL feed the Camera_Check Touch values into the same touch sequence and the same `riteOutcome` call as the click fallback, so that the true sign navigates to Daylight and the Rite of Departure navigates to Kept by either route.
14. WHEN the player activates "Begin" and permission is denied, no camera is found, or the Hand_Tracker fails to load, THE Mirror Room page SHALL show a clear message in a polite live region naming what happened and pointing to the four lights, and SHALL keep the click fallback working.
15. WHEN the camera stream is running, THE Mirror Room page SHALL show a visible "Stop camera" button, operable with the keyboard, and a text status.
16. WHEN the player activates "Stop camera", WHEN four touches are complete, WHEN the Mirror Room page unmounts, or WHEN the page is hidden or unloaded, THE Mirror Room page SHALL stop every track of the stream, cancel the frame loop, close the Hand_Tracker and detach the stream from the video element, so that the camera light goes out.
17. THE Mirror Room page SHALL render the video preview muted and with `playsInline`, labelled for assistive technology, and SHALL NOT autoplay sound.
18. THE Mirror Room page copy for the Camera_Check SHALL come from `src/content/archive/mirror.ts` and SHALL NOT mock, parody or trivialise the sign of the cross.
19. THE Pose_Rule SHALL live in `src/features/archive/rules/signOfCross.ts` and SHALL import nothing from React, the DOM or MediaPipe.
