# Figma Make prompts: in order

Each prompt costs **AI credits**, so:
- Group several changes into one prompt.
- Use Make's **direct edit** (click an element) for small text or color tweaks.
- Don't re-explain the app. It's all in `guidelines/Guidelines.md`, including the chosen look: Game Day in the Grant Helper layout.

**Before you start**
1. Create a new Make file named **Pass It Back**.
2. Open the code view → `guidelines/Guidelines.md` and paste in `design/figma-make/Guidelines.md`. The visual direction is already filled in.
3. **Attach the mockups.** Screenshot these 3 artboards from the design canvas and attach them to Prompt 1:
   - desktop Home
   - phone Home
   - phone demand reveal
4. Preview at a **phone size (390 px)** first, then check a **laptop size (1440 px)** as you go.

---

## Prompt 1: master build (one time)

```
Build the Pass It Back prototype exactly as described in guidelines/Guidelines.md.
Follow its visual direction (Game Day colors and type in a Grant Helper-style dashboard layout),
file names, data types, sample data and rules. The attached screenshots show the intended look.

Build both layouts: phone (below 900px: header, stacked cards, footer) and laptop
(900px and up: left SideNav plus a card grid on Home).

Create all 8 screens and wire them so these two paths are fully clickable with the sample data:
1) Home → "I need gear" → Soccer → Cleats → 4Y → nickname "Maya" → Eastside Rec Center → review → "Ask for cleats" → PickupPassScreen (status "Waiting for a match").
2) Home → "I have gear to give" → Soccer → Cleats → 4Y → Good → DemandReveal showing "4 kids near you need size 4Y cleats" and "Matched by size · 3 of 3 fit" → Eastside Rec Center ("1 kid waiting here") → review → DropoffPassScreen.

Also make these work:
- HubDeskScreen: "Check in" on the 4Y cleats turns Maya's request to "Ready for pickup".
- ActivityScreen: "It fits!" plus a thank-you choice shows the thank-you on the donor's card.
- "Reset demo" restores the sample data.

Single-choice steps advance automatically right after a tap.
The QR codes can be placeholder SVGs for now.
```

**Check after it runs:**
- Click through both paths once.
- Make sure the files ended up under `components/screens/` and `components/pib/` with the names from the guidelines. If they didn't, use Prompt 7 first.
- **Screenshot every screen now** (this first draft) into `docs/process/make-first-draft/`.

---

## Prompt 2: the Home dashboard (both layouts)

```
Refine HomeScreen to match the attached mockups, in both layouts.
- Laptop: SideNav on the left (active link = Pitch Green cut-corner pill, Volt count chip on "Give gear",
  the Pitch Green QR pitch card, "Reset demo" at the bottom). Cards in two rows:
  greeting (wide) + "Right now" scoreboard, then "Most needed right now" + "Hubs near you" + "How it works".
- Phone: the same cards stacked: greeting, scoreboard, most needed, hubs, how it works.
- Greeting headline in Barlow Condensed with "23 kids" on a Volt highlight; the two buttons are the clear heroes.
- Scoreboard numbers huge, in Volt on Pitch Green.
- Cut corners on cards, buttons and chips; faint diagonal stripes on the page background; no shadows.
```

## Prompt 3: the step flows (NeedGearFlow and GiveGearFlow)

```
Refine the step screens in NeedGearFlow and GiveGearFlow so they share one polished pattern:
- StepHeader: cut-corner back button, title, "Step X of Y" and a SegmentedBar (one segment per step).
- OptionTile: large cut-corner tiles with sport and item icons; selected state with a Pitch Green fill or 2px border plus a check icon.
- SizeChip grid: 4 columns, 44px+ targets, a clear selected state; in GiveGearFlow show a small "N waiting" badge on sizes with demand.
- Nickname step: a large labeled input with the helper text, and the Next button sticky at the bottom.
- HubCard: name, kind, distance and hours; "Closest" and "N kids waiting here" chips.
- Review step: a compact summary card with Edit links, and the primary button sticky at the bottom.
- Laptop: the flow sits in a centered 560px column beside the SideNav.
```

## Prompt 4: the big moment (DemandReveal)

```
Make DemandReveal the most memorable screen in the app (match the attached reveal mockup).
- A Pitch Green cut-corner hero card: a huge Volt "4" in Barlow Condensed that counts up from 0
  (no animation under prefers-reduced-motion), "KIDS NEAR YOU NEED", "SIZE 4Y CLEATS" in Volt,
  and 4 Volt cut-corner squares with initials (no photos).
- Below it, a white MatchChecklist card: "Matched by size · 3 of 3 fit", a 3-segment bar, and three lines
  with lucide check icons: "Fits: Soccer cleats", "Fits: Size 4Y", "Fits: Near you. Closest is Eastside Rec Center, 0.8 mi".
- The Volt button "Pass it back →" at the bottom.
- Also design the empty state: "No one's waiting for this size yet. We'll hold it at a hub for the next kid who needs it.", with the button "Choose a hub →".
```

## Prompt 5: passes and statuses (PickupPassScreen, DropoffPassScreen, StatusChip, StatusTimeline, CodePass)

```
Refine PickupPassScreen and DropoffPassScreen so they feel like a real ticket:
- CodePass: a white cut-corner ticket with a large QR code, the label ("Pickup code" / "Drop-off code")
  and the 4-character code in a big monospace font under the QR.
- The hub block: name, address and hours, with a map-pin icon.
- StatusChip: icon + text for every status (see guidelines), never color alone.
- StatusTimeline: Requested → Matched → Ready for pickup → Picked up, as a segmented bar with labels
  (completed, current and upcoming states).
- DropoffPassScreen: when a thank-you exists, show a highlighted card: Maya's family says: "…"
- Laptop: centered 560px column.
```

## Prompt 6: My activity and the Hub desk

```
Refine ActivityScreen and HubDeskScreen (both layouts).
ActivityScreen:
- Two sections, "Gear I asked for" and "Gear I gave" (side by side on laptop).
- ActivityCards with item, size, hub, StatusChip and one clear next action.
- When "It fits!" is tapped, show 3 thank-you choices (lucide icons, no emoji), then a small confetti burst
  (skip it under reduced motion).
HubDeskScreen:
- A simple staff tool: hub picker at the top, then "Expected drop-offs" (each with a "Check in" button)
  and "Ready for pickup" (side by side on laptop), using Grant Helper-style pill tabs or headed cards.
- A code input labeled "Drop-off code" with its error state.
- A success message after check-in.
```

## Prompt 7 (only if needed): file structure fix

```
Move each screen into its own file under components/screens/ and the shared pieces under components/pib/,
using exactly the names in guidelines/Guidelines.md. Keep sample data in data/seed.ts and types in data/types.ts.
Don't change how anything looks.
```

## Prompt 8: final consistency and accessibility pass

```
Do a consistency and accessibility pass across all screens, in both layouts:
- One spacing scale; consistent heading sizes.
- Every button and option 44px+.
- Visible focus everywhere; on cut-corner elements draw focus inside (inset 3px Ink + inset 5px Volt),
  because clip-path hides outlines.
- AA contrast everywhere; Volt never as text on light backgrounds.
- Every status uses icon + text.
- Inputs have visible labels.
- Empty states on ActivityScreen and HubDeskScreen.
- Phone layout works at 320px; laptop layout at 1440px.
Don't change the flows.
```

---

## When the look is done: export

1. In Make, open the settings → **GitHub** → **Connect GitHub** → **Create repository**, name it `pass-it-back-make`, then **Push**.
   *(Make can only push to a repo it creates. That's expected.)*
2. Screenshot every final screen in Make's preview into `design/screens/`:
   - **phone size:** `01-home.png`, `02-need-sport.png` and so on
   - **laptop size:** `00-home-laptop.png`
3. Tell the person running Claude Code: "Make repo is pushed: `github.com/Jonathan-Cheruiyot/pass-it-back-make`". The port can start then.
