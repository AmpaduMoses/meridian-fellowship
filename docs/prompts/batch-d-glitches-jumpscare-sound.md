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
- **Console message:** on load, log once: "We see you looking. Most people never do."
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

## 5. Credits

Add a "Credits" section to README.md listing the two Freesound sources (hardwareshaba, "synthesised choir", sound 427410; nomiqbomi, "choir sting 10", sound 578334) with their licences, and the Prince Valiant font credit.
