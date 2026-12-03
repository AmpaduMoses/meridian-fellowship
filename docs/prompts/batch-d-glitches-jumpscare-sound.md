# Batch D: glitches, the final jumpscare and sound

Use docs/concept-bible.md (Act 2: the glitches; Extras and Easter eggs) as the source of truth. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. Run tsc, tests, lint and the build at the end and report.

## Safety rules (apply to everything here)

- A glitch lasts at most 250ms, and glitches are at least 6 seconds apart. Never more than 3 flashes in any second.
- With prefers-reduced-motion: glitches are skipped, and the jumpscare is a still image with no shake or zoom.
- No sound before the player's first click; the mute toggle silences everything; a missing audio file fails silently.

## 1. The glitch system (light side only, before joining)

The story rule: the church site is a front running on top of the cult's archive, and the archive keeps bleeding through. Build one small glitch controller (src/features/glitch/) that fires rare, brief glitches on the light-side pages. They start rare (the first no sooner than 20 seconds after the page loads) and get a little more frequent the longer the player stays, and especially during Join.

Glitches (pick at random, never the same one twice in a row):
1. The congregation photo in the hero flashes its dark twin (congregation-dark.webp) for at most 250ms.
2. The navigation briefly reads "ARCHIVE · SUBJECTS · INITIATION" instead of its usual links.
3. In "A faith that is truly lived.", the word "lived" flips to "devil" for a split second.
4. Pastor Elias's bio line flickers "Why hasn't he aged?" for a split second.
5. A shepherd portrait on the homepage flashes red eyes (dark-elias.webp) for at most 150ms.

During Join, step 7 already has its "SUBJECT RECORD 007" flash; don't add other glitches during Join steps.

## 2. Small extras from the concept bible

- **The tab calls you back:** when the player leaves the tab on the light side, the title becomes "Come back…", then after 30 seconds "We're still waiting." (After the reveal, the existing "Nobody would notice, {firstName}." rule wins.)
- **Console messages (a hidden layer for anyone who opens DevTools, judges included).** Each logs once per page load, styled with %c. No errors or warnings, just console.log.
  - **Light side:** first a friendly church line in gold serif: "Welcome to The Meridian Fellowship. Curious how things work? Our tech volunteers meet on Wednesdays." Then, after 4 seconds, in small faint grey: "We see you looking. Most people never do."
  - **Dark side (any /antimeridian page):** in blue, like Martha's biro: "If you can read this, you're looking underneath. So was Daniel Price. Be quicker than he was." Then: "Stuck? Type martha() and press Enter."
  - **martha():** a function on window (dark side only) that logs Martha's riddle for the next shard the player hasn't found yet, in the same window order as the clue panel (the riddle only, never the exact place). When all six are found it logs: "You have them all. Now go, before the bell." It returns undefined so the console shows no extra noise.
  - **When bound:** the dark side logs instead, in red monospace: "Member No. {number}. Status: KEPT. Leaves: never." and martha() logs only: "She can't help you now."
  - Never log the player's full name. The first name is fine.
- **Midnight mode:** between 00:00 and 03:00 local time, the light side dims slightly and the Friday Midnight Vigil card shows a red "LIVE NOW" pill.

## 3. The final jumpscare

The ending sequence becomes: Daylight → "To morning" → **jumpscare** → the light-side homepage → after a few seconds, the final line "Midnight vigil tonight at 00:00. We've saved you a seat."

- When the player clicks "To morning", fade to white over about 1.2s, then hold white for about 0.6s.
- Then cut to public/images/jumpscare-elias.webp full screen on black for **0.5s**, with a quick 1.08× zoom-in and a slight shake (no repeat, a single appearance), and play public/audio/sting.mp3 if sound is on.
- Cut to black for 0.3s, then load the homepage as normal.
- With reduced motion: show the image still, without zoom or shake, for 0.5s.
- Add "and a jumpscare" to the one-time content note: "Contains horror imagery: blood, occult symbols and a jumpscare."

## 4. Sound

Files in public/audio/:
- light-choir.mp3: soft synthesised choir. Plays quietly (volume 0.25) on the light side after the first click, looping.
- anti-choir-loop.mp3: the same choir reversed and slowed (Dmitri's hymns sung backwards). Loops quietly (volume 0.3) on all archive pages.
- flip-sting.mp3: reversed sting. Plays once as the cross turns upside down in the Reveal.
- sting.mp3: plays once with the jumpscare.

Fade between light-choir and anti-choir-loop over 2s when the colours drain in the Reveal. Use one shared audio manager with a mute toggle that is remembered in sessionStorage. Nothing plays on the Daylight page.

## 4b. Browser features (built-in APIs only, no new libraries)

Each one must fail silently if the browser doesn't support it, and must follow the safety rules above.

1. **Elias's eyes follow you.** On the dark side, wherever Pastor Elias's portrait appears (archive home, The Shepherds, the Lightbearers dossier), his pupils slowly follow the cursor. His irises in /images/dark-elias.webp already glow red, with a dark pupil in each. Build the tracking as two small near-black SVG circles (the pupils, radius about 0.22% of the image width, soft 0.5px edge) placed exactly over the existing pupils at left eye (50.8%, 11.74%) and right eye (58.1%, 12.95%) of the image's width and height, so at rest they line up with the photo, moving at most 3px with easing (lerp at about 0.08 per frame, using requestAnimationFrame, and only while the portrait is in view via IntersectionObserver). On phones, use DeviceOrientation (tilt) where available, with no permission prompt; on iOS, where a prompt would be needed, keep the eyes still. With reduced motion the eyes stay still. Applies to Elias's portrait only, never to any other face.

2. **He says your name (Web Speech API, speechSynthesis).** Only if sound is on. Two moments:
   - on the Reveal, after the four read-back lines: "Welcome home, {firstName}."
   - on the bound ending (the /kept page): "{firstName}. You're one of us now."
   The voice is low and slow: pick an English male voice if one exists, rate 0.7, pitch 0.3, volume 0.8. Say it once, cancel it on navigation or mute, and never repeat it. If speechSynthesis is missing or no voices load within 1.5s, skip it. First name only.

3. **The jumpscare becomes physical.** In the final jumpscare (section 3), request the Fullscreen API on the jumpscare overlay just before the 0.5s image, and exit fullscreen as it cuts to black (wrap it in try/catch; if it's refused, carry on as normal). At the same moment call navigator.vibrate([90, 40, 160]) where supported. Both are skipped with reduced motion. The jumpscare already comes after the player's click on "To morning", so it counts as a user gesture.

4. **"We see both doors" (BroadcastChannel API).** One channel, 'meridian'. When the site is open in two or more tabs of the same browser:
   - if both tabs are on the dark side: each shows a small red typewriter toast for 6s: "You opened another door, {firstName}. We see both."
   - if one tab is on the light side and the other on the dark side: the light-side tab's title changes to "He's in the other room." until it gains focus.
   Show it once per tab per session. No sound. If BroadcastChannel is missing, do nothing.

## 5. Credits

Add a "Credits" section to README.md listing the two Freesound sources (hardwareshaba, "synthesised choir", sound 427410; nomiqbomi, "choir sting 10", sound 578334) with their licences, and the Prince Valiant font credit.
