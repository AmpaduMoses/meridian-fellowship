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
