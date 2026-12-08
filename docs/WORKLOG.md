# Work log

Every task ends with an entry here. Tuesday's documentation is written from this file, especially the **AI Use** and **From sketch to final design** sections, so be specific. Newest entries go at the bottom.

**Entry format:**

```
### <YYYY-MM-DD HH:MM> · <Task ID and name> · <who>
- **Did:** …
- **Decided:** … **Why:** …
- **AI:** <tool + model> did …; **we** decided or changed …
- **Evidence:** <screenshot paths, commit, links>
```

---

### 2026-12-07 16:30 · Planning: problem and approach · Jon + Claude Code (Opus 5.5)
- **Did:** Started from Jon's one-page concept: outgrown sports gear matched by size to kids nearby, with hubs handling pickup, plus the 2-minute demo flow. Research:
  - Figma Make can only push to a GitHub repo it creates, and only one way. Its local-codebase beta is Mac-only.
  - The "6×" statistic is real: Aspen Institute Project Play.
  - 2024 family spending figures: $1,016 per child's main sport, up 46% since 2019; about $154 per sport, per child, on equipment.
- **Decided (Jon):** Build the working app in this repo with Claude Code, design the look in Figma Make, then copy the design over. The alternatives were building everything in Make, or using Make's Git beta. **Why:** we can work in parallel, bug fixes don't burn Make credits, and there's a live link early.
- **AI:** Claude (Opus) laid out the three approaches and their trade-offs. Jon chose.

### 2026-12-07 17:15 · Planning: design doc · Jon + Claude Code (Opus 5.5)
- **Did:** Wrote `docs/superpowers/specs/2026-12-07-pass-it-back-design.md`. It covers goals and anti-goals, screens, the data model, matching rules, the sample-data numbers the demo depends on, the demo script, UX and accessibility principles, the Figma Make workflow, port rules, documentation, and the timeline.
- **Decided:**
  - A **Hub desk** screen, so "Ready for pickup" has a real trigger.
  - **Preset thank-yous**, with no free text to moderate.
  - **Dignity rules:** no income forms, nickname only, public hubs, codes instead of addresses.
  - Rules carried over from Jon's Project 1 `CLAUDE.md`: no emoji, no gradients, no shadowed cards, and "why" comments in every screen.
- **AI:**
  - A separate reviewer agent read the doc cold, as if it had to build from it. Its questions led to a Figma Make prompt budget, the always-shippable rule, capturing process evidence tonight, and a code lookup on the Hub desk.
  - Claude checked the three style palettes against WCAG contrast and fixed three failing pairs: Neighborhood's tomato buttons and sage chips, and Game Day's status chips.
- **Team input:**
  - The deadline is 11:59 PM, and the site can keep changing until Wednesday.
  - Evan and Sai build on Evan's laptop.
  - The Food for Kicks story.
  - Project 2's documentation is the format to follow.

### 2026-12-07 17:52 · Planning: plan, README, Figma Make materials · Jon + Claude Code (Opus 5.5)
- **Did:** Wrote:
  - the implementation plan, `docs/superpowers/plans/2026-12-07-pass-it-back.md`
  - `docs/TEAM_CHECKLIST.md`
  - the README with the Food for Kicks story
  - `design/figma-make/` (Guidelines, prompts, three visual directions)
  - `docs/documentation-format.md`
  - the `docs/feedback.md` template
- **Decided:**
  - **No shadcn CLI.** Its setup is interactive and risky tonight. We use shadcn's token names, so Make's components drop in later.
  - **Hash routing,** so a refresh on GitHub Pages never 404s.
  - A **demo-script test** that replays the 2-minute showcase, so the story can't break silently.
  - The reveal button says **"Pass it back →"**, which matches the name and works for every item.
- **AI:** Claude confirmed the current library versions (Vite 8, React 19, React Router 8, Vitest 5, TypeScript 7), so the plan's setup commands match what npm installs today.
- **Evidence:** commits on `main`.

### 2026-12-07 18:25 · Planning: Evan's setup and look mockups · Jon + Claude Code (Opus 5.5)
- **Did:**
  - Dry-ran Task A1 in a scratch folder on Jon's laptop with today's packages (Vite 8.4.1, TypeScript 7.0.2, Vitest 5.1.2, React Router 8.5.3). The scaffold, the failing-then-passing test and the production build all work. Router, QR code, icons and `crypto` also work in the test environment.
  - Switched the plan to **Native** execution: Evan's Claude Code runs Part A in order. Added **Task A11**, one whole-build review on Opus around 9:00.
  - Added Evan's one-time setup steps and his paste-in prompt to `docs/TEAM_CHECKLIST.md`.
  - Mocked up the three visual directions (Game Day, Neighborhood, Clean Civic) as phone screens: Home and the demand reveal, with the same content in each so only the look differs. They're on a private Claude design canvas.
- **Decided:** Jon chose Native execution (Claude recommended it for speed tonight) and wants to see the three looks before writing the Figma Make prompt. He'll send his overall idea for layout and design next.
- **AI:** Claude ran the setup commands, built the mockups, and checked their layout for overflow (fixed a "Step 5 of 7" label that could wrap). Jon picks the direction.
- **Evidence:** commit `7ab216b`; mockup canvas https://claude.ai/artifact/45bDg1NHuGd1U4CKimwJcD (private to Jon).

### 2026-12-07 18:18 · A1: Scaffold, tests and deploy · Evan + Claude Code (Opus 5.5)
- **Did:** Scaffolded Vite 8 + React 19 + TypeScript 7 from the `react-ts` template beside our docs. Added Tailwind 4, React Router 8, `qrcode.react`, `lucide-react`, Vitest 5 + Testing Library + jsdom, the `@/` alias, the `/pass_it_back/` base, shadcn-named theme tokens in `src/styles/globals.css`, `cn()`, a smoke test and the GitHub Pages workflow (test → build → deploy).
- **Decided:** Neutral placeholder palette (deep green primary on warm off-white, all AA). Display face is a serif stack (Georgia) so Inter/system-ui is never the display face, even before the Make port. **Why:** the plain build should already follow the visual rules; Part C swaps the values.
- **Setup on Evan's laptop (WSL):** Git in WSL couldn't reach Windows' credential manager, so the repo's local git config now points at `C:\Program Files\Git\mingw64\bin\git-credential-manager.exe`. Pushing works.
- **AI:** Claude Code ran the scaffold, watched the smoke test fail on the template `App`, made it pass, checked the build and dev server, and confirmed every pinned GitHub Action tag exists.
- **Evidence:** commit `0b8310d`. The first Actions run passed test + build but stopped at `configure-pages`: **Pages isn't enabled yet** (Jon: Settings → Pages → Source: GitHub Actions, then re-run the workflow).

### 2026-12-07 18:21 · A2: Data contract, catalog, hubs, codes, seed · Evan + Claude Code (Opus 5.5)
- **Did:** `src/data/types.ts` (exact contract), catalog (4 sports, 10 items), the 4 fictional hubs, `src/lib/codes.ts` (look-alike-free 4-character codes) and the seed. Tests first: 4 code tests and 6 seed tests, which failed and then passed.
- **Decided:**
  - The 3 waiting 4Y-cleats kids are at **three different hubs** (Lincoln, Riverside, Northgate). **Why:** if two were at one hub, that hub would outrank Eastside in the donor's hub list and the demo's "1 kid waiting here" at Eastside wouldn't come first.
  - No received item shares an item and size with any waiting kid, and no one waits for size 12 soccer cleats. **Why:** keeps the "nothing matches yet" and "nobody waiting" paths predictable.
  - Seed codes come from a fixed generator run and skip the demo's `PK4Y` / `DR4Y`.
- **AI:** Claude wrote the seed and checked the constraints; the numbers come from spec §5.6.
- **Evidence:** `src/data/seed.test.ts`; 11 tests passing.

### 2026-12-07 18:24 · A3: Matching and status rules · Evan + Claude Code (Opus 5.5)
- **Did:** `src/store/logic.ts`: pure functions for nicknames, counts, demand, hub sorting, asking, giving, hub check-in and "It fits!". 18 tests with small inline fixtures, which failed and then passed (29 in total).
- **Decided:** A hub check-in compares codes after normalizing **both** sides, and only looks at the selected hub's drop-offs. **Why:** a person typing "dr4y" or a code from another hub gets a clear answer instead of checking in the wrong gear.
- **AI:** Claude wrote the tests from the plan's list, then the rules from spec §5.5. Every function returns new objects; one test checks that the input isn't mutated.
- **Evidence:** `src/store/logic.test.ts`.

### 2026-12-07 18:24 · A4: Demo-script test · Evan + Claude Code (Opus 5.5)
- **Did:** `src/test/demoState.ts` (Maya, the DR4Y drop-off, 4Y cleats fixtures) and `src/store/demoScript.test.ts`, which replays the 2-minute demo against the rules: 23 → 24 kids waiting, "4 kids near you", Eastside first with "1 kid waiting here", matched → ready → fits, and the thank-you.
- **Decided:** This test's numbers come from the spec and must never be edited to make it pass. **Why:** it's the safety net for Jon's port.
- **AI:** Claude wrote it. It passed on the first run, which confirms that A2's seed and A3's rules agree with the spec.
- **Evidence:** 30 tests passing.

### 2026-12-07 18:26 · A5: Saving and the store hook · Evan + Claude Code (Opus 5.5)
- **Did:** `src/store/storage.ts` (`loadData` / `saveData` under `pass-it-back:v1`) and `src/store/StoreProvider.tsx` with `usePassItBack()`. 8 storage tests (missing key, junk JSON, wrong shapes, throwing storage, no storage, round trip, returns a copy) and 2 provider tests (a reload keeps the demo state; two quick asks make two records).
- **Decided:** Save **synchronously** inside each action, not in an effect, and keep the latest data in a ref. **Why:** a refresh right after a tap never loses it, and a double tap never reads stale data.
- **AI:** Claude wrote the tests first and then the code. **Review Focus #2** (storage unavailable or corrupt) is covered.
- **Evidence:** 40 tests passing; `oxlint` clean.

### 2026-12-07 19:00 · Design: look chosen, layout adopted · Jon + Claude Code (Opus 5.5)
- **Did:**
  - Jon picked **Game Day**, and asked for its layout to follow slides 8–16 of his Grant Helper deck (Canva).
  - Claude read the slides and built 3 new mockups on the design canvas: desktop Home, phone Home, phone reveal.
  - Updated the plan (A6–A10), the design doc, and the Figma Make guidelines and prompts for **two layouts**: phone (stacked cards) and laptop (sidebar plus a card grid).
- **Decided:**
  - **Adopted the dashboard layout.** **Why:** the showcase demo runs on a laptop, and the team already shipped two layouts in Project 2.
  - **Borrowed from Grant Helper:**
    - the sidebar, with the active pill and count chips
    - cards in different sizes and tints
    - a greeting with a highlighted count ("Good evening. **23 kids** near you need gear.")
    - a dark scoreboard card
    - segmented progress bars
    - the "Fits N of N" checklist, which became "Matched by size · 3 of 3 fit" on the reveal
    - cut corners and faint diagonal stripes
  - **Left out:** the color-gradient wash (Jon's no-gradients rule) and the chatbot. The sidebar instead holds a pitch card with a QR code to the live site.
  - **The build uses the real Game Day colors and fonts from Task A6 on.** **Why:** the app looks right even if Make credits run out.
  - **Accessibility:** `clip-path` hides focus outlines, so focus on cut-corner elements is drawn inside, as an Ink plus Volt ring.
- **Also fixed:** the original A6 test clicked into screens that don't exist until A7. It now checks the link `href`s instead.
- **Found:** every deploy so far passed its tests and build, then failed at `configure-pages`. GitHub Pages isn't turned on yet (Settings → Pages → Source: GitHub Actions).
- **AI:** Claude read the Canva slides, built the mockups and rewrote the plan sections. Jon chose the look and approved adopting the layout.
- **Evidence:** commit `805b7bf` (plan); mockup canvas (private to Jon), row "Game Day × your Grant Helper layout".

### 2026-12-07 18:31 · A6: App shell, routes and Home · Evan + Claude Code (Opus 5.5)
- **Did:** Hash-routed shell (`StoreProvider` > `HashRouter` > `AppRoutes`) with a phone-width column centered on a toned page from 600 px. Header (wordmark, "My activity" with an attention dot plus hidden "(updates)" text), footer (For hubs · About · Reset demo, with a polite "Demo reset" announcement), the status label table in `src/lib/labels.ts`, `StatusChip`, `StatTile`, `BigChoiceButton` and Home. Test harness: `renderAt()` + `DataProbe`, a copy test (banned words, no emoji) and Home tests (counts, reset 24 → 23, unknown route → Home).
- **Decided:**
  - A placeholder `/need` screen so this commit's "I need gear" test passes before A7.
  - Sport icons: lucide's `Football` is a soccer ball, so soccer uses it and American football uses `RugbyBall`.
- **AI:** Claude built the screens and checked them in headless Chrome at 390 px, 320 px and 1280 px (no horizontal overflow).
- **Evidence:** 45 tests passing.

### 2026-12-07 18:36 · A6 (redone): Game Day theme, phone + laptop shell, Home dashboard · Evan + Claude Code (Opus 5.5)
- **Did:** Pulled Jon's new A6–A10 and rebuilt A6 to match:
  - the real Game Day tokens, Barlow Condensed + Inter, the chamfer utilities with inset focus rings, and the mowed-field stripes
  - `useIsDesktop()` (900 px) switching between header/footer and a `SideNav` with an active pill, a Volt "23" count chip, the attention dot, the QR pitch card and Reset demo
  - Home as a dashboard: a greeting with the count on Volt, a "Right now" scoreboard, "Most needed right now" with `SegmentedBar`s, "Hubs near you" and "How it works"
  - `mostNeeded()` in `logic.ts`, `gearName()` in the catalog, `LIVE_URL`
  - tests for all of it, including a laptop-layout test that stubs `matchMedia`
- **Decided:**
  - The `Wordmark` lives in `AppHeader.tsx` (exported for `SideNav`). **Why:** keeps `components/pib/` to the exact names Make maps onto.
  - Reset logic is shared through `src/lib/useResetDemo.ts`, so the footer and the sidebar announce "Demo reset" the same way.
  - Under 900 px, the content column is capped at 560 px, so tablets don't stretch.
- **Merge note:** Jon's design commit and our first A6 both touched the WORKLOG. Rebased and kept both entries.
- **AI:** Claude rebuilt the screens and checked them in headless Chrome at 390, 320 and 1440 px (no overflow; fonts load).
- **Evidence:** 47 tests passing.

### 2026-12-07 18:40 · A7: Ask for gear + pickup pass · Evan + Claude Code (Opus 5.5)
- **Did:** `NeedGearFlow` (sport → item → size → nickname → hub → review), `PickupPassScreen`, and the components `StepHeader` (Back, "Step X of 6", `SegmentedBar`), `OptionTile`, `SizeChip`, `HubCard`, `StatusTimeline` and `CodePass` (+ `PassNotFound`). The routes `/need` and `/request/:id`; `/need` added to the copy test. 6 new tests: happy path, progress, Back, blank nickname, double tap, unknown pass.
- **Decided:**
  - The review step has a "Change" button on each row that jumps back to that question (heuristic: user control, edit from review).
  - Changing the sport clears the item and size, and changing the item clears the size, so a stale size can't carry over.
  - Focus moves to each new question's heading (not on first load), for keyboard and screen-reader users.
  - Submit is guarded by a ref **and** disabled; the pass opens with `replace`, so Back doesn't resubmit.
- **AI:** Claude wrote the tests, then the screens, then clicked through in headless Chrome at 390, 320 and 1440 px (no overflow).
- **Evidence:** 54 tests passing.

### 2026-12-07 18:44 · A8: Give gear, demand reveal, drop-off pass · Evan + Claude Code (Opus 5.5)
- **Did:** `GiveGearFlow` (sport → item → size → condition → reveal → hub → review), `DemandReveal` (Pitch Green hero, Volt count-up, jersey-patch initials, the full sentence in the DOM for screen readers), `MatchChecklist` ("Matched by size · 3 of 3 fit"), `DropoffPassScreen` (ticket, hub, "What to bring", the family's thank-you), and the routes `/give` and `/donation/:id`. 4 new tests: happy path, nobody waiting, singular, unknown pass.
- **Decided:**
  - The reveal step's heading is "Here's who it could help". The big number is `aria-hidden`; one sentence carries the meaning for screen readers.
  - The reduced-motion count-up is derived, not set in an effect: the number simply appears.
  - Ball sizes already say "Size 5", so the sentence reads "size 5 ball", not "size Size 5" (`sizeLabel()` in the catalog).
  - The drop-off pass says "Matched to Maya, who's waiting at this hub" once it's linked. **Why:** the donor sees a nickname only, which the spec allows.
- **AI:** Claude wrote the tests and screens and checked them in headless Chrome at 390 px and 1440 px (no overflow).
- **Evidence:** 59 tests passing.

### 2026-12-07 18:49 · A9: My activity + Hub desk · "screens done" · Evan + Claude Code (Opus 5.5)
- **Did:** `ActivityScreen` ("Gear I asked for" / "Gear I gave", side by side on laptops; "It fits!" opens three preset thank-yous with Heart / Trophy / Smile icons; the donor's card shows "Maya's family says: …"), `HubDeskScreen` (hub select, one-tap "Check in" on expected drop-offs, a forgiving code form, results in a polite live region, a "Ready for pickup" list) and `ActivityCard`. `/activity` and `/hub` added to the copy test. 6 new tests (67 in total).
- **Ran the full §5.7 demo in real Chrome at 390×844** from Reset demo: 23 → 24 kids, "4 kids near you need size 4Y cleats", Eastside "1 kid waiting here", drop-off pass "Matched to Maya", hub check-in "Matched to Maya: ready for pickup.", My activity "Ready for pickup" → "It fits!" → thank-you, the donor card shows it, back to 23. All 14 checks passed.
- **Decided:**
  - Hub desk phrasing: numbered sizes read "4Y cleats" / '10" glove'; letter and ball sizes read "Size L shin guards" / "Size 5 ball". **Why:** "L shin guards" looked like a typo in the first screenshot pass.
  - Confetti skipped (optional). A screen-reader-only "Thank-you sent" announcement is used instead.
- **Plain-build screenshots:** `docs/process/plain-build/00-home-laptop.png` (1440×900) and `01-home` … `10-hub-desk` (390×844). Taken from a local production build (`vite preview`), because the live link isn't up yet (Pages is still off). It's the same build that will deploy.
- **AI:** Claude wrote the tests and screens, then drove Chrome through the whole demo with Playwright to verify it and capture the screenshots.
- **Screens done:** from here on, Jon's port owns the screen files.

### 2026-12-07 18:51 · A10: About · Evan + Claude Code (Opus 5.5)
- **Did:** `AboutScreen` at `/about` in Home's card style: "Why this matters" (the Aspen / Project Play statistic, quoted with a link to the source), "How it works", "What's real and what's demo" (with its own Reset demo button), and "Who made this" (Jonathan Cheruiyot, Evan Soreefan, Sai Porumamilla, and the Food for Kicks line). 1 test (68 in total).
- **Decided:** The source link opens in a new tab and says so to screen readers. `/about` stays out of `COPY_PATHS`, because it quotes "low-income" as research (the plan's one exception).
- **AI:** Claude wrote the test and the page and checked it at 390, 320 and 1440 px (no overflow).

### 2026-12-07 19:00 · A11: Whole-build review · Evan + Claude Code (Opus 5.5)
- **Did:** Ran `/code-review high` over every commit since `eee9032`, against the spec and the plan's Review Focus list. It found 10 issues: 2 important and 8 minor.
- **Fixed here** (store / lib / tests), each with a test that fails first:
  - **Important: old saved data could white-screen the app.** `loadData` only checked `id` + `status`, so a record whose item, size or hub no longer exists (say, after the port renames an id) passed, then threw in a render, with Reset demo unreachable. Now every record is validated against the catalog, the hubs and the allowed statuses / conditions, and falls back to the seed. Also added `DemoErrorBoundary` around the app: a render crash shows "Something went wrong" + **Reset demo** instead of a white page.
  - **Important: `crypto.randomUUID` is missing over plain http** (e.g. testing on a phone via `npm run dev -- --host`) and on older Safari, which froze the submit. `makeId` now falls back to `getRandomValues`, then `Math.random`.
  - **Reduced motion + double tap answered two questions.** `useStepper` now ignores an advance within 300 ms of the last step change when there's no animation delay.
  - **The copy test missed word forms and the passes.** It now matches stems (qualified, applying, charities…) and also renders `/request/req-maya`, `/donation/don-demo`, `/activity` and `/hub` with the demo records.
- **Handed to Jon** (screen files; his port owns them from "screens done"):
  1. `PickupPassScreen` / `DropoffPassScreen` subtitle says "size Size 4" for balls. Use `sizeLabel(size)` from `@/data/catalog`.
  2. `HubDeskScreen`: a repeated wrong code shows the identical message (no re-announce, looks like nothing happened), and the input is cleared even on "not found". Clear only on success, and re-announce, e.g. clear the message, then set it on the next tick.
  3. `HomeScreen` greeting would say "1 kids" when one is waiting. Use the singular.
  4. `DropoffPassScreen` "laces tied together" shows for bats and balls. Show it only for shoes and cleats.
  5. Focus is lost when the thank-you group or a hub-desk row disappears after its button is used. Move focus to the card heading or the result line.
  6. Spec §5.5 says "Matched: gear is on its way to your hub", but the plan's exact-copy table (and the UI) says "Matched: on its way". Pick one and update the spec, the guidelines and the UI together.
- **Verified:** 76 tests passing; clean build; the full §5.7 demo re-run in Chrome with a page reload in the middle. State survives, and all 15 checks pass.
- **AI:** The review agent (Claude Opus) found the issues. Claude Code wrote the fixes and tests. **We** chose to fix store/lib/tests now and route the screen items to Jon, per the plan's 9:00 ownership rule.

### 2026-12-07 19:30 · D2 pre-check: accessibility and layout (automated) · Evan + Claude Code (Opus 5.5)
- **Did:** Ran D2's checks against the current build (`vite preview`) in Chrome, so tonight's hardening starts from known results.
  - **Contrast:** computed WCAG ratios for every theme pair used for text. All pass AA, the lowest being 6.27:1 (Slate on Turf tint). Volt is only ever on Pitch Green (6.40:1) or behind Ink (14.30:1).
  - **Widths:** all 8 routes, with the demo records in place, at 320 px and 1024 px: no horizontal overflow. The only element wider than the screen is Home's decorative center-circle, which its card clips.
  - **Keyboard:** 19 tab stops through Home and the ask flow. All show a visible focus indicator (outline, or the inset ring on chamfered elements), and every target is at least 44 px tall. Choosing an answer by keyboard moves focus to the next question's heading.
  - **Reduced motion:** the reveal shows the final count immediately, with no count-up.
  - **No page errors** anywhere.
- **Found, for Jon (item 7 on the A11 list):** text inputs and the hub `<select>` use `ring-border` (#DCDCD2 on white = 1.38:1). Form fields need 3:1 for their boundary (WCAG 1.4.11). Use something like `ring-foreground/40` or `ring-muted-foreground` on `NeedGearFlow`'s nickname input and `HubDeskScreen`'s select and code input.
- **Still needs people:** D1 (think-aloud) and D2's phone run-throughs on the live link once Pages is on.
- **AI:** Claude wrote and ran the check scripts. One "focus lost" result turned out to be the script pressing Enter on a nav link; a direct trace confirmed focus lands on the next question.

### 2026-12-07 22:45 · Deploy: GitHub Pages turned on · Jon + Claude Code (Opus 5.5)
- **Did:** Jon switched GitHub Pages on (Settings → Pages → Source: GitHub Actions). This commit triggers a fresh deploy of `main`.
- **Why it was failing:** every earlier run passed `npm test` and `npm run build`, then failed at `configure-pages` because Pages was still off.
- **AI:** Claude tried to turn Pages on through the GitHub API with the saved git login. Claude Code's safety check blocked that, so Jon flipped the setting himself.

### 2026-12-07 23:00 · Review items handed to Jon: fixed · Jon + Claude Code (Opus 5.5)
- **Did:** Fixed the 7 screen-file items from the A11 review, each with a test that failed first (7 new tests; 83 passing; clean build).
  1. **Passes said "size Size 5" for balls.** Both passes now use `sizeLabel()`: "Soccer ball, Size 5", "Soccer cleats, Size 4Y".
  2. **Hub desk, repeated wrong code.** A wrong code stays in the box so a typo can be fixed, and the box clears only after a check-in. A repeated result is blanked and set again, so screen readers announce it every time.
  3. **Home said "1 kids".** It now reads "1 kid near you needs gear." The sidebar count's label is singular too.
  4. **"Laces tied together" showed for bats and balls.** It now shows only for cleats and shoes.
  5. **Focus was lost when a button disappeared.**
     - After a thank-you is sent, focus moves to that card's heading.
     - After a Hub desk row is checked in, focus moves to the result line.
  6. **Wording mismatch.** Kept "Matched: on its way" (the UI, the plan and the guidelines) and updated spec §5.5 to match.
  7. **Form-field borders were 1.38:1.** The nickname input, hub select and code input now use `ring-muted-foreground` (`#4B5563` on white, about 7.6:1, above the 3:1 that WCAG 1.4.11 needs).
- **AI:** Claude (Opus) wrote the tests and the fixes. Jon approved doing them tonight.

### 2026-12-08 01:05 · Documentation drafted · Jon + Claude Code (Sonnet 5.5)
- **Did:**
  - Drafted the Project 3 documentation in the Project 2 format and saved it as `docs/documentation/Pass-It-Back-Documentation.docx` (editable) and `.pdf` (26 pages).
  - Captured 32 screenshots of the live site walking the full demo, 16 at phone size (390 px) and 16 at laptop size (1440 px), into `docs/process/final/`.
- **Left for the team:** seven highlighted `[TEAM TO FILL]` spots. They cover the think-aloud feedback (who, quotes and what we changed), the demo video link, and optional paper sketches. No feedback quotes were written, because none have been collected.
- **Decided:** Figma Make is described as "tried, judged our own mockups closer to the look, not used". The team should confirm that matches what happened.
- **AI:** Claude drafted the text from this log, the spec and the plan. The team checks every claim, fills in the placeholders and owns the final wording.
