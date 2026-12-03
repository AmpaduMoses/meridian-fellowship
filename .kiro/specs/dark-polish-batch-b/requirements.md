# Requirements Document

## Introduction

Batch B polishes the dark side (The Antimeridian archive) of The Meridian Fellowship. It covers real blood assets, the motto and archive home, the three escape games, the Mirror Room, the archive file order, The Exposed evidence board, Martha's shard clues, the Peter's Cross location, and the Daylight page. The source of truth is `docs/prompts/batch-b-dark-polish.md`, with lore and content from `docs/lore-files.md`, `docs/escape-games.md` and `docs/exposed-and-clues.md`. Nothing outside the listed sections changes. All workspace rules (tech, safety, design, product) continue to apply, and Requirement 17 restates the safety rules this batch must not break.

## Glossary

- **Archive**: The dark-side Antimeridian pages under `/antimeridian`.
- **Motto_Panel**: The archive panel displaying the Antimeridian motto, with the hands-raised image behind it.
- **Blood_Asset**: One of the transparent images in `public/images/blood/`: `blood-drips-top.webp`, `blood-splatter-1.webp`, `blood-splatter-2.webp`, `blood-splatter-3.webp`, `blood-smear.webp`.
- **Paper_Document**: An archive page styled as paper: the ledger, the register, the Gazette clippings, the initiation record, and the trial sheets.
- **Trial_Sheet**: The question sheet of one of the three games: Lucia's, Martha's notebook, or the investigator's file.
- **Game_Screen**: Any screen of the Way Out games: the door selection, a question screen, or an end state.
- **Doors_Screen**: The Way Out screen showing the three door covers.
- **Lucia_Game**: Door 1, the unwinnable game (7 questions).
- **Martha_Game**: Door 2, the true game (6 questions).
- **Investigator_Game**: Door 3, the true game (6 questions).
- **Bulletin**: A numbered question block with a small ornament.
- **Dread_Line**: A short line shown under the progress label as the player advances in Martha_Game or Investigator_Game.
- **Door_Cover**: The visual cover of one door on the Doors_Screen.
- **Mirror_Room**: The page where the player makes the sign of the cross, by camera or by click.
- **Camera_Mode**: Mirror_Room mode that uses the local webcam with MediaPipe Pose and Hands.
- **Click_Mode**: Mirror_Room mode that uses clickable lights instead of the camera.
- **Target**: One of four mirror zones: forehead, chest, left shoulder, right shoulder.
- **Fingertip_Dot**: The small glowing dot drawn at the detected index fingertip.
- **True_Sign**: The sign of the cross in the order forehead, chest, left, right. The Orthodox order forehead, chest, right, left is also accepted.
- **File_Order**: The numbered order of archive files I to VIII defined in Requirement 11.
- **Archive_Navigation**: The Archives desk, the top navigation, the footer links and each page's "File N" label.
- **Exposed_Board**: The Exposed page (File VII), laid out as an evidence board.
- **Case_Card**: A typed index card, in Special Elite, opened from a clipping, poster, photo or scrap on the Exposed_Board.
- **Thread**: A taut straight line between brass pins on the Exposed_Board. Red Threads mark the missing. Black Threads mark where the Shepherd has stood.
- **Hub**: The central "HE IS THE SAME MAN" card on the Exposed_Board.
- **Trial_Knot**: The point just below the Hub where the 1984 and 2009 red Threads meet. The Trial shard is hidden there.
- **Martha_Page**: The torn notebook page tucked behind the shard counter, showing shard clues.
- **Shard_Counter**: The bottom-right archive control showing found shards of six.
- **Clue_Level**: One of three hint levels per shard: riddle, nudge, exact place.
- **Peters_Cross_Trigger**: The clickable spot that awards the peters-cross shard.
- **Shepherds_Page**: File IV, with five pastor portraits, the last being Pastor Elias Wren (2011 to present).
- **Daylight_Page**: The calm real-world help page reached after the Mirror_Room.
- **Reduced_Motion**: The user's `prefers-reduced-motion: reduce` setting.
- **Glitch_Controller**: The central React context owning the corruption level.
- **Test_Suite**: The project's vitest tests, plus `tsc`, lint and build checks.
- **Martha_Content**: Martha's notebook, Martha_Page, Martha's Trial_Sheet, and the Martha_Game.
- **Scripture_Text**: Any KJV verse shown anywhere on the site.

## Requirements

### Requirement 1: Blood assets replace drawn stripes

**User Story:** As a player, I want the blood to look real and varied, so that the archive feels weathered instead of decorated with repeating stripes.

#### Acceptance Criteria

1. THE Motto_Panel SHALL display `blood-drips-top.webp` along its top edge.
2. THE Motto_Panel SHALL render no CSS-drawn or SVG-drawn blood stripes.
3. THE Archive SHALL place Blood_Assets only in empty margins and corners of archive pages and Paper_Documents.
4. THE Archive SHALL position each Blood_Asset so that it does not overlap text, photos, buttons, signatures or seals.
5. THE Archive SHALL apply a different rotation and scale to every Blood_Asset placement so that no two placements look identical.
6. THE Archive SHALL mark every Blood_Asset element `aria-hidden="true"`, give it no pointer events, and render it static with no animation.
7. THE Lucia Trial_Sheet SHALL carry the most blood: drips from its top edge, two splatters and one smear along one side.
8. THE Investigator_Game Trial_Sheet SHALL carry one splatter and one smear on the folder edge.
9. THE Martha_Content SHALL carry no Blood_Asset.
10. WHEN a Paper_Document in the ledger, register, Gazette clippings or initiation record is displayed, THE Archive SHALL show at least one Blood_Asset on that document.

### Requirement 2: Motto typography and visibility

**User Story:** As a player, I want the motto to appear in its blackletter face over a visible image, so that the archive home looks intentional and readable.

#### Acceptance Criteria

1. THE Motto_Panel SHALL render the motto in the Pirata One font.
2. THE Archive SHALL load Pirata One from a self-hosted file in `public/fonts/` with no network request to a font host.
3. THE Archive SHALL declare the Pirata One font with `@font-face` and `font-display: swap`.
4. IF the Pirata One file fails to load, THEN THE Motto_Panel SHALL fall back to a serif face and remain readable.
5. THE Motto_Panel SHALL show `dark-hands-raised.webp` behind the motto with the image between 55% and 65% visible.
6. THE Motto_Panel SHALL keep the motto text at a contrast ratio of at least 4.5:1 against the image and overlay.
7. THE Lightbearers page SHALL display the updated `dark-elias.webp` with a cache-busting query on its URL.
8. THE Test_Suite SHALL verify that the Pirata One font file exists and is referenced by an `@font-face` rule.

### Requirement 3: Back control on every game screen

**User Story:** As a player, I want to step back from any game screen, so that I am never trapped in a game.

#### Acceptance Criteria

1. THE Game_Screen SHALL display a "← Back to the doors" control that works by mouse and keyboard.
2. WHEN the player activates "← Back to the doors" in Martha_Game or Investigator_Game, THE Archive SHALL return to the Doors_Screen and reset that game to question 1.
3. WHEN the player activates "← Back to the doors" in Lucia_Game, THE Archive SHALL return to the Doors_Screen and keep no Lucia_Game progress.
4. THE "← Back to the doors" control SHALL show a visible focus style.

### Requirement 4: Game layout and proportions

**User Story:** As a player, I want the questions to be comfortable to read and answer, so that the games feel designed.

#### Acceptance Criteria

1. THE Game_Screen SHALL limit every line of question and note text to a width of about 60ch.
2. THE Game_Screen SHALL set a line-height of at least 1.5 on question and note text.
3. THE Game_Screen SHALL leave clear vertical space between each question and its options.
4. THE Game_Screen SHALL render each option as a full-width card at least 44px high.
5. THE Game_Screen SHALL remain usable from 360px to large desktop widths with no horizontal scrolling.
6. THE Game_Screen SHALL keep every option reachable and operable by keyboard alone.

### Requirement 5: Questions as numbered bulletins

**User Story:** As a player, I want each question to look like a bulletin from its author, so that the three games feel like three different documents.

#### Acceptance Criteria

1. THE Lucia_Game SHALL present each question as a numbered Bulletin with a small foxglove-bell ornament.
2. THE Martha_Game SHALL present each question as a numbered Bulletin with a hand-drawn biro tick-box ornament.
3. THE Investigator_Game SHALL present each question as a numbered Bulletin with a typed "■" bullet and a case number in the form "Q-03".
4. THE Investigator_Game SHALL zero-pad case numbers to two digits and match the question number.
5. THE Bulletin ornament SHALL be decorative and marked `aria-hidden="true"`.

### Requirement 6: Lucia's game typography

**User Story:** As a player, I want Lucia's handwriting to read as hers without making the whole screen unreadable.

#### Acceptance Criteria

1. THE Lucia_Game SHALL set Lucia's note and questions in Petit Formal Script, black with a thin pale-grey outline, consistent in size and spacing.
2. THE Lucia_Game SHALL set answer options in EB Garamond on cream cards.
3. THE Lucia_Game SHALL keep its questions, options and "Question 8 of 7" ending exactly as specified in `docs/escape-games.md`.
4. WHERE an option is a scripture reference in question 2 or 6, THE Lucia_Game SHALL show the exact KJV text of that verse on hover and focus.
5. THE Lucia_Game SHALL give no question a correct option.

### Requirement 7: Rising dread lines

**User Story:** As a player, I want the true games to grow more tense as I advance, so that the investigation feels urgent.

#### Acceptance Criteria

1. WHILE Martha_Game is on question 3, THE Martha_Game SHALL show the Dread_Line "You're being watched." under the progress label.
2. WHILE Martha_Game is on question 4, THE Martha_Game SHALL show the Dread_Line "Someone is on the stairs.".
3. WHILE Martha_Game is on question 5, THE Martha_Game SHALL show the Dread_Line "Hurry.".
4. WHILE Martha_Game is on question 6, THE Martha_Game SHALL show the Dread_Line "HURRY.".
5. WHILE Investigator_Game is on question 3, THE Investigator_Game SHALL show the Dread_Line "Note: the corridor lamp just went out.".
6. WHILE Investigator_Game is on question 4, THE Investigator_Game SHALL show the Dread_Line "Someone has been in this file.".
7. WHILE Investigator_Game is on question 5, THE Investigator_Game SHALL show the Dread_Line "Finish it.".
8. WHILE Investigator_Game is on question 6, THE Investigator_Game SHALL show the Dread_Line "Now." with a red ink stamp.
9. WHILE Martha_Game or Investigator_Game is on question 1 or 2, THE game SHALL show no Dread_Line.
10. THE Martha_Game SHALL set Dread_Lines in shaky blue biro handwriting and THE Investigator_Game SHALL set Dread_Lines in typed text.
11. THE Dread_Line SHALL appear by a static change or a fade, with no flashing and no movement.
12. WHERE Reduced_Motion is active, THE Dread_Line SHALL appear with no animation other than a slow cross-fade.
13. WHEN a wrong answer restarts a game, THE game SHALL return to question 1 and show no Dread_Line until question 3 is reached again.

### Requirement 8: Door covers

**User Story:** As a player, I want three intricate, distinct doors, so that choosing one feels like choosing a story.

#### Acceptance Criteria

1. THE Doors_Screen SHALL layer the door text over `door-lucia.webp`, `door-martha.webp` and `door-investigator.webp` in code, where those files exist.
2. IF a door image file is missing or fails to load, THEN THE Doors_Screen SHALL render a CSS and SVG Door_Cover for that door.
3. THE Lucia CSS and SVG Door_Cover SHALL show a cream lace-edged card, a pressed foxglove and a red wax drip, with the unsigned note "The secret way. Trust me." in outlined copperplate.
4. THE Martha CSS and SVG Door_Cover SHALL show a worn leather hymn book, hollowed out, with a blue biro and folded papers inside, labelled "Martha's notebook."
5. THE Investigator CSS and SVG Door_Cover SHALL show a manila case folder with a paperclip, a typed tab "The investigator's file.", a coffee ring and a red stamp.
6. THE Doors_Screen SHALL NOT label Door 1 with the name "Lucia".
7. THE Doors_Screen SHALL give each door an accessible name and keep each door operable by keyboard.
8. THE Doors_Screen SHALL keep door text readable at a contrast ratio of at least 4.5:1 over the door image.

### Requirement 9: Mirror Room camera detection

**User Story:** As a player with a webcam, I want the Mirror Room to follow my body, so that making the sign of the cross feels real.

#### Acceptance Criteria

1. WHILE Camera_Mode is active, THE Mirror_Room SHALL show the live camera inside the mirror's frame, mirrored horizontally, gently darkened, with an antique-glass vignette.
2. WHILE Camera_Mode is active, THE Mirror_Room SHALL use MediaPipe Pose landmarks and MediaPipe Hands landmarks.
3. WHILE Camera_Mode is active, THE Mirror_Room SHALL place the forehead Target above the nose.
4. WHILE Camera_Mode is active, THE Mirror_Room SHALL place the chest Target below the midpoint of the shoulders.
5. WHILE Camera_Mode is active, THE Mirror_Room SHALL place the left shoulder Target and the right shoulder Target on the matching shoulder landmarks.
6. WHILE Camera_Mode is active, THE Mirror_Room SHALL draw the four Targets and the Fingertip_Dot on the mirror.
7. WHEN the index fingertip stays within a Target for about 0.4 seconds, THE Mirror_Room SHALL count the touch and light that Target.
8. THE Mirror_Room SHALL allow about 12 seconds for the full sign.
9. WHEN the lit Targets complete the True_Sign in the order forehead, chest, left, right or forehead, chest, right, left, THE Mirror_Room SHALL pass the player on to the Daylight_Page.
10. IF a Target is touched out of order, THEN THE Mirror_Room SHALL reset the lit Targets and show "Begin again, as it was given."
11. THE Mirror_Room SHALL show the line "Touch your forehead, your chest, your left shoulder, then your right." above the mirror.
12. WHILE the models load, THE Mirror_Room SHALL show the pentagram loader.
13. THE Mirror_Room SHALL load the Pose model from `public/mediapipe/pose_landmarker_lite.task`.
14. IF `pose_landmarker_lite.task` is not present, THEN THE Mirror_Room SHALL use hand-only Targets with larger zones.
15. IF `pose_landmarker_lite.task` is not present, THEN THE completion report SHALL state the exact download URL and file size for the file.
16. THE Mirror_Room SHALL process camera frames locally and send no frame, image or landmark over the network.
17. IF camera permission is denied or the camera fails, THEN THE Mirror_Room SHALL switch to Click_Mode.
18. WHEN the player leaves the Mirror_Room, THE Mirror_Room SHALL stop every camera track.

### Requirement 10: Mirror Room mode switching and click-mode undo

**User Story:** As a player, I want to change my mind about the camera and fix a misclick, so that I am never stuck in one mode.

#### Acceptance Criteria

1. WHILE Click_Mode is active, THE Mirror_Room SHALL show a "Use my camera after all" control.
2. WHEN the player activates "Use my camera after all", THE Mirror_Room SHALL request camera access and enter Camera_Mode.
3. WHILE Camera_Mode is active, THE Mirror_Room SHALL show an "I don't have a camera" control.
4. WHEN the player activates "I don't have a camera", THE Mirror_Room SHALL stop the camera and enter Click_Mode.
5. WHEN the player clicks the most recently lit light in Click_Mode, THE Mirror_Room SHALL un-light that light.
6. WHEN the player clicks any lit light other than the most recently lit one, THE Mirror_Room SHALL leave the lit lights unchanged.
7. WHILE Click_Mode is active, THE Mirror_Room SHALL show a "Start again" button that clears all four lights.
8. THE Mirror_Room SHALL keep all lights, "Start again" and the mode controls operable by keyboard.

### Requirement 11: Archive file order

**User Story:** As a player, I want the files numbered in story order, so that the archive walks me from my card to the escape.

#### Acceptance Criteria

1. THE Archive_Navigation SHALL list the files in this order: File I Membership, File II Writings, File III Rituals, File IV The Shepherds, File V The Lightbearers, File VI Correspondence, File VII The Exposed, File VIII The Way Out.
2. THE Archive_Navigation SHALL use the same order and the same numbers in the Archives desk, the top navigation, the footer links and each page's "File N" label.
3. THE Archives page SHALL remain the unnumbered desk and index.
4. THE Archive_Navigation SHALL NOT list the Mirror Room, Kept or Daylight as files.
5. WHILE the window is not whole, THE Archive_Navigation SHALL show File VIII The Way Out as sealed.
6. WHEN the player has rebuilt the window, THE Archive_Navigation SHALL show File VIII The Way Out as open.
7. THE Archive SHALL change file numbering and order only, and leave every page design unchanged.
8. THE Test_Suite SHALL be updated so that every test checking a file number or order expects the Archive_Navigation order in this requirement.

### Requirement 12: The Exposed case cards and pinned items

**User Story:** As a player, I want to open each case on the wall, so that I can read the investigator's notes on the missing.

#### Acceptance Criteria

1. THE Exposed_Board SHALL provide Case_Cards for Eleanor Marsh, Ruth Akintola, Daniel Price and the woman who got out, with the exact text from `docs/exposed-and-clues.md`.
2. THE Exposed_Board SHALL pin `eleanor-marsh-1958.webp`, `ruth-akintola-1983.webp` and `daniel-price-1984.webp` beside their clippings, with the Daniel Price caption "Daniel Price outside the church, June '84".
3. THE Exposed_Board SHALL show the woman who got out with no photo.
4. THE Exposed_Board SHALL pin the 1918, 1967 and 2003 scraps and a hand-drawn map of Ashford Cross, each readable on click or Enter.
5. THE map of Ashford Cross SHALL carry pins at the church, the mill office, the nursing college, the Gazette office, the hospital and Calloway Pond.
6. WHEN the player clicks a clipping, poster, photo or scrap, or focuses it and presses Enter, THE Exposed_Board SHALL open its Case_Card.
7. THE Exposed_Board SHALL show one Case_Card at a time.
8. WHEN the player presses Escape while a Case_Card is open, THE Exposed_Board SHALL close the Case_Card and return focus to the item that opened it.
9. THE Case_Card SHALL be set in Special Elite and expose a dialog role with an accessible name.
10. THE Exposed_Board SHALL contain no blood on the Case_Cards.

### Requirement 13: The Exposed evidence-board layout and threads

**User Story:** As a player, I want the wall to look like a real evidence board with a clear centre, so that the connections are visible at a glance.

#### Acceptance Criteria

1. THE Exposed_Board SHALL place the target in the centre: the Hub plus a strip of five portraits with red marker circles.
2. THE Exposed_Board SHALL arrange clues in a ring around the target.
3. THE Exposed_Board SHALL route every Thread inward to the Hub.
4. THE Exposed_Board SHALL draw a red Thread from each of Eleanor, Ruth, Daniel, the woman who got out and the 1931 clipping to the Hub.
5. THE Exposed_Board SHALL draw a black Thread from each of the 1918, 1967 and 2003 scraps to the Hub.
6. THE Exposed_Board SHALL draw each Thread as a straight, taut line from brass pin to brass pin with no curve.
7. THE Exposed_Board SHALL route Threads so that none crosses the text of a clipping.
8. THE Exposed_Board SHALL place the Trial_Knot just below the Hub, where the 1984 and 2009 red Threads meet.
9. THE Exposed_Board SHALL show a faint glint at the Trial_Knot on hover only, with no other highlight.
10. WHEN the player activates the Trial_Knot, THE Archive SHALL award the the-trial shard.
11. THE Exposed_Board SHALL include sticky notes, marker circles and pencil dates on a cork background.
12. THE Exposed_Board SHALL keep all clues and Threads usable from 360px to large desktop widths, and WHERE the width is too narrow for the ring layout, THE Exposed_Board SHALL stack the clues in a readable single column.
13. THE Exposed_Board SHALL keep every clue reachable and operable by keyboard alone.

### Requirement 14: Martha's shard clues

**User Story:** As a stuck player, I want graded hints from Martha, so that I can find every shard without spoilers.

#### Acceptance Criteria

1. WHEN the player activates the Shard_Counter or the "Martha's page" tab beside it, THE Archive SHALL open the Martha_Page.
2. THE Martha_Page SHALL list the six shards: The Wolf, The Denial, The Last Supper, The Kiss, The Trial and Peter's Cross.
3. THE Martha_Page SHALL show the Clue_Level 1 riddle of every unfound shard at once, with the exact text from `docs/exposed-and-clues.md`.
4. WHEN 60 seconds have passed since the Martha_Page showed a shard's riddle, THE Martha_Page SHALL enable the "Another hint" control for that shard.
5. WHEN the player activates "Another hint", THE Martha_Page SHALL show the Clue_Level 2 nudge for that shard.
6. WHEN 60 seconds have passed since the Clue_Level 2 nudge appeared, THE Martha_Page SHALL enable the "Show me" control for that shard.
7. WHEN the player activates "Show me", THE Martha_Page SHALL show the Clue_Level 3 exact place for that shard.
8. WHEN the player finds a shard, THE Martha_Page SHALL cross that shard's entry through.
9. THE Martha_Page SHALL be set in blue biro with the Reenie Beanie font.
10. THE Martha_Page SHALL close on Escape and by a visible close control, and return focus to the control that opened it.
11. THE Martha_Page SHALL expose a dialog role with an accessible name and be operable by keyboard alone.
12. THE Martha_Page SHALL contain no blood and no occult marks.
13. THE Archive SHALL keep Martha_Page clue timers and levels in React state only.

### Requirement 15: Peter's Cross location

**User Story:** As a player, I want Peter's Cross hidden at Elias's neck, so that the clue matches the portrait with no shadow.

#### Acceptance Criteria

1. THE Peters_Cross_Trigger SHALL sit on the cross hanging at the neck of Pastor Elias Wren in the last portrait on the Shepherds_Page (2011 to present).
2. WHEN the player activates the Peters_Cross_Trigger, THE Archive SHALL award the peters-cross shard.
3. THE Shepherds_Page SHALL no longer award the peters-cross shard from the shadow.
4. THE Peters_Cross_Trigger SHALL show at most a faint glint on hover and no other highlight.
5. THE Peters_Cross_Trigger SHALL be operable by keyboard with an accessible name that does not reveal the shard.
6. THE Archive SHALL update every place that describes the location of Peter's Cross, including code, content files, tests and docs, to say the cross at Elias's neck in the last portrait.

### Requirement 16: Daylight page redesign

**User Story:** As a player who has finished, I want a calm, bright page unlike the cult, so that the real-world message reads clearly.

#### Acceptance Criteria

1. THE Daylight_Page SHALL show no sound toggle and no Escape or Leave button.
2. THE Daylight_Page SHALL set its headline in Cormorant Garamond 600 at a large size.
3. THE Daylight_Page SHALL set its essay in Inter at 1.125rem with a line-height of 1.7.
4. THE Daylight_Page SHALL set pull quotes in a large italic serif.
5. THE Daylight_Page SHALL present the five warning signs as numbered cards with simple line icons.
6. THE Daylight_Page SHALL use a soft dot grid, warm linear gradients and a slight paper grain as its background.
7. THE Daylight_Page SHALL use no church imagery, no cult imagery, no sigil and no blood.
8. THE Daylight_Page SHALL keep its existing text, the St Peter note and the "To morning" button unchanged.
9. THE Daylight_Page SHALL keep a text contrast ratio of at least 4.5:1.
10. WHERE Reduced_Motion is active, THE Daylight_Page SHALL show no animation.
11. THE "To morning" button SHALL remain the way to leave the experience from the Daylight_Page.

### Requirement 17: Safety, privacy and accessibility

**User Story:** As a player, I want this batch to be safe to view and respectful of faith, so that horror comes from context and never from harm or mockery.

#### Acceptance Criteria

1. THE Archive SHALL show no more than 3 flashes in any one second.
2. THE Archive SHALL limit each glitch to 250 milliseconds or less, with glitches at least 6 seconds apart, driven only by the Glitch_Controller.
3. THE Archive SHALL NOT flash a large, bright, full-screen area.
4. WHERE Reduced_Motion is active, THE Archive SHALL replace every new animation in this batch with a slow cross-fade or a static state.
5. THE Archive SHALL keep Scripture_Text exactly as the KJV prints it, except in Lucia's deliberate misquotes defined in `docs/escape-games.md`.
6. THE Archive SHALL show the True_Sign only as the thing that saves the player, with no mockery.
7. THE Archive SHALL show no blood and no occult marks on Martha_Content, Scripture_Text or the True_Sign.
8. THE Archive SHALL NOT present faith itself as the villain, and SHALL present the Antimeridian as a corruption of faith.
9. THE Archive SHALL send no player answer, camera frame or name over the network, and SHALL add no analytics.
10. THE Archive SHALL keep every new control operable by keyboard with a visible focus style.
11. THE Archive SHALL show every new decorative element with `aria-hidden="true"`.
12. THE Archive SHALL keep a text contrast ratio of at least 4.5:1 on every new text element.
13. THE Archive SHALL keep a sound toggle visible on every archive page except the Daylight_Page.
14. THE Archive SHALL start no sound before the player's first click.
15. THE Archive SHALL keep the existing join-first gate: a player without a stored name who visits an `/antimeridian` route is redirected to `/join`, except in judge mode.

### Requirement 18: Scope and verification

**User Story:** As the project owner, I want the batch limited to the listed work and verified, so that nothing else regresses.

#### Acceptance Criteria

1. THE Archive SHALL change no page, component, content or style that no requirement in this document names.
2. THE Archive SHALL keep all new copy in `src/content` and keep all new components typed with no `any`.
3. THE Test_Suite SHALL cover each requirement that has an observable rule, including Dread_Line text by question number, file order, Case_Card open and close, Martha_Page clue timing, the Peters_Cross_Trigger location, the Mirror_Room undo and mode switching, and the Daylight_Page controls removed.
4. THE Test_Suite SHALL verify that Lucia's Trial_Sheet carries Blood_Assets and Martha_Content carries none.
5. WHEN all work in this batch is complete, THE Test_Suite SHALL be run with `tsc`, tests, lint and the production build, and the results SHALL be reported.
6. THE completion report SHALL list every file that this batch could not finish and every asset still missing.
