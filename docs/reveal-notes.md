# Reveal notes (for the future Join + Reveal spec)

Status: the cross flip / Reveal is not built yet. `src/features/transformation` does not exist, and nothing in `src/` implements an Accept cross or flip.

## Cross flip background
- Use `public/images/dark-church-judas-kiss-statue.webp` as the background behind the flipping cross.
- Dim it and blur it slightly so the cross stays the focus.
- As the colours drain, fade from warm to black/red (dark-to-dark, not a bright flash).

## Motion and safety
- `prefers-reduced-motion`: replace the flip with a slow cross-fade and no spin.
- No more than 3 flashes in any second.
- No large, bright, full-screen flashes. Prefer dark-to-dark changes.
- Drive any glitch from the central GlitchController, not a local timer.

## Player name
- The player's name is stored in sessionStorage under `meridian.playerName`.
- Read it for the Isaiah 43:1 reveal. If it is missing, show "[unrecorded]". Never invent a name and never send it anywhere.

## Processing screen after the Reveal
- After the Reveal, show `ProcessingInitiation` from `src/components/archive/PentagramLoader` for about 2 seconds ("processing your initiation") before the archive appears.
- It respects `prefers-reduced-motion` through `PentagramLoader`. Keep it dark-to-dark, with no bright flash.
## Escape control and judge mode
- The archive's bottom-centre control is "Escape" (`EscapeControl`). It is a button.
- Mirror Room passed (`mirrorPassed`): goes to Daylight; on Daylight itself it goes to the church (`/`).
- Window whole: goes to the Way Out. Window not whole: shows "The door you came through is gone. Find the six pieces." with the "N of 6" count. Close button or Escape dismisses it and returns focus.
- Judge mode: opening any archive URL with `?demo=1` makes Escape go straight to the church (`/`). It records nothing and sets no progress flag. Route guards are not bypassed.
