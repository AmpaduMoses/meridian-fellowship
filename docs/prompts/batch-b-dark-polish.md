# Batch B: dark-side polish, the three games, the Mirror Room, The Exposed, clues and Daylight

Use docs/lore-files.md, docs/escape-games.md and docs/exposed-and-clues.md as the source of truth. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. Run tsc, tests, lint and the build at the end and report. Respect all safety rules (no flashing, reduced motion, faith never the villain, no blood or occult marks on Martha's notebook, Martha's page, scripture or the true sign of the cross).

## 1. Blood (use the real assets, not drawn stripes)

Use the images in public/images/blood/: blood-drips-top.webp (drips hanging from a top edge), blood-splatter-1/2/3.webp, blood-smear.webp. They have transparent backgrounds.
- Replace the even, pipe-like stripes behind the motto with blood-drips-top.webp along the top of the motto panel.
- Place splatters and smears only in empty margins and corners of archive pages and paper documents (ledger, register, Gazette clippings, the initiation record, the trial sheets), rotated and scaled differently each time so no two look the same. Never over text, photos, buttons, signatures or seals.
- Trial sheets: Lucia's sheet gets the most (drips from the top edge, two splatters, a smear along one side); the investigator's file a little (one splatter, a smear on the folder edge); Martha's notebook none.
- All decorative, aria-hidden, static.

## 2. Motto and archive home

- The motto must render in Pirata One (OFL). Self-host the font file in public/fonts/ and confirm it actually loads (it currently falls back to a plain serif).
- Make dark-hands-raised.webp behind the motto clearly visible (lighter overlay, about 55–65% visible), keeping the motto readable.
- dark-elias.webp has been updated with redder eyes; make sure the Lightbearers page uses the new file (cache-bust if needed).

## 3. The three games

- **Back:** every game screen has a "← Back to the doors" control. Leaving a true game resets that game; leaving Lucia's game keeps nothing.
- **Layout and proportions:** generous spacing, at most about 60ch per line, at least 1.5 line-height, clear space between the question and its options, and options as full-width cards with at least 44px height.
- **Questions as bulletins:** each question block is a numbered bulletin with a small ornament (Lucia: a foxglove bell; Martha: a hand-drawn biro tick-box; investigator: a typed ■ bullet and a case number like "Q-03").
- **Lucia's game:** her note and questions in her outlined copperplate (Petit Formal Script); the options in a readable serif (EB Garamond) on cream cards, so the whole screen isn't one script. Her handwriting stays consistent in size and spacing.
- **Rising dread (Martha and the investigator):** small lines appear under the progress label as the player advances.
  - Martha (shaky blue biro): from Q3 "You're being watched."; Q4 "Someone is on the stairs."; Q5 "Hurry."; Q6 "HURRY."
  - Investigator (typed, red ink stamp at the end): from Q3 "Note: the corridor lamp just went out."; Q4 "Someone has been in this file."; Q5 "Finish it."; Q6 "Now."
- **Door covers:** make the three doors intricate. Use public/images/doors/door-lucia.webp, door-martha.webp and door-investigator.webp when they exist (layer the door text over them in code); until then, build rich CSS/SVG covers (Lucia: cream lace-edged card with a pressed foxglove and a red wax drip; Martha: worn leather hymn book, hollowed out, a blue biro and folded papers inside; investigator: a manila case folder with a paperclip, typed tab, coffee ring and a red stamp).

## 4. The Mirror Room

- Show the live camera **inside the mirror's frame** (mirrored horizontally, gently darkened, with an antique-glass vignette), not as a separate box.
- Detection: use MediaPipe Pose landmarks as well as Hands, so the four targets follow the player's body: forehead (above the nose), chest (below the midpoint of the shoulders), left shoulder and right shoulder. Draw the four targets on the mirror at those positions. Show a small glowing dot where the index fingertip is.
- A point counts when the fingertip stays within its target for about 0.4s. Allow about 12s for the full sign. Accept forehead → chest → left → right, and the Orthodox forehead → chest → right → left. Each point lights as it's touched; a wrong order gently resets with "Begin again, as it was given."
- Load the pose model from public/mediapipe/ (e.g. pose_landmarker_lite.task). If it isn't there, tell me the exact download URL and size; keep hand-only targets with larger zones as the fallback.
- Show the pentagram loader while the models load.
- **Changing your mind:** in click mode, show "Use my camera after all". In camera mode, show "I don't have a camera".
- **Undo in click mode:** clicking the most recently lit light un-lights it, and a "Start again" button clears all four.
- Explain the gesture in one line above the mirror: "Touch your forehead, your chest, your left shoulder, then your right."

## 4b. File order (story order); change numbering and order only, not the designs

Reorder the archive files so they walk the player through the story, starting from their card and ending at the escape. Use this order everywhere (the Archives desk, the top navigation, the footer links and each page's "File N" label):

1. File I · Membership (your card)
2. File II · Writings (your initiation record)
3. File III · Rituals
4. File IV · The Shepherds
5. File V · The Lightbearers
6. File VI · Correspondence
7. File VII · The Exposed
8. File VIII · The Way Out (last; sealed until the window is whole)

The Archives page stays the desk/index (not numbered). The Mirror Room, Kept and Daylight are not files and stay out of the list (they are reached through The Way Out). Update tests that check file numbers.

## 5. The Exposed

Build everything in docs/exposed-and-clues.md: case cards for Eleanor, Ruth, Daniel and the woman who got out (with eleanor-marsh-1958.webp, ruth-akintola-1983.webp and daniel-price-1984.webp pinned beside their clippings); the extra 1918, 1967 and 2003 scraps; the hand-drawn map of Ashford Cross; red threads for the missing and black threads for where he has stood, all taut and straight to the "HE IS THE SAME MAN" hub; the Trial knot below the hub. Case cards open on click or Enter and close on Escape. Lay the wall out as the evidence board described in "Evidence-board layout" in that doc: the target (HE IS THE SAME MAN plus the strip of five portraits with red marker circles) in the centre, clues in a ring around it, every thread leading inward, with sticky notes, marker circles and pencil dates on cork.

## 6. Martha's clues

Build Martha's page from docs/exposed-and-clues.md: opened from the shard counter (or a small "Martha's page" tab beside it), three levels per shard (riddle at once; "Another hint" after 60s; "Show me" 60s later), found shards crossed through. Blue biro, Reenie Beanie, no blood.

## 7. Peter's Cross

Move the Peter's Cross shard trigger from the "shadow" to the cross hanging at Elias's neck in the last portrait on The Shepherds (Pastor Elias Wren, 2011–present). Update every place that describes its location.

## 8. Daylight page

- Remove the sound toggle and the Escape button completely on this page.
- Redesign with a range of fonts and calm, neutral patterns that have nothing to do with the church or the cult: a large serif headline (Cormorant Garamond 600), the essay in a comfortable sans (Inter, 1.125rem, 1.7 line-height), pull quotes in large italic serif, the five warning signs as numbered cards with simple line icons, and a gentle background of soft dot grid and warm linear gradients, with a little paper grain. Bright, calm, readable.
- Keep the text, the St Peter note and the "To morning" button as they are.
