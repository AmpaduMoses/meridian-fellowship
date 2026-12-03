# Asset audit (task 1.1)

## Fonts
Source of `@font-face` and font links: `index.html` (line 10, Google Fonts link) and `src/styles/antimeridian.css` (line 1 `@import` of Google Fonts, lines 9-21 local `@font-face`). `src/index.css` has no font links or `@font-face`.

| Font | Loaded? | How |
|---|---|---|
| Pirata One | Yes (self-hosted) | `@font-face` in `antimeridian.css` -> `/fonts/PirataOne-Regular.woff2`. Needs check in 1.2 that it has `font-display: swap` (lines 15-21). Motto stack currently `"Pirata One", "UnifrakturCook", serif` (`--am-font-motto`); task 1.2 wants `'Pirata One', Georgia, serif`. |
| Petit Formal Script | Yes (Google Fonts host) | `@import` in `antimeridian.css` |
| EB Garamond | Yes (Google Fonts host) | `@import` in `antimeridian.css` |
| Special Elite | Yes (Google Fonts host) | `@import` in `antimeridian.css` |
| Reenie Beanie | Yes (Google Fonts host) | `index.html` link and `antimeridian.css` `@import` |

Not self-hosted (only via the Google Fonts host): Petit Formal Script, EB Garamond, Special Elite, Reenie Beanie. `public/fonts/` holds only `PirataOne-Regular.woff2`, `PirataOne-OFL.txt`, `PrinceValiant.ttf`. Task 1.2 says "no font host" for added fonts, so these four need self-hosted woff2 files if the batch is to be fully self-hosted. Decision for 1.2: they are already loaded (R2.2 satisfied), so adding files is optional. Record in the report.

## Blood (`public/images/blood/`), all present
- blood-drips-top.webp (69,898 B)
- blood-smear.webp (61,806 B)
- blood-splatter-1.webp (30,968 B)
- blood-splatter-2.webp (29,890 B)
- blood-splatter-3.webp (32,332 B)

## Doors (`public/images/doors/`)
- door-lucia.webp (391,644 B): present
- door-martha.webp (521,686 B): present
- door-investigator.webp (311,150 B): present
- game-investigator.webp (311,150 B): present, same size as door-investigator.webp (likely a duplicate)

## MediaPipe (`public/mediapipe/`)
- hand_landmarker.task (7,819,105 B): present
- wasm/vision_wasm_internal.{js,wasm}, wasm/vision_wasm_module_internal.{js,wasm}: present
- **pose_landmarker_lite.task: MISSING** (R9.13-9.15). Hand-only fallback with larger zones applies. Report needs the download URL and size; task 5.2 verifies them (design says about 5.5 MB).

## Running list of missing assets
1. `public/mediapipe/pose_landmarker_lite.task` (URL and size to be confirmed in task 5.2)
2. Optional: self-hosted woff2 for Petit Formal Script, EB Garamond, Special Elite, Reenie Beanie (currently loaded from the Google Fonts host)
3. Not checked in this task (belong to later tasks): `dark-hands-raised.webp`, `dark-elias.webp`, Exposed photos (`eleanor-marsh-1958.webp`, `ruth-akintola-1983.webp`, `daniel-price-1984.webp`)

## Task 5.2: Pose model file

- Path: `public/mediapipe/pose_landmarker_lite.task`
- Status before: absent
- URL: https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/latest/pose_landmarker_lite.task
- Size (HEAD Content-Length): 5,777,746 bytes
- Result: downloaded. On-disk size 5,777,746 bytes, matching the HEAD value. The hand-only fallback is not needed for a missing model.
