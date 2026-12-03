# Batch C: missing homepage sections, Kiro hooks and robustness

Use docs/concept-bible.md and docs/lore-files.md as the source of truth. Don't change anything not listed. Create a spec (requirements + tasks), show the task list, then run it. Run tsc, tests, lint and the build at the end; report bundle sizes and anything not done.

## 1. Homepage sections still missing (light side, same styling as the rest)

- **Home Visits:** headline "Nobody at Meridian is ever alone." Text: "Our Pastoral Care team visits members at home, in hospital and after a loss. Volunteers bring soup when you're ill, drive you to appointments, and sit with you on hard days." Button "Request a visit" opens a modal form asking: your address; who lives with you; the best time to visit; "Do you have family nearby who check on you?". Submit shows a gentle confirmation. Nothing is sent.
- **Prayer (its own page and nav tab, /prayer, plus a small "Leave a prayer request" card on the homepage that links to it):**
  - Look: warm, calm, candlelit. A wall of small cream prayer cards, each with a tiny lit candle (CSS flame, gentle flicker, off with reduced motion), a first name or initial and a date.
  - Ten existing requests, ordinary and kind on the surface, from people in the lore: "For my mum's operation on Tuesday." (Grace A., 2024); "That my brother stops worrying about me. I am happy here." (R., Sept 1983); "For the new girl at the welcome table, that she settles in." (Martha K., Nov 1998); "That I find work, and somewhere to stay." (D., 2019); "For my sister. She hasn't written." (anonymous, 2009); "Thank you for the casserole, Deacon Earl." (H., 2022); plus four more short, gentle, everyday ones you write in the same voice (illness, exams, loneliness, a new city). No dates after the current year.
  - Hidden layer, subtle: each card has a tiny ledger tick in the corner. Ruth's card and the 2009 sister's card have a small red "Answered" stamp.
  - Form: "Leave a prayer request. We read every one." Textarea, optional first name, button "Light a candle". On submit their card appears at the top of the wall with a lit candle and the line "We'll be praying for you, and we'll remember." Save the text in sessionStorage (meridian.prayer). Nothing is sent.
  - Archive payoff: on Correspondence, under Earl's ledger, "Prayer requests received" shows the player's prayer typed out, with Earl's handwritten note beside it: "Lives alone? Check." (or "Family nearby. Patience." if they answered No to "Do you live alone?").
  - After the player is bound, their own card on /prayer shows the red "Answered" stamp too.
- **Stay connected:** Newsletter (email field, "Subscribe", small line "We'll always know where to find you."; nothing sent) beside a Watch Live card whose "LIVE NOW" red pill shows only between 00:00 and 03:00 local time, otherwise "Next stream: Sunday 10:00".

## 1b. Cookie banner, FAQ, Upcoming Events, contact grid (light side)

Same light-side styling as the rest of the homepage. Nothing here is ever sent anywhere. Real-world details stay fictional: the phone number uses 555, and the email is plain text, not a mailto link.

- **Cookie banner:** a slim bar fixed to the bottom of the light-side pages on first visit: "We use cookies to remember you. Forever." Its only button says **Accept**. No Decline, no settings link. It must not block the page or trap focus, and it must not show on the archive or the Reveal. Clicking Accept hides it and saves meridian.cookies = "accepted" in sessionStorage (in try/catch). Keyboard reachable, at least 44px tall.

- **FAQ** (new section after Testimonials, before the Martha note): heading "Questions newcomers ask", an accordion with one item open at a time, plain text answers, keyboard accessible (button + aria-expanded). Exact wording:
  1. **What time are services?** Sunday Worship is at 10:00 and the Wednesday Fellowship Supper is at 18:30. Everyone is welcome. We'll save you a seat.
  2. **Do I need to be a member to come?** Not on Sundays or Wednesdays. The Friday Midnight Vigil is for members only.
  3. **I'm new to Ashford Cross and I don't know anyone. Is that all right?** That's exactly who we're here for. Students, newcomers, people far from home. Nobody at Meridian is ever alone.
  4. **Is there a dress code?** Come as you are. For your baptism, we'll give you white.
  5. **How old is Pastor Elias?** Age is a worldly concern. Pastor Elias belongs to Meridian, and Meridian is eternal.
  6. **Why does the Vigil start at midnight?** It always has. The Friday Midnight Vigil has met every week since 1906. Members say that after the Vigil, you are never alone again.
  7. **How do I cancel my membership?** Membership at Meridian is for life. If you're struggling, someone from our Outreach team will come and see you.

- **Upcoming Events** (directly under the Gatherings section, same idea as a church events strip): heading "Upcoming Events" with a short centred rule under it, then four cards in a row (2x2 on tablet, 1 column on phone). Each card: image on top (greyscale like the other light-side photos), coloured footer band with title, a small calendar icon and the date/time, one short line. Dates are worked out from today's date (the next matching weekday), so they are never in the past.
  1. **Sunday Worship**: next Sunday, 10:00 to 11:30. "Come as you are." Image: congregation-light.webp.
  2. **Choir Practice**: next Thursday, 19:00 to 20:30. "Led by Brother Dmitri. No experience needed." Image: life-choir.webp.
  3. **Youth Night**: next Saturday, 18:00 to 21:00. "Come for dinner. Just once." Image: life-prayer-field.webp.
  4. **Friday Midnight Vigil**: next Friday, "00:00 to" and nothing after it (no end time, on purpose). Small line: "Members only. Every week since 1906." Image: a dark card with only a single candle drawn in CSS/SVG (no photo). Once the player is bound (meridian.bound), this card's line becomes "We've saved you a seat."
  Do not add a Wednesday supper photo (lore: there is no Wednesday supper photo).

- **Contact grid** (top of the footer, above the existing address/disclaimer; dark grey band like a classic church footer): six columns (3 on tablet, 2 on phone), each a simple line icon (inline SVG), a bold serif title and one small grey line:
  1. **Email**: office@meridianfellowship.church (plain text)
  2. **Call Us**: (413) 555-0606
  3. **Find Us**: Church Street, Ashford Cross, Massachusetts
  4. **Giving**: "Give online" opens a small modal: "Give as the Lord has prospered you." with amount options $10, $25, $50, $100, Everything. Choosing one shows "Thank you. We'll be in touch." Nothing is processed.
  5. **Sermons**: "Listen" opens a small modal listing recent sermon titles with dates (no audio): "Come As You Are", "The Lost Sheep", "Leaving Is a Kind of Dying", "Your Family Will Understand One Day", "A Seat Is Always Saved".
  6. **Watch Live**: "Next stream: Sunday 10:00" (reuse the same LIVE NOW rule as Stay connected: the red pill only between 00:00 and 03:00).
  Keep "Est. 1906" and the disclaimer in the footer. All targets at least 44px.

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
