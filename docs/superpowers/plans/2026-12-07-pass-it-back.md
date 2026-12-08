# Pass It Back Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. The team chose **Native** execution: one session works through the tasks in order, then Task A11 runs one whole-build review. Steps use checkbox (`- [ ]`) syntax for tracking. If the superpowers plugin isn't installed, follow the tasks in order and check off each step.

**Goal:** A public, mobile-first web prototype where a family asks for sports gear by size, a donor sees how many kids nearby need that exact size, a hub checks the gear in, and the family taps "It fits!" and the donor gets a thank-you. The look is designed in Figma Make.

**Architecture:**
- A client-only React app.
- All matching and status rules live in pure functions under `src/store/logic.ts`, unit-tested and driven by a "demo script" test that replays the 2-minute showcase demo.
- One React context holds the data, persists it to `localStorage` and seeds it from `src/data/seed.ts`.
- Screens read data only through `usePassItBack()`, so the Figma Make look can be ported onto them screen by screen without touching the logic.

**Tech Stack:** Vite 8, React 19, TypeScript (~7.0 from the Vite template), Tailwind CSS 4 (`@tailwindcss/vite`), React Router 8 (hash routing), `qrcode.react` 4, `lucide-react`, Vitest 5 + Testing Library + jsdom. Hosted on GitHub Pages via GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-07-pass-it-back-design.md` (the design doc). Read it before starting any task. Section numbers below (§5.5 etc.) refer to it.

**People:**

| Part | Who | Where | When |
|---|---|---|---|
| **A**: build | Evan + Sai | Claude Code on Evan's laptop | tonight |
| **B**: design | Jon | Figma Make, by hand | tonight |
| **C**: port | Jon | Claude Code on Jon's laptop | tonight → Tuesday |
| **D**: test, harden, submit | everyone | | tonight |
| **E**: documentation and video | | | Tuesday |
| **F**: showcase | | | Wednesday |

A one-page version for humans is in `docs/TEAM_CHECKLIST.md`.

## Global Constraints

### Environment and stack
- **Node:** 22.12 or newer (Vitest 5 requires `^22.12.0 || ^24 || >=26`). Check with `node --version` before Task A1.
- **Repo:** `https://github.com/Jonathan-Cheruiyot/pass_it_back`, branch `main`.
- **Live URL:** `https://jonathan-cheruiyot.github.io/pass_it_back/`.
- **Vite** `base: '/pass_it_back/'`.
- **TypeScript flags from the Vite template stay on:**
  - `verbatimModuleSyntax`: use `import type` for types.
  - `erasableSyntaxOnly`: no `enum`, no `namespace`, no constructor parameter properties. Use string unions.
  - `noUnusedLocals` / `noUnusedParameters`.
- **No shadcn CLI.** Theme tokens use shadcn names (§5.2). shadcn `components/ui` files arrive with the Make port (Part C).
- **No new runtime dependencies** beyond: `react-router`, `qrcode.react`, `lucide-react`, `clsx`, `tailwind-merge`, plus whatever Make's ported `components/ui` files import (Part C only).

### Names
- **Routes (hash routing), exactly:** `/`, `/need`, `/request/:id`, `/give`, `/donation/:id`, `/activity`, `/hub`, `/about`. Anything else redirects to `/`.
- **Screens** in `src/screens/`, exactly: `HomeScreen`, `NeedGearFlow`, `PickupPassScreen`, `GiveGearFlow`, `DropoffPassScreen`, `ActivityScreen`, `HubDeskScreen`, `AboutScreen`.
- **Shared components** in `src/components/pib/`, exactly: `AppHeader`, `AppFooter`, `SideNav`, `StatTile`, `BigChoiceButton`, `StepHeader`, `SegmentedBar`, `OptionTile`, `SizeChip`, `HubCard`, `StatusChip`, `StatusTimeline`, `CodePass`, `ActivityCard`, `DemandReveal`, `MatchChecklist`. These match `design/figma-make/Guidelines.md`, so Make's files map one-to-one.

### Layout: two layouts, one app (the chosen look: Game Day in the layout of Jon's Grant Helper project)
- **Phone (below 900 px):**
  - `AppHeader` on top (wordmark + "My activity")
  - one column of content
  - `AppFooter` at the bottom ("For hubs" · "About" · "Reset demo")
  - designed at 390 px; must work at 320 px
- **Laptop (900 px and up):**
  - `SideNav` on the left: wordmark; links Home, Ask for gear, Give gear (a count chip of kids waiting), My activity, For hubs, About; a pitch card with a QR code to the live site; "Reset demo"
  - Home is a grid of cards
  - step flows and passes sit in a centered column `max-width: 560px`
  - My activity and Hub desk show their two sections side by side
- **Switching:** `useIsDesktop()` (`matchMedia('(min-width: 900px)')`) picks the layout in React. jsdom's stub returns false, so tests see the phone layout.
- **Shape:**
  - cards, buttons and chips have cut ("chamfered") corners via the classes `chamfer-sm` (8 px), `chamfer-md` (14 px) and `chamfer-lg` (16 px) in `globals.css`
  - `clip-path` clips outlines, so a focused chamfered element shows `box-shadow: inset 0 0 0 3px var(--ring), inset 0 0 0 5px var(--accent)` instead
- **Background:** chalk with faint diagonal hairline stripes (a mowed-field look). This is the only background texture.
- **Progress:** segmented bars (`SegmentedBar`) for steps and for how many kids need a size.

### Copy and visual rules
- **Language (§5.8):**
  - Use: *families, kids, gear, ask, give, pass it back, pick up*.
  - Never in the UI: **needy, poor, charity, low-income, apply, qualify, proof**.
  - The one exception is the cited Aspen statistic on `/about`, quoted as research.
- **No emoji** anywhere in the UI. Icons are `lucide-react`.
- **No color-gradient washes.** The faint stripe pattern above is the only exception.
- **No drop-shadowed cards on a gray page.** Use hairline borders or a change in tone.
- **Inter / Roboto / Arial / system-ui are never the display face.**
- **Every screen file starts with a `/* Why: … */` comment** of 2–4 lines giving the design reason, so the presenter can defend it out loud.

### Accessibility
- WCAG AA text contrast.
- Tap targets at least 44 px.
- Every input has a visible `<label>`.
- Real `<button>` / `<a>` elements only, never click handlers on `div`.
- Visible focus rings.
- Status always shown as **icon + text**, never color alone.
- Status changes announced with `aria-live="polite"`.
- `prefers-reduced-motion` disables count-up and confetti.

### Privacy
- Kids appear by nickname only; avatars show initials only.
- No last names, no photos of kids, no home addresses.

### State and persistence
- `localStorage` key `pass-it-back:v1`.
- Every storage access is inside `try/catch`.
- Missing, corrupt or unusable storage falls back to the seed.

### How every task ends
1. **Work log:** add an entry to `docs/WORKLOG.md` in the format at the top of that file: time, who, what, decisions + why, AI involvement, evidence paths.
2. **Commit and push.** Tests must pass before every push, because CI runs them and blocks the deploy on a failure. Use `git pull --rebase` before `git push`.

## Review Focus

These are the failure modes most likely to bite a real user (or a voter at the showcase). Each one has a test in the task that owns the code.

1. **Reloading, or opening a pass link directly** (`#/request/<id>`, `#/donation/<id>`).
   - State survives a reload.
   - An unknown or stale id shows "We couldn't find that pass" with a link home, never a blank screen.
   - Tests: Task A7 (unknown request id), Task A8 (unknown donation id).
2. **Storage unavailable or corrupted** (private browsing, junk JSON, an old shape).
   - The app starts from the seed and never crashes.
   - Tests: Task A5.
3. **Double taps and repeat runs.**
   - Double-tapping a submit button creates one record.
   - Back after submitting doesn't resubmit (passes open with `replace`).
   - "Reset demo" restores exactly 23 kids waiting and 41 items ready.
   - Tests: Task A6 (reset), Task A7 (double tap).
4. **Nickname edge cases.**
   - Blank or space-only can't continue.
   - Surrounding and doubled spaces are cleaned up.
   - Capped at 20 characters.
   - Tests: Task A3 (`normalizeNickname`), Task A7 (Next disabled).
5. **Hub desk codes typed by a person.**
   - Lowercase and spaces work.
   - A code from another hub, or an unknown code, shows "No drop-off with that code at this hub."
   - Checking in twice says it's already checked in.
   - Tests: Task A3 (`checkInDonation`), Task A9 (UI).

---

## File Structure

```
index.html                          title, viewport, description                        (A1)
vite.config.ts                      base, react + tailwind plugins, @ alias, vitest     (A1)
tsconfig.app.json                   + paths { "@/*": ["./src/*"] }                       (A1)
.github/workflows/deploy.yml        test → build → GitHub Pages                         (A1)
src/main.tsx                        mounts <App/>                                       (A1)
src/App.tsx                         StoreProvider + HashRouter + layout + routes        (A1, A6)
src/styles/globals.css              tailwind import + Game Day tokens, chamfers, stripes (A1, A6, C1)
src/lib/utils.ts                    cn()                                                (A1)
src/lib/codes.ts                    pickup/drop-off codes and ids                       (A2)
src/lib/labels.ts                   status labels + icons + tones                       (A6)
src/lib/site.ts                     LIVE_URL                                            (A6)
src/lib/useIsDesktop.ts             phone vs laptop layout switch (900 px)              (A6)
src/data/types.ts                   the shared contract (spec §5.4)                     (A2)
src/data/catalog.ts                 sports, items, sizes                                (A2)
src/data/hubs.ts                    the four fictional hubs                             (A2)
src/data/seed.ts                    demo data with the pinned numbers (§5.6)            (A2)
src/store/logic.ts                  pure matching/status rules (§5.5)                   (A3)
src/store/storage.ts                load/save with fallbacks                            (A5)
src/store/StoreProvider.tsx         context + usePassItBack()                           (A5)
src/components/pib/*.tsx           the 16 shared components                            (A6–A9)
src/screens/*.tsx                   the 8 screens                                       (A6–A10)
src/test/setup.ts                   cleanup, localStorage reset, matchMedia stub        (A1)
src/test/demoState.ts               seed + Maya (+ pledge) fixtures                     (A4)
src/test/renderAt.tsx, DataProbe.tsx  route-level test harness                          (A6)
src/**/*.test.ts(x)                 tests next to what they test
design/figma-make/                  Guidelines.md, prompts.md, style-directions.md      (already written)
design/screens/                     Make screenshots                                    (B4)
docs/WORKLOG.md                     running work log                                    (every task)
docs/process/{sketches,make-first-draft,plain-build,final}/   before/after evidence
docs/feedback.md                    think-aloud test notes                              (D1)
docs/documentation-format.md        Project 2 format outline                            (already written)
```

---

# Part A: Build track (Evan + Sai, Claude Code on Evan's laptop)

Start with: `/model sonnet`, then "Execute Part A of `docs/superpowers/plans/2026-12-07-pass-it-back.md`, task by task." Commands below are bash; on Windows, Claude Code's Bash tool runs Git Bash.

### Task A1: Scaffold, tests, and the live link

**Files:**
- Create (from the Vite `react-ts` template): `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `src/main.tsx`, `src/App.tsx`, `public/favicon.svg`, `.gitignore`
- Create: `src/styles/globals.css`, `src/lib/utils.ts`, `src/test/setup.ts`, `.github/workflows/deploy.yml`
- Test: `src/App.test.tsx`
- Delete template leftovers: `src/App.css`, `src/index.css`, `src/assets/`, `public/icons.svg`
- **Keep** the existing `README.md` and `docs/`.

**Interfaces:**
- Produces:
  - `npm test` (= `vitest run`), `npm run build`, `npm run dev`
  - the `@/` import alias to `src/`
  - `cn(...classes: ClassValue[]): string` in `src/lib/utils.ts`
  - CSS tokens (below)

- [ ] **Step 1: Check Node and scaffold beside the repo files.**

```bash
node --version   # must be v22.12+ (or 24+)
npm create vite@latest pib-scaffold -- --template react-ts --no-interactive --no-immediate
rm pib-scaffold/README.md
cp -r pib-scaffold/. .
rm -rf pib-scaffold src/App.css src/index.css src/assets public/icons.svg
npm install
npm install react-router qrcode.react lucide-react clsx tailwind-merge
npm install -D tailwindcss @tailwindcss/vite vitest jsdom @testing-library/react @testing-library/dom
```

Expected: `package.json` lists those dependencies. `README.md` is still ours ("# Pass It Back").

- [ ] **Step 2: Configure Vite, TypeScript and the test environment.**

`vite.config.ts`:

```ts
/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/pass_it_back/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] },
})
```

**tsconfig:**
- In `tsconfig.app.json` `compilerOptions`, add `"paths": { "@/*": ["./src/*"] }`.
- Do **not** add `baseUrl`; paths resolve relative to the tsconfig.

**package.json:**
- Set `"name": "pass-it-back"` (the scaffold calls it `pib-scaffold`).
- Add the script `"test": "vitest run"`.

**`src/test/setup.ts`:**
- `afterEach` calls `cleanup()` from Testing Library and `localStorage.clear()`.
- If `window.matchMedia` is missing (jsdom), stub it to return `{ matches: false, … }` with no-op listener methods.

**`index.html`:**
- `<title>Pass It Back</title>`
- `<meta name="viewport" content="width=device-width, initial-scale=1">`
- `<meta name="description" content="Outgrown sports gear, passed back to kids who need it.">`

- [ ] **Step 3: Add the theme tokens and `cn()`.**

**`src/styles/globals.css`:**
- Starts with `@import "tailwindcss";`.
- Defines these CSS variables on `:root`, with neutral values that pass AA contrast:
  - `--background`, `--foreground`
  - `--primary`, `--primary-foreground`
  - `--muted`, `--muted-foreground`
  - `--accent`, `--accent-foreground`
  - `--border`, `--ring`
  - `--success`, `--success-bg`
  - `--warning`, `--warning-bg`
  - `--radius`
- Maps each one in `@theme inline` as `--color-<name>: var(--<name>)` (and `--radius-lg: var(--radius)`), so classes like `bg-primary text-primary-foreground` work.
- `body` uses `background: var(--background); color: var(--foreground);`.

These names are the shadcn names, so Part C can drop Make's values in.

`src/main.tsx` imports `./styles/globals.css`.

`src/lib/utils.ts` exports `cn` using `clsx` + `tailwind-merge`.

- [ ] **Step 4: Write the smoke test.**

```tsx
// src/App.test.tsx
import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders the app name', () => {
  render(<App />)
  expect(screen.getByRole('heading', { level: 1, name: 'Pass It Back' })).toBeTruthy()
})
```

- [ ] **Step 5: Run it and watch it fail.**

Run: `npm test`
Expected: FAIL. Vitest reports "1 failed", either because the template `App.tsx` still imports the files deleted in Step 1 or because it has no "Pass It Back" heading. (In a dry run on Dec 7 with Vite 8.4.1, TypeScript 7.0.2 and Vitest 5.1.2, this step failed, then Steps 6–7 passed and the build was clean.)

- [ ] **Step 6: Make `src/App.tsx` render an `<h1>Pass It Back</h1>` placeholder (Task A6 replaces it).**

- [ ] **Step 7: Verify.**

Run: `npm test` → 1 passed. Run: `npm run build` → `dist/` is created with no type errors. Run: `npm run dev` and open `http://localhost:5173/pass_it_back/` → the heading shows.

- [ ] **Step 8: Add the deploy workflow `.github/workflows/deploy.yml`.**

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: false
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

- [ ] **Step 9: Commit, push, and confirm the live link.**

```bash
git add -A
git commit -m "feat: scaffold app, tests, and GitHub Pages deploy"
git pull --rebase && git push
```

Expected:
- The repo's **Actions** tab shows the workflow green.
- `https://jonathan-cheruiyot.github.io/pass_it_back/` shows "Pass It Back" within about 2 minutes.

If the deploy job says Pages isn't enabled, Jon still has to finish the Kickoff step: **Settings → Pages → Source: GitHub Actions**.

- [ ] **Step 10: Add a WORKLOG entry** (include the live link). Commit and push.

---

### Task A2: The data: types, catalog, hubs, codes and seed

**Files:**
- Create: `src/data/types.ts`, `src/data/catalog.ts`, `src/data/hubs.ts`, `src/data/seed.ts`, `src/lib/codes.ts`
- Test: `src/lib/codes.test.ts`, `src/data/seed.test.ts`

**Interfaces:**
- Produces:
  - all exports in `types.ts` (exact block below)
  - from `catalog.ts`: `SPORTS: Sport[]`, `SHOE_SIZES: string[]`, `ITEMS: ItemType[]`, `itemById(id: string): ItemType` (throws on an unknown id), `itemsForSport(sport: SportId): ItemType[]`
  - from `hubs.ts`: `HUBS: Hub[]`, `hubById(id: string): Hub` (throws on an unknown id)
  - from `codes.ts`: `CODE_ALPHABET`, `makeCode(taken: ReadonlySet<string>, random?: () => number): string`, `normalizeCode(raw: string): string`, `makeId(prefix: 'req' | 'don'): string`
  - from `seed.ts`: `SEED: AppData`, `SEED_BEFORE: number` (every seed `createdAt` is below it)

- [ ] **Step 1: Write `src/data/types.ts` exactly.** It's the shared contract with Figma Make.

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
export interface AppData { requests: GearRequest[]; donations: Donation[] }
export interface GearQuery { sport: SportId; itemId: string; size: string }
```

- [ ] **Step 2: Write the catalog and hubs.** These are the spec's values.

**Sports:** Soccer, Basketball, Baseball, Football (ids as in `SportId`).

**Shoe sizes:** `SHOE_SIZES = ['10C','11C','12C','13C','1Y','2Y','3Y','4Y','5Y','6Y','7','8','9','10','11','12']`.

**Items** (`id`: Name, sizes):
- Soccer
  - `soccer-cleats`: Cleats, SHOE_SIZES
  - `soccer-shin-guards`: Shin guards, `XS S M L`
  - `soccer-ball`: Ball, `Size 3`, `Size 4`, `Size 5`
- Basketball
  - `basketball-shoes`: Shoes, SHOE_SIZES
  - `basketball-ball`: Ball, `Size 5`, `Size 6`, `Size 7`
- Baseball
  - `baseball-glove`: Glove, `9"`, `10"`, `11"`, `12"`
  - `baseball-bat`: Bat, `26"`, `28"`, `30"`, `32"`
  - `baseball-cleats`: Cleats, SHOE_SIZES
- Football
  - `football-cleats`: Cleats, SHOE_SIZES
  - `football-gloves`: Gloves, `YS`, `YM`, `YL`

**Hubs** (`id`, name, kind, address, distanceMi, hours):

| id | Name | Kind | Address | Distance | Hours |
|---|---|---|---|---|---|
| `eastside` | Eastside Rec Center | Rec center | 410 Elm St | 0.8 | Mon–Fri 3–8 pm, Sat 9 am–1 pm |
| `lincoln` | Lincoln Elementary | School | 22 Lincoln Ave | 1.4 | Mon–Fri 7:30 am–4 pm |
| `riverside` | Riverside Youth Soccer Club | Club | 9 River Rd | 2.1 | Tue/Thu 5–8 pm, Sat 8 am–12 pm |
| `northgate` | Northgate Library | Library | 180 North Gate Blvd | 2.9 | Mon–Sat 10 am–6 pm |

- [ ] **Step 3: Write the failing code tests** (`src/lib/codes.test.ts`).

```ts
test('codes are 4 characters from the look-alike-free alphabet', () => {
  for (let i = 0; i < 200; i++) expect(makeCode(new Set())).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{4}$/)
})
test('makeCode retries until the code is free', () => {
  const seq = [0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5]; let i = 0
  expect(makeCode(new Set(['AAAA']), () => seq[i++])).toBe('SSSS')
})
test('normalizeCode forgives case, spaces and dashes', () => {
  expect(normalizeCode(' k7q-4 ')).toBe('K7Q4')
})
test('makeId is prefixed and unique', () => {
  const a = makeId('req'), b = makeId('req')
  expect(a.startsWith('req-')).toBe(true); expect(a).not.toBe(b)
})
```

- [ ] **Step 4: Run them and watch them fail.**

Run: `npm test -- src/lib/codes.test.ts`
Expected: FAIL, because `makeCode` isn't defined.

- [ ] **Step 5: Implement `src/lib/codes.ts`.**
- `CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'` (31 characters; no 0/O, 1/I/L).
- `makeCode` picks each of the 4 characters as `CODE_ALPHABET[Math.floor(random() * 31)]` and retries while the code is in `taken`.
- `normalizeCode` uppercases and removes whitespace and `-`.
- `makeId` returns `` `${prefix}-${crypto.randomUUID().slice(0, 8)}` ``.

- [ ] **Step 6: Run the tests and see them pass.**

Run: `npm test -- src/lib/codes.test.ts` → 4 passed.

- [ ] **Step 7: Write the failing seed tests** (`src/data/seed.test.ts`). These pin the demo numbers from §5.6.

```ts
const waiting = SEED.requests.filter(r => r.status === 'waiting')
const received = SEED.donations.filter(d => d.status === 'received')
const pledged = SEED.donations.filter(d => d.status === 'pledged')
const is4YCleats = (x: { itemId: string; size: string }) => x.itemId === 'soccer-cleats' && x.size === '4Y'

test('23 kids are waiting, exactly 3 for 4Y soccer cleats, none of them at Eastside', () => {
  expect(SEED.requests).toHaveLength(23); expect(waiting).toHaveLength(23)
  const c = waiting.filter(is4YCleats)
  expect(c).toHaveLength(3); expect(c.every(r => r.hubId !== 'eastside')).toBe(true)
})
test('41 items are ready, none of them 4Y soccer cleats, and none linked', () => {
  expect(received).toHaveLength(41)
  expect(received.some(is4YCleats)).toBe(false); expect(received.every(d => !d.requestId)).toBe(true)
})
test('2 unlinked drop-offs are expected at Eastside, neither 4Y soccer cleats', () => {
  expect(pledged).toHaveLength(2)
  expect(pledged.every(d => d.hubId === 'eastside' && !d.requestId && !is4YCleats(d))).toBe(true)
  expect(SEED.donations).toHaveLength(43)
})
test('every record is valid and not "mine"', () => {
  for (const x of [...SEED.requests, ...SEED.donations]) {
    const item = itemById(x.itemId)
    expect(x.mine).toBe(false); expect(hubById(x.hubId)).toBeTruthy()
    expect(item.sport).toBe(x.sport); expect(item.sizes).toContain(x.size)
    expect(x.createdAt).toBeLessThan(SEED_BEFORE)
  }
})
test('codes are unique and well-formed; no seeded "Maya"', () => {
  const codes = [...SEED.requests, ...SEED.donations].map(x => x.code)
  expect(new Set(codes).size).toBe(66)
  codes.forEach(c => expect(c).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{4}$/))
  expect(SEED.requests.some(r => r.nickname.toLowerCase() === 'maya')).toBe(false)
})
test('no waiting kid already has matching gear sitting at their hub', () => {
  for (const r of waiting) expect(received.some(d => d.itemId === r.itemId && d.size === r.size && d.hubId === r.hubId)).toBe(false)
})
```

- [ ] **Step 8: Run them and watch them fail.**

Run: `npm test -- src/data/seed.test.ts`
Expected: FAIL, because `SEED` isn't defined.

- [ ] **Step 9: Write `src/data/seed.ts` to satisfy every test.**
- Use hand-written arrays with **fixed** codes and `createdAt` values below `SEED_BEFORE = Date.UTC(2026, 11, 7)`, so ordering ("oldest first") is deterministic.
- The 23 nicknames: Leo, Ava, Jayden, Sofia, Kai, Amara, Diego, Zoe, Mateo, Nia, Eli, Priya, Omar, Lily, Andre, Hana, Noah, Ivy, Malik, Rosa, Theo, Jada, Sam.
- Spread items across all four sports and all four hubs.

- [ ] **Step 10: Run all tests.**

Run: `npm test` → all pass.

- [ ] **Step 11: WORKLOG entry. Commit `feat: shared data contract, catalog, hubs, codes, seed` and push.**

---

### Task A3: Matching and status rules (§5.5)

**Files:**
- Create: `src/store/logic.ts`
- Test: `src/store/logic.test.ts`

**Interfaces:**
- Consumes: Task A2's types, `HUBS`, `itemById`, `normalizeCode`.
- Produces (all pure; they return new objects and never mutate their input):

```ts
export const THANK_YOUS = ['It fits! Thank you!', "Ready for Saturday's game!", "Can't stop wearing them"] as const
export interface NewRequestInput extends GearQuery { nickname: string; hubId: string }
export interface NewDonationInput extends GearQuery { condition: Condition; hubId: string }
export interface Stamp { id: string; code: string; now: number }
export type CheckInResult =
  | { kind: 'checked-in'; donation: Donation; matched?: GearRequest }
  | { kind: 'already-checked-in'; donation: Donation }
  | { kind: 'not-found' }
export function normalizeNickname(raw: string): string | null
export function kidsWaitingCount(d: AppData): number          // status waiting + matched
export function itemsReadyCount(d: AppData): number           // received with no requestId
export function demandFor(d: AppData, q: GearQuery): GearRequest[]   // waiting, all hubs, oldest first
export function hubsForDonation(d: AppData, hubs: Hub[], q: GearQuery): { hub: Hub; waitingHere: number }[]
export function needsAttention(d: AppData): boolean          // a "mine" request is ready
export function createRequest(d: AppData, input: NewRequestInput, stamp: Stamp): { data: AppData; request: GearRequest }
export function createDonation(d: AppData, input: NewDonationInput, stamp: Stamp): { data: AppData; donation: Donation }
export function checkInDonation(d: AppData, hubId: string, rawCode: string): { data: AppData; result: CheckInResult }
export function confirmFit(d: AppData, requestId: string, thankYou: string): AppData
```

- [ ] **Step 1: Write the failing tests.** Build small `AppData` fixtures inline (one hub, a few records) rather than using the seed. Each test uses the name and assertions below.
- `normalizeNickname`:
  - `' Maya '` → `'Maya'`
  - `'Mary   Jo'` → `'Mary Jo'`
  - `'   '` → `null`
  - a 30-character name → its first 20 characters
- `createRequest`:
  - Called with an unlinked `received` donation of the same item and size at the same hub, it links the **oldest** such donation and returns status `'ready'`. Both sides are linked (`request.donationId`, `donation.requestId`), and the donation stays `'received'`.
  - With none available, it returns `'waiting'`, `mine: true`, and a normalized nickname.
  - With a blank nickname, it throws.
- `demandFor`: counts only `'waiting'` requests (not matched / ready / fits) at **all** hubs, oldest first.
- `hubsForDonation`: sorts by `waitingHere` descending, then `distanceMi` ascending. Every hub is listed, including ones with 0 waiting.
- `createDonation`:
  - With a waiting request at that hub, it links the oldest one: the request becomes `'matched'`, the donation is `'pledged'` with `requestId` set, and `mine: true`.
  - With none, the donation is `'pledged'` with no `requestId`.
- `checkInDonation`:
  - A linked pledge → donation `'received'`, request `'ready'`, result `kind 'checked-in'` with `matched`.
  - An unlinked pledge with a waiting request at the hub → links the oldest one, which becomes `'ready'`.
  - Neither → `'received'` with no link, and `itemsReadyCount` goes up by 1.
  - The code `' dr4y '` finds `DR4Y`.
  - An unknown code → `kind 'not-found'`, and the data is unchanged.
  - A code belonging to another hub → `'not-found'`.
  - The same code twice → second result `'already-checked-in'`, and the data is unchanged.
- `confirmFit`:
  - On a `'ready'` request → request `'fits'`, its donation `'picked-up'` with `thankYou` set.
  - On a `'waiting'` request → returns the data unchanged.
- `kidsWaitingCount` counts `waiting` + `matched`. `itemsReadyCount` counts `received` with no `requestId`.
- `needsAttention`: false with no "mine" ready request; true once a "mine" request is `'ready'`.

- [ ] **Step 2: Run them and watch them fail.**

Run: `npm test -- src/store/logic.test.ts`
Expected: FAIL, because the functions aren't defined.

- [ ] **Step 3: Implement `src/store/logic.ts`.**
- Match on `itemId` + `size` (+ `hubId` where the rule says "at that hub").
- "Oldest" means the smallest `createdAt`.
- `createRequest` and `createDonation` copy `sport` from the input.
- Codes are compared after `normalizeCode`.

- [ ] **Step 4: Run them and see them pass.**

Run: `npm test` → all pass.

- [ ] **Step 5: WORKLOG entry. Commit `feat: matching and status rules` and push.**

---

### Task A4: The demo-script test, a safety net for the showcase

**Files:**
- Create: `src/test/demoState.ts`
- Test: `src/store/demoScript.test.ts`

**Interfaces:**
- Consumes: `SEED`, `HUBS`, and all of Task A3.
- Produces, in `src/test/demoState.ts`:
  - `T0 = Date.UTC(2026, 11, 7, 23)`
  - `MAYA = { id: 'req-maya', code: 'PK4Y' }`
  - `DEMO_DROP = { id: 'don-demo', code: 'DR4Y' }`
  - `CLEATS_4Y: GearQuery = { sport: 'soccer', itemId: 'soccer-cleats', size: '4Y' }`
  - `seedWithMaya(): AppData` (Maya asked at Eastside)
  - `seedWithMayaAndPledge(): AppData` (plus the donor's pledge at Eastside, condition `'good'`)

- [ ] **Step 1: Write `src/test/demoState.ts`** with the constants above. `seedWithMaya()` and `seedWithMayaAndPledge()` start from `structuredClone(SEED)` and apply the same `createRequest` / `createDonation` calls the test below makes.

- [ ] **Step 2: Write the test.** It replays §5.7 against the store and imports its constants from `src/test/demoState.ts`.

```ts
test('the 2-minute showcase demo adds up', () => {
  let d = structuredClone(SEED)
  expect(kidsWaitingCount(d)).toBe(23); expect(itemsReadyCount(d)).toBe(41)

  const asked = createRequest(d, { ...CLEATS_4Y, nickname: '  Maya ', hubId: 'eastside' }, { ...MAYA, now: T0 })
  d = asked.data
  expect(asked.request.status).toBe('waiting'); expect(asked.request.nickname).toBe('Maya')
  expect(kidsWaitingCount(d)).toBe(24)

  expect(demandFor(d, CLEATS_4Y)).toHaveLength(4)                    // "4 kids near you need size 4Y cleats"
  const [first] = hubsForDonation(d, HUBS, CLEATS_4Y)
  expect(first.hub.id).toBe('eastside'); expect(first.waitingHere).toBe(1)

  const gave = createDonation(d, { ...CLEATS_4Y, condition: 'good', hubId: 'eastside' }, { ...DEMO_DROP, now: T0 + 1 })
  d = gave.data
  expect(gave.donation.requestId).toBe('req-maya')
  expect(d.requests.find(r => r.id === 'req-maya')!.status).toBe('matched')
  expect(kidsWaitingCount(d)).toBe(24); expect(demandFor(d, CLEATS_4Y)).toHaveLength(3)

  const checked = checkInDonation(d, 'eastside', 'dr4y')
  d = checked.data
  expect(checked.result.kind).toBe('checked-in')
  expect(checked.result.kind === 'checked-in' && checked.result.matched?.id).toBe('req-maya')
  expect(d.requests.find(r => r.id === 'req-maya')!.status).toBe('ready')
  expect(kidsWaitingCount(d)).toBe(23); expect(itemsReadyCount(d)).toBe(41)

  d = confirmFit(d, 'req-maya', "Ready for Saturday's game!")
  expect(d.requests.find(r => r.id === 'req-maya')!.status).toBe('fits')
  const don = d.donations.find(x => x.id === 'don-demo')!
  expect(don.status).toBe('picked-up'); expect(don.thankYou).toBe("Ready for Saturday's game!")
})
```

- [ ] **Step 3: Run it.**

Run: `npm test -- src/store/demoScript.test.ts`
Expected: PASS straight away. This test pins work Tasks A2 and A3 already did. If it fails, fix the seed or the logic, never the test's numbers, because they come from the spec.

- [ ] **Step 4: WORKLOG entry. Commit `test: demo script safety net` and push.**

---

### Task A5: Persistence and the store hook

**Files:**
- Create: `src/store/storage.ts`, `src/store/StoreProvider.tsx`
- Test: `src/store/storage.test.ts`, `src/store/StoreProvider.test.tsx`

**Interfaces:**
- Consumes: `SEED`, and all of Task A3.
- Produces:

```ts
// storage.ts
export const STORAGE_KEY = 'pass-it-back:v1'
export function loadData(storage?: Pick<Storage, 'getItem'> | null): AppData   // falls back to structuredClone(SEED)
export function saveData(data: AppData, storage?: Pick<Storage, 'setItem'> | null): void  // never throws
// StoreProvider.tsx
export function StoreProvider(props: { children: ReactNode; initialData?: AppData }): JSX.Element
export function usePassItBack(): {
  data: AppData; kidsWaiting: number; itemsReady: number; attention: boolean
  askForGear(input: NewRequestInput): GearRequest
  giveGear(input: NewDonationInput): Donation
  checkIn(hubId: string, code: string): CheckInResult
  confirmFit(requestId: string, thankYou: string): void
  resetDemo(): void
}
```

- [ ] **Step 1: Write the failing storage tests.**
- missing key → equals `SEED`
- `'{not json'` → `SEED`
- `'{"requests":"x"}'` → `SEED`
- `getItem` throws → `SEED`, without throwing
- `saveData` then `loadData` round-trips
- `setItem` throws → `saveData` doesn't throw
- `loadData` returns a **copy**: mutating it doesn't change `SEED`

Use a small fake `{ getItem, setItem }` object.

Then the provider test (`StoreProvider.test.tsx`, which is what makes a reload keep the demo state):
- Render `<StoreProvider>` around a tiny test component with a button that calls `askForGear({ ...CLEATS_4Y, nickname: 'Maya', hubId: 'eastside' })`.
- Click it. `loadData()`, reading the real jsdom `localStorage`, now has 24 requests, including one with nickname `'Maya'`.
- Render a second `<StoreProvider>` with no `initialData`, and a consumer showing `kidsWaiting`. It shows 24.

- [ ] **Step 2: Run them and watch them fail.**

Run: `npm test -- src/store` → FAIL (`loadData` and `StoreProvider` aren't defined).

- [ ] **Step 3: Implement `storage.ts`.**
- When no `storage` is passed, use `window.localStorage`, reached inside a try/catch.
- Validate that `requests` and `donations` are arrays whose items have a string `id` and `status`. Anything else falls back to the seed.

- [ ] **Step 4: Implement `StoreProvider.tsx`.**
- State starts from `initialData ?? loadData()`.
- Save on every change.
- Keep the latest data in a `useRef`, so two quick calls never read stale state.
- The actions call the Task A3 functions with `makeId`, `makeCode` (passing every existing code as `taken`) and `Date.now()`, and return the created record.
- `resetDemo` sets `structuredClone(SEED)`.

- [ ] **Step 5: Run all tests.**

Run: `npm test` → all pass.

- [ ] **Step 6: WORKLOG entry. Commit `feat: persistence and store hook` and push.**

---

### Task A6: App shell (phone + laptop layouts), routes and the Home dashboard

The team picked the look: **Game Day, in the layout of Jon's Grant Helper project**. **Match the mockups in `design/mockups/`**: `chosen-1-home-laptop`, `chosen-2-home-phone` and `chosen-3-reveal-phone`. Open the `.html` files for exact colors, sizes and spacing; the PNGs are in `png/`. The rules are in `design/figma-make/Guidelines.md` → "Visual direction". This task sets the **real** colors, fonts and shapes now, so the app looks right even before the Figma Make port.

**Files:**
- Create:
  - `src/lib/labels.ts`, `src/lib/site.ts`, `src/lib/useIsDesktop.ts`
  - `src/components/pib/AppHeader.tsx`, `AppFooter.tsx`, `SideNav.tsx`, `StatTile.tsx`, `BigChoiceButton.tsx`, `StatusChip.tsx`, `SegmentedBar.tsx`
  - `src/screens/HomeScreen.tsx`
  - `src/test/renderAt.tsx`, `src/test/DataProbe.tsx`
- Modify: `src/App.tsx`, `src/styles/globals.css`, `index.html` (fonts), `src/store/logic.ts` (add `mostNeeded`)
- Test: `src/screens/HomeScreen.test.tsx`, `src/test/copy.test.tsx`, `src/store/logic.test.ts` (add `mostNeeded` cases); update `src/App.test.tsx`

**Interfaces:**
- Consumes: `usePassItBack`, `StoreProvider`, `SEED`, `HUBS`, `itemById`, `seedWithMaya()`.
- Produces:
  - `export function AppRoutes(): JSX.Element`: all routes inside the layout. Unknown paths go to `<Navigate to="/" replace />`.
  - `export default function App()`: `StoreProvider` > `HashRouter` > `AppRoutes`.
  - `useIsDesktop(): boolean`, using `matchMedia('(min-width: 900px)')` through `useSyncExternalStore`.
    - When true, the layout is `SideNav` beside `<main>`.
    - When false, it's `AppHeader`, then `<main>`, then `AppFooter`.
  - `LIVE_URL = 'https://jonathan-cheruiyot.github.io/pass_it_back/'` in `site.ts`.
  - `mostNeeded(d: AppData, limit: number): { itemId: string; size: string; count: number }[]` in `logic.ts`.
    - Groups `waiting` requests by `itemId` + `size`.
    - Most kids first; ties go to the group with the oldest request.
  - `SegmentedBar({ total, filled, label }: { total: number; filled: number; label?: string })`.
    - Draws `total` equal segments, the first `filled` in `--primary` and the rest a faint tint.
    - With `label` it's `role="img"` + `aria-label`; without, `aria-hidden`.
  - From `labels.ts`:

```ts
export type Tone = 'waiting' | 'progress' | 'done'
export interface StatusInfo { label: string; icon: LucideIcon; tone: Tone }
export function requestStatusInfo(s: RequestStatus): StatusInfo
export function donationStatusInfo(s: DonationStatus): StatusInfo
```

**Label table** (exact copy):

| Status | Label | Icon | Tone |
|---|---|---|---|
| request `waiting` | Waiting for a match | `Clock` | waiting |
| request `matched` | Matched: on its way | `Handshake` | progress |
| request `ready` | Ready for pickup | `PackageCheck` | done |
| request `fits` | Picked up: it fits! | `PartyPopper` | done |
| donation `pledged` | Waiting for drop-off | `Clock` | waiting |
| donation `received` | At the hub | `Warehouse` | progress |
| donation `picked-up` | Passed back! | `HeartHandshake` | done |

**Components:**
- `StatusChip({ label, icon, tone }: StatusInfo)`: the icon (`aria-hidden`) plus the label text.
- `StatTile({ value, label }: { value: number; label: string })`.
- `BigChoiceButton({ to, label, helper, icon, variant })`: a `<Link>` with the class `chamfer-sm`. `variant` is `'primary'` (Pitch Green) or `'accent'` (Volt).
- **Test harness:**
  - `renderAt(path: string, data?: AppData)` renders `StoreProvider initialData` > `MemoryRouter initialEntries=[path]` > `AppRoutes` + `DataProbe`.
  - `DataProbe` renders `<output data-testid="probe">` containing `JSON.stringify({ requests, donations, kidsWaiting, itemsReady })` (the first two are lengths).

**Theme** (exact values, from `design/figma-make/style-directions.md` A, contrast-checked):

**`index.html`:** the Google Fonts `<link>` for Barlow Condensed 600/700/800 + Inter 400/500/600/700.

**`globals.css` tokens on `:root`:**

| Token | Value |
|---|---|
| `--background` | `#F3F3EC` |
| `--foreground` | `#111827` |
| `--card` | `#FFFFFF` |
| `--primary` | `#0B5D3B` |
| `--primary-foreground` | `#FFFFFF` |
| `--primary-deep` | `#063D27` |
| `--accent` | `#D4F53C` |
| `--accent-foreground` | `#111827` |
| `--muted` | `#EDEDE4` |
| `--muted-foreground` | `#4B5563` |
| `--border` | `#DCDCD2` |
| `--ring` | `#111827` |
| `--tint-volt` | `#EDF5C8` |
| `--tint-turf` | `#DDEEE3` |
| `--success` | `#166534` |
| `--success-bg` | `#DCFCE7` |
| `--warning` | `#92400E` |
| `--warning-bg` | `#FEF3C7` |
| `--radius` | `0.75rem` |
| `--font-display` | `'Barlow Condensed', sans-serif` |
| `--font-body` | `'Inter', sans-serif` |

**Mapping:** each token in `@theme inline` (`--color-<name>`, `--font-display`, `--font-sans: var(--font-body)`).

**`body`:**
- `background-color: var(--background)`
- `background-image: repeating-linear-gradient(-58deg, rgba(11,93,59,0.07) 0 1px, transparent 1px 22px)`
- `font-family: var(--font-body)`

**Chamfer utilities:**
- `.chamfer-sm`, `.chamfer-md` and `.chamfer-lg` set `clip-path: polygon(C 0, calc(100% - C) 0, 100% C, 100% calc(100% - C), calc(100% - C) 100%, C 100%, 0 calc(100% - C), 0 C)`, where C is 8px, 14px or 16px.
- `.chamfer-*:focus-visible` gets `outline: none; box-shadow: inset 0 0 0 3px var(--ring), inset 0 0 0 5px var(--accent)`.
- Every other focusable element gets `outline: 3px solid var(--ring); outline-offset: 2px`.

**Rule:** Volt (`--accent`) is a fill, or text on Pitch Green only. Never Volt text on a light background.

**Home (`HomeScreen`), top to bottom.** The phone stacks these cards. The laptop lays them out as a grid (flex-wrap):
- **First row:** the greeting card (`flex: 2 1 520px`) and the scoreboard (`1 1 300px`).
- **Second row:** most needed (`5 1 320px`), hubs (`4 1 280px`) and how it works (`3 1 240px`).

The cards:
1. **Greeting** (`--card`, `chamfer-lg`, with a faint concentric-circle decoration in one corner):
   - **Heading:** `<h1>` "{Good morning | Good afternoon | Good evening}. **{kidsWaiting} kids** near you need gear." The count sits on a Volt highlight. It's morning before 12:00 and afternoon before 18:00.
   - **Line:** "Outgrown gear, matched by size and picked up at a hub nearby. No forms, no paperwork."
   - **Buttons:** `BigChoiceButton`s "I need gear" (primary, `/need`) and "I have gear to give" (accent, `/give`).
2. **"Right now"** (`<section aria-labelledby>`, `--primary` background, `chamfer-lg`):
   - `StatTile`s {kidsWaiting} "Kids waiting" and {itemsReady} "Items ready", in big display numerals in Volt.
   - "Sample data · resets anytime"
   - "4 hubs, all within 3 miles"
3. **"Most needed right now"** (`--tint-volt`):
   - one row per `mostNeeded(data, 3)` result: the item name, a size chip, "{n} kid(s)", and `SegmentedBar total={5} filled={Math.min(n, 5)}`
   - the link "Give one →" to `/give`
4. **"Hubs near you"** (`--tint-turf`): `HUBS` by distance, each with its name, "{kind} · {hours}" and "{distance} mi". The nearest gets a "Closest" chip.
5. **"How it works"** (`--card`): 01 Ask "Pick a sport and a size." · 02 Give "See who needs your size." · 03 Pick up "Show your code at the hub."

**Phone frame:**
- `AppHeader`: wordmark link "Pass It Back", plus "My activity" (a dot and visually hidden "(updates)" when `attention` is true).
- `AppFooter`: "For hubs" (`/hub`), "About" (`/about`), and a `<button>` "Reset demo". There's no confirm dialog; afterwards a polite live region says "Demo reset".

**Laptop frame:** `SideNav` is `<nav aria-label="Main">`, containing:
- the wordmark
- `NavLink`s Home, Ask for gear, Give gear, My activity, For hubs, About
  - the active one has `aria-current="page"` and a Pitch Green `chamfer-sm` pill
  - "Give gear" has a Volt chip showing {kidsWaiting}, with `aria-label` "{n} kids waiting"
  - "My activity" has the attention dot
- a Pitch Green card with "Every season, good cleats sit in closets while kids sit out.", `QRCodeSVG` of `LIVE_URL` (with `title` "QR code to the live site") and "Scan to try it on your phone"
- the "Reset demo" button

- [ ] **Step 1: Write the failing tests.**
- **`logic.test.ts`:**
  - `mostNeeded(SEED, 3)[0]` equals `{ itemId: 'soccer-cleats', size: '4Y', count: 3 }`.
  - `mostNeeded(seedWithMaya(), 1)[0].count` is 4.
  - Matched, ready and fits requests aren't counted.
- **`HomeScreen.test.tsx`:**
  - **Home:** `renderAt('/')`:
    - the `h1` contains "23 kids" and "near you need gear."
    - the region "Right now" shows "23", "Kids waiting", "41" and "Items ready"
    - the region "Most needed right now" has "Soccer cleats", "4Y" and "3 kids" in its first row
    - the links "I need gear" and "I have gear to give" point to `/need` and `/give`: check `href`. Don't click them, because those screens arrive in A7 and A8.
  - **Reset:** `renderAt('/', seedWithMaya())` → the `h1` contains "24 kids". Clicking "Reset demo" → "23 kids" and a probe with `requests: 23`.
  - **Unknown route:** `renderAt('/nope')` shows Home.
  - **Laptop layout:** stub `window.matchMedia` to match, and restore it afterwards. `renderAt('/')` then shows:
    - the navigation "Main" with the link "Home" (`aria-current="page"`)
    - "Give gear" with an element labeled "23 kids waiting"
    - the QR titled "QR code to the live site"
    - the button "Reset demo"
- **`copy.test.tsx`:** for each path in `COPY_PATHS` (starts as `['/']`; later tasks append to it), the rendered `document.body.textContent`:
  - doesn't match `/\b(needy|poor|charity|low-income|apply|qualify|proof)\b/i`
  - doesn't match `/\p{Emoji_Presentation}|️/u`
- **`App.test.tsx`:** render `<App/>` and find the link "Pass It Back" (the wordmark). The `h1` is now the greeting.

- [ ] **Step 2: Run them and watch them fail.**

Run: `npm test` → FAIL (`mostNeeded` / `AppRoutes` / `HomeScreen` are missing).

- [ ] **Step 3: Implement the theme, `mostNeeded`, the components, both layout frames and Home** as specified above.

- [ ] **Step 4: Run the tests and see them pass.**

Run: `npm test` → all pass. Then in `npm run dev`, check that:
- Home matches the mockups at 390 px and at 1440 px
- nothing overflows at 320 px
- focus is visible on every link and button (Tab through)

- [ ] **Step 5: WORKLOG entry. Commit `feat: app shell (phone + laptop), Game Day theme, Home dashboard` and push.** Check the live link.

---

### Task A7: Ask for gear (NeedGearFlow + PickupPassScreen)

**Files:**
- Create:
  - `src/components/pib/StepHeader.tsx`, `OptionTile.tsx`, `SizeChip.tsx`, `HubCard.tsx`, `StatusTimeline.tsx`, `CodePass.tsx`
  - `src/screens/NeedGearFlow.tsx`, `src/screens/PickupPassScreen.tsx`
- Modify: `src/App.tsx` (routes), `src/test/copy.test.tsx` (`COPY_PATHS` += `'/need'`)
- Test: `src/screens/NeedGearFlow.test.tsx`

**Interfaces:**
- Consumes: `usePassItBack().askForGear`, `SPORTS`, `itemsForSport`, `itemById`, `HUBS`, `hubById`, `normalizeNickname`, `requestStatusInfo`, `SegmentedBar`.
- Produces (props):
  - `StepHeader({ title, step, total, onBack })`: a `chamfer-sm` back button (`aria-label` "Back"), the title, the text "Step {step} of {total}", and `SegmentedBar total={total} filled={step}` (`aria-hidden`, since the text already says it)
  - `OptionTile({ label, description?, icon?, selected?, onSelect })`: a `<button type="button" aria-pressed>`
  - `SizeChip({ size, selected?, waiting?, onSelect })`: a button. When `waiting > 0`, it shows the badge "N waiting", with `aria-label` "4Y, 4 kids waiting".
  - `HubCard({ hub, badges?, selected?, onSelect })`: a button showing name, kind, distance ("0.8 mi") and hours.
  - `StatusTimeline({ steps: string[]; current: number })`
  - `CodePass({ label: 'Pickup code' | 'Drop-off code'; code: string; qrValue: string })`: a white `chamfer-lg` ticket holding a `QRCodeSVG` (with `title` `` `${label} ${code}` ``), plus the label and the code printed in large monospace below it.

- [ ] **Step 1: Write the failing tests.**
- **Happy path:** on `renderAt('/need')`:
  1. "What sport?" → click "Soccer"
  2. "What do they need?" → "Cleats"
  3. "What size?" → "4Y"
  4. "What should we call them?": the input labeled "Kid's nickname"; type `'  Maya '` → click "Next"
  5. "Where's easiest to pick up?": the first `HubCard` is "Eastside Rec Center" with the badge "Closest"; click it
  6. Review shows Soccer, Cleats, 4Y, Maya, Eastside Rec Center → click "Ask for cleats"

  Then the page shows the heading "You're on the list, Maya!", the text "Waiting for a match", "Pickup code", and "410 Elm St".
- **Progress:** the first step shows "Step 1 of 6".
- **Back:** on step 3, clicking the back button shows "What do they need?".
- **Blank nickname:** after typing `'   '`, the "Next" button is disabled.
- **Double tap:** clicking "Ask for cleats" twice quickly leaves the probe at `requests: 24` (one created).
- **Unknown pass:** `renderAt('/request/nope')` shows "We couldn't find that pass" and a link "Back to home".

Use `findBy…` queries, because single-choice steps advance after a short delay.

- [ ] **Step 2: Run them and watch them fail.**

Run: `npm test -- src/screens/NeedGearFlow.test.tsx` → FAIL.

- [ ] **Step 3: Implement the components and `NeedGearFlow`.**
- Steps: sport → item → size → nickname → hub → review.
- On the laptop layout, the flow sits in a centered column (`max-width: 560px`). Option tiles, size chips and hub cards use `chamfer-sm` / `chamfer-md`.
- Single-choice steps advance about 150 ms after a tap (immediately under `prefers-reduced-motion`).
- **Nickname step:**
  - the label "Kid's nickname"
  - the helper "First name or nickname only. No forms, no paperwork."
  - `maxLength={20}`
- **Hubs:** sorted by distance; "Closest" on the nearest.
- **Review:** the button "Ask for {item name, lowercased}" disables after the first click. It calls `askForGear`, then `navigate('/request/' + id, { replace: true })`.

- [ ] **Step 4: Implement `PickupPassScreen`.**
- **Heading:**
  - `waiting` / `matched`: "You're on the list, {nickname}!"
  - `ready`: "Ready for pickup, {nickname}!"
  - `fits`: "{nickname} is all set!"
- `StatusChip`.
- `CodePass` with label "Pickup code" and `qrValue` `` `PASSITBACK:PICKUP:${code}` ``.
- The hub's name, address and hours.
- `StatusTimeline` with `['Requested', 'Matched', 'Ready for pickup', 'Picked up']` and `current` from the status (waiting 0, matched 1, ready 2, fits 3).
- Links "See my activity" (`/activity`) and "Done" (`/`).
- An unknown id shows "We couldn't find that pass" and "Back to home".

- [ ] **Step 5: Run all tests.**

Run: `npm test` → all pass. Click through at 390 px.

- [ ] **Step 6: WORKLOG entry. Commit `feat: ask-for-gear flow and pickup pass` and push.**

---

### Task A8: Give gear (GiveGearFlow + DemandReveal + DropoffPassScreen)

**Files:**
- Create: `src/components/pib/DemandReveal.tsx`, `src/components/pib/MatchChecklist.tsx`, `src/screens/GiveGearFlow.tsx`, `src/screens/DropoffPassScreen.tsx`
- Modify: `src/App.tsx`, `src/test/copy.test.tsx` (`COPY_PATHS` += `'/give'`)
- Test: `src/screens/GiveGearFlow.test.tsx`

**Interfaces:**
- Consumes: Task A7's components, `demandFor`, `hubsForDonation`, `usePassItBack().giveGear`, `donationStatusInfo`, `seedWithMaya()`.
- Produces:
  - `DemandReveal({ count, size, itemName, initials, closest?, onContinue })`, where `closest` is `{ hubName: string; distanceMi: number }`.
  - `MatchChecklist({ items }: { items: string[] })`: the heading "Matched by size", the text "{n} of {n} fit", `SegmentedBar total={n} filled={n}`, and a list. Each item has a check icon (`aria-hidden`) and starts with **Fits:**. This is the Grant Helper "Fits 8 of 8 checks" pattern.

- [ ] **Step 1: Write the failing tests.**
- **Happy path:** on `renderAt('/give', seedWithMaya())`:
  1. "What sport?" → "Soccer"
  2. "What are you giving?" → "Cleats"
  3. "What size?": the "4Y" chip has `aria-label` "4Y, 4 kids waiting"; click it
  4. "What condition?" → "Good"

  The reveal has the accessible text "4 kids near you need size 4Y cleats", "Matched by size", "3 of 3 fit", "Size 4Y" and "Near you. Closest is Eastside Rec Center, 0.8 mi". Then:
  5. click "Pass it back →"
  6. "Where will you drop it off?": the first card is "Eastside Rec Center" with "1 kid waiting here"; click it
  7. Review → "Get drop-off code"

  The page shows the heading "Thanks! Drop off at Eastside Rec Center.", "Drop-off code" and "Waiting for drop-off".
- **Nobody waiting:** choosing Soccer → Cleats → 12 → Like new shows "No one's waiting for this size yet. We'll hold it at a hub for the next kid who needs it." and a button "Choose a hub →".
- **Singular:** with exactly one kid waiting, the reveal reads "1 kid near you needs size …". Use a fixture or a size with a single seed request.
- **Unknown pass:** `renderAt('/donation/nope')` shows "We couldn't find that pass".

- [ ] **Step 2: Run them and watch them fail.**

Run: `npm test -- src/screens/GiveGearFlow.test.tsx` → FAIL.

- [ ] **Step 3: Implement `GiveGearFlow`.**
- Steps: sport → item → size → condition → reveal → hub → review.
- **Size chips** show "N waiting" from `demandFor`.
- **Condition options:** "Like new", "Good", "Well-loved (still works)", with the note "We can't pass on broken gear, helmets or mouthguards."
- **Hub cards** come from `hubsForDonation`, with the badges "N kid(s) waiting here" and "Closest".
- **Review:** "Get drop-off code" works like A7: a one-shot submit, then `navigate('/donation/' + id, { replace: true })`.

- [ ] **Step 4: Implement `DemandReveal`.**
- **Layout:** a Pitch Green `chamfer-lg` hero card holds the big Volt number, "Kids near you need", "Size {size} {item}" and the avatars. A `MatchChecklist` card follows below it, then the button at the bottom.
- **The big number:** counts up from 0 over about 600 ms. It's `aria-hidden`, and the visible number skips the animation under reduced motion.
- **The full sentence** sits in the DOM as text: "{n} kids near you need size {size} {item lowercased}", or "1 kid near you needs …" when there's one.
- **Avatars:** up to 4 chamfered Volt squares with initials (like jersey patches), `aria-hidden`.
- **`MatchChecklist` items:** "{Item name}" (e.g. "Soccer cleats"), "Size {size}", and "Near you. Closest is {hub}, {distance} mi", where the hub is the nearest one among the waiting requests. Leave the checklist out when nobody is waiting.
- **The button** reads "Pass it back →", or "Choose a hub →" when nobody is waiting.

- [ ] **Step 5: Implement `DropoffPassScreen`.**
- The heading "Thanks! Drop off at {hub name}."
- `CodePass` with "Drop-off code" and `` `PASSITBACK:DROPOFF:${code}` ``.
- The hub's address and hours.
- "What to bring: clean gear, laces tied together."
- `StatusChip`.
- When `thankYou` is set, a highlighted block: `{nickname}'s family says: "{thankYou}"`, with a `Heart` icon.
- An unknown id shows "We couldn't find that pass".

- [ ] **Step 6: Run all tests.**

Run: `npm test` → all pass. Click through at 390 px. The reveal should feel like the big moment.

- [ ] **Step 7: WORKLOG entry. Commit `feat: give-gear flow, demand reveal, drop-off pass` and push.**

---

### Task A9: My activity and the Hub desk (+ the "screens done" checkpoint)

**Files:**
- Create: `src/components/pib/ActivityCard.tsx`, `src/screens/ActivityScreen.tsx`, `src/screens/HubDeskScreen.tsx`
- Modify: `src/App.tsx`, `src/test/copy.test.tsx` (`COPY_PATHS` += `'/activity'`, `'/hub'`)
- Test: `src/screens/ActivityAndHub.test.tsx`

**Interfaces:**
- Consumes: `usePassItBack().checkIn`, `.confirmFit`, `THANK_YOUS`, the label helpers, `seedWithMayaAndPledge()`.
- Produces: `ActivityCard({ title, subtitle, status: StatusInfo, children? })` (`children` are its actions).

- [ ] **Step 1: Write the failing tests.**
- **Hub desk happy path:** on `renderAt('/hub', seedWithMayaAndPledge())`:
  - The select labeled "Hub" shows "Eastside Rec Center".
  - "Expected drop-offs" lists the DR4Y cleats and the 2 seeded drop-offs.
  - Clicking the DR4Y row's "Check in" makes the status region read "Checked in 4Y cleats. Matched to Maya: ready for pickup."
  - The item then appears under "Ready for pickup" with "Maya".
- **Typed codes:**
  - the input labeled "Drop-off code" accepts `' dr4y '` and "Check in" succeeds
  - `'ZZZZ'` → "No drop-off with that code at this hub."
  - checking in DR4Y again → "That drop-off is already checked in."
  - with "Lincoln Elementary" selected, `'DR4Y'` → "No drop-off with that code at this hub."
- **Activity happy path:** after the check-in, at `/activity`, "Gear I asked for" shows the Maya card reading "Ready for pickup":
  - clicking "It fits!" shows the three thank-you buttons
  - clicking "Ready for Saturday's game!" makes the card read "Picked up: it fits!"
  - under "Gear I gave", the card shows `Maya's family says: "Ready for Saturday's game!"`
- **Empty:** `renderAt('/activity')` (pure seed) shows "Nothing here yet. Ask for gear or give some."

- [ ] **Step 2: Run them and watch them fail.**

Run: `npm test -- src/screens/ActivityAndHub.test.tsx` → FAIL.

- [ ] **Step 3: Implement `ActivityScreen`.**
- Two sections, "Gear I asked for" and "Gear I gave", listing only `mine` records, newest first. On the laptop layout they sit side by side.
- **Actions per status:**
  - a request has "Show pickup code" (links to its pass), plus "It fits!" when it's `ready`
  - a donation has "Show drop-off code", plus the thank-you once it's `picked-up` with `thankYou`
- **"It fits!"** reveals an inline group (`role="group"`, `aria-label` "Choose a thank-you") of the three `THANK_YOUS`, each a button with a lucide icon: `Heart`, `Trophy`, `Smile`.
- **Confetti** on success is optional, and skipped under reduced motion.

- [ ] **Step 4: Implement `HubDeskScreen`.**
- A `<select>` labeled "Hub", defaulting to Eastside. On the laptop layout, "Expected drop-offs" and "Ready for pickup" sit side by side.
- **"Expected drop-offs":** the pledged donations at the hub, each with its item, size, code and a "Check in" button.
- **"Ready for pickup":** requests `ready` at the hub, with item, size, nickname and code.
- **A code form:** the input labeled "Drop-off code", plus a "Check in" submit button.
- **Results** go in a `<p role="status" aria-live="polite">`:
  - matched: "Checked in {size} {item lowercased}. Matched to {nickname}: ready for pickup."
  - unmatched: "Checked in {size} {item lowercased}. Added to items ready."
  - already: "That drop-off is already checked in."
  - not found: "No drop-off with that code at this hub."

- [ ] **Step 5: Run all tests, then run the full demo by hand.**

Run: `npm test` → all pass. Then do §5.7 steps 1–8 in `npm run dev` at 390 px, starting from "Reset demo".

- [ ] **Step 6: The "screens done" checkpoint.**
- Push, then post "screens done" in the team chat. **From here on, Jon's port owns the screen files.**
- On the live link, use Chrome DevTools' device toolbar (iPhone 12 Pro, 390×844) and "Capture screenshot" to take one screenshot per screen. Save them to `docs/process/plain-build/` as `01-home.png`, `02-need-sport.png`, … `10-hub-desk.png`. Also save `00-home-laptop.png` at 1440×900.

- [ ] **Step 7: WORKLOG entry. Commit `feat: activity and hub desk; plain-build screenshots` and push.**

---

### Task A10: About (nice-to-have)

The QR pitch card that used to be planned here now lives in `SideNav` (Task A6).

**Files:**
- Create: `src/screens/AboutScreen.tsx`
- Modify: `src/App.tsx`
- Test: `src/screens/AboutScreen.test.tsx`

- [ ] **Step 1: Write the failing test.**
- `renderAt('/about')` shows the headings "Why this matters", "How it works", "What's real and what's demo" and "Who made this".
- It has a link whose `href` contains `projectplay.org`.

- [ ] **Step 2: Run it and watch it fail.**

Run: `npm test -- src/screens/AboutScreen.test.tsx` → FAIL.

- [ ] **Step 3: Implement `AboutScreen`.** Use the same card style as Home.
- **Why this matters:** the Aspen statistic, quoted with its source link: "Kids from low-income homes quit sports because of cost at six times the rate of kids from high-income homes." This is the one allowed use of "low-income", and `/about` isn't in `COPY_PATHS`.
- **How it works:** three steps.
- **What's real and what's demo:** sample data; no accounts or texts; saved in this browser; the Reset demo link.
- **Who made this:** Jonathan Cheruiyot, Evan Soreefan, Sai Porumamilla.

- [ ] **Step 4: Run all tests.**

Run: `npm test` → all pass.

- [ ] **Step 5: WORKLOG entry. Commit `feat: about page` and push.**

---

### Task A11: Whole-build review (Evan's laptop, about 9:00, while Jon ports)

The Native run's single review of the whole build.

- [ ] **Step 1: Switch to the most capable model** (`/model opus`).
- [ ] **Step 2: Ask for the review:**

> Use superpowers:requesting-code-review to review every commit since `eee9032` against `docs/superpowers/specs/2026-12-07-pass-it-back-design.md` and this plan. Focus on the matching rules, the seed numbers, storage fallbacks, the Review Focus list, accessibility and the copy rules. Report findings; don't edit screen files.

If the plugin isn't installed, use `/code-review`.

- [ ] **Step 3: Fix the findings.**
  - Fix findings in `src/store/`, `src/data/`, `src/lib/` and the tests here.
  - For findings in screen files, post them to Jon, because his port owns those files from 9:00.
  - Then `npm test` → all pass.
- [ ] **Step 4: WORKLOG entry** (what the review caught). Commit `fix: review findings` and push.

---

# Part B: Design track (Jon, Figma Make, by hand)

All the material is in `design/figma-make/`. Credits are limited, so follow the budget in `prompts.md`.

### Task B1: Pick the look (at kickoff, 10 minutes, all three)

**Done on Dec 7:** Jon chose **A · Game Day in the layout of his Grant Helper project** (slides 8–16 of his Canva deck), and Claude filled in "Visual direction" in `design/figma-make/Guidelines.md`.

- [x] Read `design/figma-make/style-directions.md` and pick A (Game Day), B (Neighborhood) or C (Clean Civic), or a mix.
- [x] Paste the chosen block into the "Visual direction" section of `design/figma-make/Guidelines.md`.
- [x] Commit `design: choose visual direction`.
- [x] Add a WORKLOG line with the choice and *why*.
- [ ] *Optional, Sai, 10 minutes:* paper sketches of Home, one question step, the demand reveal and the pickup pass. Photograph them into `docs/process/sketches/`.

### Task B2: The master prompt and the first draft

- [ ] Create a Make file named **Pass It Back**.
- [ ] In the code view, replace `guidelines/Guidelines.md` with the repo's `design/figma-make/Guidelines.md`.
- [ ] Set the preview to about 390 px wide.
- [ ] Run **Prompt 1** from `prompts.md`.
- [ ] **Check:** both paths in Prompt 1 click through, and the files sit in `components/screens/` and `components/pib/` with the guideline names. If they don't, run Prompt 7.
- [ ] Screenshot every screen of this **first draft** into `docs/process/make-first-draft/`. This is the "before" for the docs.
- [ ] WORKLOG entry, then commit the screenshots.

### Task B3: Refine in demo order

- [ ] Before each prompt, check your remaining credits.
- [ ] Run **Prompts 2 → 6**, then **8**.
  - Group several changes into each prompt.
  - Use Make's direct edit for small text and color tweaks.
- [ ] **Stop rule:** if credits run low, stop and go to B4. The port applies the theme to anything Make didn't refine.
- [ ] Add a WORKLOG line per prompt: what changed, and why.

### Task B4: Export

- [ ] In Make, go to settings → **GitHub** → **Connect GitHub** → **Create repository** `pass-it-back-make` → **Push**.
- [ ] Screenshot every final Make screen into `design/screens/` (`01-home.png`, …).
- [ ] Post in the team chat: "Make repo pushed: github.com/Jonathan-Cheruiyot/pass-it-back-make".
- [ ] WORKLOG entry. Commit `design: Make screens`.

---

# Part C: Port (Jon + Claude Code on Jon's laptop)

Start with: `/model sonnet`, then "Execute Part C of `docs/superpowers/plans/2026-12-07-pass-it-back.md`." Prerequisites: Task B4 is done, and Task A9's "screens done" checkpoint is posted. Before that point, only Task C1 may start. C1 edits only `src/styles/globals.css` and `index.html`, so post "taking globals.css + index.html" in the chat first, and the build track leaves those two files alone.

### Task C1: Theme tokens and fonts

**Files:**
- Modify: `src/styles/globals.css`, `index.html` (font links, if Make uses web fonts)
- Read-only: `../pass-it-back-make/` (a sibling folder, **never** inside this repo)

- [ ] **Step 1: Clone the Make repo beside this one and look around.**

```bash
git -C .. clone https://github.com/Jonathan-Cheruiyot/pass-it-back-make
ls ../pass-it-back-make ../pass-it-back-make/styles ../pass-it-back-make/components
```

Expected: `styles/globals.css`, `components/ui/`, `components/screens/`, `components/pib/`.

- [ ] **Step 2: Port the theme.** Task A6 already set the Game Day tokens, fonts, chamfers and stripes, so this step reconciles them rather than rewriting them. Keep our values unless Make's clearly look better and still pass contrast.
- Copy Make's `:root` values into our token names: background, foreground, primary(+foreground), muted(+foreground), accent(+foreground), border, ring, radius.
- Add any other token Make's `components/ui` will use (e.g. card, popover, secondary, destructive, input), together with its `@theme inline` mapping.
- Bring Make's font setup across: the `@import` of Google Fonts, or `<link>` tags in `index.html`, plus the `font-family` rules for body and headings.
- Keep `@import "tailwindcss";` first.

- [ ] **Step 3: Verify.**

Run: `npm test` → all pass (the tests don't depend on colors). Run: `npm run build` → OK. Then click through every screen at 390 px. The whole app now has the Make palette and type. Check that text contrast still looks right.

- [ ] **Step 4: WORKLOG entry. Commit `port: theme tokens and fonts from Figma Make` and push.** Check the live link.

### Task C2: Port the demo-path screens, one per commit

**Order:**
1. `HomeScreen` + `SideNav` (check both layouts)
2. `NeedGearFlow` + `PickupPassScreen`
3. `GiveGearFlow` + `DemandReveal`
4. `DropoffPassScreen`

**For each screen, run this loop:**

- [ ] **a. Read** Make's file for that screen (`../pass-it-back-make/components/screens/<Name>.tsx`) and the `components/pib/*` pieces it uses.
- [ ] **b. Bring Make's markup and Tailwind classes** onto our component in `src/screens/` or `src/components/pib/`.
  - **Keep:**
    - our data (from `usePassItBack()` / `src/data`)
    - our navigation (router `Link` / `navigate`)
    - our accessibility attributes
    - **every piece of text the tests pin**: headings, button labels, status labels, messages
  - **Delete** Make's hardcoded data and its `screen` state.
- [ ] **c. Copy any `components/ui/*` files** the ported markup imports into `src/components/ui/`.
  - Strip version pins (`from "@radix-ui/react-slot@1.1.2"` → `from "@radix-ui/react-slot"`).
  - Change relative imports to `@/components/ui/...`.
  - `npm install` any packages they need (usually `@radix-ui/react-slot class-variance-authority`).
- [ ] **d. Verify:** `npm test` → all pass, then `npm run build` → OK, then click the screen at 390 px and at desktop width.
  - **If a test fails because Make's wording differs:** keep the spec's wording in the markup. To adopt Make's wording instead, change the test **and** the spec in the same commit, with a WORKLOG line saying why.
- [ ] **e. Commit `port: <Name> from Figma Make`, push, and add a WORKLOG line.**

### Task C3: Port the remaining screens (tonight if time allows, otherwise Tuesday)

- [ ] Run the same loop as C2 for `ActivityScreen` + `ActivityCard`, `HubDeskScreen`, and `AboutScreen` + the side panel.
- [ ] After the last one: `npm test` → all pass, and the full §5.7 demo runs on the live link.

---

# Part D: Test, harden, submit (tonight)

### Task D1: Think-aloud test (Evan + Sai, about 30 minutes, any time after A9)

- [ ] Find 1–3 people who aren't on the team. Open the live link on a phone and tap "Reset demo".
- [ ] Give them two tasks, then stay quiet and don't help:
  1. "You're a parent. Your 9-year-old needs soccer cleats, size 4Y. Use this to get some."
  2. "Now you have outgrown 4Y cleats. Give them away."
- [ ] Ask them to say what they're thinking as they go.
- [ ] Write their **exact quotes** into `docs/feedback.md`, under one heading per person: who they are (role only, no names) and the quotes.
- [ ] Add a closing table: `| What they said | What we changed |`.
- [ ] Fix the top 1–3 issues tonight, or note them under "Tuesday".
- [ ] WORKLOG entry. Commit `docs: think-aloud feedback`.

### Task D2: Demo hardening and submission (all three, 10:30–11:59 PM)

- [ ] **Run the demo three times.** Reset demo, then run §5.7 from start to finish on a phone (live link) and on a laptop (live link). Fix anything that stutters.
- [ ] **Quick accessibility checks:**
  - **Keyboard:** Tab from Home through the ask flow; focus is always visible.
  - **Small screens:** 320 px width in DevTools; nothing overflows.
  - **Reduced motion:** DevTools → Rendering → `prefers-reduced-motion: reduce`; the reveal shows the number with no animation.
  - **Contrast:** spot-check text on colored backgrounds.
- [ ] **Submit:** Jon submits `https://jonathan-cheruiyot.github.io/pass_it_back/` before **11:59 PM**.
- [ ] **Final screenshots:** screenshot every screen of the live site into `docs/process/final/`.
- [ ] WORKLOG entry: what was submitted, and what's left for Tuesday. Commit and push.

---

# Part E: Tuesday (documentation and video)

### Task E1: The documentation (follows `docs/documentation-format.md`)

- [ ] **Finish C3 first** if it isn't done, then take fresh final screenshots.
- [ ] **Write `docs/documentation/pass-it-back-documentation.md`,** section by section from `docs/documentation-format.md`.
  - Its sources: `docs/WORKLOG.md` (AI use, decisions), `docs/process/*` (before/after images), `docs/feedback.md` (feedback section), and the spec (design plans, implementation).
  - Every statistic must have a real, checked source in APA style. No invented numbers.
  - Under Future Work, list the spec's nice-to-haves this plan didn't build: the "Doesn't fit" path, the hub desk's "Mark picked up", and everything in spec §7.
- [ ] **Turn it into a Word document** with the Project 2 layout: a title page, a table of contents, tables, and captioned screenshots side by side ("Before: …" / "Final: …"). Export to PDF.
  - Use the `docx` skill if it's available. Otherwise paste the markdown into Google Docs.
- [ ] Commit both, with a WORKLOG entry.

### Task E2: The 2-minute demo video

- [ ] Record the screen in a phone-sized browser window, or on a real phone, following §5.7 with a voiceover. End with the pitch line.
- [ ] Upload it to YouTube as unlisted.
- [ ] Add the link to the README "Live demo" area and to the documentation's Links section.
- [ ] Commit, with a WORKLOG entry.

---

# Part F: Wednesday (showcase)

### Task F1: Showcase prep

- [ ] **Poster:**
  - the problem stat (with its source)
  - 4–6 final screenshots in demo order
  - a big QR code to the live link ("Try it on your phone")
  - the pitch line
- [ ] **Devices:**
  - a laptop on the live site
  - a phone
  - optionally, the demo video looping on a second screen
- [ ] **Before each visitor:** tap "Reset demo".
- [ ] **Rehearse:** run the 2-minute pitch three times, ending with: *"Every season, good cleats sit in closets while kids sit out. Pass It Back moves them by size to a kid nearby."*
