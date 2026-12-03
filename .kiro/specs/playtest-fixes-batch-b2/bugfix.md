# Bugfix Requirements Document

## Introduction

Playtesting the dark side (the Antimeridian archive) found defects and unfinished behaviour in the three escape games, The Way Out page, Martha's clues panel, Martha's notebook, Left on the table, The Exposed, shard discovery, the membership card, Rituals, and the archive footer. This spec covers all ten sections of `docs/prompts/batch-b2-playtest-fixes.md`. Source of truth: `docs/lore-files.md`, `docs/escape-games.md`, `docs/exposed-and-clues.md`. Nothing outside the listed items may change.

Already done by hand and out of scope: `public/images/dark-elias.webp`, `public/images/portrait-unknown.webp`, `public/images/rituals/*.webp`, and the clearer join questions 4 and 8.

Closing deliverables: run tsc, tests, lint and the build; update tests that check old wording; report what passed and anything not done; update `docs/escape-games.md` so it matches the new game rules in section 1.

## Bug Analysis

### Current Behavior (Defect)

**1. The three games**

1.1 WHEN the player opens The Way Out THEN the system shows no rules line under "Three doors in candlelight. Pick one."
1.2 WHEN the player plays Martha's or the investigator's game THEN the system restarts from question 1 after a single wrong answer, reveals or implies the correct option, and does not apply a pass mark of 4 out of 6
1.3 WHEN the player fails Martha's or the investigator's game THEN the system shows no fail sheet with "Start again" and "Back to the doors"
1.4 WHEN the player passes Martha's or the investigator's game THEN the system shows dread lines or intimidation on the pass sheet, and does not treat one passed door as enough while keeping the other doors open
1.5 WHEN the player reaches questions 3 to 6 of Martha's game THEN the system shows no building dread lines from Ji-hyun, and wrong answers carry no escalating messages
1.6 WHEN the player plays the investigator's game THEN the system mentions Ji-hyun and shows no typed dread lines, red stamp, or escalating wrong-answer messages from Pastor Elias
1.7 WHEN the player opens Lucia's game THEN the system starts with the question "The truth shall ___ you free" as question 1, has 7 questions, labels the end "Question 8 of 7", and shows no warning card, no "Begin" button, and no "There are no bugs in this game." print
1.8 WHEN the player views a question in any game THEN the system puts the question number on a separate line from the question text, draws a fingerprint decoration at the paper edge, and lets blood and atmosphere layers overlap or block "Back to the doors"

**2. The Way Out page**

1.9 WHEN the player views the three doors THEN the system crops the door images in their frames
1.10 WHEN the player views the "Martha's notebook" door label THEN the system shows it in purple, unlike the other door labels

**3. Martha's clues**

1.11 WHEN the player opens Martha's panel THEN the system names it "Martha's page", with the old intro, riddles not shown as bulleted items, hints not indented or marked with "→", old button labels "Another hint" and "Show me", and no "Martha is still writing…" wait note
1.12 WHEN the player views the archive dock at the bottom of the screen THEN the system spaces the four buttons unevenly
1.13 WHEN the player clicks the shards recovered counter THEN the system opens Martha's panel instead of taking the player to the archive home and the stained-glass window

**4. Martha's notebook**

1.14 WHEN the player reads Martha's notebook THEN the system shows bold text in several places (including dates) besides the "one place more" trigger

**5. Left on the table**

1.15 WHEN the player views object four (the tied bundle) THEN the system shows "Because." without red curly quotation marks
1.16 WHEN the player views the "Photographed without consent" frame THEN the system shows it empty instead of `/images/portrait-unknown.webp`

**6. The Exposed**

1.17 WHEN the player views the 1918, 1967 and 2003 scraps THEN the system shows empty lined scraps instead of `gazette-1918.webp`, `gazette-1967.webp` and `gazette-2003.webp`, with no clipping viewer or notes
1.18 WHEN the player views the board THEN the system shows several red marker circles and no hand-drawn red underline under "pastor dies" on the 1967 clipping
1.19 WHEN the player views Daniel Price's 1984 report THEN the system shows an extra pinned photo at its corner that covers the article
1.20 WHEN the player views Ruth's pinned corner photo THEN the system shows a placeholder or duplicated Gazette photo instead of `/images/ruth-akintola-1982-college.webp` (or nothing when that file does not exist)
1.21 WHEN the player looks for The Trial shard THEN the system places it away from the knot where the 1984 and 2009 threads cross, and it does not glint

**7. Finding a shard**

1.22 WHEN the player clicks a shard trigger THEN the system does not show the shard image (`/images/shards/shard-<id>.webp`) at the centre of the screen with a glow, its name, and a flight to the shard counter

**8. The membership card**

1.23 WHEN the player views the membership card THEN the system lays it out unevenly: padding under 32px, corner ornaments touching the edges, the header and MEMBER row off the common top margin, the BOUND seal not centred in the right half, cramped name and number, and JOINED/LEAVES and "Received by: L.B." crowding the bottom corners and baselines

**9. Rituals**

1.24 WHEN the player views the four instrument images THEN the system shows them far too large, not in a responsive 4/2/1 column grid and not capped at 260px

**10. Archive footer and 06/06/06**

1.25 WHEN the player views the archive footer THEN the system reads "Fridays 00:00 · Fridays 00:00 · Fridays 00:00 (members)"
1.26 WHEN the player views the archive home THEN the system shows no "Founded 06 · 06 · 06" line under the motto
1.27 WHEN the player hovers or focuses "Est. 1906" in the light-side footer THEN the system does not briefly show "06/06/06"

### Expected Behavior (Correct)

**1. The three games**

2.1 WHEN the player opens The Way Out THEN the system SHALL show, in small type directly under "Three doors in candlelight. Pick one.", exactly: "Each door holds six questions. Answer at least four correctly to pass. A third wrong answer sends you back to the doors. One door is enough to reach the Mirror Room, but you may try them all."
2.2 WHEN the player plays Martha's or the investigator's game THEN the system SHALL use 6 questions, pass at 4 or more correct (at most 2 wrong), mark a wrong answer "Wrong." without revealing the correct option, and move on to the next question
2.3 WHEN the player gives a third wrong answer THEN the system SHALL stop the game and show a fail sheet with "Start again" (questions restart, options shuffled) and "Back to the doors"
2.4 WHEN the player passes Martha's game, the investigator's game, or both THEN the system SHALL open the Mirror Room, keep the other doors open to try, and show a pass sheet ("The door opens." plus a button to the Mirror Room) with no dread lines and no intimidation
2.5 WHEN the player plays Martha's game (Ji-hyun) THEN the system SHALL show, in her shaky blue biro under the question, Q3 "Ji-hyun has looked up from his hymn book.", Q4 "Someone is on the stairs.", Q5 "He is at the end of the corridor. Hurry.", Q6 "HE IS AT THE DOOR."; no dread on Q1 and Q2; and wrong-answer lines "Wrong. Ji-hyun has noticed you." (1st), "Wrong again. He is coming." (2nd), "Ji-hyun has found you." (3rd, on the fail sheet)
2.6 WHEN the player plays the investigator's game (Pastor Elias) THEN the system SHALL show typed dread lines Q3 "Note: the corridor lamp just went out.", Q4 "Someone has been in this file. There is a ring mark on the page.", Q5 "Pastor Elias is asking where his file has gone.", Q6 "He is reading over your shoulder." with a red ink stamp on the last one; no dread on Q1 and Q2; wrong-answer lines "Incorrect. A page is missing now." (1st), "Incorrect. Pastor Elias knows your name, {firstName}." (2nd), and on the fail sheet "Pastor Elias has closed the file. “Shall we start again, {firstName}?”" (3rd); and SHALL contain no mention of Ji-hyun
2.7 WHEN the player opens Lucia's game THEN the system SHALL first show her warning card in copperplate, *"Remember, dear: the truth shall set you free."* (deliberate misquote), a "Begin" button, and the tiny print "There are no bugs in this game."; then 6 questions (the old questions 2 to 7, in order), each answer met with "Almost, dear." and moving on; no pressure or dread lines; after question 6 the label "Question 7 of 6" with *"You're so close. There is a quicker way. Meet me at the altar."* and one button leading to the Rite of Departure (chest first), then /kept; the optional KJV hover texts on reference options kept
2.8 WHEN the player views a question in any game THEN the system SHALL put the number on the same line as the start of the question ("3. Whose handwriting is on…"), keep "Question 3 of 6" as the small progress label above, remove the fingerprint decoration, and keep "Back to the doors" above the blood and atmosphere layers (z-index), clickable and not overlapped

**2. The Way Out page**

2.9 WHEN the player views the doors THEN the system SHALL show each door image whole inside its frame (`object-fit: contain`, no crop of the subject)
2.10 WHEN the player views the "Martha's notebook" door label THEN the system SHALL use the same colour as the other door labels

**3. Martha's clues**

2.11 WHEN the player opens the panel THEN the system SHALL call the panel and its tab "Martha's clues" (title, tab label, aria labels); show the intro in blue biro "Sister Martha K. · member since 1958" then *"I can't take you there myself. They watch me. But I wrote down where the pieces are."*; show each riddle as a round-bulleted item; show extra hints unbulleted, indented under their riddle, in a slightly lighter blue, introduced by a small "→"; label the buttons "Tell me more" and "Where exactly?" with the existing timers (60 s, then 60 s); and show the wait note "Martha is still writing…" in small italic
2.12 WHEN the player views the archive dock THEN the system SHALL space the four buttons evenly with equal gaps
2.13 WHEN the player clicks the shards recovered counter THEN the system SHALL go to the archive home and scroll to the stained-glass window, and the Martha tab SHALL still open the panel

**4. Martha's notebook**

2.14 WHEN the player reads Martha's notebook THEN the system SHALL show the "one place more" trigger as the only bold text, with dates in normal weight underlined in her biro

**5. Left on the table**

2.15 WHEN the player views object four THEN the system SHALL show “Because.” in red curly quotation marks, with the quote marks in the same red family as the stamps (#B3261E)
2.16 WHEN the player views the "Photographed without consent" frame THEN the system SHALL show `/images/portrait-unknown.webp` and keep the caption

**6. The Exposed**

2.17 WHEN the player views the 1918, 1967 and 2003 scraps THEN the system SHALL show `/images/gazette-1918.webp`, `/images/gazette-1967.webp` and `/images/gazette-2003.webp` respectively, in their existing positions with pins and threads, each opening in the same viewer as the other clippings with its investigator's note underneath, and the hand-drawn map of Ashford Cross unchanged
2.18 WHEN the player views the board THEN the system SHALL show exactly one red marker circle, around "MISSING" on Eleanor's 1958 poster, and a single hand-drawn red underline under "pastor dies" on the 1967 clipping
2.19 WHEN the player views Daniel Price's 1984 report THEN the system SHALL NOT show the extra corner photo, while keeping the other pinned photos
2.20 WHEN Ruth's pinned corner photo is rendered THEN the system SHALL show `/images/ruth-akintola-1982-college.webp` if that file exists, otherwise no corner photo (never a duplicate of the Gazette photo), and SHALL keep all sticky notes
2.21 WHEN the player views the board THEN the system SHALL place The Trial shard near the middle, on the knot where the 1984 and 2009 threads cross, with a small diagonal light sweep every 4 s (under reduced motion: no sweep, a brighter edge)

**7. Finding a shard**

2.22 WHEN the player clicks any shard trigger THEN the system SHALL pop up `/images/shards/shard-<id>.webp` at the centre at about 220px with a soft gold-red glow that pulses once, show its name underneath (e.g. "The Trial"), fly it to the shard counter, and increase the count, all in under 1.5 s (under reduced motion: fade in, fade out)

**8. The membership card (same width and height)**

2.23 WHEN the player views the card at 375px and 1440px THEN the system SHALL lay it out on an even grid with at least 32px padding inside the frame and corner ornaments pulled inward; put "The Antimeridian" with its logo on the common top margin with "MEMBER" right-aligned on the same row; centre the BOUND seal exactly in the right half, vertically centred on the card; stack the left column evenly (Latin motto, name, Member No.) with at least 0.75rem between name and number, reducing font sizes slightly if needed; and put "JOINED:" and "LEAVES:" on separate lines (never one string) clear of the bottom-left corner, with "Received by: L.B." bottom right on the same baseline as LEAVES

**9. Rituals**

2.24 WHEN the player views the four instrument images THEN the system SHALL show them in a grid of 4 columns on desktop, 2 on tablet, 1 on phone, each at most 260px wide, `object-fit: contain`, whole object visible inside its frame

**10. Archive footer and 06/06/06**

2.25 WHEN the player views the archive footer THEN the system SHALL read "Fridays 00:00 (members) · every week since 06/06/06"
2.26 WHEN the player views the archive home THEN the system SHALL show one engraved line "Founded 06 · 06 · 06" under the motto, in the motto's font, small, gold at 70% opacity
2.27 WHEN the player hovers or focuses "Est. 1906" in the light-side footer THEN the system SHALL briefly show "06/06/06" without flashing, while "Est. 1906" stays in the footer

### Unchanged Behavior (Regression Prevention)

3.1 WHEN the player uses anything not listed in this spec THEN the system SHALL CONTINUE TO behave and look exactly as before
3.2 WHEN the player plays Lucia's game THEN the system SHALL CONTINUE TO treat no answer as correct, end at the Rite of Departure (chest first) and then /kept, and use her outlined copperplate hand
3.3 WHEN the player passes the Mirror Room THEN the system SHALL CONTINUE TO lead to Daylight and "To morning", with the true sign of the cross on camera or the click fallback
3.4 WHEN the player answers questions 1 to 6 of Martha's or the investigator's game correctly THEN the system SHALL CONTINUE TO use the existing question and option text from `docs/escape-games.md`, with options shuffled on restart
3.5 WHEN the player opens the existing clippings, photos, sticky notes, pins and threads on The Exposed (other than the items changed in 2.17 to 2.21) THEN the system SHALL CONTINUE TO open case cards and render them as before, including the Ashford Cross map
3.6 WHEN the player collects shards and rebuilds the window THEN the system SHALL CONTINUE TO count six shards and open The Way Out when all are found
3.7 WHEN Martha's clues are shown THEN the system SHALL CONTINUE TO use the same riddles, nudges, exact places, and the crossing-through of found shards, and no blood or occult marks on the page
3.8 WHEN labelled fields appear on the card or elsewhere THEN the system SHALL CONTINUE TO render each label and value as its own line via `LabelledField`, never joined in one text node
3.9 WHEN the player has prefers-reduced-motion set THEN the system SHALL CONTINUE TO replace glitches and animation with slow cross-fades, and no flash exceeds 3 per second
3.10 WHEN a player has not joined THEN the system SHALL CONTINUE TO redirect `/antimeridian` routes to `/join` with "Membership is required.", except judge mode (`?demo=1`)
3.11 WHEN the files done by hand (`dark-elias.webp`, `portrait-unknown.webp`, `rituals/*.webp`, join questions 4 and 8) are used THEN the system SHALL CONTINUE TO use them unchanged
3.12 WHEN scripture is quoted THEN the system SHALL CONTINUE TO quote the KJV exactly, except Lucia's deliberate misquote in 2.7
3.13 WHEN the full check suite runs THEN the system SHALL CONTINUE TO pass tsc, tests, lint and build, with tests that check old wording updated to the new wording
