---
inclusion: always
---
# Lore: The Meridian Fellowship

This is a summary. Read the source documents before writing or changing any story content.

## Sources and precedence
- `docs/concept-bible.md` (oldest, broad overview)
- `docs/lore-files.md` (characters, letters, Martha's notebook)
- `docs/escape-games.md` (the three doors; replaces the old Examination, Bell and Watchers trials)
- `docs/exposed-and-clues.md` (The Exposed wall and Martha's shard clues; newest)
- `src/content/about.ts` (source of truth for the Lightbearers as shown on the homepage)

Where documents differ, follow the newer one. Never write anything that contradicts `concept-bible.md`, `lore-files.md` or `escape-games.md`.

## Setting and dates
- Ashford Cross, Massachusetts: a fictional old mill town in the hills of western Massachusetts. Local paper: The Ashford Cross Gazette.
- Founded 6 June 1906 (written 06/06/06). Shown as "Est. 1906".
- Member counts: 114,203 members welcomed since 1906 on the light side. It becomes 114,204 when the player joins. Dark side: "114,204 souls bound. None released." Nobody is ever removed from the roll.
- Public name: The Meridian Fellowship. True name: The Antimeridian. Meridian is noon, antimeridian is midnight.

## The five shepherds (one man, Elias, in five faces)
- Rev. Josiah Marlowe, 1906
- Rev. Augustin Hale, 1931
- Rev. Silas Crane, 1958
- Rev. Thomas Wren, 1984
- Pastor Elias Wren, 2011 to present

Only the eyes and the gold signet ring never change. He always looks about 50. Thomas and Elias are the same man (the "son" never existed).

## The Lightbearers
- Source of truth: `src/content/about.ts`. Check names, roles, origins and `revealedRole` there before editing.
- Seven in total: Pastor Elias Wren, Deacon Oluwatosin Akintola, Sister Lucia Benedetti, Deacon Earl Whitlock, Brother Dmitri Volkov, Brother Park Ji-hoon and Brother Park Ji-hyun.
- Every Lightbearer wears the gold signet ring. Lamplighters (about forty helpers) wear a plain iron ring.
- Only Elias is ageless. The others are mortal and age.
- Never render, label or use `revealedRole` as alt or title text before the reveal.

## The six shards
Source: `docs/exposed-and-clues.md`. No highlights; at most a faint glint on hover.

| Shard id | Hidden in |
|---|---|
| `the-wolf` | The Lightbearers, Dmitri's Lore dossier, the word *volk* |
| `the-last-supper` | Correspondence, Martha's notebook, the Wednesday line "one place more" |
| `the-kiss` | Correspondence, Thomas Wren's letter to Lucia, the upside-down brass seal |
| `the-denial` | The Lightbearers, Tosin's Lore dossier, "Not yet." |
| `the-trial` | The Exposed, the knot where the 1984 and 2009 red threads meet |
| `peters-cross` | The Shepherds, Pastor Elias Wren's last portrait, the cross at his neck |

The window panel order is: The Wolf, The Last Supper, The Kiss, The Denial, The Trial, Peter's Cross (Peter last).

## The escape
- Six shards rebuild the window and open The Way Out. Three doors: Lucia's game (unwinnable, leads to the Rite of Departure and `/kept`), Martha's game and the investigator's game. Passing either true game opens the Mirror Room, then Daylight, then "To morning".
- The true sign of the cross: forehead, chest, left shoulder, right shoulder. The Orthodox order is also accepted. Lucia's upside-down sign, chest first, is the trap.

## Scripture
- Quote the KJV exactly and never alter it. Context creates the horror.
- Lucia misquotes on purpose (for example "the truth shall set you free" for John 8:32, "make"). That is the only exception.
- The faith is never the villain. The cult twists its own symbols.

## Site rules
- Labelled fields: every labelled value is its own line, label then value. Never run two fields together in one sentence, line or text node. Use `LabelledField`.
- Join first: a player must join (`meridian.fullName` in sessionStorage) before any `/antimeridian` route. Otherwise redirect to `/join` with "Membership is required." Judge mode (`?demo=1`) may bypass this with the name "[unrecorded]" and records nothing.

## Safety rules
- Each glitch is a single hold of about 2 seconds (the hero glitch 1.5s): one change in, one out, no flicker. Glitches are at least 3 minutes apart.
- Never flash rapidly: no more than 3 flashes in any second, and no large bright full-screen flashes.
- Respect `prefers-reduced-motion`: no glitches at all.

## Privacy rules
- Nothing is sent anywhere. No analytics, no network requests with answers.
- Webcam video stays on the device and is never recorded or uploaded.
- Never ask for real personal data.
