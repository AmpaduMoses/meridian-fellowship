# Batch A: Join, the Reveal, the bound ending and site-wide rules

Use docs/concept-bible.md, docs/lore-files.md and docs/escape-games.md as the source of truth. Where they disagree, the newer docs (lore-files, escape-games, exposed-and-clues) win. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. Run tsc, tests, lint and the build at the end and report.

## 1. Site-wide rules (add to .kiro/steering/design.md and enforce now)

- **Labelled fields:** every labelled value is its own line, as label then value, with the label in the page's label font and the value in its body font. Never run two fields together in one sentence or line.
  - Fix now: the membership card ("Joined: …" and "Leaves: …" on separate lines; the word **never.** in red, #B3141B), the Kept certificate, the initiation record, and every Lore dossier's "At a glance" block (e.g. "Public role" and "Public bio" as separate lines, never joined into one paragraph).
  - Add a unit test that renders the membership card and each dossier and fails if "Joined:" and "Leaves:" (or "Public role:" and "Public bio:") share one text node.
- **Join first:** a player must join (meridian.fullName in sessionStorage) before any /antimeridian route. Otherwise redirect to /join with a calm note: "Membership is required." Judge mode (?demo=1) may bypass this with the name "[unrecorded]".

## 2. Small fixes

- Martha's notebook: the 18 June 1984 entry must read exactly as in docs/lore-files.md (date "18 June 1984").
- Daylight page: add the St Peter note before "To morning": "A note on the upside-down cross. By tradition, Peter asked to be crucified upside down because he felt unworthy to die as Christ had died. For most of history it has been a symbol of humility. Horror films made it sinister. Meridian stole it."

## 3. Member counter band (homepage), bolder and decorative

- Taller band (about 120px desktop, 96px mobile), background #EFE9DC, thin antique-gold double rules top and bottom.
- Number about 4rem desktop / 2.75rem mobile, serif heading font, deep navy, old-style figures. Count up from 114,000 to 114,203 over about 1.5s when scrolled into view (no animation with reduced motion).
- Label "MEMBERS WELCOMED SINCE 1906" in Cinzel 600, about 1rem, letter-spacing 0.18em, #85651F; beside the number on desktop, under it on mobile.
- Decoration (aria-hidden): the gold sunrise-cross emblem above the number; mirrored gold Gothic tracery flourishes left and right; tiny "Est. 6 June 1906" under the label.
- Shows 114,204 once the player has joined.

## 4. Join (the "Become a member" flow)

Build in src/features/registration/, content in src/content/signup.ts. Every "Become a member" / Join button leads here.

- Welcome screen: John 15:16 (KJV, exact): "Ye have not chosen me, but I have chosen you." Button "Begin".
- Ten questions, one per step, progress "Step 01 of 10", light-side styling (Cormorant/Cinzel, gold frames). Questions, options and read-back lines exactly as in the "Signup questions and read-back lines" table in docs/concept-bible.md. Q1 is the full name.
- Q10's "No" button runs away from the cursor (on touch it slides away when tapped) so it can never be chosen; keyboard focus on "No" moves to "I think so".
- At step 7 the label "Step 07 of 10" briefly flashes "SUBJECT RECORD 007" (under 250ms, once, skipped with reduced motion).
- Save to sessionStorage: meridian.playerName (first name), meridian.fullName, meridian.answers, meridian.joinedAt (real date/time). Nothing is ever sent anywhere.

## 5. The Reveal (the cross that links the two sides)

Build in src/features/transformation/.

- Screen: "You're almost home." with an upright cross labelled "Accept". Clicking it is the only way forward.
- Background: dark-church-judas-kiss-statue.webp, dimmed and slightly blurred so the cross stays the focus.
- The cross rotates 180° to inverted, the logo flips (Logo's inverted prop), colours drain from ivory/gold to black/red over about 2s, and the background fades from warm to black/red. Reduced motion: a simple crossfade.
- Then the pentagram loader (already built) for about 2s with the line "Processing your initiation…".
- Then four lines appear one by one, about 1.5s apart:
  1. "I have called thee by thy name, {firstName}; thou art mine."
  2. Q6: Yes → "You live alone. That makes this so much easier." / No → "Whoever you live with will be told you've gone away."
  3. Q8: Probably not → "You told us nobody would notice. We believe you." / Maybe → "Maybe. We'll make sure of it." / Of course → "They'll notice for a while."
  4. "Welcome home, {firstName}. It is always midnight here."
- Then the membership card (same design as the Membership page, following the labelled-field rule). Button "Enter" → /antimeridian.
- After the reveal, when the player leaves the tab, the tab title becomes "Nobody would notice, {firstName}."

## 6. Use the answers in the archive

- Archive home: "You were expected, {firstName}."
- Writings initiation record: fill Blood type, Lives alone, Emergency contact and Would anyone notice from the answers, and add the read-back lines for Q3, Q4, Q5, Q9 and Q10 from the concept bible table.
- Membership page shows the stamped card straight away for a joined player.

## 7. The bound ending (after Lucia's game and the Rite of Departure)

1. /kept shows the certificate as now (labelled-field rule applies), with "RETURN TO YOUR SEAT".
2. "Return to your seat" (or 10 seconds) fades to white and lands on the light-side homepage, which now looks almost normal, but:
   - the member counter reads 114,204;
   - a new first testimonial card appears: "{FirstName}, member since tonight", quote: "I never wanted to leave.", with an empty circular photo frame;
   - the Friday Midnight Vigil card says "Your seat is ready, {FirstName}."
3. At the bottom of the page, a small line in Martha's blue handwriting fades in after a few seconds: "Not like that, child. Try again." It links back to The Way Out, where Lucia's door is now scratched through and can't be opened again. Shards stay found.
4. Store meridian.bound = true; reset it when the player passes the Mirror Room.
