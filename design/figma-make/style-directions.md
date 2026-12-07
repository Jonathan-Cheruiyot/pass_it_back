# Pass It Back: three visual directions

> **Chosen (Dec 7):** **A · Game Day**, remixed with the layout of Jon's Grant Helper project: a sidebar, a grid of cards in different sizes, cut corners, segmented bars and "Fits" checklists. The final spec is under "Visual direction" in `Guidelines.md`. B and C are kept here for the documentation's design-process section.

Pick one, or mix them ("A's type with B's colors"). Paste the block you choose into the **Visual direction** section of `Guidelines.md` in Figma Make. Each block is written to be pasted as-is.

All three keep the same screens, layout and rules. Only the look changes. The contrast notes matter because "following design principles" is part of the grade.

**Every direction follows the same "no machine-generated look" rules:**
- no emoji in the UI
- no gradient backgrounds
- no drop-shadowed cards floating on a gray page
- Inter is never the display face

---

## A. Game Day: bold, sporty, scoreboard energy *(Claude's pick for the showcase)*

> **Visual direction: "Game Day."**
>
> **Mood:** energetic and proud. Kids are athletes, not charity cases. It should feel like a sports broadcast or a team locker room, but friendly.
>
> **Colors:**
>
> | Role | Name | Hex |
> |---|---|---|
> | Primary | Pitch Green | `#0B5D3B` |
> | Primary dark | Deep Pitch | `#063D27` |
> | Accent | Volt | `#D4F53C` |
> | Background | Chalk | `#F6F6F1` |
> | Cards | White | `#FFFFFF` |
> | Text | Ink | `#111827` |
> | Muted text | Slate | `#4B5563` |
> | Warning / waiting | Amber | `#92400E` (text) on `#FEF3C7` |
> | Success | Field | `#166534` (text) on `#DCFCE7` |
>
> - Use Volt **only on Pitch Green or Deep Pitch backgrounds**, never as text on light backgrounds, because it fails contrast.
> - Primary buttons are Pitch Green with white text. The hero button can be Volt with Ink text.
>
> **Type:**
> - Headings and big numbers: **"Barlow Condensed"**, weight 700–800, uppercase for short labels ("23 KIDS WAITING").
> - Body: **"Inter"**, weight 400–600.
> - Big stats look like a scoreboard or jersey numbers.
>
> **Shapes and details:**
> - 12 px card radius; pill-shaped status chips.
> - Bold 2 px borders on selected options.
> - Subtle field-line motifs: a thin white center-circle or stripe pattern on green hero areas.
> - Sport icons from lucide (or simple line icons).
> - The demand-reveal number is huge (about 120 px), like a jersey number, on a Pitch Green panel with Volt accents.
>
> **Motion:** quick and snappy (150–250 ms). The number on the reveal counts up. Small confetti when "It fits!" is tapped. Turn all of this off under prefers-reduced-motion.

---

## B. Neighborhood: warm, friendly, community board

> **Visual direction: "Neighborhood."**
>
> **Mood:** welcoming and human, like a great community-center flyer. Neighbors helping neighbors.
>
> **Colors:**
>
> | Role | Name | Hex |
> |---|---|---|
> | Background | Warm Cream | `#FFF8EE` |
> | Primary | Tomato | `#C23A22` |
> | Primary dark | `#9F2F1B` | |
> | Decorative only | Light Tomato | `#E85D3A` (illustrations only, never text) |
> | Text | Deep Navy | `#1E2A44` |
> | Accent | Sunshine | `#FFC94A` |
> | Success | Sage | `#256B40` (text) on `#E3F1E6` |
> | Waiting | Amber | `#9A5B00` (text) on `#FFF0D1` |
> | Cards | White | `#FFFFFF` |
>
> - Tomato buttons use white text (5.3:1 contrast).
>
> **Type:**
> - Headings: **"Fredoka"**, weight 600.
> - Body: **"Nunito Sans"**, weight 400–700.
>
> **Shapes and details:**
> - 20–24 px card radius, with hairline borders or a tone change instead of shadows.
> - Sticker-like sport icons in colored circles.
> - A hand-drawn underline under key words ("**need**", "**give**").
> - Kid avatars are colorful circles with an initial.
> - The demand reveal shows the number inside a big Sunshine circle, with 4 avatar circles below it.
>
> **Motion:** gentle and bouncy (200–300 ms ease-out). Confetti on "It fits!". Turn this off under prefers-reduced-motion.

---

## C. Clean Civic: calm, trustworthy, very usable

> **Visual direction: "Clean Civic."**
>
> **Mood:** calm, efficient and trustworthy, like a really well-designed city service app.
>
> **Colors:**
>
> | Role | Name | Hex |
> |---|---|---|
> | Background | White | `#FFFFFF` |
> | Surfaces | Mist | `#F1F5F9` |
> | Primary | Civic Blue | `#1D4ED8` |
> | Text | Slate 900 | `#0F172A` |
> | Muted text | Slate 600 | `#475569` |
> | Success | Emerald | `#047857` (text) on `#D1FAE5` |
> | Waiting | Amber | `#92400E` (text) on `#FEF3C7` |
>
> **Type:** **"Plus Jakarta Sans"** for headings (700) and **"Inter"** for body.
>
> **Shapes and details:**
> - 12 px radius and thin 1 px dividers; generous whitespace.
> - List-style cards with clear hierarchy.
> - Simple outline icons.
> - The demand reveal shows a large Civic Blue number with a row of 4 person icons.
>
> **Motion:** minimal, with subtle fades only. Turn this off under prefers-reduced-motion.

---

### Quick comparison

| | A. Game Day | B. Neighborhood | C. Clean Civic |
|---|---|---|---|
| Stands out at a showcase | ★★★ | ★★ | ★ |
| Warmth and dignity | ★★ | ★★★ | ★★ |
| Easiest to keep accessible | ★★ (watch Volt) | ★★ | ★★★ |
| Fits "sports" at a glance | ★★★ | ★★ | ★ |
