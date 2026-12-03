# Batch C: missing homepage sections, Kiro hooks and robustness

Use docs/concept-bible.md and docs/lore-files.md as the source of truth. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. Run tsc, tests, lint and the build at the end; report bundle sizes and anything not done.

## 1. Homepage sections still missing (light side, same styling as the rest)

- **Home Visits:** headline "Nobody at Meridian is ever alone." Text: "Our Pastoral Care team visits members at home, in hospital and after a loss. Volunteers bring soup when you're ill, drive you to appointments, and sit with you on hard days." Button "Request a visit" opens a modal form asking: your address; who lives with you; the best time to visit; "Do you have family nearby who check on you?". Submit shows a gentle confirmation. Nothing is sent.
- **Prayer box:** "Leave a prayer request. We read every one." Textarea + "Send prayer" → "We'll be praying for you, and we'll remember." Save the text in sessionStorage (meridian.prayer); on the archive Correspondence page, show it among "Prayer requests received", in typed form, under Earl's ledger.
- **Stay connected:** Newsletter (email field, "Subscribe", small line "We'll always know where to find you."; nothing sent) beside a Watch Live card whose "LIVE NOW" red pill shows only between 00:00 and 03:00 local time, otherwise "Next stream: Sunday 10:00".

## 2. Kiro hooks and lore steering (no app code)

- Create .kiro/steering/lore.md (always included) summarising the canon: setting, founding date and counter numbers, the five shepherd names and years, the Lightbearers (source of truth: src/content/about.ts), the six shard ids and hiding places (docs/exposed-and-clues.md), the KJV-exact rule (Lucia misquotes on purpose), the labelled-field rule, the join-first rule, safety rules (glitches ≤250ms and ≥6s apart, no rapid flashing, reduced motion) and privacy rules (nothing sent, webcam local only).
- Hooks in .kiro/hooks/, narrowly scoped, report only (no auto-edits):
  - Lore guard: on save of src/content/**.
  - Scripture guard: on save of src/**/*.{ts,tsx} containing KJV quotes; ignore Lucia's notes and Lucia's game.
  - Encoding guard: flags mojibake (Â, â€).
  - Safety guard: on save of CSS and animation files.
  - Layout guard: flags labelled fields joined on one line (e.g. "Joined:" and "Leaves:" in one string).
  - Commit reminder: when the agent finishes a task, summarise the changes and suggest a git commit message.

## 3. Robustness (so it works on judges' machines)

- Self-host every web font in public/fonts/ with @font-face and font-display: swap; remove Google Fonts links. No requests to other domains.
- MediaPipe loads only after "Begin" in the Mirror Room; GPU delegate, then CPU; fall back to the click path on any error or after 10s; stop camera tracks on leave.
- Add vercel.json rewriting all routes to /index.html (keep public/_redirects).
- All storage access in try/catch with safe defaults; works in private browsing.
- Plain hex/rgba fallbacks before every color-mix()/oklch(); 100dvh with a 100vh fallback.
- All interactive targets at least 44x44px; check layouts at 375, 768 and 1440px.
- No sound before a click; mute toggle; fail silently if audio is missing.
- Judge mode: ?demo=1 shows a small "Demo: show shard locations" toggle and a "Skip to The Way Out" link, stored in sessionStorage, documented in README.md under "For judges".
- Error boundary around archive routes: "The archive is closed for now." with a link home.
