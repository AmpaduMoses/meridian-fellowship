# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## For judges

Add `?demo=1` to any URL (for example `/antimeridian?demo=1`) to turn on judge mode for the session. It lets you into the archive without joining, uses the name `[unrecorded]` and records nothing.

A small panel then appears with two controls:

- **Demo: show shard locations** outlines every shard trigger with a dashed gold line.
- **Skip to The Way Out** jumps to `/antimeridian/way-out`.

To start the whole site over at any time, open `/?reset=1`. It forgets the name, shards, progress and notice choices, so it is a truly fresh visit (only the sound mute stays). Players can also use **Start over** on both endings and in the archive footer.

In judge mode the Escape control returns to the church homepage. The only value stored is `meridian.demo` in sessionStorage. Nothing is sent anywhere.


## Credits

Audio (from [Freesound](https://freesound.org)). The licence of each sound is set by its author on its Freesound page. Check that page before reusing a file.

- **"synthesised choir"** by hardwareshaba, Freesound sound 427410 (<https://freesound.org/s/427410/>). Licence: see the Freesound page. Used for the church side: `public/audio/light-choir.mp3`.
- **"Haunted Title Screen Ambient - Horror Piano (Coghezzi)"** by TommasoMotteran, Freesound sound 851791 (<https://freesound.org/s/851791/>). Licence: [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Used for the Antimeridian side: `public/audio/anti-ambient.mp3`. Changes: converted from WAV to MP3, loudness levelled, and very short fades added at each end so it loops cleanly.

Font:

- **Prince Valiant** (`public/fonts/PrinceValiant.ttf`) is used for the Antimeridian headings. It is not covered by this project's MIT licence and belongs to its author. Its licence was not verified here, so check the font's own terms before reusing or redistributing it.

The other bundled fonts are under their own licences, stored beside them in `public/fonts/`.

## Hidden details

Small extras for anyone who looks closely. Nothing is sent anywhere, and every effect respects `prefers-reduced-motion`.

- **Subscriber email.** If you subscribe through "Stay connected." on the homepage, a "1 new message" card from "The Meridian Messenger" arrives inside the Archive after you open 3 different pages or spend 90 seconds there. It opens a mock mail window with a message from Pastor Elias Wren. No email is sent. The typed address is kept in memory only, and the only value stored is `meridian.subscribed` (and `meridian.mailShown`) in sessionStorage.
- **Console layer.** Open DevTools. The church side logs a friendly gold line, then a faint grey one after 4 seconds. The Archive logs a blue line and a hint. In the Archive, type `martha()` to get the riddle for the next shard you have not found. Once you have read the email, she adds a warning first. If you are bound, the messages change.
- **Glitches (church side).** One every 3 minutes (the first about 30 seconds after the page loads), each held for 2 seconds, only on something you are looking at: the congregation photo darkens, the navigation turns into archive words, "lived" becomes "devil", the pastor's bio asks why he hasn't aged, a shepherd portrait gets red eyes, and the logo cross turns upside down. They take turns, so all six play before any repeats.
- **Midnight mode.** Between 00:00 and 03:00 local time the church side dims slightly. On Fridays in that window the Friday Midnight Vigil card shows "LIVE NOW".
- **Elias's eyes.** In the Archive, his portrait's pupils slowly follow the cursor (or device tilt where no permission prompt is needed).
- **He says your name.** With sound on, the Reveal and the bound ending speak your first name once each.
- **We see both doors.** With the site open in two tabs of the same browser, the Archive notices and says so in a small toast.
- **The final jumpscare.** Choosing "To morning" ends with a very short scare. The content note warns about it. With reduced motion it is a still image.
- **Homepage hooks.** The members counter ticks up by one while you watch. Once you have joined, the church greets you by name and points you to the Members' area.
- **If you are bound.** A note appears on the homepage, and the Daylight page shows its bound version.
- **Start over.** Both endings and the Archive footer offer "Start over", and `/?reset=1` does the same.
