# Pass It Back: Design

**Date:** 2026-12-07 (Monday of finals week)
**Team:**
- Jonathan Cheruiyot: design in Figma Make, then porting the design into the code
- Evan Soreefan and Sai Porumamilla: the build, with Claude Code on Evan's laptop

**Class:** Project 3, "UI for Good." Dr. Jillian Aurisano, University of Cincinnati.
**Status:** Draft. Waiting for the team's approval.

---

## 1. Intent: what this is and why

**Pass It Back** is a web app that gets outgrown sports gear (cleats, shin guards, balls) to kids who need it. Gear is matched by size, and local "hubs" (rec centers, clubs, schools) handle drop-off and pickup.

**The problem.** Sports gear is expensive. Kids ages 6–18 from low-income homes quit sports because of cost at **six times the rate** of kids from high-income homes (Aspen Institute Project Play and Utah State University, national parent survey, 2019). Meanwhile, outgrown cleats sit in closets. The gear already exists; it just isn't reaching the kids who need it.

**Why us.** We've all played soccer since we were little. In Fall 2025 and Fall 2026 we volunteered as referees at **Food for Kicks**, a charity event, both times. Helping the community around us while doing something we love was a win-win. Pass It Back is another way to give back through the sport we love.

**Why now.** This is Project 3 for the "UI for Good" class:

| Day | Due |
|---|---|
| Monday (today) | Application, publicly served on the web |
| Tuesday | Documentation |
| Wednesday | Showcase, where the class votes on two prizes: *Most potential for impact* and *Best UI: design + implementation* |

**How it's graded:**
1. The importance of the problem, and how clearly we state it
2. The UI's potential impact on that problem
3. UI quality: well-chosen features, and design principles applied so the UI is usable
4. Clarity of the documentation

**What success looks like:**
- A **public link tonight** that runs the 2-minute demo without a hitch, on a laptop and on a phone.
- A UI that **looks designed** (the look comes from Figma Make) and visibly follows usability principles.
- Documentation that makes "why this matters" and "how the UI helps" obvious.

**The line to say at the showcase:**
> "Every season, good cleats sit in closets while kids sit out. Pass It Back moves them by size to a kid nearby."

---

## 2. Goals, non-goals, anti-goals

### Goals
- A clickable, public web prototype with a **phone layout and a laptop layout**, covering all three roles: **family** (asks), **donor** (gives) and **hub** (receives and hands off). It runs the full loop from request to "It fits" to a thank-you.
- **The big moment:** when a donor enters what they have, the app shows how many kids nearby need that exact size ("4 kids near you need size 4Y cleats").
- **Dignity and privacy by design:** no income forms or proof of need, the kid's nickname only, pickup at public hubs, and codes instead of home addresses. Families and donors never exchange contact details.
- **A demo you can trust:** sample data is seeded, state survives a page refresh, and one tap resets everything.
- **The look is designed in Figma Make** and ported into this repo.

### Non-goals (in the docs as "future work")
- Real accounts or logins, SMS, push notifications
- A backend or database, sync between devices
- Camera-based QR scanning, maps or geolocation
- Payments
- Moving inventory between hubs, admin dashboards

### Anti-goals: failures even if the app technically works
- **The demo breaks in front of voters.** For example: state gets stuck, a refresh gives a 404, a button does nothing, or the counts don't add up.
- **Stigmatizing language,** or asking families to prove they need help.
- **Exposing anything about kids:** full names, photos, ages tied to names, addresses.
- **The shipped app looks like a wireframe** because the Figma Make look never made it into the code.
- **Overbuilding:** time spent on features the 2-minute demo never shows while the core flow is still rough.

---

## 3. Constraints

| Constraint | Detail |
|---|---|
| Time | The live link is due **11:59 PM tonight** (Mon Dec 7, 2026). **The site can keep changing until Wednesday's showcase.** Docs are due Tuesday. |
| Team | Three people on two laptops. Jon designs in Figma Make and ports the design on his own laptop. Evan and Sai build with Claude Code on Evan's laptop. |
| Hosting | Must be publicly served. The repo is currently **private and empty**. Free GitHub Pages only serves public repos, so **the repo will be made public.** |
| Figma Make | Jon's account is student-verified (Education plan). AI credits are limited, so use **few, strong prompts**. Make can push code only **one way**, and only to **a repo Make creates itself**. It cannot push into `pass_it_back`. |
| Machines | Jon is on Windows 11 with Node 24 and npm 11. Make's local-codebase beta is Mac-only and isn't used. |
| Class rules | The work must be new. The docs must follow the class's earlier format, including an **AI use** section. |

---

## 4. Approaches considered

| # | Approach | Trade-offs | Verdict |
|---|---|---|---|
| 1 | **Code lives in the repo; Figma Make is for the look.** Claude Code builds the working app while the look is designed in Make, then the Make design is copied into the repo. | We work in parallel, bug fixes don't cost Make credits, and there's a live link early. Costs about an hour to port the design. | **Chosen** |
| 2 | Make builds everything and it's published at a figma.site link. | Fastest way to a polished look, but every logic fix burns credits, and the repo and Claude Code barely matter. | Rejected |
| 3 | Make edits the repo through its "Git with Make" beta, which clones the repo and opens PRs. | No porting step, but the setup is untested and it would be deadline night. | Rejected |

**Why approach 1.** Two people can work at the same time from minute one. The demo logic lives in code we control. The site is live early, so there's always something to submit. And Jon wants to copy the Make design over and push it himself.

---

## 5. The design

### 5.1 How the pieces fit

```
          ┌─────────────── Shared blueprint ────────────────┐
          │ screen names · data types · sample data · rules │
          └───────────────┬────────────────────┬────────────┘
                          │                    │
         BUILD TRACK (Claude Code)    DESIGN TRACK (Figma Make)
         working app, plain styling   the look, screen by screen
                          │                    │
                          │     Make "Push to GitHub" creates
                          │     its own repo (pass-it-back-make)
                          │                    │
                          └──────► PORT ◄──────┘
                    copy Make's look onto the working screens
                                   │
                         push to main → GitHub Pages
```

- **The shared blueprint** is one document listing:
  - screen and component names
  - data types
  - sample data
  - the dignity and language rules

  Claude Code builds against it. Jon pastes it into Make's `guidelines/Guidelines.md`, so every Make prompt follows the same names and data without repeating the context, which also saves credits.

- **Build track:**
  - the working app in this repo: all screens, logic, sample data, tests
  - deployed to GitHub Pages early, already styled with the chosen look's colors, fonts and shapes (Game Day in the Grant Helper layout, §5.9)

- **Design track:**
  - pick a visual direction
  - generate the app in Make from one master prompt
  - refine it screen by screen
  - push to a Make-created GitHub repo

- **Port:**
  - clone the Make repo into a *sibling folder*, never inside `pass_it_back`
  - bring over the theme tokens, fonts and each screen's markup and styling
  - keep this repo's store, routing and logic
  - push, and the site redeploys

### 5.2 Tech decisions

| Area | Decision | Why |
|---|---|---|
| App | Vite + React + TypeScript | Same stack Make generates, so copied code drops in |
| Styling | Tailwind CSS v4 with shadcn-style CSS-variable theme tokens (`src/styles/globals.css`). The shadcn/ui components arrive with the Make port: we copy the `components/ui` files the ported screens use. We don't run the shadcn CLI, because its setup is interactive and fragile. | Make's output uses Tailwind and shadcn-style `components/ui` with a `globals.css` theme, so porting the look is mostly a token swap |
| Icons | `lucide-react` | Make's default icon set |
| Routing | React Router with **hash routing** (`#/give`) | Refreshing on GitHub Pages never 404s, and the browser Back button works |
| State | One client-side store exposed through hooks; persisted to `localStorage` under a versioned key; seeded on first load; "Reset demo" restores the seed | No backend needed; the demo survives refreshes |
| QR codes | `qrcode.react` | Simple SVG QR |
| Tests | Vitest for the store and matching logic, plus one **"demo script" test** that walks the whole 2-minute story and checks the key numbers | Guarantees the demo story still holds after every change, especially the port |
| Hosting | GitHub Pages, deployed by GitHub Actions on every push to `main`; Vite `base: '/pass_it_back/'` | Free, no extra accounts, a push from either teammate deploys |

`localStorage` access is wrapped in try/catch. If storage is unavailable, as in private browsing, the app still runs in memory.

### 5.3 Roles and screens

There is no login. "My activity" shows everything created on *this device*. For the single-device demo, that means the family's request and the donor's gift appear side by side, which is a known demo simplification.

| Route | Screen (shared name) | Purpose | Core? |
|---|---|---|---|
| `#/` | `HomeScreen` | A dashboard of cards. A greeting ("Good evening. **23 kids** near you need gear.") with the two big buttons "I need gear" and "I have gear to give"; the "Right now" scoreboard (kids waiting, items ready); "Most needed right now" (the sizes most kids are waiting for); "Hubs near you"; "How it works" | Core |
| `#/need` | `NeedGearFlow` | Family request steps: sport → item → size → kid's nickname → hub → review → submit | Core |
| `#/request/:id` | `PickupPassScreen` | QR + pickup code, hub address and hours, status chip, status timeline | Core |
| `#/give` | `GiveGearFlow` | Donor steps: sport → item → size → condition → **demand reveal** → hub → review → submit | Core |
| `#/donation/:id` | `DropoffPassScreen` | QR + drop-off code, hub info, status, and the family's thank-you once it arrives | Core |
| `#/activity` | `ActivityScreen` | "Gear I asked for" and "Gear I gave" cards with status and the next action ("It fits!", see thank-you) | Core |
| `#/hub` | `HubDeskScreen` | Hub staff view for a chosen hub. "Expected drop-offs" each have a **Check in** button. "Ready for pickup" items are listed. A small **code lookup** field accepts a drop-off code and shows a clear "No drop-off with that code at this hub" message. *(The code lookup is Claude's call.)* | Core |
| `#/about` | `AboutScreen` | Why it matters (the stat, with its source), how it works, what's real and what's demo-only, the team | Nice-to-have |

**Global UI: two layouts, one app** (the layout of Jon's Grant Helper project; mockups on Jon's design canvas):
- **Phone (below 900 px):** a header (logo and "My activity", with a dot when something needs attention), one column of content, and a footer ("For hubs", "About", "Reset demo").
- **Laptop (900 px and up):** a left sidebar containing:
  - the logo
  - links Home, Ask for gear, Give gear (with a count of kids waiting), My activity, For hubs, About
  - a dark card with the pitch line and a QR code to the live site, so showcase visitors can try it on their phones
  - "Reset demo"

  The main area holds:
  - Home as a grid of cards
  - step flows and passes in a centered 560 px column
  - My activity and Hub desk as two side-by-side columns

**Step flows** (`NeedGearFlow`, `GiveGearFlow`) share one pattern:
- one question per step
- a "Step X of Y" header
- a Back button
- big tappable options
- single-choice steps **advance automatically** right after a tap (short delay so the selection shows), keeping the demo fast
- the review step is a compact summary with one primary button

**Text sketches.** These show structure only; the look comes from Figma Make.

```
HomeScreen                         GiveGearFlow: demand reveal
┌──────────────────────────────┐   ┌──────────────────────────────┐
│ ⟲ Pass It Back   My activity │   │ ←  Give gear      Step 5 of 7│
│                              │   │                              │
│ Outgrown gear → a kid        │   │              4               │
│ who needs it.                │   │     kids near you need       │
│ ┌────────────┐┌────────────┐ │   │     size 4Y cleats           │
│ │ 23 kids    ││ 41 items   │ │   │                              │
│ │ waiting    ││ ready      │ │   │     (●) (●) (●) (●)          │
│ └────────────┘└────────────┘ │   │  Closest: Eastside Rec Center│
│ ┌──────────────────────────┐ │   │  0.8 mi                      │
│ │ I need gear            → │ │   │ ┌──────────────────────────┐ │
│ └──────────────────────────┘ │   │ │ Pass it back           → │ │
│ ┌──────────────────────────┐ │   │ └──────────────────────────┘ │
│ │ I have gear to give    → │ │   └──────────────────────────────┘
│ └──────────────────────────┘ │
│ How it works: Ask · Give ·   │   PickupPassScreen
│ Pick up at a hub             │   ┌──────────────────────────────┐
│ For hubs · About · Reset demo│   │ You're on the list, Maya!    │
└──────────────────────────────┘   │ [◷ Waiting for a match]      │
                                   │        ┌──────────┐          │
                                   │        │ QR CODE  │          │
                                   │        └──────────┘          │
                                   │      Pickup code  7KQ4       │
                                   │ Eastside Rec Center          │
                                   │ 410 Elm St · Mon–Fri 3–8 pm  │
                                   │ ● Requested ○ Matched        │
                                   │ ○ Ready     ○ Picked up      │
                                   └──────────────────────────────┘
```

**On wide screens** (a laptop at the showcase), the laptop layout above takes over.

The QR pitch card is part of the sidebar, so it's core now, not a nice-to-have.

### 5.4 Data model

```ts
type SportId = 'soccer' | 'basketball' | 'baseball' | 'football';
type Condition = 'like-new' | 'good' | 'well-loved';

interface ItemType { id: string; sport: SportId; name: string; sizes: string[] }
// e.g. soccer: Cleats (10C–13C, 1Y–6Y, adult 7–12), Shin guards (XS–L), Ball (3, 4, 5)

interface Hub {
  id: string; name: string; kind: 'Rec center' | 'School' | 'Club' | 'Library';
  address: string; hours: string; distanceMi: number;
}

type RequestStatus = 'waiting' | 'matched' | 'ready' | 'fits';
interface GearRequest {
  id: string; code: string;              // short pickup code
  sport: SportId; itemId: string; size: string;
  nickname: string; hubId: string;
  status: RequestStatus; createdAt: number;
  donationId?: string;                   // set when matched
  mine: boolean;                         // created on this device (shows in My activity)
}

type DonationStatus = 'pledged' | 'received' | 'picked-up';
interface Donation {
  id: string; code: string;              // short drop-off code
  sport: SportId; itemId: string; size: string; condition: Condition;
  hubId: string; status: DonationStatus; createdAt: number;
  requestId?: string;                    // set when matched to a kid
  thankYou?: string;                     // family's chosen thank-you message
  mine: boolean;
}
```

**Codes:**
- 4 characters from an alphabet with no look-alike characters (no 0/O, 1/I/L), shown with a label ("Pickup code 7KQ4").
- The QR encodes the code. The exact payload is the builder's call.

**Hubs** are fictional, with no real organization names. Example: Eastside Rec Center (0.8 mi), Lincoln Elementary (1.4 mi), Riverside Youth Soccer Club (2.1 mi), Northgate Library (2.9 mi).

**"Near you"** means every demo hub. There's no geolocation; distances are fixed.

### 5.5 Matching and status rules

The status labels users see:

| Status | Label |
|---|---|
| `waiting` | "Waiting for a match" |
| `matched` | "Matched: gear is on its way to your hub" |
| `ready` | "Ready for pickup" |
| `fits` | "Picked up: it fits!" |

1. **Family submits a request.**
   - If the chosen hub has a received, unmatched donation with the same sport, item and size, match them immediately and set the request to `ready`.
   - Otherwise the request is `waiting`.
2. **Demand count for donors** = the number of `waiting` requests with the same sport, item and size, across all hubs.
3. **Donor chooses a hub.**
   - Hubs are sorted first by how many kids are waiting *at that hub* for this size (badge: "1 kid waiting here"), then by distance.
4. **Donor submits (pledges).** The donation is `pledged`.
   - If a `waiting` request with the same sport, item and size exists at that hub, link the oldest one: request → `matched`.
5. **Hub checks in a drop-off.** The donation becomes `received`.
   - If it's linked, the request → `ready`.
   - Otherwise, link the oldest `waiting` request with the same sport, item and size at that hub → `ready`.
   - Otherwise the donation is available inventory.
6. **Family confirms "It fits!"** and picks a preset thank-you message.
   - The request → `fits` and the donation → `picked-up` with `thankYou` set.
   - The donor's card and drop-off pass show: "Maya's family says: 'Ready for Saturday's game!'"
   - Thank-yous are presets, not free text, so nothing needs moderating.
   - The presets are "It fits! Thank you!", "Ready for Saturday's game!" and "Can't stop wearing them". Each gets a lucide icon, not an emoji.

**Home counts:**
- **Kids waiting** = requests in `waiting` or `matched`.
- **Items ready** = `received` donations with no linked request.

*Nice-to-have:*
- A "Doesn't fit" path: the request goes back to `waiting` and the donation goes back to available inventory.
- A hub-desk "Mark picked up" button.

### 5.6 Sample data: the demo story must come out right

The seed must satisfy:
- About **20–25 waiting requests** across sports and sizes. Home shows numbers like "23 kids waiting".
- **Exactly 3 waiting requests for Soccer / Cleats / 4Y**, none of them at Eastside Rec Center. After the family's demo request (Maya, Eastside), the donor sees **"4 kids near you need size 4Y cleats"**, and the donor's cleats match Maya at Eastside.
- About **40 received, unmatched donations** (items ready), **none** of them Soccer / Cleats / 4Y. That way Maya's request starts as "Waiting".
- 1–2 already-pledged donations at Eastside, so the Hub desk's "Expected drop-offs" list doesn't look empty.
- Every seeded record has `mine: false`.

### 5.7 The 2-minute demo script

Start by tapping **Reset demo**. The *Showcase* column shows what you say at that step.

| # | Action | What the audience sees | Showcase |
|---|---|---|---|
| 1 | Open Home | "23 kids waiting · 41 items ready" | "Pass It Back gets outgrown gear to kids who need it." |
| 2 | Tap "I need gear", then Soccer → Cleats → 4Y → "Maya" → Eastside → Request | One question per step, no forms | "No income forms, just a nickname." |
| 3 | Pickup pass | QR + code, Eastside address and hours, "Waiting for a match" | |
| 4 | Home, then "I have gear to give", then Soccer → Cleats → 4Y → Good | **"4 kids near you need size 4Y cleats"** | Pause here: this is the big moment. |
| 5 | Pick Eastside ("1 kid waiting here") → Get drop-off code | Drop-off pass with QR. Maya's request is now "Matched". | |
| 6 | Footer "For hubs" → Hub desk (Eastside) → **Check in** the 4Y cleats | Toast: "Matched to Maya: ready for pickup" | |
| 7 | My activity | Maya's request reads **"Ready for pickup"** | |
| 8 | Tap "It fits!" and pick a thank-you | The donor card shows the family's thank-you | |
| 9 | Close | | "Every season, good cleats sit in closets while kids sit out. Pass It Back moves them by size to a kid nearby." |

A Vitest test runs this same script against the store and asserts every number and status above.

### 5.8 UX principles, the language guide and accessibility

**Dignity and privacy:**
- Never ask for income, IDs or proof of need.
- Nickname only.
- No photos of kids.
- Pickups happen at public hubs.
- Donors see a count and a nickname, never contact info.

**Language guide:**
- Use: *families, kids, gear, ask, give, pass it back, pick up*.
- Avoid in the UI: *needy, poor, charity case, low-income, apply, qualify, proof*.
- Keep it short, warm and plain, at about a 6th-grade reading level.

**Safety:**
- The give flow notes what we can't pass on: broken gear, helmets, mouthguards.

**Shape and texture** (from Jon's Grant Helper layout, in Game Day colors):
- **Cut corners:** cards, buttons and chips use them (`clip-path`), like jersey numbers and scoreboards.
- **Focus rings:** `clip-path` hides outlines, so focus on those elements is drawn *inside* as a two-tone ring (ink plus Volt) that shows on both light and dark.
- **Background:** chalk with faint diagonal hairline stripes (a mowed-field look).
- **Progress and matching:** segmented bars show step progress and how many kids need a size. On the reveal, "Matched by size · 3 of 3 fit" lists each check with a ✓ (Grant Helper's "Fits 8 of 8 checks" pattern) to make the size-matching idea visible.

**No machine-generated look** *(Claude's call: these rules come from the `CLAUDE.md` of Jon's Project 1)*:
- No emoji anywhere in the UI. Icons are lucide line icons.
- No gradient backgrounds.
- No drop-shadowed cards floating on a gray page. Use hairline borders or a change in tone.
- Inter, Roboto, Arial and system-ui are never the display face. Inter is fine for body text.
- No made-up statistics. Real numbers come from cited sources; the sample counts are labeled as demo data.
- Components are named for what they are, never generic names like `Card` or `Widget`.
- Each screen component starts with a short comment explaining *why* it's designed that way, so whoever presents can defend each decision out loud.

**Nielsen's 10 usability heuristics:** the docs will point to each of these.

| Heuristic | Where it shows up |
|---|---|
| Visibility of system status | Status chips, status timeline, "Step X of Y", toasts |
| Match with the real world | Sport icons, real size labels (4Y, 13C), hub hours |
| User control and freedom | Back on every step; edit from review; Reset demo |
| Consistency | The same step pattern for asking and giving; the same pass layout for pickup and drop-off |
| Error prevention | Size chips instead of free text; condition guidance; review step |
| Recognition over recall | Codes always available in My activity |
| Flexibility | Hubs sorted by "kids waiting here" and distance |
| Minimalist design | One decision per screen |
| Error recovery | Clear "code not found" message at the hub desk; "Doesn't fit" (nice-to-have) |
| Help | "How it works" on Home; About page |

**Accessibility:**
- WCAG AA text contrast.
- Tap targets at least 44 px.
- Labeled inputs and visible focus rings.
- Status is never shown by color alone: every status has an icon and a label.
- `aria-live` on status changes and toasts.
- The QR always has its code printed beneath it.
- `prefers-reduced-motion` turns off count-up and confetti animations.
- The layout works from 320 px wide.

### 5.9 Design track (Figma Make)

1. **Pick a visual direction.** **Done:** Jon picked **A · Game Day**, remixed with the layout of his Grant Helper project (slides 8–16 of his Canva deck). It's already filled into `design/figma-make/Guidelines.md`.
2. **Paste the blueprint into Make's `guidelines/Guidelines.md`.** It covers the screens, the shared names, the sample data, and the language and accessibility rules.
3. **Generate with one master prompt** (all screens, mobile-first, the chosen direction).
4. **Refine screen by screen,** grouping several changes into each prompt to save credits. Use Make's direct editing for small tweaks.
   - **Prompt budget** *(Claude's call)*: 1 master prompt plus up to 6 refinement prompts, done in demo order: Home → step flows → demand reveal → passes → My activity and Hub desk → a final consistency and accessibility pass.
   - Jon checks his remaining credits before starting.
   - If credits run low, stop refining and export what exists. The port applies the chosen direction's colors and fonts to anything Make didn't refine.
5. **Export:**
   - Make settings → GitHub → Create repository `pass-it-back-make` → Push.
   - Save a screenshot of each screen to `design/screens/` in this repo, for reference and for the docs.

### 5.10 Port rules: copying the design over

1. Clone `pass-it-back-make` into a **sibling folder** (`C:\Users\cheru\pass-it-back-make`). Never nest it in this repo.
2. **Theme first:** port Make's `globals.css` tokens (colors, radius, fonts) into `src/styles/globals.css`.
3. **Components:** copy the `components/ui` files that the ported screens import from Make.
   - Strip version pins from imports (`pkg@1.2.3` → `pkg`) and install any missing packages.
4. **Screens, one at a time, in demo order** *(Claude's call)*: Home → step flows → demand reveal → passes → My activity → Hub desk → About. Porting the theme first gives the whole app the look in one low-risk step; each screen after that is a separate commit that keeps the app working and deployable.
   - Bring Make's markup and classes onto this repo's screen.
   - Data comes from the store hooks and navigation from the router.
   - Delete Make's hardcoded data and screen state.
5. **After each screen:**
   - `npm test`, which includes the demo-script test
   - a quick manual click-through
   - commit
6. **Finish:** push → GitHub Pages redeploys → run the full demo on a phone and on a laptop.

### 5.11 Documentation and showcase deliverables

**README.md** (written with this plan): what Pass It Back is, the problem and its source, the Food for Kicks story, how it works, the live link, how to run it locally, the team, AI use, what's real versus demo-only.

**Tracking the work as we go** *(Jon asked for this)*. Everything Tuesday's documentation needs gets recorded the moment it happens, so nothing has to be reconstructed later.

`docs/WORKLOG.md` is a running log. Every task in the plan ends by adding an entry:
- time and who did it
- what was done
- decisions made, with a one-line *why*
- which AI tool was involved, and what the team decided or changed itself (this feeds the AI Use section)
- screenshots captured, with their paths

`docs/process/` holds before-and-after evidence for the "Sketches and Prototypes" section:
- `sketches/`: optional 10-minute paper sketches of Home, one question step, the demand reveal and the pickup pass, drawn before Make
- `make-first-draft/`: Make's output from the master prompt, before refinement
- `plain-build/`: the working app before the port
- `final/`: the finished screens, which double as Tuesday's walkthrough screenshots

`docs/feedback.md` records the **think-aloud test** *(Claude's call)*:
- one to three people try the demo cold while saying what they think out loud
- capture their exact quotes
- add a "feedback → what we changed" table

This mirrors the "Feedback on the design plans" section of Project 2.

`docs/documentation-format.md` is an outline of the Project 2 documentation format: its sections, its tables, how it captions screenshots, and its AI Use structure. The PDF itself stays out of the repo, because the repo will be public. *(Claude's call)*

**Tuesday's documentation** follows the Project 2 format (`docs/documentation-format.md`, extracted from `UI-Project-2-Documentation.pdf`), adapted for Project 3:
1. **Title page:** "User Interface Project 3: Pass It Back". Prepared for Dr. Jillian Aurisano. Prepared by Sai Porumamilla, Evan Soreefan and Jonathan Cheruiyot. The date and the University of Cincinnati block.
2. Table of contents.
3. **Project overview:** the problem, **why it matters** (cited stats), our Food for Kicks connection, the UN SDGs.
4. **Research and methods:** background research on youth sports costs, plus how families get gear today and where that falls short. Real, cited sources only.
5. **Design plans:** a table of Problem → Design goal → Where it lives. Also: what we deliberately left out (logins, a backend) and why.
6. **Sketches and prototypes:** sketches or Make's first draft next to each final screen, "from sketch to final design", the Figma Make prototype, the think-aloud feedback, and a "how feedback maps to the final design" table.
7. **Interface walkthroughs:** one per feature, each with a bold one-line summary, bullets and captioned phone screenshots. The features are Home, Ask for gear, Pickup pass, Give gear with the demand reveal, Drop-off pass, My activity with the thank-you, Hub desk, and About.
8. **Implementation:** a stack table, the data and matching rules, a code-structure table.
9. **AI use:** each tool and what it did, where it helped, where it fell short, and which design judgment stayed with us.
10. **Future work** (§7).
11. **Links:** the live prototype, source code, the Figma Make file, the demo video, and "try these" deep links.

It also includes a **2-minute demo video:** a screen recording with voiceover, following §5.7.

**Wednesday's showcase:**
- a laptop running the live demo, plus a phone
- a poster with screenshots and a **QR code to the live site**
- the demo video on loop if there's a second screen
- the line from §1

### 5.12 Team split and tonight's timeline

The live link is due at 11:59 PM, and the site can keep changing until Wednesday. **Tonight's goal** is a public link where the whole demo works, styled in the chosen Figma Make look, with as many screens fully ported as time allows. Anything not finished tonight is finished on Tuesday. *(Claude's call, following the "can keep updating" answer)*

| Time | Jon (his laptop) | Evan + Sai (Evan's laptop) |
|---|---|---|
| 6:15–6:30 | **Kickoff, all three:** make the repo public, add Evan and Sai as collaborators, skim the plan, pick the visual direction | Same |
| 6:30–9:00 | **Design track:** Guidelines.md → master prompt → screenshot the first draft → refinement prompts in demo order → push the Make repo and screenshot every screen | **Build track:** Claude Code (Sonnet) runs the build tasks: scaffold → deploy (**live link by about 7:00**) → data and store with tests → all screens, in both layouts and the Game Day theme. Sai: optional paper sketches, keeps the WORKLOG, tests each deploy on a phone. |
| 9:00–10:30 | **Port:** theme tokens first (the whole app gets the look), then Home → step flows → demand reveal → passes | Think-aloud test with 1–3 people, quotes into `docs/feedback.md`; fix what they hit; screenshot the plain build |
| 10:30–11:15 | **Demo hardening, all three:** run §5.7 three times on a phone and a laptop, fix what breaks | Same |
| 11:15–11:59 | **Submit the live link.** Screenshot the final screens into `docs/process/final/`. Buffer. | Same |
| Tuesday | Finish the port (My activity, Hub desk, About), polish, record the demo video | Documentation per §5.11, from WORKLOG and `docs/process/` |
| Wednesday | Final rehearsal, poster with QR code, showcase | Same |

**Always-shippable rule** *(Claude's call)*: from the first deploy on, the live link is always something you could submit. Every change is a small commit that keeps the demo-script test passing. If the deadline hits mid-port, submit what's live.

**Git rules for tonight:**
- Pull before starting.
- Make small commits and push often.
- Before 9:00, only the build track edits `src/`.
- From 9:00, Jon's port owns the screen files it is porting. The build track only touches tests, data, docs, and screens Jon hasn't started.
- Say in chat which file you're taking.

---

## 6. Left to the builder

- Component breakdown and file names beyond the shared screen names
- Store implementation (context + reducer, or a small library), as long as screens read data through hooks
- Exact seed content within the constraints in §5.6; item and size lists per sport
- Plain styling before the port, animation details, toast library
- Test granularity beyond the demo-script test
- QR payload format and the code generator details

## 7. Future work (for the docs)

- **Accounts:** phone number with SMS codes, and real notifications
- **Hubs:** a staff app with camera QR scanning; real partnerships with rec centers and clubs
- **Gear flow:** moving inventory between hubs; a size helper (foot measurement → size)
- **Reach:** Spanish and other languages; seasonal gear drives with leagues
- **Policies:** fairness limits per kid per season; impact stats (items passed back, dollars saved for families)

## 8. Resolved questions

- **Food for Kicks:** we refereed at the charity event in Fall 2025 and Fall 2026 (§1).
- **Who builds:** Evan and Sai, on Evan's laptop with Claude Code (§5.12).
- **Deadline:** 11:59 PM tonight, and the site can keep changing through Wednesday (§3).
- **Documentation format:** Project 2's (§5.11).

## Sources

- Aspen Institute Project Play: "Survey: Low-income kids are 6 times more likely to quit sports due to costs", https://projectplay.org/news/low-income-kids-are-6-times-more-likely-to-quit-sports-due-to-costs
- Aspen Institute Project Play: "Project Play survey: Family spending on youth sports rises 46% over five years" (Feb 2025), https://projectplay.org/news/2025/2/24/project-play-survey-family-spending-on-youth-sports-rises-46-over-five-years
- Figma Help Center: Push from Figma Make to GitHub, https://help.figma.com/hc/en-us/articles/35463818346647-Push-from-Figma-Make-to-GitHub
