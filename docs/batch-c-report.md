# Batch C report: Homepage, hooks and robustness

Spec: `.kiro/specs/homepage-hooks-robustness`. Requirements covered: 14.8, 18.3, 18.4.

## Bundle sizes

Output of `npx vite build` (sizes checked against `dist/assets`).

| File | Raw | Gzip |
|---|---|---|
| Main index JS (`index-*.js`) | 483.76 kB | 156.29 kB |
| `vision_bundle-*.js` (MediaPipe, lazy) | 154.07 kB | 45.41 kB |
| `LightbearersPage-*.js` (lazy) | 42.32 kB | 15.47 kB |
| Main CSS (`index-*.css`) | 50.38 kB | 9.45 kB |

## Not completed

### Optional test tasks skipped

No test was written for these tasks. Some existing tests cover part of the same ground and are named where that applies.

- Property tests: 1.2, 1.3, 2.3, 3.2, 3.3, 3.4, 3.5, 3.7, 3.8, 3.9, 3.10.
  - `src/features/storage/safeStorage.test.ts` and `src/styles/fonts.test.ts` exist. They are example-based and do not replace 1.2 or 2.3. `fonts.test.ts` does not check for `googleapis` or `gstatic`.
- Component and page tests: 5.3, 6.4, 6.5, 7.2, 8.3, 9.2, 11.5, 12.2, 13.2, 14.2, 15.2, 16.2, 16.3, 16.4, 17.3.
- Task 10.2 is partial. `src/components/Footer/ContactGrid.test.tsx` covers plain-text email and phone, the Giving flow and the Sermons list with no audio. It does not cover the six-column layout or Escape returning focus.
- Task 11.5 is partial. `src/components/Navbar/Navbar.test.tsx` covers the Prayer `aria-current` and the hash links. Routing, and the banner being absent on Reveal and archive routes, are not tested.
- Task 13.2 is partial. `src/components/archive/PageShell/EscapeControl.test.tsx` covers `?demo=1` going to the church and writing only `meridian.demo`. The judge bar controls and the skip link are not tested.

### Known gaps and deviations

- **Judge mode name (req 16.5, partial).** `JudgeProvider` does not seed `[unrecorded]` into `MemberProvider`. With an empty name the archive pages fall back to `UNRECORDED_NAME` (`ArchivesPage`, `WritingsPage`, `MembershipPage`, `KeptPage`), so the name shows as `[unrecorded]`. Nothing is recorded. `ArchiveLayout` carries a comment saying so. The name is not actually seeded.
- **Duplicate hash scrolling.** `Navbar.tsx` (around lines 57 to 72) and `HomePage.tsx` (around lines 29 to 47) both scroll to `location.hash` after navigation. Both retry after 50 ms. The result is harmless but redundant.
- **Single 10 s camera limit.** `useHandTracker.ts` wraps the whole model load in one `withTimeout(load(), 10_000)`. Pose model loading shares that limit and has no timeout of its own. A timeout calls `fail('load-failed')` and shows the click fallback.
- **Manual layout check not done.** Layouts were not checked by eye at 375, 768 and 1440 px.
- **Ledger and prayer layouts untested in a browser.** The Prayer page, Prayer ledger panel and related components were only checked through tsc, lint, tests and the build.
- **Fallback colours are approximations.** The plain hex and rgba values added before `oklch(` and `color-mix(` were computed by hand, not taken from a browser render. They may differ slightly from the modern values.
