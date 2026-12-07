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
