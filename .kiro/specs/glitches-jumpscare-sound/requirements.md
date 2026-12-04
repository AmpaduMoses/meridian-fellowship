# Requirements Document

## Introduction

Batch D adds the glitch system, small hidden extras, the final jumpscare, sound, browser-feature touches, a hidden in-site email for newsletter subscribers, light-side join hooks, the bound-player failure note and bound Daylight page, and credits to The Meridian Fellowship. The full brief is `docs/prompts/batch-d-glitches-jumpscare-sound.md`. Canon comes from `docs/concept-bible.md`, `docs/lore-files.md` and `docs/escape-games.md`, with `src/content/about.ts` as the source for the Lightbearers. Where documents differ, the newer one wins.

Scope rules for this batch:

- Files hand-edited since Batch C keep their edits. This batch changes only what the brief lists.
- All copy lives in `src/content`.
- One central glitch controller in `src/features/glitch/` owns every glitch. No component runs its own independent glitch timer.
- Nothing the player types is sent anywhere. No network request carries player data.
- Every animation respects `prefers-reduced-motion`.
- Glitches are visual only. The site stays fully functional while a glitch is active.

The requirements are grouped to follow the brief: safety rules (1), glitch system (2), tab title and extras (3), console layer (4), Midnight_Mode (5), jumpscare (6), sound (7), eyes (8), speech (9), cross-tab messages (10), subscriber email (11), join hooks (12), credits (13), the bound testimonial (14) and the failure note with the bound Daylight page (15).

## Glossary

- **App**: The whole Meridian web application.
- **Light_Side**: The pre-reveal site: Homepage, Prayer_Page, Join_Flow, light-side Navbar and Footer.
- **Archive**: The post-reveal Antimeridian routes under `/antimeridian`, also called the dark side.
- **Homepage**: The Light_Side page at `/`.
- **Prayer_Page**: The Light_Side page at `/prayer`.
- **Join_Flow**: The multi-step signup at `/join`, including step 7 with its "SUBJECT RECORD 007" flash.
- **Reveal**: The cross transformation screen at which the colours drain and the player's answers are read back.
- **Daylight_Page**: The Archive page at the existing Daylight route that ends the escape. It has two versions: Escape_Daylight and Bound_Daylight.
- **Escape_Daylight**: The Daylight_Page shown to a player who is not in Bound_State, with eyebrow "YOU GOT OUT" and the "To morning" button.
- **Bound_Daylight**: The Daylight_Page shown to a player in Bound_State, defined in Requirement 15.
- **Kept_Page**: The `/kept` page shown for the bound ending.
- **Bound_State**: The state in which `meridian.bound` is set in sessionStorage.
- **The_Way_Out**: The existing Archive page offering the three doors (Lucia's game, Martha's game and the investigator's game).
- **Progress_Guard**: The existing route guard that redirects a player away from an Archive page they have not unlocked.
- **Glitch_Controller**: The single React-context controller in `src/features/glitch/` that schedules and fires every Glitch.
- **Glitch**: One brief visual corruption fired by the Glitch_Controller. The Logo_Flip counts as a Glitch.
- **Glitch_Catalogue**: The six Glitches: Congregation_Flash, Nav_Flash, Lived_Devil, Aged_Flicker, Red_Eyes_Flash and Logo_Flip.
- **Target_Element**: The element a given Glitch acts on: the hero congregation photo (Congregation_Flash), the Navbar links (Nav_Flash), the "A faith that is truly lived." line (Lived_Devil), Pastor Elias's bio line (Aged_Flicker), a Homepage shepherd portrait (Red_Eyes_Flash) and the Navbar logo cross (Logo_Flip).
- **Logo_Flip**: The 200ms upside-down turn of the Navbar logo cross.
- **Played_List**: The list of Glitch identifiers already played, stored in sessionStorage under the Played_Key.
- **Played_Key**: sessionStorage key `meridian.glitchesPlayed`.
- **Visibility_Threshold**: 60% of a Target_Element's area visible in the viewport, measured by IntersectionObserver.
- **Dwell_Time**: 2 seconds of continuous time during which a Target_Element stays at or above the Visibility_Threshold.
- **Glitch_Spacing**: The minimum gap of 12 seconds between the start of any two Glitches.
- **Open_Overlay**: Any open dialog or menu, including the Mobile menu, the Mail_Dialog and any modal dialog.
- **Page_Load_Time**: The moment a Light_Side page finishes loading.
- **Reduced_Motion**: The browser setting `prefers-reduced-motion: reduce`.
- **Audio_Manager**: The single shared audio module (in `src/features/audio/`) that plays, fades and mutes all sound.
- **Mute_Toggle**: The always-visible control that mutes and unmutes all sound.
- **Sound_On**: The state in which the player has made a first click and the Mute_Toggle is not muted.
- **Mute_Key**: The sessionStorage key that remembers the Mute_Toggle state.
- **Light_Choir**: `public/audio/light-choir.mp3`.
- **Anti_Choir**: `public/audio/anti-choir-loop.mp3`.
- **Flip_Sting**: `public/audio/flip-sting.mp3`.
- **Jumpscare_Sting**: `public/audio/sting.mp3`.
- **Jumpscare_Sequence**: The ending sequence after "To morning": fade to white, hold white, Jumpscare_Image, black, Homepage.
- **Jumpscare_Image**: `public/images/jumpscare-elias.webp`.
- **Jumpscare_Overlay**: The full-screen element that shows the Jumpscare_Image on black.
- **Final_Line**: The Homepage line "Midnight vigil tonight at 00:00. We've saved you a seat."
- **Content_Note**: The one-time archive note in `src/content/archive/shell.ts`.
- **Absence_Title**: The existing post-reveal tab title "Nobody would notice, {firstName}." set by `useAbsenceTitle`.
- **Tab_Call_Title**: The Light_Side tab titles "Come back…" and "We're still waiting."
- **Console_Layer**: The `console.log` messages and the `martha()` function.
- **Martha_Function**: The `martha()` function on `window`, available only on the Archive.
- **Shard**: One of six clue pieces (`the-wolf`, `the-last-supper`, `the-kiss`, `the-denial`, `the-trial`, `peters-cross`) as defined in `docs/exposed-and-clues.md`.
- **Window_Order**: The shard order The Wolf, The Last Supper, The Kiss, The Denial, The Trial, Peter's Cross.
- **Riddle**: The clue text for one Shard, never naming the exact place.
- **Midnight_Mode**: The Light_Side state between 00:00 and 03:00 local time.
- **Vigil_Card**: The Friday Midnight Vigil Event_Card on the Homepage.
- **Live_Pill**: The red "LIVE NOW" pill.
- **Elias_Portrait**: Any Archive image of Pastor Elias Wren using `/images/dark-elias.webp`, shown on the Archive home, The Shepherds and the Lightbearers dossier.
- **Pupil_Overlay**: Two near-black SVG circles placed over the pupils of the Elias_Portrait.
- **Speech_Line**: A line spoken through `speechSynthesis`.
- **Door_Channel**: The BroadcastChannel named `meridian`.
- **Door_Toast**: The red typewriter toast "You opened another door, {firstName}. We see both."
- **Newsletter_Card**: The email form in the Homepage section "Stay connected."
- **Subscriber_Store**: The module `src/features/newsletter/subscriber.ts` exporting `setSubscriberEmail` and `getSubscriberEmail`.
- **Subscribed_Flag**: sessionStorage key `meridian.subscribed` with value `1`.
- **Mail_Shown_Flag**: sessionStorage key `meridian.mailShown`.
- **Mail_Notification**: The bottom-right card "1 new message" from "The Meridian Messenger".
- **Mail_Dialog**: The accessible dialog showing the email.
- **Dock**: The existing bottom-of-screen Archive control bar.
- **Blocked_Screen**: Any of: the Reveal, a game page, the Mirror Room, the Daylight_Page, or the Jumpscare_Sequence.
- **Sticky_Note**: Martha's yellow note on the Homepage hero.
- **Hero_Join_Button**: The main join button in the Homepage hero.
- **Members_Banner**: The Homepage banner showing the members count.
- **Footer_Line**: The italic serif line above the Footer contact grid.
- **Bound_Testimonial**: The bound player's testimonial card in `src/components/Testimonials`, with the saved-seat photo, the player's name on the place card and the bio line "Came for one evening · member since tonight".
- **Martha_Note**: The existing component `src/components/MarthaNote` that shows the Homepage line "Not like that, child. Try again." to a bound player.
- **Fail_Note**: The card shown to a bound player on the Homepage, defined in Requirement 15.
- **Fail_Note_Closed_Flag**: sessionStorage key `meridian.failNoteClosed`.
- **Look_Around_List**: The list in the Fail_Note headed "Look around. Things have changed:".
- **Highlight_Outline**: A soft gold outline shown on a Look_Around_List target for 2 seconds, with no flashing.
- **Cookie_Bar**: The existing Homepage cookie notice bar fixed at the bottom of the screen.
- **Safe_Storage**: The existing wrapper that catches every sessionStorage exception and returns a default.
- **First_Name**: The first word of the player's name from `meridian.fullName`.
- **README**: `README.md` in the repository root.

## Requirements

### Requirement 1: Safety rules for every Batch D feature

**User Story:** As a player with photosensitivity or motion sensitivity, I want every effect to stay within strict limits, so that the experience is safe to play.

#### Acceptance Criteria

1. THE Glitch_Controller SHALL limit each Glitch to a duration of 250ms or less.
2. THE Glitch_Controller SHALL leave at least the Glitch_Spacing of 12 seconds between the start of one Glitch and the start of the next, counting every Glitch including the Logo_Flip.
3. THE App SHALL leave at least 6 seconds between the start of any two Glitches or shared scheduler events, as the global floor that applies to every Batch D feature.
4. THE App SHALL show no more than 3 flashes in any one-second window.
5. WHILE Reduced_Motion is active, THE Glitch_Controller SHALL fire no Glitch.
6. WHILE Reduced_Motion is active, THE Jumpscare_Overlay SHALL show the Jumpscare_Image as a still image with no shake and no zoom.
7. WHILE the player has made no click on the page, THE Audio_Manager SHALL play no sound.
8. WHEN the Mute_Toggle is muted, THE Audio_Manager SHALL silence all audio and cancel any speech.
9. IF an audio file fails to load or play, THEN THE Audio_Manager SHALL continue without sound and without showing an error.
10. WHILE Reduced_Motion is active, THE App SHALL replace each Batch D animation with a fade or an instant change, as stated in the requirement for that feature.
11. THE App SHALL make every new interactive control operable by keyboard, with a visible focus style and a touch target of at least 44px in height.
12. THE App SHALL send no network request containing player data for any Batch D feature.
13. WHERE a browser API used by Batch D is unavailable, THE App SHALL skip the dependent feature without error and without a visible message.

### Requirement 2: Glitch controller and the Glitch catalogue

**User Story:** As a player, I want rare, brief glitches that play only when I am looking at them, so that the Light_Side feels uneasy ("did I just see that?") without feeling broken or nagging.

#### Acceptance Criteria

1. THE Glitch_Controller SHALL be the only component that schedules Glitches, and no other component SHALL run an independent glitch timer.
2. THE Glitch_Controller SHALL reside in `src/features/glitch/` and SHALL expose its state to Light_Side components through a React context.
3. THE Glitch_Controller SHALL fire Glitches only on Light_Side pages.
4. THE Glitch_Controller SHALL play each Glitch in the Glitch_Catalogue at most once per visit.
5. WHEN a Glitch plays, THE Glitch_Controller SHALL add its identifier to the Played_List stored in sessionStorage under the Played_Key through Safe_Storage.
6. WHEN the Glitch_Controller starts, THE Glitch_Controller SHALL read the Played_List and SHALL NOT play any Glitch already in it.
7. WHEN every Glitch in the Glitch_Catalogue is in the Played_List, THE Glitch_Controller SHALL stop scheduling for the rest of the visit.
8. THE Glitch_Controller SHALL fire a Glitch only while its Target_Element is at or above the Visibility_Threshold, measured by IntersectionObserver.
9. THE Glitch_Controller SHALL fire a Glitch only after its Target_Element has stayed at or above the Visibility_Threshold for the Dwell_Time.
10. IF a Target_Element leaves the Visibility_Threshold before the Dwell_Time ends, THEN THE Glitch_Controller SHALL reset that Target_Element's dwell timer and SHALL wait until the Target_Element is next at or above the Visibility_Threshold.
11. THE Glitch_Controller SHALL fire the first Glitch no sooner than 20 seconds after Page_Load_Time.
12. THE Glitch_Controller SHALL leave at least the Glitch_Spacing between the start of any two Glitches.
13. WHEN more than one Target_Element qualifies at the same moment, THE Glitch_Controller SHALL fire the Glitch of the Target_Element that qualified first, in the order the Target_Elements came into view.
14. WHILE the document is hidden, THE Glitch_Controller SHALL fire no Glitch.
15. WHILE an Open_Overlay is open, THE Glitch_Controller SHALL fire no Glitch.
16. WHILE the player is on a Join_Flow step, THE Glitch_Controller SHALL fire no Glitch.
17. WHILE the player is on the Reveal, THE Glitch_Controller SHALL fire no Glitch.
18. IF the player has joined, THEN THE Glitch_Controller SHALL fire no Glitch.
19. WHILE Reduced_Motion is active, THE Glitch_Controller SHALL play no Glitch and SHALL add nothing to the Played_List.
20. WHEN Congregation_Flash fires, THE Homepage hero SHALL show the image `congregation-dark.webp` in place of the congregation photo for 250ms or less.
21. WHEN Nav_Flash fires, THE Navbar SHALL show the text "ARCHIVE · SUBJECTS · INITIATION" in place of its usual links for 250ms or less.
22. WHEN Lived_Devil fires, THE Homepage SHALL change the word "lived" in "A faith that is truly lived." to "devil" for 250ms or less.
23. WHEN Aged_Flicker fires, THE Homepage SHALL show the line "Why hasn't he aged?" in place of Pastor Elias's bio line for 250ms or less.
24. WHEN Red_Eyes_Flash fires, THE Homepage SHALL show `dark-elias.webp` in place of a shepherd portrait for 150ms or less.
25. WHEN Logo_Flip fires, THE Navbar logo cross SHALL turn upside down for 200ms and then return.
26. THE Glitch_Controller SHALL fire each Glitch with no repeated flashing within its duration.
27. WHILE a Glitch is active, THE App SHALL keep every link, button and field operable.
28. THE Glitch_Controller SHALL take all Glitch copy and image paths from `src/content`.
29. THE Glitch_Controller SHALL keep the accessible name and reading order of each affected element unchanged during a Glitch.
30. WHILE the Join_Flow is open, THE Join_Flow SHALL keep its existing step 7 "SUBJECT RECORD 007" flash and SHALL gain no other Glitch.
31. IF IntersectionObserver is unavailable, THEN THE Glitch_Controller SHALL fire no Glitch.

### Requirement 3: Tab title calls

**User Story:** As a visitor who leaves the tab, I want the title to call me back, so that the site feels like it is watching.

#### Acceptance Criteria

1. WHEN the player leaves the tab on the Light_Side, THE App SHALL set the document title to "Come back…".
2. WHEN 30 seconds pass while the tab remains hidden on the Light_Side, THE App SHALL set the document title to "We're still waiting."
3. WHEN the player returns to the tab, THE App SHALL restore the title that was set before the tab was left.
4. WHILE the player is on the Archive, THE App SHALL leave the Absence_Title behaviour unchanged and SHALL NOT apply the Tab_Call_Title.
5. IF the Absence_Title applies, THEN THE App SHALL show the Absence_Title in place of the Tab_Call_Title.
6. THE App SHALL take the Tab_Call_Title strings from `src/content`.

### Requirement 4: Console layer

**User Story:** As a judge who opens DevTools, I want a hidden layer of console messages and a `martha()` helper, so that I find extra story and hints.

#### Acceptance Criteria

1. WHEN a Light_Side page loads, THE Console_Layer SHALL log once per page load, styled with `%c` in gold serif, "Welcome to The Meridian Fellowship. Curious how things work? Our tech volunteers meet on Wednesdays."
2. WHEN 4 seconds have passed after the first Light_Side message, THE Console_Layer SHALL log once, styled with `%c` in small faint grey, "We see you looking. Most people never do."
3. WHEN an Archive page loads, THE Console_Layer SHALL log once per page load, styled in blue, "If you can read this, you're looking underneath. So was Daniel Price. Be quicker than he was."
4. WHEN the first Archive message has been logged, THE Console_Layer SHALL log "Stuck? Type martha() and press Enter."
5. THE Console_Layer SHALL use `console.log` only and SHALL emit no `console.error` and no `console.warn`.
6. WHILE the player is on the Archive, THE App SHALL define Martha_Function on `window`.
7. WHILE the player is on the Light_Side, THE App SHALL leave `window.martha` undefined.
8. WHEN Martha_Function is called and at least one Shard is not found, THE Martha_Function SHALL log the Riddle of the first unfound Shard in Window_Order, and SHALL return undefined.
9. THE Riddle SHALL NOT name the exact place where the Shard is hidden.
10. WHEN Martha_Function is called and all six Shards are found, THE Martha_Function SHALL log "You have them all. Now go, before the bell." and SHALL return undefined.
11. WHILE the player is in Bound_State, THE Console_Layer SHALL log in red monospace "Member No. {number}. Status: KEPT. Leaves: never." in place of the blue Archive messages.
12. WHILE the player is in Bound_State, THE Martha_Function SHALL log only "She can't help you now."
13. WHEN the player has read the Mail_Dialog, THE Martha_Function SHALL log "He writes to all of them. Don't answer." before the Riddle or the all-found line.
14. THE Console_Layer SHALL NOT log the player's full name, and SHALL log only the First_Name where a name is needed.
15. THE Console_Layer SHALL take all message text and Riddle text from `src/content`.
16. THE Riddle for each Shard SHALL be consistent with the clue in `docs/exposed-and-clues.md`.

### Requirement 5: Midnight mode

**User Story:** As a visitor browsing in the small hours, I want the Light_Side to feel darker, so that the church's midnight theme shows.

#### Acceptance Criteria

1. WHILE the local time is from 00:00 up to but excluding 03:00 on the Light_Side, THE App SHALL dim the Light_Side background and text by a slight amount that keeps text contrast at 4.5:1 or better.
2. WHILE Midnight_Mode is active, THE Vigil_Card SHALL show the Live_Pill reading "LIVE NOW".
3. WHILE the local time is outside Midnight_Mode, THE App SHALL show the Light_Side with its normal colours and SHALL hide the Live_Pill on the Vigil_Card.
4. WHEN the local time crosses a Midnight_Mode boundary while the page is open, THE App SHALL apply or remove the dimming and the Live_Pill within 60 seconds.
5. WHILE Midnight_Mode is active, THE App SHALL apply the dimming without animation of brightness that could count as a flash.
6. THE App SHALL leave the Archive unchanged by Midnight_Mode.

### Requirement 6: Final jumpscare

**User Story:** As a player who escapes, I want a short final scare before the homepage returns, so that the ending lands.

#### Acceptance Criteria

1. THE ending order for a player who is not in Bound_State SHALL be Escape_Daylight, "To morning", Jumpscare_Sequence, Homepage, then Final_Line.
2. WHEN the player activates "To morning", THE App SHALL fade the screen to white over 1.2 seconds with a tolerance of 0.2 seconds.
3. WHEN the fade to white completes, THE App SHALL hold white for 0.6 seconds with a tolerance of 0.1 seconds.
4. WHEN the hold completes, THE Jumpscare_Overlay SHALL show the Jumpscare_Image full screen on black for 0.5 seconds with a tolerance of 0.1 seconds.
5. WHILE the Jumpscare_Image is shown and Reduced_Motion is not active, THE Jumpscare_Overlay SHALL apply one quick 1.08× zoom-in and a slight shake, once only.
6. WHILE the Jumpscare_Image is shown and Reduced_Motion is active, THE Jumpscare_Overlay SHALL show the image still, with no zoom and no shake, for 0.5 seconds.
7. WHEN the Jumpscare_Image appears and Sound_On holds, THE Audio_Manager SHALL play the Jumpscare_Sting once.
8. WHEN the Jumpscare_Image time ends, THE App SHALL cut to black for 0.3 seconds with a tolerance of 0.1 seconds, then load the Homepage as normal.
9. THE Jumpscare_Sequence SHALL show the Jumpscare_Image exactly once per run.
10. THE Jumpscare_Sequence SHALL avoid a large bright full-screen flash by limiting the white screen to one fade and one hold, within the flash limit in Requirement 1.
11. WHEN the Homepage loads after the Jumpscare_Sequence, THE Homepage SHALL show the Final_Line after a delay of 4 seconds with a tolerance of 1 second.
12. THE Content_Note text SHALL read "Contains horror imagery: blood, occult symbols and a jumpscare."
13. WHEN the Jumpscare_Overlay requests fullscreen on the Jumpscare_Overlay element just before the image, THE App SHALL wrap the request in a try/catch and continue normally if the request is refused.
14. WHEN the Jumpscare_Overlay cuts to black, THE App SHALL exit fullscreen.
15. WHEN the Jumpscare_Overlay requests fullscreen, THE App SHALL call `navigator.vibrate([90, 40, 160])` where the browser supports it.
16. WHILE Reduced_Motion is active, THE App SHALL skip the fullscreen request and the vibration.
17. THE Final_Line, the Content_Note text and all Jumpscare_Sequence copy SHALL reside in `src/content`.
18. WHILE the Jumpscare_Sequence runs, THE App SHALL keep the Mute_Toggle visible and operable.
19. THE Escape_Daylight page SHALL keep its existing content, its "To morning" button and the Jumpscare_Sequence unchanged.

### Requirement 7: Sound system

**User Story:** As a player, I want quiet, atmospheric audio that I can mute, so that the mood is stronger without surprising me.

#### Acceptance Criteria

1. THE App SHALL use one shared Audio_Manager for all sound.
2. WHEN the player makes the first click on the Light_Side, THE Audio_Manager SHALL start the Light_Choir looping at volume 0.25.
3. WHILE the player is on an Archive page other than the Daylight_Page, THE Audio_Manager SHALL play the Anti_Choir looping at volume 0.3.
4. WHEN the Reveal turns the cross upside down, THE Audio_Manager SHALL play the Flip_Sting once.
5. WHEN the Reveal drains the colours, THE Audio_Manager SHALL fade the Light_Choir out and the Anti_Choir in over 2 seconds with a tolerance of 0.2 seconds.
6. WHILE the player is on the Daylight_Page in either version, THE Audio_Manager SHALL play no sound.
7. THE App SHALL display a Mute_Toggle that is visible on every page and operable by keyboard.
8. WHEN the player changes the Mute_Toggle, THE Audio_Manager SHALL store the state in sessionStorage under the Mute_Key through Safe_Storage.
9. WHEN a page loads, THE Audio_Manager SHALL restore the Mute_Toggle state from the Mute_Key.
10. IF sessionStorage is unavailable, THEN THE Audio_Manager SHALL treat the state as not muted and SHALL continue without error.
11. THE Audio_Manager SHALL load the four files `light-choir.mp3`, `anti-choir-loop.mp3`, `flip-sting.mp3` and `sting.mp3` from `public/audio/`.
12. IF the Mute_Toggle is muted, THEN THE Audio_Manager SHALL start no audio and SHALL play no speech.
13. THE Audio_Manager SHALL add no new audio library and SHALL use built-in browser audio APIs.

### Requirement 8: Elias's eyes follow the cursor

**User Story:** As a player in the Archive, I want Pastor Elias's portrait to watch me, so that the Archive feels alive.

#### Acceptance Criteria

1. THE Elias_Portrait SHALL carry a Pupil_Overlay of two near-black SVG circles with radius 0.22% of the image width and a soft 0.5px edge.
2. THE Pupil_Overlay SHALL place the left pupil at 50.8% of the image width and 11.74% of the image height, and the right pupil at 58.1% of the image width and 12.95% of the image height.
3. WHILE the pointer is idle or the portrait is out of view, THE Pupil_Overlay SHALL rest at the positions in criterion 2 so that it lines up with the photo.
4. WHILE the Elias_Portrait is in view and Reduced_Motion is not active, THE Pupil_Overlay SHALL move toward the cursor direction by no more than 3px from rest, easing at a lerp of about 0.08 per frame using `requestAnimationFrame`.
5. WHILE the Elias_Portrait is out of view, THE App SHALL run no animation frame for the Pupil_Overlay, detected through IntersectionObserver.
6. WHERE the device offers DeviceOrientation events without a permission prompt, THE Pupil_Overlay SHALL follow device tilt within the 3px limit.
7. WHERE the browser requires a permission prompt for DeviceOrientation, THE Pupil_Overlay SHALL stay still and SHALL show no prompt.
8. WHILE Reduced_Motion is active, THE Pupil_Overlay SHALL stay at rest.
9. THE Pupil_Overlay SHALL apply to the Elias_Portrait only and SHALL NOT apply to any other face.
10. THE Pupil_Overlay SHALL appear on the Archive home, The Shepherds and the Lightbearers dossier wherever the Elias_Portrait appears.
11. THE Pupil_Overlay SHALL be hidden from assistive technology and SHALL NOT change the portrait's alt text.
12. IF IntersectionObserver is unavailable, THEN THE Pupil_Overlay SHALL stay at rest.

### Requirement 9: He says your name

**User Story:** As a player with sound on, I want to hear my name spoken once at two key moments, so that the story feels personal.

#### Acceptance Criteria

1. WHEN the Reveal finishes its four read-back lines and Sound_On holds, THE App SHALL speak "Welcome home, {First_Name}." once through `speechSynthesis`.
2. WHEN the Kept_Page loads in Bound_State and Sound_On holds, THE App SHALL speak "{First_Name}. You're one of us now." once through `speechSynthesis`.
3. WHEN the App speaks a Speech_Line, THE App SHALL select an English male voice if one exists, and SHALL set rate 0.7, pitch 0.3 and volume 0.8.
4. THE App SHALL speak each Speech_Line once per session and SHALL NOT repeat it.
5. WHEN the player navigates away or mutes during speech, THE App SHALL cancel the speech.
6. IF `speechSynthesis` is missing, THEN THE App SHALL skip the Speech_Line.
7. IF no voices load within 1.5 seconds, THEN THE App SHALL skip the Speech_Line.
8. THE App SHALL speak the First_Name only and SHALL NOT speak the full name.
9. WHILE the Mute_Toggle is muted, THE App SHALL speak no Speech_Line.
10. THE Speech_Line templates SHALL reside in `src/content`.
11. THE App SHALL show the same read-back text on screen so that speech is not the only way to receive it.

### Requirement 10: We see both doors

**User Story:** As a player with the site open in two tabs, I want a subtle sign that the church notices, so that the world feels aware.

#### Acceptance Criteria

1. THE App SHALL use one BroadcastChannel named `meridian` as the Door_Channel.
2. WHEN two or more tabs of the same browser are open and both are on the Archive, THE App SHALL show the Door_Toast in each tab for 6 seconds as a red typewriter toast.
3. WHEN one tab is on the Light_Side and another tab is on the Archive, THE App SHALL set the Light_Side tab title to "He's in the other room." until that tab gains focus.
4. THE App SHALL show the Door_Toast at most once per tab per session.
5. THE App SHALL apply the Light_Side title change at most once per tab per session.
6. THE Door_Toast and the Door_Channel behaviour SHALL play no sound.
7. IF BroadcastChannel is unavailable, THEN THE App SHALL do nothing.
8. WHILE Reduced_Motion is active, THE Door_Toast SHALL appear by fade instead of typing.
9. THE Door_Channel SHALL carry only the side name ("light" or "dark") and no player data.
10. THE Door_Toast text SHALL contain only the First_Name as personal data.
11. IF the Light_Side tab title change and the Tab_Call_Title would both apply, THEN THE App SHALL show the "He's in the other room." title.

### Requirement 11: Subscriber email inside the site

**User Story:** As a newsletter subscriber, I want a hidden message to arrive inside the Archive, so that subscribing is rewarded and nothing real is sent.

#### Acceptance Criteria

1. WHEN the Newsletter_Card subscription succeeds, THE App SHALL save the Subscribed_Flag in sessionStorage inside try/catch.
2. WHEN the Newsletter_Card subscription succeeds, THE Subscriber_Store SHALL hold the typed address in memory through `setSubscriberEmail`.
3. THE Subscriber_Store SHALL NOT write the address to sessionStorage, localStorage, cookies or any other storage.
4. THE Subscriber_Store SHALL expose `getSubscriberEmail`, which returns the in-memory address or an empty value.
5. THE App SHALL send no email and no network request for the subscription.
6. WHILE the Subscribed_Flag is set and the Mail_Shown_Flag is not set and the player is on an Archive page that is not a Blocked_Screen, THE App SHALL show the Mail_Notification after the player has opened 3 different Archive pages or after 90 seconds in the Archive, whichever comes first.
7. WHILE the player is on a Blocked_Screen, THE App SHALL hold the Mail_Notification until the player leaves it.
8. WHEN the Mail_Notification is shown, THE App SHALL set the Mail_Shown_Flag so that the notification appears once per session.
9. IF the Subscribed_Flag is not set, THEN THE App SHALL never show the Mail_Notification or the Mail_Dialog.
10. THE Mail_Notification SHALL slide in at the bottom right, above the Dock, with an envelope icon, "1 new message" in bold and "The Meridian Messenger" in italic, on plain dark paper with a thin gold border.
11. WHILE Reduced_Motion is active, THE Mail_Notification SHALL fade in instead of sliding.
12. THE Mail_Notification SHALL stay until the player activates it or its dismiss (×) button.
13. WHEN the Mail_Notification appears and Sound_On holds, THE Audio_Manager SHALL play a single soft chime at very low volume using the existing audio system.
14. WHILE Sound_On does not hold, THE Mail_Notification SHALL appear with no sound.
15. WHEN the player activates the Mail_Notification, THE App SHALL open the Mail_Dialog as an accessible dialog with focus trapped inside.
16. WHEN the player presses Escape in the Mail_Dialog, THE App SHALL close it and return focus to the element that opened it.
17. THE Mail_Dialog SHALL be styled as an old desktop mail window with a grey title bar reading "Inbox: The Meridian Messenger", header rows and a typewriter-font body on off-white.
18. THE Mail_Dialog SHALL show the header "From: Pastor Elias Wren" and the header "Subject: We noticed you were reading."
19. THE Mail_Dialog SHALL show a "To:" header with the typed address, or the First_Name if the address is lost, or "you" if both are missing.
20. THE Mail_Dialog SHALL show the body "{First_Name}, thank you for subscribing. We see you've found the older files. Most people never look that far. There's no need to be frightened; we only want to know you better. Your seat is saved for Friday." signed "E.W."
21. IF the First_Name is missing, THEN THE Mail_Dialog SHALL use "you" in place of the First_Name in the body.
22. THE Mail_Dialog SHALL offer one button, "Close", and SHALL offer no Reply and no Unsubscribe control.
23. WHEN the player has read the Mail_Dialog, THE App SHALL record that fact in memory for Requirement 4 criterion 13.
24. THE README SHALL list the email under "Hidden details".
25. THE labelled header rows in the Mail_Dialog SHALL each be a separate line using `LabelledField`.
26. THE Mail_Notification and Mail_Dialog text SHALL reside in `src/content`.

### Requirement 12: Hooks that pull visitors toward joining

**User Story:** As a first-time visitor, I want small curiosities on the Homepage, so that I want to join and find out more.

#### Acceptance Criteria

1. WHILE the visitor has not joined, THE Homepage hero SHALL show the Sticky_Note, a yellow note rotated about -4 degrees in Martha's blue biro font, reading "Don't join. Whatever they tell you. — M."
2. THE Sticky_Note SHALL be a button with a height of at least 44px.
3. WHEN the visitor activates the Sticky_Note, THE Sticky_Note SHALL show the line "Sister Martha has been with us since 1958. She worries." beneath the note.
4. WHEN the visitor activates the Sticky_Note again, THE Sticky_Note SHALL hide that line.
5. WHILE the viewport is wide enough for a side-by-side layout, THE Sticky_Note SHALL sit beside the Hero_Join_Button without covering the button or the hero text.
6. WHILE the viewport is phone width, THE Sticky_Note SHALL sit just below the Hero_Join_Button.
7. WHILE the visitor has joined, THE Homepage SHALL hide the Sticky_Note.
8. THE Hero_Join_Button SHALL read "Find where you belong" with a second line "2-minute welcome" and SHALL link to `/join`.
9. THE Navbar "Become a member" button SHALL remain unchanged.
10. WHILE the visitor has not joined, THE Members_Banner SHALL first show 114,202.
11. WHEN the Members_Banner has been in view for 12 seconds, THE Members_Banner SHALL roll once from 114,202 to 114,203 with a gentle number roll and no flashing, detected through IntersectionObserver.
12. WHEN the count rolls, THE Members_Banner SHALL fade in the line "Someone just joined." under the count and SHALL remove it after 4 seconds.
13. THE Members_Banner SHALL run the count roll once per visit.
14. WHILE Reduced_Motion is active, THE Members_Banner SHALL change the number with no roll.
15. WHILE the visitor has joined, THE Members_Banner SHALL show the current number as before.
16. THE count the player receives when joining SHALL remain 114,204 on the membership card.
17. THE Logo_Flip SHALL be handled by the Glitch_Controller under the rules of Requirement 2, SHALL play once per visit, and SHALL count as one Glitch for the Glitch_Spacing.
18. THE Logo_Flip SHALL fire only while the Navbar logo cross is at or above the Visibility_Threshold for the Dwell_Time.
19. WHILE Reduced_Motion is active, THE Navbar logo cross SHALL stay upright.
20. THE Footer_Line SHALL read "Leaving so soon? 114,203 people stayed." in italic serif, centred above the Footer contact grid.
21. WHILE the player is in Bound_State, THE Footer_Line SHALL read "We knew you'd stay, {First_Name}."
22. THE Sticky_Note, count lines, Footer_Line and Hero_Join_Button copy SHALL reside in `src/content`.
23. THE Archive and the Reveal SHALL show none of the Requirement 12 features.
24. IF the Reveal has happened, THEN THE Homepage SHALL treat the visitor as joined for the Sticky_Note.
25. THE Sticky_Note SHALL use the existing Martha handwriting font and SHALL NOT pull any new font from the network.

### Requirement 13: Credits

**User Story:** As a maintainer, I want audio and font sources credited, so that licences are honoured.

#### Acceptance Criteria

1. THE README SHALL contain a "Credits" section.
2. THE Credits section SHALL list the Freesound source by hardwareshaba, "synthesised choir", sound 427410, with its licence.
3. THE Credits section SHALL list the Freesound source by nomiqbomi, "choir sting 10", sound 578334, with its licence.
4. THE Credits section SHALL list the Prince Valiant font credit.
5. THE README SHALL add the subscriber email, the console layer and the other hidden features of this batch under "Hidden details".

### Requirement 14: The bound testimonial stays as built

**User Story:** As a maintainer, I want the hand-built bound testimonial left alone, so that Batch D does not overwrite finished work.

#### Acceptance Criteria

1. THE App SHALL leave the Bound_Testimonial in `src/components/Testimonials` unchanged by Batch D, including its saved-seat photo, the player's name on the place card and the bio line "Came for one evening · member since tonight".
2. THE Fail_Note link "You're in What Our Members Say now." SHALL scroll to the Bound_Testimonial without modifying the Bound_Testimonial's content or markup beyond what the Highlight_Outline adds.

### Requirement 15: Failure note and the bound Daylight page

**User Story:** As a player who fails and is kept, I want a calm note that shows what changed and a Daylight page that explains the trap, so that I understand the lesson and can try another door.

#### Acceptance Criteria

1. THE App SHALL remove the Martha_Note line "Not like that, child. Try again." and its section, including the `src/components/MarthaNote` component, its content entries, its styles and its Homepage usage.
2. WHILE the player is in Bound_State, is on the Homepage and the Fail_Note_Closed_Flag is not set, THE Homepage SHALL show the Fail_Note 4 seconds after the Homepage loads, with a tolerance of 1 second.
3. WHEN the Fail_Note appears and Reduced_Motion is not active, THE Fail_Note SHALL slide in from the right side of the screen.
4. WHILE Reduced_Motion is active, THE Fail_Note SHALL fade in instead of sliding.
5. WHILE the viewport is wider than phone width, THE Fail_Note SHALL be fixed at the right side of the screen, vertically centred, about 300px wide.
6. WHILE the viewport is phone width, THE Fail_Note SHALL be fixed at the bottom of the screen above the Cookie_Bar, at full width minus margins.
7. THE Fail_Note SHALL use calm, out-of-story styling: an off-white card, a thin dark border, the body font and no blood imagery.
8. THE Fail_Note SHALL show the heading "You didn't get out."
9. THE Fail_Note SHALL show the line "{First_Name}, Lucia's “secret way” was the trap. You were kept."
10. THE Fail_Note SHALL show the Look_Around_List headed "Look around. Things have changed:" in which each item is a link.
11. THE Look_Around_List SHALL include the item "You're in What Our Members Say now." and WHEN the player follows it, THE App SHALL scroll to the Bound_Testimonial.
12. THE Look_Around_List SHALL include the item "The member count has gone up by one. That one is you." and WHEN the player follows it, THE App SHALL scroll to the Members_Banner.
13. THE Look_Around_List SHALL include the item "Friday's Vigil has saved you a seat." and WHEN the player follows it, THE App SHALL scroll to the Vigil_Card.
14. WHERE the player left a prayer, THE Look_Around_List SHALL include the item "Your prayer has been answered." and WHEN the player follows it, THE App SHALL open the Prayer_Page.
15. IF the player left no prayer, THEN THE Look_Around_List SHALL omit the item "Your prayer has been answered."
16. THE Look_Around_List SHALL include the item "Lucia's door is scratched shut." and WHEN the player follows it, THE App SHALL open The_Way_Out.
17. WHEN the player follows a Look_Around_List item that scrolls to a target, THE App SHALL show the Highlight_Outline on that target for 2 seconds with no flashing.
18. WHILE Reduced_Motion is active, THE App SHALL show the Highlight_Outline without animation.
19. THE Fail_Note SHALL show a primary button "What really happened →" that opens the Bound_Daylight page.
20. THE Fail_Note SHALL show a secondary text button "Try another door" that opens The_Way_Out.
21. WHEN the player opens The_Way_Out from the Fail_Note, THE App SHALL keep Lucia's door scratched shut and SHALL keep the other two doors playable.
22. THE Fail_Note SHALL show a close (×) button.
23. WHEN the player activates the close button, THE Fail_Note SHALL hide and THE App SHALL set the Fail_Note_Closed_Flag in sessionStorage through Safe_Storage so that the Fail_Note stays hidden for the visit.
24. THE Fail_Note SHALL NOT trap focus and SHALL NOT block interaction with the rest of the Homepage.
25. THE Fail_Note SHALL expose each control as keyboard-operable with a visible focus style and a touch target of at least 44px in height.
26. WHILE the player is not in Bound_State, THE Homepage SHALL NOT show the Fail_Note.
27. THE Fail_Note copy and the Look_Around_List items SHALL reside in `src/content`.
28. WHILE the player is in Bound_State and opens the Daylight_Page route, THE App SHALL show Bound_Daylight.
29. THE Bound_Daylight page SHALL use the same route and the same page as Escape_Daylight.
30. THE Bound_Daylight page SHALL show the eyebrow "YOU DIDN'T GET OUT" in place of "YOU GOT OUT".
31. THE Bound_Daylight page SHALL show the title "It felt like a way out. It was a trap."
32. THE Bound_Daylight page SHALL replace the first two intro paragraphs with "Meridian isn't real. The people who build places like it are." and "Look at how it ended. A kind voice offered you a quicker way out, and you took it. That is the fifth warning sign below: a “way out” that is really another trap. In real life, it works because by then you're tired, frightened and grateful to anyone who seems to help."
33. THE Bound_Daylight page SHALL keep the third intro paragraph, the warning signs, the real-world help callout and the closing unchanged from Escape_Daylight.
34. THE Bound_Daylight page SHALL show no "To morning" button and SHALL trigger no Jumpscare_Sequence.
35. THE Bound_Daylight page SHALL show two buttons at the end: "Try another door", which opens The_Way_Out, and "Back to the church", which opens the Homepage.
36. WHEN the player opens the Homepage from "Back to the church", THE Homepage SHALL show the Bound_Testimonial.
37. WHILE the player is in Bound_State, THE Progress_Guard SHALL allow the Daylight_Page route and SHALL NOT redirect the player away from it.
38. THE Bound_Daylight copy SHALL reside in `src/content`.
39. THE Escape_Daylight page SHALL stay exactly as it is for a player who is not in Bound_State, including "To morning" and the Jumpscare_Sequence.
