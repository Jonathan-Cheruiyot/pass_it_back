# Pass It Back: Guidelines for Figma Make

<!-- HOW TO USE: In Figma Make, open the code view, then guidelines/Guidelines.md, and replace its contents with this file.
     Paste your chosen visual direction (from design/figma-make/style-directions.md) into the "Visual direction" section.
     Make reads this file on every prompt, so prompts can stay short. -->

## What we're building

**Pass It Back** gets outgrown youth sports gear (cleats, shin guards, balls) to kids who need it. Gear is **matched by size**. Drop-off and pickup happen at local **hubs**: rec centers, schools, clubs and libraries.

**Three roles:**
- **Family:** asks for gear for their kid.
- **Donor:** gives outgrown gear.
- **Hub staff:** checks in drop-offs.

This is a **clickable prototype with sample data**. There's no backend, no login and no real messaging.

## Visual direction

**Chosen: "Game Day" colors and type, in the layout of Jon's Grant Helper project** (dashboard slides 8–16 of his Canva deck). Mockups exist; if you have them as screenshots, attach them to your first prompt.

**Mood:** energetic and proud. Kids are athletes, not charity cases. It should feel like a team locker room or a sports broadcast, but calm and friendly.

**Colors** (exact; contrast-checked):

| Role | Name | Hex |
|---|---|---|
| Page background | Chalk | `#F3F3EC` |
| Cards | White | `#FFFFFF` |
| Primary | Pitch Green | `#0B5D3B` |
| Primary dark | Deep Pitch | `#063D27` |
| Accent | Volt | `#D4F53C` |
| Text | Ink | `#111827` |
| Muted text | Slate | `#4B5563` |
| Card tint 1 | Volt tint | `#EDF5C8` |
| Card tint 2 | Turf tint | `#DDEEE3` |
| Success | | `#166534` on `#DCFCE7` |
| Waiting | | `#92400E` on `#FEF3C7` |

- Volt is a **fill** (buttons, chips, highlights) or text on Pitch Green only. Never Volt text on a light background.

**Type:**
- Display (headings, big numbers, labels): **Barlow Condensed** 700–800. Short labels are uppercase with letter-spacing ("KIDS WAITING").
- Body: **Inter** 400–600. Inter is never the display face.

**Shape:**
- Cards, buttons, chips and nav pills have **cut ("chamfered") corners**, like jersey numbers and scoreboard plates: 8 px on small things, 14–16 px on cards.
- Cards have no drop shadows; they stand out by tone alone.

**Texture:**
- The page background is Chalk with **faint diagonal hairline stripes** (a mowed-field look, at most 8% opacity).
- The greeting card has faint **concentric circles** in one corner, like a center circle.
- **No color-gradient washes.**

**Layout** (from Grant Helper):
- **Phone (below 900 px):**
  - a header (wordmark + "My activity")
  - cards stacked in one column
  - a footer ("For hubs" · "About" · "Reset demo")
- **Laptop (900 px and up):**
  - a **left sidebar**: wordmark, nav links (Home, Ask for gear, Give gear with a Volt count chip "23", My activity, For hubs, About), a Pitch Green card ("Every season, good cleats sit in closets while kids sit out." + a QR code to the live site + "Scan to try it on your phone"), and "Reset demo" at the bottom. The active link is a Pitch Green cut-corner pill with white text.
  - **Home** is a grid of cards in different sizes and tints.
  - **Step flows and passes** sit in a centered 560 px column.
  - **My activity and Hub desk** show two columns.

**Patterns** (from Grant Helper):
- **Big numbers** with segmented progress bars and small legends.
- **"Fits N of N" checklists** with check icons.
- **Highlighted counts in headlines:** the number sits on a Volt highlight.

**Motion:**
- Quick and snappy (150–250 ms). The big number on the reveal counts up. A small confetti burst plays on "It fits!".
- All of it is off under `prefers-reduced-motion`.

## Hard rules

### Layout
- **Two layouts.** The phone layout is designed at 390 px. The laptop layout (900 px and up) has the sidebar described in "Visual direction".
- Check both in the preview. The phone layout must work at 320 px.

### Stack
- React + TypeScript + Tailwind.
- Use the shadcn/ui components in `components/ui`.
- Use `lucide-react` for icons.
- Don't add other UI libraries.

### File names (must match exactly, because the code will be ported into another repo)
- **Screens**, one per file in `components/screens/`: `HomeScreen`, `NeedGearFlow`, `PickupPassScreen`, `GiveGearFlow`, `DropoffPassScreen`, `ActivityScreen`, `HubDeskScreen`, `AboutScreen`.
- **Shared pieces** in `components/pib/`: `AppHeader`, `AppFooter`, `SideNav`, `StatTile`, `BigChoiceButton`, `StepHeader`, `SegmentedBar`, `OptionTile`, `SizeChip`, `HubCard`, `StatusChip`, `StatusTimeline`, `CodePass`, `ActivityCard`, `DemandReveal`, `MatchChecklist`.

### Data
- All sample data lives in `data/seed.ts`, using the types in `data/types.ts` (below). Don't invent other data shapes.

### Navigation and state
- Keep a simple `screen` state in `App.tsx` (no router library).
- Keep app data in one `useState` in `App.tsx` and pass it down.

### Accessibility
- WCAG AA text contrast.
- Tap targets at least 44 px.
- Every input has a visible label.
- Visible focus rings. On cut-corner elements, draw focus **inside** as a two-tone ring: inset 3 px Ink plus inset 5 px Volt. `clip-path` hides normal outlines.
- Status is always shown with an **icon and text**, never color alone.
- Respect `prefers-reduced-motion`.

### Language
- Warm, short and plain.
- Use: *families, kids, gear, ask, give, pick up, pass it back*.
- **Never** use: *needy, poor, charity, low-income, apply, qualify, proof*.

### Privacy
- Kids appear by **nickname only**.
- No photos of kids, no last names, no home addresses.

### Don't make it look machine-generated
- **No emoji anywhere.** Use lucide icons.
- No gradient backgrounds.
- No drop-shadowed cards floating on a gray page. Use hairline borders or a change in tone.
- Inter, Roboto, Arial and system-ui are never the display face.
- No made-up statistics. The only real stat is the Aspen one on the About screen.

## Data types (`data/types.ts`)

```ts
export type SportId = 'soccer' | 'basketball' | 'baseball' | 'football';
export type Condition = 'like-new' | 'good' | 'well-loved';
export interface Sport { id: SportId; name: string }
export interface ItemType { id: string; sport: SportId; name: string; sizes: string[] }
export interface Hub { id: string; name: string; kind: 'Rec center' | 'School' | 'Club' | 'Library'; address: string; hours: string; distanceMi: number }
export type RequestStatus = 'waiting' | 'matched' | 'ready' | 'fits';
export interface GearRequest { id: string; code: string; sport: SportId; itemId: string; size: string; nickname: string; hubId: string; status: RequestStatus; createdAt: number; donationId?: string; mine: boolean }
export type DonationStatus = 'pledged' | 'received' | 'picked-up';
export interface Donation { id: string; code: string; sport: SportId; itemId: string; size: string; condition: Condition; hubId: string; status: DonationStatus; createdAt: number; requestId?: string; thankYou?: string; mine: boolean }
```

## Sample data (`data/seed.ts`)

### Sports and items
**Soccer**
- Cleats: 10C, 11C, 12C, 13C, 1Y, 2Y, 3Y, 4Y, 5Y, 6Y, 7, 8, 9, 10, 11, 12
- Shin guards: XS, S, M, L
- Ball: Size 3, Size 4, Size 5

**Basketball**
- Shoes: same sizes as cleats
- Ball: Size 5, Size 6, Size 7

**Baseball**
- Glove: 9", 10", 11", 12"
- Bat: 26", 28", 30", 32"
- Cleats: same sizes as soccer cleats

**Football**
- Cleats: same sizes as soccer cleats
- Gloves: YS, YM, YL

### Hubs (fictional)
| Name | Kind | Address | Distance | Hours |
|---|---|---|---|---|
| Eastside Rec Center | Rec center | 410 Elm St | 0.8 mi | Mon–Fri 3–8 pm, Sat 9 am–1 pm |
| Lincoln Elementary | School | 22 Lincoln Ave | 1.4 mi | Mon–Fri 7:30 am–4 pm |
| Riverside Youth Soccer Club | Club | 9 River Rd | 2.1 mi | Tue/Thu 5–8 pm, Sat 8 am–12 pm |
| Northgate Library | Library | 180 North Gate Blvd | 2.9 mi | Mon–Sat 10 am–6 pm |

### Numbers the demo depends on
- About **23 waiting requests** from other families. **Exactly 3** of them are Soccer / Cleats / 4Y, and none of those 3 are at Eastside.
- About **41 donations already at hubs** (`received`, no request linked). **None** are Soccer / Cleats / 4Y.
- 1–2 `pledged` donations headed to Eastside, so the Hub desk list isn't empty.
- Seeded nicknames: Leo, Ava, Jayden, Sofia, Kai, Amara, Diego, Zoe, Mateo, Nia, and so on.
- **The demo kid, "Maya", is not seeded.** The presenter types her name in during the demo.

## Screens

**HomeScreen** is a dashboard of cards. The phone stacks them in this order. The laptop arranges them in two rows: greeting (wide) + scoreboard, then most needed + hubs + how it works.
1. **Greeting card** (white):
   - **Heading:** "Good evening. **23 kids** near you need gear.", with "23 kids" on a Volt highlight.
   - **Line:** "Outgrown gear, matched by size and picked up at a hub nearby. No forms, no paperwork."
   - **Buttons:** "**I need gear**" (Pitch Green) and "**I have gear to give**" (Volt).
2. **"Right now" scoreboard** (Pitch Green):
   - two huge Volt numbers, **23** "KIDS WAITING" and **41** "ITEMS READY"
   - "Sample data · resets anytime"
   - "4 hubs, all within 3 miles"
3. **"Most needed right now"** (Volt tint):
   - rows such as "Soccer cleats [4Y] · 3 kids", each with a 5-segment bar
   - a link "Give one →"
4. **"Hubs near you"** (Turf tint): the 4 hubs, each with its name, "kind · hours" and distance. A "Closest" chip on Eastside.
5. **"How it works"** (white): 01 Ask "Pick a sport and a size." · 02 Give "See who needs your size." · 03 Pick up "Show your code at the hub."

**NeedGearFlow** (family). Each step uses `StepHeader`: a cut-corner Back button, the title, "Step 2 of 6", and a `SegmentedBar` with one segment per step.
1. "What sport?": `OptionTile`s with icons.
2. "What do they need?": the items for that sport.
3. "What size?": a grid of `SizeChip`s.
4. "What should we call them?": a nickname input labeled "Kid's nickname" (20 characters max) with the helper text "First name or nickname only. No forms, no paperwork."
5. "Where's easiest to pick up?": `HubCard`s showing name, kind, distance and hours, with a "Closest" badge on the nearest.
6. Review: a summary, then the primary button **"Ask for cleats"** ("Ask for" + the item's name, lowercased).

Single-choice steps advance automatically right after a tap.

**PickupPassScreen**
- The headline "You're on the list, Maya!" (when ready: "Ready for pickup, Maya!"; after "It fits!": "Maya is all set!")
- A `StatusChip`.
- A `CodePass`: a large QR code with the label "Pickup code" and the 4-character code printed below it.
- The hub's name, address and hours.
- A `StatusTimeline`: Requested → Matched → Ready for pickup → Picked up.
- Buttons: "See my activity" and "Done".

**GiveGearFlow** (donor). Same step pattern.
1. "What sport?"
2. "What are you giving?"
3. "What size?" Each chip can show a small "4 waiting" badge.
4. "What condition?": Like new / Good / Well-loved (still works). Include a note: "We can't pass on broken gear, helmets or mouthguards."
5. **DemandReveal**, the hero moment of the app:
   - **The hero card** (Pitch Green, cut corners): a giant Volt "**4**", then "KIDS NEAR YOU NEED" and "**SIZE 4Y CLEATS**" (in Volt), plus 4 Volt cut-corner squares with initials, like jersey patches.
   - **Below it, a white `MatchChecklist` card:** "Matched by size · **3 of 3 fit**", a 3-segment bar, and the lines "✓ **Fits:** Soccer cleats", "✓ **Fits:** Size 4Y", "✓ **Fits:** Near you. Closest is Eastside Rec Center, 0.8 mi". Use lucide check icons, not emoji.
   - **At the bottom:** the Volt button **"Pass it back →"**. With one kid: "1 kid near you needs size …". If nobody is waiting: "No one's waiting for this size yet. We'll hold it at a hub for the next kid who needs it.", with the button "Choose a hub →".
6. "Where will you drop it off?": `HubCard`s sorted by "kids waiting here for this size", then by distance, with a badge like "1 kid waiting here".
7. Review, then **"Get drop-off code"**.

**DropoffPassScreen**
- "Thanks! Drop off at Eastside Rec Center."
- A `CodePass` labeled "Drop-off code".
- Hours and the note "What to bring: clean gear, laces tied together."
- A status chip, with these labels: pledged = "Waiting for drop-off", received = "At the hub", picked-up = "Passed back!".
- Once the family has said thanks, a highlighted card: Maya's family says: "Ready for Saturday's game!"

**ActivityScreen**
- Two sections, "Gear I asked for" and "Gear I gave", made of `ActivityCard`s. On the laptop layout they sit side by side.
- Each card shows the item, size, hub, a `StatusChip` and the next action.
- A request that's ready shows "Show pickup code" and **"It fits!"**. Tapping "It fits!" opens a choice of thank-you messages, each with a lucide icon: "It fits! Thank you!" (heart), "Ready for Saturday's game!" (trophy), "Can't stop wearing them" (smile).
- A donation that's been thanked shows the thank-you.
- An empty state: "Nothing here yet. Ask for gear or give some."
- Any pass link that doesn't exist shows "We couldn't find that pass" with a "Back to home" link.

**HubDeskScreen** (hub staff)
- A hub picker, defaulting to Eastside.
- A section "Expected drop-offs" listing each item and code with a **"Check in"** button. Tapping it shows the message "Checked in 4Y cleats. Matched to Maya: ready for pickup." (or "… Added to items ready." when no kid is waiting).
- A section "Ready for pickup" listing each item, nickname and code. On the laptop layout, the two sections sit side by side.
- A code input labeled "Drop-off code". Its errors: "No drop-off with that code at this hub." and "That drop-off is already checked in."

**AboutScreen**
- "Why this matters": "Kids from low-income homes quit sports because of cost at six times the rate of kids from high-income homes." (Source: Aspen Institute Project Play, linked.) This quoted research is the only place "low-income" may appear.
- "How it works", "What's real and what's demo", and "Who made this": Jonathan Cheruiyot, Evan Soreefan, Sai Porumamilla.

## Status labels (use an icon and text everywhere)

| Status | Label | Icon |
|---|---|---|
| waiting | "Waiting for a match" | clock |
| matched | "Matched: on its way" | handshake |
| ready | "Ready for pickup" | package-check |
| fits | "Picked up: it fits!" | party-popper |

Donations: pledged → "Waiting for drop-off" (clock), received → "At the hub" (warehouse), picked-up → "Passed back!" (heart-handshake).
