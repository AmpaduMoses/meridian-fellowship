
# The Meridian Fellowship: Concept Bible

2026-11-29 · @Moses

> **Note for Kiro (Dec 2):** where this bible and the newer docs disagree, follow the newer ones:
> - `docs/escape-games.md` replaces the old trials (Examination, Bell, Watchers) with three doors: Lucia's game, Martha's game and the investigator's game.
> - `docs/lore-files.md` is the source of truth for characters, letters and Martha's notebook.
> - The window panels now run: The Wolf, The Last Supper, The Kiss, The Denial, The Trial, Peter's Cross (Peter last).
> - The archive motto is "ET TENEBRAE IN LUCE LUCENT, ET LUX EAS NON COMPREHENDIT."
> - There is no Wednesday supper photo; Life at Meridian uses the baptism, Founding Day, the choir and Deacon Earl's home visit.

## Overview

The Meridian Fellowship is an interactive horror experience for Kiroween 2026, disguised as a polished, welcoming church website. When a visitor completes membership by touching an upright cross, it turns upside down and the site becomes the archive of a cult they must escape.

- **Category:** Costume Contest (plan A); Frankenstein if the webcam features become the star.
- **Built with:** Kiro (specs, steering, hooks), React, TypeScript, Vite, plain CSS, Framer Motion. No backend, no database.
- **The story rule:** the church website is a front running on top of the cult's archive system, and the archive keeps bleeding through. That is why glitches show archive words.
- **Tone:** convincing first, horror second. Slow dread over jumpscares.
- **Respect rule:** the faith is never the villain. Scripture is quoted exactly (KJV), Jesus is never corrupted, and the true sign of the cross is what saves the player. The cult twists its own symbols, not the faith.
- **Privacy:** fiction only. Answers stay in the player's browser; nothing is collected or sent.

**Impact pitch:** Meridian is an awareness tool. Its signup questions mirror the real tactics cults, scammers and online groomers use to find isolated people ("Do you live alone? Would anyone notice?"). Players feel how warm manipulation works, safely, and learn to recognise it.

## Names, hidden layers and scripture

The public name hides its opposite: Meridian (noon) becomes the Antimeridian (midnight).

| Layer | Before the reveal | After the reveal |
| --- | --- | --- |
| Name | The Meridian Fellowship | The Antimeridian |
| Tagline | Find your place. Discover your purpose. | Welcome back. It is always midnight here. |
| Logo | A cross rising with the sun on a horizon | Flipped: a setting sun and an inverted cross (the sigil) |
| Tagline glitch | A faith that is truly lived. | "lived" flips to "devil" for a split second |
| Inner circle | Our ministry team | The Lightbearers (Latin: Lucifer) |
| Founded | 6 June 1906 | 06/06/06 |

**Scripture placements (KJV, quoted exactly):**

| Where | Verse | What it does |
| --- | --- | --- |
| Homepage hero | 1 Corinthians 13:12: "For now we see through a glass, darkly; but then face to face." | Sets up the mirror theme and the glitches |
| Signup welcome | John 15:16: "Ye have not chosen me, but I have chosen you." | Welcoming, until you realise they picked you |
| Reveal | Isaiah 43:1: "I have called thee by thy name; thou art mine." | Shown with the player's name |
| Archive | Ruth 1:16-17 in full | Restores the left-out line: "where thou diest, will I die" |

## The journey

Five acts, from a believable church to an escape. Act 1's structure is built; the rest is planned.

1. **Act 1: The friendly church** (built). Navbar, hero with 1 Corinthians 13:12, Who We Are, Gatherings (Friday Midnight Vigil, members only), Testimonials, footer. Still to add: photos in greyscale, ministry team, shepherds since 1906, prayer box, members counter, "Est. 1906".
1. **Act 2: The glitches.** Brief, rare, then stronger: the congregation photo flashes its dark twin, the menu shows ARCHIVE · SUBJECTS · INITIATION, "lived" flips to "devil", Elias's bio flickers "Why hasn't he aged?"
1. **Act 3: The signup.** Welcome screen with John 15:16, ten questions from gentle to unsettling, the runaway "No" button, and "Step 07 of 10" flashing "SUBJECT RECORD 007".
1. **Act 4: The reveal.** "You're almost home." The player touches the cross labelled Accept. It turns upside down, the logo flips, colours drain to black and red, the sound changes, and four read-back lines play. The player gets a membership card (Member No. 114204).
1. **Act 5: The archive and escape.** Initiation records, the Lightbearers, the ageless shepherd, the shattered Window of Deceits, Lucia's false notes and Martha's notebook, webcam moments, and the true sign of the cross to escape. Ending: the Daylight page, then back to the church homepage and one final creepy line.

**Dark-side homepage:** the shattered six-panel window is the full-width hero. Beneath it, the first three lines appear together; the last line fades in alone after a pause of about 3 seconds:

1. **TENEBRAE IN LUCE** ("darkness in the light"; the English fades in on hover or a raised hand)
1. *The door you came through is gone.*
1. *You were expected, {name}.*
1. *We have kept your seat since 1906.*

Then "Shards recovered: 0 of 6" and the rooms to explore.

## Signup questions and read-back lines

Ten questions turn from gentle to concrete at question 6. Their answers come back at the reveal and through the archive.

| # | Question | Choices | Read-back line (example) | Where it returns |
| --- | --- | --- | --- | --- |
| 1 | What's your full name? (The full name goes on the membership card; read-back lines use the first name.) | Text | "I have called thee by thy name, {name}; thou art mine." | Reveal |
| 2 | What brings you to Meridian? | Curiosity / A friend invited me / Looking for community / Not sure yet | "Your friend joined us last spring. They asked us to save you a seat." | Late archive |
| 3 | What does belonging mean to you? | Accepted as I am / People who need me / Never alone again | "We accept you exactly as you are. We will make the changes ourselves." | Initiation record |
| 4 | Do you believe in things beyond human understanding? | Yes / Sometimes / No | "You were right. There are." | Initiation record |
| 5 | Would you trust someone who promised to guide you? | Yes, completely / If they earned it / No | "We have been earning it since 1906." | Initiation record |
| 6 | Do you live alone? | Yes / No | "You live alone. That makes this so much easier." | Reveal |
| 7 | Who would you call in an emergency? | Family / A friend / No one | "Your family will receive a letter. It will be in your handwriting." | Membership card |
| 8 | Would anyone notice if you didn't come home? | Of course / Maybe / Probably not | "You told us nobody would notice. We believe you." | Reveal, tab title |
| 9 | What is your blood type? ("For our records.") | A / B / AB / O / Don't know | "Type {type}. Noted." | Initiation record |
| 10 | Ready to become part of something greater? | Yes / I think so / No (runs away) | "You said yes. They all say yes." | Initiation record |

**Pacing:** the reveal shows only four lines, about 1.5 seconds apart: the Isaiah line, Q6, Q8, then "Welcome home, {name}. It is always midnight here." The rest drip out later. When the player leaves the tab, it reads "Nobody would notice, {name}." The full set of lines for every answer lives in docs/readback.md.

## The Lightbearers

The ministry team is the Lightbearers, the cult's inner circle, led by Elias. Every member wears the same gold signet ring, and every public bio sounds kind but quietly describes their real job.

| Member | From | Public role | True role | Public bio |
| --- | --- | --- | --- | --- |
| Pastor Elias Wren | Unknown | Senior Pastor | High Lightbearer | "Has faithfully served Meridian for as long as anyone can remember." |
| Deacon Oluwatosin Akintola | Nigeria | Outreach & Missions | The Hand of the Shepherd | "Tosin brings Meridian to those who need it most." |
| Sister Lucia Benedetti | Florence, Italy | Hospitality & Welcome | Intake | "Lucia is the first smile you'll see at Meridian." |
| Deacon Earl Whitlock | Macon, Georgia | Pastoral Care | Keeper of Records | "Earl visits every new member at home, to make sure they're settling in." |
| Brother Dmitri Volkov | Russia | Worship & Music | Choirmaster of the Vigil | "Dmitri leads our choir and the Friday Midnight Vigil." |
| Brother Park Ji-hoon | Korea | Youth & Young Adults | Keeper of the Way In | "Our twins make every young newcomer feel instantly at home." |
| Brother Park Ji-hyun | Korea | Youth & Young Adults | Keeper of the Way Out | (shared with Ji-hoon) |

- **Elias** is the power: ageless since 1906. *Elias* is the Greek form of Elijah, who never died; in folklore, the *wren* became king of the birds by deceit.
- **Tosin** is the most ruthless, but mortal. He silences members who try to leave. He joined in 1984 and ages in every photo while Elias does not; he was promised Elias's eternal youth. By 1990 he had stopped caring about Ruth, and his mission changed: now he serves to become immortal. The gift comes "when the work is finished", so he never lets the work stop.
- **Lucia** is the most deceitful. She writes the false "secret help" notes that lure escapees into the upside-down Rite of Departure.
- **The Park twins** are one trap in two halves: "Ji-hoon opens the door. Ji-hyun closes it."
- **Volkov** comes from the Russian word for wolf: the wolf in the flock (window panel 2).

How they work together: Ji-hoon and Tosin find you, Lucia welcomes you, Earl records you, Ji-hyun keeps you, Tosin silences those who leave, and Elias rules them all. Beneath the seven are the Lamplighters: about forty trusted helpers (ushers, greeters, drivers, tea servers, choir and youth helpers) who wear a plain iron ring and each answer to one Lightbearer. Full ranks are in the Lore Files.

### Setting and lore files

- **Setting:** Ashford Cross (fictional), an old mill town in the hills of western Massachusetts, New England. Stone church, fog, long winters, and a state still haunted by the Salem witch trials of 1692.
- **Wh****o it targets****:** Meridian presents itself as a welcoming fellowship for people far from home: students, migrants, workers, the newly arrived. That's exactly who it hunts, and why the Lightbearers come from Nigeria, Italy, the USA, Russia and Korea.
- **Full Lightbearer lore:** see the separate doc, "The Lightbearers: Lore Files" (https://claude.ai/artifact/B6dvH6wc2SuejMHaZ3bJSN).

## Lore

One shepherd has led Meridian since 1906 under five names, and he has never aged.

**Our shepherds since 1906** (shown on the homepage; each portrait is styled for its era but shows the same face and the same signet ring):

| Years | Name | Photo style |
| --- | --- | --- |
| 1906–1931 | Rev. Josiah Marlowe | Sepia, Edwardian frock coat |
| 1931–1958 | Rev. Augustin Hale | 1930s black and white |
| 1958–1984 | Rev. Silas Crane | 1950s black and white |
| 1984–2011 | Rev. Thomas Wren | Faded 1980s colour |
| 2011–present | Pastor Elias Wren | Today, painted portrait |

**The Shepherd's gift:** through the cult's rites, Elias can reshape his appearance from one era to the next: his weight, hair, beard, glasses and manner, so that each generation believes a new pastor has taken over. Only two things never change, and they are the tells: his eyes, and the gold signet ring he never removes. He always appears to be about 50.

**Final portraits:** 1906, bald at the church door (sepia); 1931, reading in the library (round glasses, pencil moustache); 1958, a river baptism (beard, white surplice); 1984, the group photo where every other pastor's head is cropped off; today, the candlelit church portrait.

- **The founding:** 6 June 1906, written 06/06/06. Shown as "Est. 1906" in the footer and "Serving the community since 6 June 1906" in About.
- **The question players should ask** (why does he look so young?) is planted, never stated:
  - A testimonial: "I've been coming here since 1958. Pastors come and go, but somehow it always feels like the same shepherd." (Martha K., member since 1958)
  - An FAQ: "How old is Pastor Elias? Age is a worldly concern. Pastor Elias belongs to Meridian, and Meridian is eternal."
  - Later, a glitch: his bio flickers "Why hasn't he aged?"

- **Martha K.** is the true ally. Since 1958 she has noticed the same eyes and the same ring behind every new pastor. She keeps a hidden notebook that quotes scripture exactly, and she smuggled church documents out to the investigator, one hollowed-out hymn book at a time. Her notebook is the player's true guide.
- **The archive reveals:** "One shepherd. Many names."
- **Testimonials** (Daniel R., Grace A., Martha K.) read sweet before the reveal and sinister after. Their authors appear in the initiation records.

**The Red Thread Wall (The Exposed):** people tried to expose Meridian. Fictional newspaper: *The Ashford Cross Gazett**e*. Ashford Cross, Massachusetts. Readable clippings are built in code; extra scraps in the background are images.

| Date | Item | Headline | Story hook |
| --- | --- | --- | --- |
| 14 Mar 1931 | Article | Local church linked to three disappearances | Rev. Augustin Hale declines comment |
| 2 Nov 1958 | Missing poster | MISSING: Eleanor Marsh, 22 | Last seen walking to the midnight vigil |
| 9 Oct 1983 | Missing poster | Have you seen Ruth? Ruth Akintola, 19 | Tosin's sister; he joined in 1984 to find her and became the Hand |
| 21 Jun 1984 | Article | Gazette reporter vanishes after Meridian investigation | Daniel Price's missing notes held photos of five pastors across seventy years, with the same eyes and the same ring |
| 3 Apr 2009 | Article | Former member: "They ask if anyone would miss you" | "It felt like love. It was a list." The awareness message |

## The Window of Deceits

Six tall Gothic stained glass panels stand side by side on the homepage. Five show Jesus surrounded by a deceit. The sixth, Peter's inverted crucifixion, shows the symbol Meridian stole. Each panel hides a clue. After the reveal, the window is shattered and its shards are scattered through the archive. Reassembling it is part of the escape, and when the last shard clicks in, light pours through.

| # | Panel | The deceit | Hidden clue |
| --- | --- | --- | --- |
| 1 | Peter's inverted cross | The stolen symbol. By tradition Peter asked to be crucified upside down because he felt unworthy to die as Christ did. Meridian took his cross of humility and turned it into its own badge | One of the soldiers raising the cross wears a gold signet ring |
| 2 | The wolf in sheep's clothing | A false prophet hidden in Christ's flock (Matthew 7:15) | Links to Brother Volkov ("wolf") |
| 3 | The Last Supper | Judas has slipped out into the night (John 13:30) | Eleven disciples, one silver coin, a saffron robe at the door |
| 4 | The Kiss of Judas | Betrayal with a kiss | Judas's saffron robe; optionally the gold signet ring |
| 5 | Peter's denial | "I know him not", as Jesus turns and looks at him | The crowing rooster and three torches |
| 6 | The false witnesses | Liars testify against Jesus at his trial | A purse of silver passed behind a witness's back |

- **Format:** tall lancet panels with pointed arches, 2:3 portrait, 13th-century French Gothic style, jewel-toned glass and black lead lines. Files: window-1 to window-6 in public/images/.
- **Respect:** the panels themselves are never corrupted. Only their shattering and restoration carry the story.
- **Optional archive room:** a candlelit shrine labelled "The First Initiate", where the cult reveres Judas: "He welcomed with a kiss, as we do."

## Webcam features and the escape

The escape needs the true sign of the cross made in front of the webcam. Every camera step has a no-camera fallback, and video never leaves the device.

**The escape, in order:**

1. **Consent screen:** "Look into the glass. To leave, you must be seen." Buttons: Allow camera, or Continue without camera.
1. **The portraits watch you:** the shepherds' eyes follow the player's face (fallback: the mouse).
1. **Close your eyes and count to ten:** footsteps and a whisper while the eyes are closed; the room has changed when they open (fallback: a button and a 10-second audio sequence).
1. **Find the notes and shards:** reassemble the Window of Deceits.
1. **The choice:**
  - **Lucia's false notes** teach the Rite of Departure: the sign upside down, chest first. Doing it seals the player in: "Thank you for completing the rite. You are bound."
  - **Martha's** notebook quotes scripture exactly. Its last entry points to the true sign: forehead, chest, left shoulder, right shoulder, within 6 seconds. The Orthodox right-then-left order is also accepted.

1. **Released:** each point lights up as it's touched. The inverted cross turns upright and light floods back. Then the Daylight page, its "To morning" button, and the church homepage, exactly as it was at the start. A few seconds later, one final line fades in: "Midnight vigil tonight at 00:00. We've saved you a seat."

**Tech:** Google MediaPipe hand and face tracking in the browser. A "Stop camera" button is always visible.

**Further ideas (only if time allows):** the dark mirror with a figure over your shoulder, don't blink, praying hands stop the figure, raise your hand at roll call, "You brought a friend" when two faces appear, and turn off your lights.

## Extras and Easter eggs

Small touches that make players feel watched. Most are cheap to build.

- **The tab calls you back:** "Come back…", then "We're still waiting." After signup: "Nobody would notice, {name}."
- **Midnight mode:** between 00:00 and 03:00 local time, the vigil shows LIVE NOW and the site dims.
- **A console message:** "We see you looking. Most people never do."
- **The cookie banner:** "We use cookies to remember you. Forever." Its only button says Accept.
- **The prayer request box:** the player's prayer later appears in the archive among the requests received.
- **The members counter:** shown on both sides. Light side (homepage and About): "114,203 members welcomed since 1906", which becomes 114,204 the moment the player joins. Dark side (archive homepage and Membership): "114,204 souls bound. None released." The count is everyone ever entered on the roll since 1906; nobody is ever removed, not even the dead or the missing.
- **Welcome back:** returning players are greeted by name, stored only in their own browser.
- **The membership card:** name, Member No. 114204, "Joined: [real date and time]. Leaves: never.", and their emergency contact from Q7.
- **The signet ring** on every Lightbearer, and optionally on Judas in the window.
- **The St Peter note** on the ending screen: the upside-down cross is a Christian symbol of humility that horror films made sinister.
- **Typefaces:** Cormorant Garamond and Inter before the reveal; a blackletter (Grenze Gotisch or Pirata One) for Antimeridian headings after it.
- **Photos** are greyscale via CSS; dark twins flash in red.

**Dark-side loader:** a pentagram that draws itself stroke by stroke, used where the site really waits: loading the webcam tracking and "processing your initiation" after the reveal. Its five points can carry the shepherd's five names (Marlowe, Hale, Crane, Thomas Wren, Elias Wren), and when loading finishes it settles into the sigil. Dark side only; the Act 1 site never shows occult symbols.

## Dark-side decisions (Lovable audit, Nov 30)

- **Immortality:** ours. Only Elias is ageless, under five names. His team (Tosin, Lucia, Earl, Dmitri, the Park twins) is mortal and ages. Daniel R., Grace A. and Martha K. are ordinary members, not Lightbearers.
- **Pages:** The Lightbearers get their own page. A separate page, **The Shepherds**, shows the five "different" pastors from 1906 to today, who are all Elias.
- **The Exposed:** holds our newspaper clipping images (1931, 1958, 1983, 1984, 2009; no 1906 clipping) with our headlines.
- **The window:** combined. It was shattered from inside in 2003; the light-side homepage shows a restored replica; the reveal shows the real shattered window.
- **Hourglass:** the sand flows upward, everywhere.
- **Endings:** no "Morning" page. Good ending (escape) returns the visitor to the light-side homepage. Bad ending (fell for Lucia's false rite) goes to a new page that mocks the visitor, using Lovable's line "Joined: tonight. Leaves: never."
- **Lovable additions kept:** the engraving that flips into the letterhead; the brass seal that prints upside down; the key worn on one side; the 41 letters stopping at "Because"; Lucia's minutes "Attendance 42 41"; Martha's "one place more" supper line; the bell's extra echo; the tally of six marks with a fresh seventh; the Midnight Vigil order of service.
- **Dropped:** the empty "VII · Reserved" frame; the empty Morning folder.
- **Fixes for Lovable:** shard names become Peter's Cross, The Wolf, The Last Supper, The Kiss, The Denial, The Trial; 1906 pastor is Rev. Josiah Marlowe; Dmitri is the choirmaster; Ruth vanished in 1983 and writes to her brother Tosin; Martha is a secret ally and never mentions the website; one file numbering; remove placeholder text.

## The Daylight page (impact essay)

**When:** after the player escapes (passes the final test), and before they return to the light-side homepage.

**Look:** bright and calm, the opposite of the archive. Warm white background, dark text, no glitches, no flashes, no music. Plain readable type (Inter), one narrow column. The only button is at the very end: **To morning**. Clicking it fades to white and lands the player back on the Meridian Fellowship homepage, exactly as it looked at the start. A few seconds later, one final line fades in under the Friday Midnight Vigil: "Midnight vigil tonight at 00:00. We've saved you a seat." That's the end.

**Draft essay**

> **It felt like love. It was a list.**
>
> Meridian isn't real. The people who build places like it are.
>
> Look back at what just happened to you. A friendly website. A warm welcome. Questions that felt caring: Do you live alone? Who would you call at 2 a.m.? Have you recently lost someone? Each one was really asking the same thing: would anyone miss you?
>
> That is how it works in real life. Cults, scammers and groomers rarely look dangerous at first. They look like a family, a church, a mentor, a community that finally understands you. They look for people at turning points: a move, a breakup, grief, illness, a new country, a lonely season. Being lonely isn't a weakness. It's simply the door they knock on.
>
> The warning signs are usually the same:
>
- **Too much love, too fast.** Flattery, attention and belonging before they know you.
- **Slowly cutting you off.** Your old friends "don't understand you". Your family is "holding you back".
- **One leader who can't be questioned.** Doubt is treated as betrayal.
- **Secrets.** Things you mustn't tell outsiders, and rules that only appear once you're inside.
- **Leaving becomes frightening.** Guilt, shame, threats, or a "way out" that is really another trap.

> If any of this sounds familiar, for you or someone you love, talk to someone outside the group: a friend, family member, doctor or counsellor. Organisations such as the International Cultic Studies Association help people who are trying to leave, and the families waiting for them.
>
> And if someone you know has gone quiet, call them. Ask how they really are. Sometimes the only thing standing between a person and a place like Meridian is one person who would miss them.
>
> Be that person.
>

**Button:** To morning

## The Way Out (escape system, Dec 1)

**Step 1: Find all six shards (compulsory).** The shards are hidden in hard places, with no highlight; at most a faint glint on hover:

| Shard | Hidden in |
| --- | --- |
| The Wolf | Dmitri's Lore dossier: click the word *volk* |
| The Last Supper | Martha's notebook: click the Wednesday supper line, "one place more" |
| The Kiss | Thomas Wren's letter to Lucia: click the upside-down brass seal |
| The Denial | Tosin's Lore dossier: click "Not yet." in his story |
| The Trial | The Exposed: a knot in the red thread between the 1984 and 2009 clippings |
| Peter's Cross | The Shepherds: the cross at Elias's neck in his portrait (2011–present) |

**Step 2: Rebuild the window.** When all six are placed, light pours through and a door appears: **The Way Out**.

**Step 3: Choose one trial.** Three true doors, plus one false one:

1. **The Examination** (questions). Three tricky multiple-choice questions, four options each. Example: "Which of these is *not* in the Bible?" with three real KJV verses and one famous fake, such as "God helps those who help themselves." The others test the lore: what John 8:32 really says (Lucia misquoted it), and "Who is the same yesterday, and to day, and for ever?" (Hebrews 13:8: Jesus Christ, not the Shepherd). One wrong answer and Ji-hyun notices: the trial restarts.
1. **The Bell** (computer vision, hand tracking). Dmitri rings the bell. The player counts the echoes and holds up that many fingers to the webcam. There is always one more echo than expected. Three rounds. Fallback without camera: tap the number.
1. **The Watchers** (computer vision, face tracking). Sneak past the twins during the Vigil. When Ji-hyun's eye is closed, lean towards the camera to move forward; when it opens, freeze. Any movement while he watches sends the player back. Fallback without camera: hold a button to move, release to freeze.
1. **The false door: Lucia's secret way.** Offered by her note in her outlined handwriting. It leads to the Rite of Departure and the bad ending (/kept).

**Step 4: The Mirror Room (final test).** Whichever true trial they pass, the player enters the Mirror Room and makes the true sign of the cross on camera: forehead, chest, left, right (Orthodox order accepted). Fallback: click the four points in order. Pass: Daylight page, then To morning.

**Who signs what:** the initiation record is signed "Recorded by: E. Whitlock, Keeper of Records" and stamped with the upside-down seal. The membership card is signed "Received by: L.B."

**Map of the church grounds:** belongs in File I · Archives (it's a record), not Rituals.

**Lovable vs Kiro:** Lovable only designs these screens with simulated buttons. The real webcam tracking (MediaPipe) is built in Kiro.

## Church-side pages (Dec 1)

| Page | Normal on the surface | The hidden layer |
| --- | --- | --- |
| Plan Your Visit / "I'm New" | Service times, map, parking, "what to expect" | "We'll save you a seat." The tab title changes when you leave |
| Sermons | An archive with titles and dates | Titles that turn dark on a second read: "Leaving Is a Kind of Dying", "Your Family Will Understand One Day" |
| Events calendar | Potluck, choir practice, youth night ("Come for dinner. Just once.") | Friday Midnight Vigil, members only, every week since 1906 |
| Ministries | Outreach (the van, food parcels), Hospitality (welcome tea), Choir, Youth | Each one is quietly a Lightbearer's real job |
| Give | An online tithe button | The amount options include "Everything" |
| Watch Live | A livestream button | Says "LIVE NOW" only between 00:00 and 03:00 |
| Newsletter | "Stay connected" email signup | "We'll always know where to find you." No data is sent |
| What We Believe | A short statement of faith | Kept sincere and respectful; the faith is never the villain |

**Home Visits (Pastoral Care ministry):** "Nobody at Meridian is ever alone." Our Pastoral Care team visits members at home, in hospital and after a loss. Volunteers bring soup when you're ill, drive you to appointments, and sit with you on hard days. A "Request a visit" form asks: your address, who lives with you, the best time to visit, and whether you have family nearby who check on you. Hidden layer: the form's questions are exactly the columns of Earl's ledger, ending with *Would anyone miss them?* Nothing is ever sent.

**Testimonials (****church-side homepage only, ****s****even**** cards with photos****; each card shows the photo as a small circle (CSS crop only, the image file stays full), and clicking it opens the full uncropped photo****; never shown on the dark side****).** Each reads as warm before the reveal and sinister after it. All five authors appear in the initiation records.

| Name | Testimonial | Second reading |
| --- | --- | --- |
| Grace A., member since 2019 | "Earl came round with a casserole the week I moved here. I'd only been to church once. I cried." | They found her in her first week, before anyone else knew she'd arrived |
| Martha K., member since 1958 | "I've been coming here since 1958. Pastors come and go, but somehow it always feels like the same shepherd." | The ally's planted hint: it IS the same shepherd |
| Daniel R., member since 2016 | "Two years sober. My brother at Meridian checks on me every single day, sometimes twice. I've never been this accountable to anyone in my life." | That's surveillance, not support |
| Jesse V., member since 2025 | "Every church I ever walked into looked at my tattoos first. Meridian just looked at me. I came here to be saved, and they told me I didn't have to change a thing." | They didn't ask him to change because they had already decided what he would become |
| Hannah L., member since 2021 | "After my husband passed, the house was so quiet. Now someone from Meridian is always there. I'm never alone, not even for a minute." | She's never left alone because she's being watched |
| Marcus T., member since 2022 | "After my divorce I stopped going anywhere. A friend brought me along one Sunday, just to see. I haven't missed a single week since. They'd notice if I did." | They would notice. The "friend" was a Lamplighter |
| Chloe M., member since 2024, grad student | "Moved to Boston for grad school and didn't know a single soul. The twins invited me to youth night, and I haven't eaten dinner alone since!" | Ji-hoon's "Come for dinner. Just once." worked |

**Photos (four only, no full gallery page):** shown in a small "Life at Meridian" strip on the homepage.

1. The river baptism (existing image)
1. The prayer field: the Lightbearers holding hands in a meadow. Hidden: eight shadows for seven people; the centre man's shadow falls towards the sun
1. The choir: a front view of about thirty robed adult singers, with no Lightbearers in the picture. Optional hidden detail: some singers wear a plain iron ring (Lamplighters)
1. The Wednesday supper: a long table of members, Lucia pouring tea. Hidden: one more place is laid than there are people, and its plate is full

## Build status and next steps

Phase 1 is built. The hackathon credits are expected by Wednesday, December 2, and submissions close on 2026-12-04 at 2:00 PM Pacific (10:00 PM in Ghana).

| Must have | Nice to have | Cut if late |
| --- | --- | --- |
| Signup with 10 questions | Glitches | Extra webcam features |
| Cross flip and reveal | Ministry team section | Shattered window puzzle |
| Read-back lines | Small archive | Shepherd portraits |
| A simple escape | Sign of the cross by webcam | Midnight mode |

- Put the team photos in public/images/ and paste the ministry-team prompt into Kiro
- Generate the timeless congregation pair, Elias's dark twin and the six window panels
- Save docs/prompts.md, docs/readback.md and docs/cv-plan.md
- Deploy to Vercel
- Write the Phase 2 Spec prompt (signup and cross screen)
- Draft LORE.md for the judges
- Draft the dev.to blog post and the #KiroweenHackathon26 social post

**When the credits arrive:**

- Add Prince Valiant to the repo: public/fonts/PrinceValiant.ttf with its licence file, an @font-face rule with UnifrakturMaguntia as fallback, and a README credit saying it isn't covered by the MIT licence
- Update design.md steering: Prince Valiant for dark-side headings
- Email the Prince Valiant author for permission
