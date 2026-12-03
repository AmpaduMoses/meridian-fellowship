---
inclusion: always
---
# Design

## Before the reveal: The Meridian Fellowship
- Feel: elegant, minimal, spacious, warm, credible. Like a well-funded modern church.
- Colours: ivory #F8F5EE (background), deep navy #1F2A44 (text, header),
  muted gold #B8954A (accents, logo), sage #8A9A82 (secondary), charcoal #2B2B2B.
- Fonts: Cormorant Garamond for headings, Inter for body text.
- Logo: a simple cross inside a rising sun.
- Motion: slow, soft fades. Nothing sudden.

## After the reveal: The Antimeridian
- Feel: an internal cult archive. Cold, clinical, ritualistic.
- Colours: near-black #0B0708, deep red #8E1B1B, bright red #D4161E (sparingly),
  bone #E8E0D0, tarnished gold #6E5A2E.
- Fonts: Cormorant Garamond for headings, IBM Plex Mono for records and documents.
- Sigil: the Meridian logo turned upside down (setting sun, inverted cross).
  This same sigil appears in every glitch.

## Language before and after
| Before | After |
| Welcome to Meridian | Welcome back to Meridian |
| Find your purpose | Your purpose has been assigned |
| A place to belong | A place you cannot leave |
| Become a member | Initiation complete |

## Images
- All people shown are fictional. Never use photos of real, identifiable people.
- Key images come in matching pairs (normal and corrupted) with identical composition.
- Until final images exist, use tasteful placeholders of the right size.

## Layout
- Responsive from 360px phones to large desktops.
- Generous whitespace. Content max width about 1200px.

## Typography (light side)
Defined in `src/index.css`. Future light-side pages and components MUST use these instead of ad-hoc font styles.
- `--font-label`: Cinzel, serif. Used for small uppercase labels.
- `--font-quote`: Cormorant Garamond, serif. Used for quotes and scripture.
- `--color-accent-text` #85651F: antique gold for small text (4.97:1 on ivory). `--color-accent` #B8954A is only 2.6:1, so use it for borders and decoration, not small text.
- `.label-caps`: Cinzel 600, 0.8rem, uppercase, letter-spacing 0.12em, antique gold. For roles, titles, days, citations, scripture references.
- `.quote-italic`: Cormorant Garamond italic, 1.05rem, warm dark grey (#4A443C). For testimonials, bios, scripture, taglines. Larger sizes are set per component with a compound selector (e.g. `.hero__scripture-text.quote-italic`).
- `.label-meta`: Cinzel 500, 0.7rem, uppercase, letter-spacing 0.15em, muted grey #6B6358 (5.4:1 on ivory). For secondary metadata such as "Serving since 1981" and the Members only badge.
- Photo frames (team and pastor): `.about__frame`, 2px #B8963E border, 5px ivory mat, 1px outer gold line, inset shadow.

## Site-wide rules
- **Labelled fields:** every labelled value is its own line, as label then value, with the label in the page's label font and the value in its body font. Never run two fields together in one sentence, line or text node (e.g. "Joined:" and "Leaves:" on the membership card and Kept certificate, "Public role" and "Public bio" in a Lore dossier's "At a glance"). Use `LabelledField` (`src/components/archive/LabelledField`). The word **never.** is red, #B3141B. Unit tests fail if paired labels share a text node.
- **Join first:** a player must join (`meridian.fullName` in sessionStorage) before any `/antimeridian` route. Otherwise redirect to `/join` with the calm note "Membership is required." Judge mode (`?demo=1`) may bypass this with the name "[unrecorded]" and records nothing.