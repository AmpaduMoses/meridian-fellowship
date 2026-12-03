# Batch B2: playtest fixes (dark side, games, Exposed, Martha, membership card)

Use docs/lore-files.md, docs/escape-games.md and docs/exposed-and-clues.md as the source of truth. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. At the end run tsc, tests, lint and the build; update any tests that check old wording; report what passed and anything not done. When finished, update docs/escape-games.md so it matches the new game rules in section 1.

Already done by hand (don't redo): public/images/dark-elias.webp (smaller eye glow), public/images/portrait-unknown.webp (neutral silhouette), public/images/rituals/*.webp, the clearer join questions 4 and 8.

## 1. The three games: new rules

**Rules line.** On The Way Out, directly under "Three doors in candlelight. Pick one.", add in small type:
"Each door holds six questions. Answer at least four correctly to pass. A third wrong answer sends you back to the doors. One door is enough to reach the Mirror Room, but you may try them all."

**Martha's and the investigator's games (winnable):**
- 6 questions. Pass = at least 4 correct (at most 2 wrong).
- A wrong answer is marked wrong ("Wrong.") but the correct option is never revealed. The player moves on to the next question.
- On the third wrong answer the game stops: show a fail sheet with two buttons, "Start again" (questions restart, options shuffled) and "Back to the doors".
- Passing either game (or both) opens the Mirror Room. Passing one is enough; the other doors stay open to try.
- The pass sheet ("The door opens." + button to the Mirror Room) shows no dread lines and no intimidation, just the result.

**Dread (fear builds, never on questions 1 and 2):**
- Martha's game (Ji-hyun is watching). Under the question, in her shaky blue biro:
  - Q3 "Ji-hyun has looked up from his hymn book."
  - Q4 "Someone is on the stairs."
  - Q5 "He is at the end of the corridor. Hurry."
  - Q6 "HE IS AT THE DOOR."
  - 1st wrong answer: "Wrong. Ji-hyun has noticed you." 2nd: "Wrong again. He is coming." 3rd (fail sheet): "Ji-hyun has found you."
- Investigator's game (Pastor Elias, not Ji-hyun). Typed, with a red ink stamp on the last one:
  - Q3 "Note: the corridor lamp just went out."
  - Q4 "Someone has been in this file. There is a ring mark on the page."
  - Q5 "Pastor Elias is asking where his file has gone."
  - Q6 "He is reading over your shoulder."
  - 1st wrong: "Incorrect. A page is missing now." 2nd: "Incorrect. Pastor Elias knows your name, {firstName}." 3rd (fail sheet): "Pastor Elias has closed the file. “Shall we start again, {firstName}?”"
  - Remove every mention of Ji-hyun from the investigator's game.
- Lucia's game has no pressure and no dread lines at all. Warm, sweet, wrong.

**Lucia's game (unwinnable):**
- Remove the current Q1 ("The truth shall ___ you free"). Instead, before question 1, show it as her warning card, in her copperplate: *"Remember, dear: the truth shall set you free."* (her misquote, deliberately; the KJV says "make"). Button "Begin".
- Under that, tiny print: "There are no bugs in this game."
- She now has 6 questions (the old 2 to 7, in order). Every answer gets "Almost, dear." and moves on (the 4-correct rule doesn't apply to her, since nothing is correct).
- After question 6 the label reads **"Question 7 of 6"** with: *"You're so close. There is a quicker way. Meet me at the altar."* The only button leads to the Rite of Departure (chest first), then /kept. Unchanged otherwise.
- Keep the optional KJV hover texts on the reference options.

**Layout of every game:**
- The question number sits on the same line as the start of the question: "3. Whose handwriting is on…". Keep "Question 3 of 6" as the small progress label above.
- "Back to the doors" always sits above the blood and atmosphere layers (z-index) and stays clickable. Nothing overlaps it.
- Remove the fingerprint decoration at the edge of the paper in all games.

## 2. The Way Out page
- The door images fit their frames (object-fit: contain inside the frame, whole image visible, no crop of the subject).
- The "Martha's notebook" door label uses the same colour as the other door labels (no purple).

## 3. Martha's clues (the side panel)
- Rename the panel and its tab from "Martha's page" to **"Martha's clues"** (title, tab label, aria labels).
- New intro, in her blue biro: "Sister Martha K. · member since 1958" then *"I can't take you there myself. They watch me. But I wrote down where the pieces are."*
- Each riddle is a bulleted item (round dots). The extra hints are not bulleted: they sit indented under their riddle, in a slightly lighter blue, introduced by a small "→".
- Buttons: "Another hint" becomes **"Tell me more"**, "Show me" becomes **"Where exactly?"**. Keep the timers (60 s, then 60 s). Show the wait note in small italic: "Martha is still writing…".
- The four buttons at the bottom of the screen (archive dock) are spaced evenly across the bar (equal gaps).
- Clicking the **shards recovered** counter takes the player to the archive home and scrolls to the stained-glass window so they can see their progress (no longer opens Martha's panel; the Martha tab still does).

## 4. Martha's notebook (Correspondence)
- The "one place more" trigger is the only bold text on the page. Remove bold from everything else in the notebook (dates become normal weight, underlined in her biro instead).

## 5. Left on the table (Writings)
- Object four (the tied bundle): "Because." appears in red curly quotation marks: “Because.” with the quote marks in the same red as the stamps (#B3261E family).
- The empty "Photographed without consent" frame shows /images/portrait-unknown.webp (keep the caption).

## 6. The Exposed
- Replace the three empty lined scraps with the real clippings, keeping their positions, pins and threads:
  - s1918 shows /images/gazette-1918.webp
  - s1967 shows /images/gazette-1967.webp
  - s2003 shows /images/gazette-2003.webp
  Each opens in the same viewer as the other clippings, with its investigator's note underneath. Keep the hand-drawn map of Ashford Cross as it is.
- Red marker circles: only one circle on the whole board, around the word "MISSING" on Eleanor's 1958 poster. Remove every other circle. On the 1967 clipping, add a single hand-drawn red underline under "pastor dies".
- Remove the extra pinned photo at the corner of Daniel Price's 1984 report (it covers the article). Keep the other pinned photos.
- Ruth's pinned corner photo will be replaced with /images/ruth-akintola-1982-college.webp when that file exists; if it doesn't exist yet, show no corner photo for Ruth (don't duplicate the Gazette photo). Keep all sticky notes.
- The Trial shard: move it close to the middle of the board, on the knot where the 1984 and 2009 threads cross (as Martha's clue says). Make it actually glint: a small diagonal light sweep across it every 4 s (respect reduced motion: no sweep, just a brighter edge).

## 7. Finding a shard
- When the player clicks any shard trigger, the actual shard image (/images/shards/shard-<id>.webp) pops up in the centre of the screen at about 220px, with a soft gold-red glow that pulses once, its name underneath ("The Trial"), then it flies to the shard counter and the count goes up. Under 1.5 s total. Reduced motion: fade in, fade out.

## 8. The membership card (keep its width and height)
- Lay it out on an even grid with the same padding on all sides (at least 32px inside the frame). Pull the corner ornaments of the frame inward so nothing touches the edges.
- Top row: "The Antimeridian" with its logo, moved down a little to sit on the same top margin as everything else; "MEMBER" stays on that same row, right-aligned.
- The BOUND seal sits exactly in the centre of the right half of the card (vertically centred on the card).
- Left column, top to bottom with even gaps: the Latin motto, the name, Member No. Give the name and the number clear space between them (at least 0.75rem); reduce font sizes slightly if needed.
- Bottom row: "JOINED:" and "LEAVES:" on separate lines (still never joined in one string), well clear of the bottom-left corner; "Received by: L.B." bottom right on the same baseline as LEAVES.
- Check at 375px and 1440px.

## 9. Rituals
- The four instrument images are far too big. Show them in a 4-column grid on desktop (2 on tablet, 1 on phone), each image at most 260px wide, object-fit: contain, inside its frame, whole object visible.

## 10. Footer of the archive, and 06/06/06
- The archive footer currently reads "Fridays 00:00 · Fridays 00:00 · Fridays 00:00 (members)". Change it to: **"Fridays 00:00 (members) · every week since 06/06/06"**.
- On the archive home, under the motto, add one engraved line: **"Founded 06 · 06 · 06"** in the same font as the motto, small, gold at 70% opacity.
- On the light side, keep "Est. 1906" in the footer. On hover/focus it briefly shows "06/06/06" (no flashing).
