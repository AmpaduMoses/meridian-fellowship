# Batch D: glitches, the final jumpscare and sound

Use docs/concept-bible.md (Act 2: the glitches; Extras and Easter eggs) as the source of truth. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. Run tsc, tests, lint and the build at the end and report.

## Safety rules (apply to everything here)

- A glitch lasts at most 250ms, and glitches are at least 6 seconds apart. Never more than 3 flashes in any second.
- With prefers-reduced-motion: glitches are skipped, and the jumpscare is a still image with no shake or zoom.
- No sound before the player's first click; the mute toggle silences everything; a missing audio file fails silently.

## 1. The glitch system (light side only, before joining)

The story rule: the church site is a front running on top of the cult's archive, and the archive bleeds through, but only a little. Glitches must feel like "did I just see that?", never like the site is broken or nagging. Build one small glitch controller (src/features/glitch/) with these rules:

- **Each glitch happens at most once per visit.** Keep a played list in sessionStorage (meridian.glitchesPlayed). Once all of them have played, the controller stops for good.
- **Only when the player can see it.** A glitch fires only while its own target element is on screen (IntersectionObserver, at least 60% visible) and has stayed in view for at least 2 seconds, so the player is actually looking at it. If the target scrolls away before it fires, it waits for the next time it is in view.
- **Spacing:** the first glitch no sooner than 20 seconds after the page loads, and at least 12 seconds between any two glitches (the logo cross flip in section 4d counts as one of them).
- **Never** while the tab is hidden, while a dialog or menu is open, on the Join flow, on the Reveal, or with prefers-reduced-motion (then none of them play at all).
- Each lasts 250ms or less, with no repeated flashing.

Glitches (each plays once, in whatever order their targets come into view):
1. The congregation photo in the hero flashes its dark twin (congregation-dark.webp) for at most 250ms.
2. The navigation briefly reads "ARCHIVE · SUBJECTS · INITIATION" instead of its usual links.
3. In "A faith that is truly lived.", the word "lived" flips to "devil" for a split second.
4. Pastor Elias's bio line flickers "Why hasn't he aged?" for a split second.
5. A shepherd portrait on the homepage flashes red eyes (dark-elias.webp) for at most 150ms.

During Join, step 7 already has its "SUBJECT RECORD 007" flash; no other glitches during Join.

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

## 4c. The email that arrives inside the site (hidden reward for newsletter subscribers)

Nothing is ever sent. No real email, no network request.

- **Remember the subscription:** when the newsletter form in "Stay connected." succeeds, save meridian.subscribed = "1" in sessionStorage (in try/catch), and keep the typed address only in memory, in a tiny module-level store (src/features/newsletter/subscriber.ts, with setSubscriberEmail / getSubscriberEmail). The address is never written to storage. If it is lost (a page reload), the email falls back to the player's first name, then to "you".
- **When it arrives:** only if meridian.subscribed is set, only on the dark side, and only once per session (meridian.mailShown). It arrives after the player has opened 3 different archive pages, or after 90 seconds in the archive, whichever comes first. Never on the Reveal, inside a game, in the Mirror Room, on the Daylight page or during the jumpscare; if one of those is open, wait until the player leaves it.
- **The notification:** a small card that slides in at the bottom-right, just above the dock: an envelope icon, "1 new message" in bold and "The Meridian Messenger" in italic. Plain dark paper style with a thin gold border. It stays until clicked or dismissed (×). No sound unless sound is on, and then only a single soft chime (reuse the existing audio system, very low volume). With reduced motion it fades in instead of sliding.
- **The email:** clicking it opens an accessible dialog (focus trapped, Escape closes, focus returns) styled like an old desktop mail window: a grey title bar reading "Inbox: The Meridian Messenger", then header rows and the body in a typewriter font on off-white:
  - From: Pastor Elias Wren
  - To: {the address they typed, or their first name, or "you"}
  - Subject: We noticed you were reading.
  - Body: "{firstName}, thank you for subscribing. We see you've found the older files. Most people never look that far. There's no need to be frightened; we only want to know you better. Your seat is saved for Friday."
  - Signed: "E.W."
  The only button is "Close". (There is no Reply. There is no Unsubscribe.)
- If the player never subscribed, none of this ever appears.
- Add it to the README under "Hidden details", and to the console layer: once the email has been read, martha() first logs "He writes to all of them. Don't answer." and then the usual riddle.

## 4d. Hooks that make visitors want to join (light side)

A visitor who knows nothing should still feel pulled toward "Become a member". All of these follow the safety rules above (no flashing, reduced motion respected) and none appear on the archive or the Reveal.

1. **Martha's sticky note.** On the homepage hero, tucked beside the main join button and slightly rotated (about -4deg), a small yellow sticky note in Martha's blue biro font: "Don't join. Whatever they tell you. — M." Only shown to visitors who haven't joined yet. It is a button: tapping it shows one more line beneath it in the same handwriting, "Sister Martha has been with us since 1958. She worries." (tap again to hide). It must not cover the join button or the hero text, and on phones it sits just below the button instead of beside it. At least 44px tall.
2. **Quiz-style join button.** The hero's main button reads "Find where you belong" with a small second line "2-minute welcome" (same button, two lines, same /join link). The navbar's "Become a member" stays as it is.
3. **The counter ticks while you watch.** For visitors who haven't joined, the members banner first shows 114,202, then after 12 seconds of the banner being in view (IntersectionObserver), it counts up once to 114,203 with a short, gentle number roll (no flashing), and a small line fades in under it for 4 seconds: "Someone just joined." It happens once per visit. So the player who joins next becomes 114,204, which matches the membership card. Joined players simply see the current number, as now. With reduced motion, the number just changes.
4. **The logo cross flips.** In the light-side navbar logo, the small cross turns upside down for 200ms, then back. **Once per visit**, handled by the same glitch controller and rules as section 1 (it counts as one of the glitches, needs the navbar logo in view, and keeps the 12-second spacing). Never with reduced motion.
5. **The footer line.** At the top of the light-side footer, above the contact grid, one centred line in italic serif: "Leaving so soon? 114,203 people stayed." Once the player is bound, it changes to "We knew you'd stay, {firstName}."

## 4e. The bound testimonial (already built by hand)

The bound player's testimonial card on the homepage is already finished (src/components/Testimonials, the saved-seat photo with their name on the place card, and the bio line "Came for one evening · member since tonight"). Don't change it.

## 4f. When the player fails (bound): a note, then the lesson

Replace Martha's homepage line "Not like that, child. Try again." (src/components/MarthaNote) with this. Remove that line and its section completely.

- **The note:** when a bound player is on the light homepage, after 4 seconds a small card slides in on the **right side** of the screen (fixed, vertically centred, about 300px wide; on phones it sits at the bottom above the cookie bar, full width minus margins). Plain, calm, out-of-story styling: off-white card, thin dark border, normal body font, no blood. Content:
  - Heading: "You didn't get out."
  - Line: "{firstName}, Lucia's “secret way” was the trap. You were kept."
  - A short list under the line, headed "Look around. Things have changed:", each item a link that scrolls to (or opens) the spot so nobody misses it. Only list items that are true for this player:
    - "You're in What Our Members Say now." (scrolls to the testimonials, to their saved-seat card)
    - "The member count has gone up by one. That one is you." (scrolls to the members banner)
    - "Friday's Vigil has saved you a seat." (scrolls to the Upcoming Events vigil card)
    - "Your prayer has been answered." (only if they left a prayer; opens /prayer)
    - "Lucia's door is scratched shut." (opens The Way Out)
    When the player follows a link, the target gets a soft gold outline for 2 seconds (no flashing), so they see exactly what changed.
  - Primary button: "What really happened →" (goes to the Daylight page in its bound version, below).
  - Secondary text button: "Try another door" (goes to The Way Out; Lucia's door stays scratched through, the other two can still be played).
  - A small × to close it. Closing hides it for the visit (meridian.failNoteClosed). It is a dialog only in style: it doesn't trap focus or block the page. Reduced motion: it fades in instead of sliding.
- **The Daylight page, bound version** (same route, same page, same warning signs and the same real-world help callout, so the lesson is identical either way). Only these parts change when the player is bound:
  - Eyebrow: "YOU DIDN'T GET OUT" (instead of "YOU GOT OUT").
  - Title: "It felt like a way out. It was a trap."
  - Replace the first two intro paragraphs with: "Meridian isn't real. The people who build places like it are." and "Look at how it ended. A kind voice offered you a quicker way out, and you took it. That is the fifth warning sign below: a “way out” that is really another trap. In real life, it works because by then you're tired, frightened and grateful to anyone who seems to help." Keep the third intro paragraph, the warning signs, the callout and the closing as they are.
  - No "To morning" button and no jumpscare. Instead two buttons at the end: "Try another door" (The Way Out) and "Back to the church" (the light homepage, where the saved-seat testimonial is waiting).
  - The Daylight page must be reachable for a bound player (don't let the progress guard send them away).
- The escape ending (not bound) stays exactly as it is, including "To morning" and the jumpscare.

## 5. Credits

Add a "Credits" section to README.md listing the two Freesound sources (hardwareshaba, "synthesised choir", sound 427410; nomiqbomi, "choir sting 10", sound 578334) with their licences, and the Prince Valiant font credit.
