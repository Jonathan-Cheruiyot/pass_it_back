# Pass It Back: team checklist

**Due:** the live link by **11:59 PM tonight** (Mon Dec 7). The site can keep changing until Wednesday's showcase.
**Live link:** https://jonathan-cheruiyot.github.io/pass_it_back/

**Docs:**
- **The plan** (step-by-step instructions for Claude): `docs/superpowers/plans/2026-12-07-pass-it-back.md`
- **The design doc** (the reasons behind everything): `docs/superpowers/specs/2026-12-07-pass-it-back-design.md`

---

## 6:15: Kickoff (all three, 15 min)

**Jon (repo owner):**
- [x] Settings → General → Danger Zone → **Change visibility → Public** *(confirmed public)*
- [ ] Settings → Pages → Build and deployment → Source: **GitHub Actions** — **still off as of 7:20 PM.** Every run passes tests + build, then stops at `configure-pages`. After switching it on, re-run the latest workflow.
- [x] Settings → Collaborators → **Add Evan and Sai** (they accept the email invite) *(Evan can push)*

**Together:**
- [x] Pick the look. **Done: Game Day in the Grant Helper layout** (phone + laptop). It's in `design/figma-make/Guidelines.md`.

If the live link shows a 404, Pages isn't on yet. Go to Settings → Pages → Source: **GitHub Actions**, then re-run the latest workflow in the **Actions** tab.

**Evan (one-time setup on his laptop, about 10 min):**
- [x] Accept the GitHub collaborator invite (email, or github.com/notifications).
- [x] `node --version` must show **v22.12 or newer**. If it doesn't, install Node 24 LTS from nodejs.org.
- [x] `git clone https://github.com/Jonathan-Cheruiyot/pass_it_back` and `cd pass_it_back`.
- [ ] *Recommended (skipped: the plan was followed task by task without it):* install the superpowers plugin in Claude Code:
  - `/plugin marketplace add obra/superpowers-marketplace`
  - `/plugin install superpowers@superpowers-marketplace`
  - restart Claude Code
- [x] Open Claude Code in `pass_it_back`, run `/model sonnet`, and paste:
  > Read docs/superpowers/specs/2026-12-07-pass-it-back-design.md and docs/TEAM_CHECKLIST.md. Then use superpowers:executing-plans to execute Part A (Tasks A1–A10) of docs/superpowers/plans/2026-12-07-pass-it-back.md in order, checking off steps as you go. After each task, give a one-line summary and keep going unless something fails or a step needs Jon (like GitHub settings).
- [x] The first `git push` may ask Evan to sign in to GitHub. That's expected.

## 6:30–9:00: Build and design at the same time

**Evan + Sai (Claude Code on Evan's laptop):**
- [x] A1: scaffold, tests and deploy (**live link by about 7:00**)
- [x] A2: data and sample data
- [x] A3: matching rules
- [x] A4: demo-script test
- [x] A5: saving + store
- [x] **Before A6: run `git pull`.** Tasks A6–A10 changed (two layouts, the Game Day theme). Tell Claude to re-read those tasks in the plan.
- [x] A6: app shell (phone + laptop) + Home dashboard
- [x] A7: ask flow + pickup pass
- [x] A8: give flow + demand reveal + drop-off pass
- [x] A9: My activity + Hub desk. Post **"screens done"** and save the plain-build screenshots.
- [ ] Sai, alongside: optional paper sketches (Task B1), test each deploy on a phone, keep the WORKLOG honest.

**Jon (Figma Make):**
- [ ] B2: paste the Guidelines, attach the 3 `design/mockups/png/chosen-*.png` images, run Prompt 1, screenshot the first draft
- [ ] B3: run Prompts 2–6, then 8, in order (watch your credits)
- [ ] B4: Push to GitHub (`pass-it-back-make`) and screenshot every screen

## 9:00–10:30: Port and test

**Jon (Claude Code on Jon's laptop):**
- [ ] C1: theme (colors + fonts). Post "taking globals.css + index.html" first.
- [ ] C2: port Home → ask flow → pickup pass → give flow + reveal → drop-off pass
- [ ] Jon's Claude Code prompt:
  > Read the spec, then execute Part C of docs/superpowers/plans/2026-12-07-pass-it-back.md. The Make repo is github.com/Jonathan-Cheruiyot/pass-it-back-make.

**Evan + Sai:**
- [x] A11: whole-build review (`/model opus`; the prompt is in the plan). Screen-file findings go to Jon. **Done; 6 screen items for Jon are listed in the WORKLOG A11 entry.**
- [ ] D1: think-aloud test with 1–3 people → `docs/feedback.md`
- [x] A10: About (the desktop QR panel moved into the sidebar in A6)
- [ ] Fix what the testers ran into

## 10:30–11:59: Harden and submit (all three, Task D2)
- [ ] Reset demo, then run the 2-minute demo three times (on a phone and on a laptop)
- [ ] Check keyboard navigation, 320 px width, reduced motion and contrast
- [ ] **Jon submits the live link before 11:59 PM**
- [ ] Final screenshots → `docs/process/final/`

## Tuesday
- [ ] C3: port My activity, Hub desk and About (if not done)
- [ ] E1: documentation in the Project 2 format (`docs/documentation-format.md`)
- [ ] E2: the 2-minute demo video

## Wednesday
- [ ] F1: poster with a QR code to the live link. Rehearse three times. Tap Reset demo before each visitor.

---

## House rules
- **Pull** before you start. Run `git pull --rebase` before you push. Push small and often.
- **Tests must pass before pushing.** A failing test blocks the deploy.
- **Say in chat which files you're taking.**
- **Every finished task gets a WORKLOG entry:** who, what, why, and what the AI did.
- **No superpowers plugin on a laptop?** Just tell Claude: "Follow the plan task by task and check off each step."
