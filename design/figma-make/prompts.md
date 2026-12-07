# Figma Make prompts: in order

Each prompt costs **AI credits**, so:
- Group several changes into one prompt.
- Use Make's **direct edit** (click an element) for small text or color tweaks.
- Don't re-explain the app. It's all in `guidelines/Guidelines.md`.

**Before you start**
1. Create a new Make file named **Pass It Back**.
2. Open the code view → `guidelines/Guidelines.md` and paste in `design/figma-make/Guidelines.md`, including the visual direction you chose.
3. Set the preview to a phone size (about 390 px wide).

---

## Prompt 1: master build (one time)

```
Build the Pass It Back prototype exactly as described in guidelines/Guidelines.md.
Follow its visual direction, file names, data types, sample data and rules.

Create all 8 screens and wire them so these two paths are fully clickable with the sample data:
1) Home → "I need gear" → Soccer → Cleats → 4Y → nickname "Maya" → Eastside Rec Center → review → "Ask for cleats" → PickupPassScreen (status "Waiting for a match").
2) Home → "I have gear to give" → Soccer → Cleats → 4Y → Good → DemandReveal showing "4 kids near you need size 4Y cleats" → Eastside Rec Center ("1 kid waiting here") → review → DropoffPassScreen.

Also make these work:
- HubDeskScreen: "Check in" on the 4Y cleats turns Maya's request to "Ready for pickup".
- ActivityScreen: "It fits!" plus a thank-you choice shows the thank-you on the donor's card.
- "Reset demo" in the footer restores the sample data.

Single-choice steps advance automatically right after a tap.
The QR code can be a placeholder SVG for now.
```

**Check after it runs:**
- Click through both paths once.
- Make sure the files ended up under `components/screens/` and `components/pib/` with the names from the guidelines. If they didn't, use Prompt 7 first.

---

## Prompt 2: Home and the first impression

```
Refine HomeScreen. This is the first thing showcase visitors see.
- Make "I need gear" and "I have gear to give" the clear heroes: large, full width, an icon each, one-line helper text under each label.
- Make the StatTiles feel alive (big numerals in the heading font, short labels).
- Turn "How it works" into 3 compact illustrated steps.
- Keep everything above the fold at 390x844 except the footer.
```

## Prompt 3: the step flows (NeedGearFlow and GiveGearFlow)

```
Refine the step screens in NeedGearFlow and GiveGearFlow so they share one polished pattern:
- StepHeader: back button, "Step X of Y", a thin progress bar.
- OptionTile: large tiles with sport and item icons; selected state with a 2px border and a check icon.
- SizeChip grid: 4 columns, 44px+ targets, a clear selected state; in GiveGearFlow show a small "N waiting" badge on sizes with demand.
- Nickname step: a large labeled input with the helper text, and the Next button sticky at the bottom.
- HubCard: name, kind, distance and hours; "Closest" and "N kids waiting here" badges.
- Review step: a compact summary card with Edit links, and the primary button sticky at the bottom.
```

## Prompt 4: the big moment (DemandReveal)

```
Make DemandReveal the most memorable screen in the app.
- The number "4" is huge, in the heading font, and counts up from 0 (no animation under prefers-reduced-motion).
- Below it: "kids near you need size 4Y cleats", with the size and item emphasized.
- A row of 4 avatar circles with initials (no photos).
- "Closest: Eastside Rec Center · 0.8 mi".
- The primary button "Pass it back →".
- Also design the empty state: "No one's waiting for this size yet. We'll hold it at a hub for the next kid who needs it.", with the button "Choose a hub →".
```

## Prompt 5: passes and statuses (PickupPassScreen, DropoffPassScreen, StatusChip, StatusTimeline, CodePass)

```
Refine PickupPassScreen and DropoffPassScreen so they feel like a real ticket or pass:
- CodePass: a ticket-style card with a large QR code, the label ("Pickup code" / "Drop-off code") and the 4-character code in a big monospace font under the QR.
- The hub block: name, address and hours, with a map-pin icon.
- StatusChip: icon + text for every status (see guidelines), never color alone.
- StatusTimeline: Requested → Matched → Ready for pickup → Picked up, with completed, current and upcoming states.
- DropoffPassScreen: when a thank-you exists, show a highlighted card: "Maya's family says: '…'"
```

## Prompt 6: My activity and the Hub desk

```
Refine ActivityScreen and HubDeskScreen.
ActivityScreen:
- Two sections, "Gear I asked for" and "Gear I gave".
- ActivityCards with item, size, hub, StatusChip and one clear next action.
- When "It fits!" is tapped, show a bottom sheet with 3 thank-you choices, then a small confetti burst (skip it under reduced motion).
HubDeskScreen:
- It should look like a simple staff tool: a hub picker at the top, and two sections, "Expected drop-offs" (each with a "Check in" button) and "Ready for pickup".
- A code input with its error state.
- A success toast after check-in.
```

## Prompt 7 (only if needed): file structure fix

```
Move each screen into its own file under components/screens/ and the shared pieces under components/pib/, using exactly the names in guidelines/Guidelines.md. Keep sample data in data/seed.ts and types in data/types.ts. Don't change how anything looks.
```

## Prompt 8: final consistency and accessibility pass

```
Do a consistency and accessibility pass across all screens:
- One spacing scale.
- Consistent heading sizes.
- Every button and option 44px+.
- Visible focus rings.
- AA contrast everywhere (check text on colored backgrounds).
- Every status uses icon + text.
- Inputs have visible labels.
- Empty states on ActivityScreen and HubDeskScreen.
- On screens wider than 600px, center the app in a 440px column.
Don't change the flows.
```

---

## When the look is done: export

1. In Make, open the settings → **GitHub** → **Connect GitHub** → **Create repository**, name it `pass-it-back-make`, then **Push**.
   *(Make can only push to a repo it creates. That's expected.)*
2. Take a full-screen screenshot of every screen in Make's preview at phone size. Save them to `design/screens/` in `pass_it_back`, named `01-home.png`, `02-need-sport.png` and so on.
3. Tell the person running Claude Code: "Make repo is pushed: `github.com/Jonathan-Cheruiyot/pass-it-back-make`". The port can start then.
