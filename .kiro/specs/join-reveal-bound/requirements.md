# Requirements: Batch A, Join, the Reveal, the bound ending and site-wide rules

## Introduction

Source of truth: `docs/concept-bible.md`, `docs/lore-files.md`, `docs/escape-games.md`. Where they disagree, the newer docs (lore-files, escape-games, exposed-and-clues) win. Brief: `docs/prompts/batch-a-join-reveal.md`. Nothing outside this list changes. All existing rules still apply: no network requests with answers, no flashing (max 3 per second, glitches 250ms or less, no large bright full-screen flashes), reduced motion respected, keyboard works, KJV exact, fiction only.

## Requirements

1. LABELLED FIELDS (site-wide rule). Every labelled value is its own line, label then value. The label uses the page's label font, the value the page's body font. Two fields never share a sentence, line or text node.
   a. Membership card: "Joined:" and "Leaves:" on separate lines. The word "never." is red `#B3141B`.
   b. The Kept certificate uses the same two lines.
   c. The initiation record keeps one field per row.
   d. Every Lore dossier "At a glance" block shows each field on its own line ("Public role" and "Public bio" are two lines).
   e. A unit test renders the membership card and each dossier and fails if "Joined:" and "Leaves:" (or "Public role:" and "Public bio:") share one text node.
   f. The rule is added to `.kiro/steering/design.md`.
2. JOIN FIRST. A player must have joined (`meridian.fullName` in sessionStorage) before any `/antimeridian` route. Otherwise redirect to `/join` with the calm note "Membership is required." Judge mode (`?demo=1`) bypasses this with the name "[unrecorded]" and records nothing.
3. SMALL FIXES.
   a. Martha's notebook 18 June 1984 entry reads exactly as in `docs/lore-files.md` (date "18 June 1984").
   b. The Daylight page shows the St Peter note before "To morning", with the exact text from the brief.
4. MEMBER COUNTER BAND (homepage). About 120px tall on desktop and 96px on mobile, background `#EFE9DC`, thin antique-gold double rules top and bottom. Number about 4rem desktop and 2.75rem mobile, serif heading font, deep navy, old-style figures. Counts up from 114,000 to 114,203 over about 1.5s when scrolled into view (no animation with reduced motion). Label "MEMBERS WELCOMED SINCE 1906" in Cinzel 600, about 1rem, letter-spacing 0.18em, `#85651F`, beside the number on desktop and under it on mobile. Decoration (aria-hidden): gold sunrise-cross emblem above the number, mirrored gold Gothic tracery flourishes left and right, small "Est. 6 June 1906" under the label. Shows 114,204 once the player has joined.
5. JOIN FLOW (`src/features/registration/`, copy in `src/content/signup.ts`). Every "Become a member" / Join button leads to `/join`.
   a. Welcome screen: John 15:16 KJV exactly, button "Begin".
   b. Ten questions, one per step, progress "Step 01 of 10", light-side styling. Questions, options and read-back lines exactly as in the concept bible table. Q1 is the full name.
   c. Q10's "No" runs away from the cursor (slides away when tapped on touch) so it can never be chosen. Keyboard focus on "No" moves to "I think so".
   d. At step 7 the label "Step 07 of 10" briefly flashes "SUBJECT RECORD 007" (under 250ms, once, skipped with reduced motion).
   e. Saved to sessionStorage: `meridian.playerName` (first name), `meridian.fullName`, `meridian.answers`, `meridian.joinedAt` (real date and time). Nothing is sent anywhere.
6. THE REVEAL (`src/features/transformation/`).
   a. Screen "You're almost home." with an upright cross labelled "Accept". Clicking it is the only way forward.
   b. Background `dark-church-judas-kiss-statue.webp`, dimmed and slightly blurred.
   c. The cross rotates 180°, the logo flips (Logo `inverted`), colours drain to black and red over about 2s, the background fades from warm to black/red. Reduced motion: a simple crossfade.
   d. Then the pentagram loader for about 2s with "Processing your initiation…".
   e. Then four lines about 1.5s apart: the Isaiah 43:1 line with the first name; the Q6 line; the Q8 line; "Welcome home, {firstName}. It is always midnight here."
   f. Then the membership card (same design as the Membership page, following requirement 1) and an "Enter" button to `/antimeridian`.
   g. After the reveal, when the player leaves the tab, the tab title becomes "Nobody would notice, {firstName}."
7. ANSWERS IN THE ARCHIVE.
   a. Archive home: "You were expected, {firstName}."
   b. Initiation record: Blood type, Lives alone, Emergency contact and Would anyone notice come from the answers, plus read-back lines for Q3, Q4, Q5, Q9 and Q10.
   c. The Membership page shows the stamped card straight away for a joined player.
8. THE BOUND ENDING.
   a. `/kept` shows the certificate (requirement 1 applies) with "Return to your seat".
   b. "Return to your seat" or 10 seconds fades to white and lands on the light homepage, which now shows: counter 114,204; a first testimonial card "{FirstName}, member since tonight" with the quote "I never wanted to leave." and an empty circular photo frame; the Friday Midnight Vigil card reading "Your seat is ready, {FirstName}."
   c. At the bottom of the page, after a few seconds, a small line in Martha's blue handwriting fades in: "Not like that, child. Try again." It links to The Way Out, where Lucia's door is scratched through and cannot be opened again. Shards stay found.
   d. `meridian.bound = true` is stored and reset when the player passes the Mirror Room.
