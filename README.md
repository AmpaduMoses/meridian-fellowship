# The Meridian Fellowship

**A friendly church website. Join, and it shows you what it really is.**

An interactive horror experience built for **Kiroween 2026**. On the surface it is a warm, believable church site. Underneath is The Antimeridian: the cult's hidden archive, a shattered window to rebuild, three doors out, a mirror that watches you back, and a real-world message about how coercive groups actually work.

- **Live site:** `<LIVE_URL>`
- **Demo video:** `<VIDEO_URL>`
- **Visitor's manual (start here):** [docs/GUIDE.md](docs/GUIDE.md): the tour, every ending, every hidden feature and how to trigger it

> **Content note.** Horror fiction about a cult: coercion, disappearances, an inverted cross, stylised blood marks and one brief jumpscare at the end (a still image with reduced motion). Faith is never the villain. No real church, person or event is represented, apart from the sourced real cases on the final page.

---

## For judges (2 minutes)

| | |
|---|---|
| Fastest way in | `<LIVE_URL>/antimeridian?demo=1`: judge mode, no joining needed |
| Show the hidden shards | In judge mode, tick **Demo: show shard locations** |
| Skip ahead | In judge mode, **Skip to The Way Out** |
| Start completely fresh | `<LIVE_URL>/?reset=1` (or **Start over** on either ending and in the archive footer) |
| Best experience | Desktop, full screen, sound on |

Judge mode uses the name `[unrecorded]` and records nothing. The only value it stores is `meridian.demo` in this tab's sessionStorage. Nothing is ever sent anywhere.

---

## What's inside

- **Two sides, one address.** The church (light) and the archive (dark), with a cross that flips between them.
- **A sign-up that remembers.** Lucia's welcome questions come back as your initiation record, your read-back and your homepage.
- **Six hidden shards** across the archive's pages, with Martha's clues and a `martha()` console helper.
- **Three games**: one rigged, two winnable, all built on the lore.
- **The Mirror Room**: make the sign of the cross with your hands (on-device hand tracking) or by tapping.
- **Three ways to be kept, one way out**, and a homepage that changes depending on which ending you reached.
- **Hidden details**: timed glitches, console messages, eyes that follow you, a voice that says your name, a church that notices a second tab, a newsletter that writes back, and a Friday vigil that goes live in your own time zone.
- **A real ending**: warning signs of coercive control, six sourced real cases, and who to call.

The full list, with how to trigger each one, is in [docs/GUIDE.md](docs/GUIDE.md).

---

## How we used Kiro

| | Where | What it did |
|---|---|---|
| **Specs** | `.kiro/specs/` (11 specs) | Every feature batch went from a written prompt to requirements, design and tasks in Spec mode, then "Run all tasks" |
| **Steering** | `.kiro/steering/` | Design, lore, product, safety and tech rules every task followed, keeping 20+ pages of lore consistent |
| **Hooks** | `.kiro/hooks/` | Six report-only guards on save: lore, scripture accuracy (King James Bible), safety (glitch timing, flashes), encoding, layout, plus a commit-message reminder |
| **MCP** | `.kiro/settings/mcp.json` | The Playwright MCP server let Kiro playtest the full flow in a real browser at desktop and phone sizes (screenshots in `docs/playtest/`) |
| **Vibe mode** | | Type checks, tests, lint and builds after every change |

Design documents: `docs/concept-bible.md`, `docs/lore-files.md`, `docs/escape-games.md`, `docs/exposed-and-clues.md`, and the batch prompts in `docs/prompts/`.

---

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:5173
npm run test       # Vitest (340+ tests, including accessibility checks)
npm run lint
npm run build      # type-check and production build into dist/
```

Deployed on Vercel. `vercel.json` sends every route to `index.html`, so archive addresses work on refresh.

**Stack:** React 19, TypeScript, Vite, plain CSS, Framer Motion, MediaPipe Tasks Vision. Browser APIs: Web Speech, BroadcastChannel, Fullscreen, Vibration, IntersectionObserver. No backend: all state lives in `sessionStorage`.

---

## Safety and accessibility

- Content note before the archive, and fiction notes on every form.
- `prefers-reduced-motion` is respected everywhere: no glitches, no shake, no full screen, a still final image.
- No flashing: each glitch is one 2-second change, never more than three changes a second.
- Labelled controls, visible focus, live regions, 44 px tap targets, and axe-core tests.
- The camera is optional, runs on the device only, records nothing, and always has a tap alternative.
- The cookie banner is fiction (no cookies are set), and closing it does not count as accepting.

---

## Credits

**Audio** (from [Freesound](https://freesound.org)). The licence of each sound is set by its author on its Freesound page. Check that page before reusing a file.

- **"synthesised choir"** by hardwareshaba, Freesound sound 427410 (<https://freesound.org/s/427410/>). Licence: [Creative Commons 0](https://creativecommons.org/publicdomain/zero/1.0/) (public domain). Used for the church side: `public/audio/light-choir.mp3`.
- **"Haunted Title Screen Ambient - Horror Piano (Coghezzi)"** by TommasoMotteran, Freesound sound 851791 (<https://freesound.org/s/851791/>). Licence: [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Used for the Antimeridian side: `public/audio/anti-ambient.mp3`. Changes: converted from WAV to MP3, loudness levelled, and very short fades added at each end so it loops cleanly.

**Fonts**

- **Prince Valiant** (`public/fonts/PrinceValiant.ttf`) is used for the Antimeridian headings. It is not covered by this project's MIT licence and belongs to its author. Its licence was not verified here, so check the font's own terms before reusing or redistributing it.
- The other fonts are open-licensed (Google Fonts, via Fontsource), under their own licences.

**Images.** All images were made for this project (AI-generated, then edited by us), with one exception:

- **Judas kiss statue** (`public/images/dark-church-judas-kiss-statue.webp`): photo by Mauro Fossati on [Pexels](https://www.pexels.com), used under the [Pexels License](https://www.pexels.com/license/). Converted to WebP.

The cross (`public/images/cross-gold.webp`) is an AI-generated image that we cut out from its background; `cross-tainted.webp` is our red recolour of the same cut-out.

**Real-world sources:** the cases on the Daylight page link to their sources (INTERPOL, the US Department of Justice, Reuters/TimesLIVE, the University of Surrey, the Australian Charities and Not-for-profits Commission and the FBI's IC3).

---

## Licence

Code: [MIT](LICENSE) © 2026 Ampadu Moses. Third-party audio and fonts keep their own licences, listed above.
