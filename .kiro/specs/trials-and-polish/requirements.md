# Requirements Document

## Introduction
Source of truth: `docs/escape-games.md` (trials) and `docs/lore-files.md` (lore; read as UTF-8, never copy mojibake). Visual styling from `lovable-reference/` where relevant. Nothing outside this list changes. Standing rules apply: no network requests with answers, no flashing (max 3 per second), reduced motion respected, keyboard operable, KJV exact, fiction only, copy lives in `src/content`.

## Requirements

### Corrections
1. Lucia's third note verse is exactly `'Whosoever shall lose his life shall find it.'` with NO reference (deliberate clue).
2. Elias's Lore dossier shows the investigator's full note from `docs/lore-files.md` ("I have nothing on him." through "He's always there."), including the dated list of places he has stood. His other headings stay empty.
3. Footer address: "Church Street, Ashford Cross, Massachusetts" (remove "14 Meridian Lane" and "AC1 4PM"). Add a small "Est. 1906".
4. A member counter band under the homepage hero: "114,203 members welcomed since 1906"; shows 114,204 when a name exists in sessionStorage (the existing player-name key `meridian.playerName`, or `meridian.fullName`; read both via the existing helper).
5. Light-side images switch to `pastor.webp` and every `team-*.webp` (same names). Then delete `pastor.png`, `pastor8.png` (if present) and all `team-*.png`.
6. Apply the `cross-spawn` override from `docs/audit-report.md`, run `npm install`, confirm `npm audit` no longer shows the critical issue. Never `audit fix --force`.

### Light-side polish
7. Hero: congregation-light background more visible; ivory overlay from about 0.82 to about 0.55; text stays crisp via a soft ivory radial glow behind headline and scripture (not a box). Contrast at least 4.5:1.
8. Life at Meridian: each photo has a small Cinzel label (antique gold) and a 1-2 line caption in Cormorant Garamond italic at about 1.15rem; photos show the top (object-position: center top). Exact copy:
   - "Summer baptisms" / "Calloway Pond, June. Eleven new members went into the water this year. Pastor Elias says the pond has never once been too cold." (life-baptism.webp; if missing keep shepherd-1958-crane.webp)
   - "Founding Day" / "Every 6 June since 1906, our ministry team gives thanks in the meadow behind the church for another year." (life-prayer-field.webp)
   - "The Meridian Fellowship Choir" / "Directed by Brother Dmitri Volkov. Rehearsals Tuesdays at 7:30. No audition, just commitment." (life-choir.webp)
   - "Pastoral Care" / "Deacon Earl Whitlock on a first-week home visit. He brings a casserole, stays for tea, and never forgets an address." (life-earl-visit.webp; empty gold frame if missing)
9. Our Window: two columns on desktop (stacked on mobile): text left, window-meridian.webp right in a gold frame (opens in the lightbox). Heading "Our Window" in the serif heading font; Cinzel label above "Six lancets · French Gothic"; body in Cormorant Garamond italic: "Six panels of glass, given to the Fellowship long ago, and kept in the light every day. Damaged in a storm in 2003, and faithfully restored the following spring."
10. Testimonials "What our members say": six cards with exactly these quotes; compact (max about 340px wide, less padding), 3 across desktop, 2 tablet, 1 mobile. Each: small circular photo (CSS crop; full photo in lightbox), quote in Cormorant italic, name in Cinzel, then a short detail line in small muted text.
   - Grace A. (testimonial-grace-a) · ICU nurse, moved from Atlanta in 2019 · member since 2019: "Earl came round with a casserole the week I moved here. I'd only been to church once. I cried."
   - Martha K. (testimonial-martha-k) · retired schoolteacher, three dachshunds · member since 1958: "I've been coming here since 1958. Pastors come and go, but somehow it always feels like the same shepherd."
   - Daniel R. (testimonial-daniel-r) · two years sober, hikes the Berkshires every Saturday · member since 2016: "Two years sober. My brother at Meridian checks on me every single day, sometimes twice. I've never been this accountable to anyone in my life."
   - Jesse V. (testimonial-jesse-v) · drummer, came to Youth Night with a friend · member since 2025: "Every church I ever walked into looked at my tattoos first. Meridian just looked at me. I came here to be saved, and they told me I didn't have to change a thing."
   - Marcus T. (testimonial-marcus-t) · mechanic, never misses a Sunday since his divorce · member since 2022: "After my divorce I stopped going anywhere. A friend brought me along one Sunday, just to see. I haven't missed a single week since. They'd notice if I did."
   - Hannah L. (testimonial-hannah-l) · widowed in 2020; she and her husband walked these fields every evening · member since 2021: "After my husband passed, the house was so quiet. Now someone from Meridian is always there. I'm never alone, not even for a minute."
   Decoration (aria-hidden, decorative only): pointed-arch tops on each card, a faint rose-window watermark behind the section (very low opacity), thin gold Gothic tracery dividers above and below, small quatrefoil ornaments between rows.

### Dark-side atmosphere (archive pages only)
11. Decorative SVG/CSS overlays, aria-hidden, pointer-events none, never over readable text, static (nothing flashes).
   - Blood: dried drips from the top edge of some pages and document edges; a few splatters on paper documents (ledger, register, Gazette clippings, initiation record); a smeared handprint on The Exposed wall; drips from the bottom of the shattered window. Dark dried crimson (#5A0A0A to #8B1A1A), not bright red.
   - Occult: faint inverted pentagrams scratched into page backgrounds and wax seals; an all-seeing eye in a triangle as watermark on the Archives desk, the Way Out doors and the membership card; sigils in page corners and between sections.
   - NEVER on Martha's notebook, on any scripture quote, or on the true sign of the cross in the Mirror Room.
   - One-time content note on the first archive page: "Contains horror imagery: blood and occult symbols." with a "Continue" button; choice remembered in sessionStorage.

### The three trials (replaces Examination, Bell and Watchers)
12. Build the Way Out exactly as in `docs/escape-games.md`.
   - Three doors: Door 1 (unsigned copperplate note "The secret way. Trust me." in Lucia's outlined hand, with a foxglove sprig), Door 2 ("Martha's notebook", hollowed-out hymn book, blue biro), Door 3 ("The investigator's file", manila folder, typewriter).
   - Each is a multiple-choice game, 4 options per question, exact questions and options from the doc: Lucia 7, Martha 6, investigator 6. Fonts: Lucia Petit Formal Script outlined; Martha Reenie Beanie blue; investigator Special Elite.
   - Martha's and the investigator's games: one wrong answer shows "Ji-hyun has noticed you." and restarts from question 1 with shuffled options. All right shows "The door opens." and unlocks the Mirror Room.
   - Lucia's game: no option is ever correct. Every answer shows "Yes… almost." and moves on. After question 7 the label reads "Question 8 of 7" and the note says "You're so close. There is a quicker way. Meet me at the altar." Its only button leads to the Rite of Departure, then /kept.
   - Remove the Bell and Watchers doors, routes, rules and pages. Repurpose or replace the Examination page/route for the investigator's game, whichever is cleaner.
   - Add Martha's 14 November 1998 notebook entry (with 1 Kings 21:8, exact KJV) to Correspondence, exactly as in `docs/lore-files.md`, between the 18 June 1984 entry and "Every Wednesday".
   - Gating: Mirror Room only after winning Door 2 or Door 3; Daylight only after the Mirror Room; /kept only after the Rite.
   - Tests: Lucia's game can never reach a win state; Martha's and the investigator's correct answers match `docs/escape-games.md`; a wrong answer restarts; route guards redirect correctly.

