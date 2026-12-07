# Pass It Back

**Outgrown sports gear, passed back to kids who need it. Matched by size and picked up at a spot nearby.**

**Live demo:** https://jonathan-cheruiyot.github.io/pass_it_back/ *(live after the first deploy)*

> Every season, good cleats sit in closets while kids sit out.
> Pass It Back moves them, by size, to a kid nearby.

---

## The problem

Youth sports cost more every year:

- The average U.S. sports family spent **$1,016 on one child's main sport in 2024**, up **46% since 2019**. Equipment alone averages about **$154 per sport, per child, per year**.<sup>[2]</sup>
- Kids from low-income homes **quit sports because of cost at six times the rate** of kids from high-income homes.<sup>[1]</sup>

At the same time, kids outgrow their cleats, shin guards and gloves every season. Plenty of that gear still has seasons left in it, but it ends up in closets and garages.

**The gear exists. It just isn't reaching the kids who need it.**

## Why we care: Food for Kicks

We've all played soccer since we were little. In **Fall 2025** and again in **Fall 2026**, we volunteered as **referees at Food for Kicks**, a charity event, both times. Helping the community around us while doing something we love was a win-win for everyone.

Pass It Back grew out of that. It's another way to give back to our community through the sport we love: making sure the gear kids outgrow ends up with kids who need it, instead of in a closet.

## What Pass It Back does

Three groups of people use Pass It Back:

| Who | What they do |
|---|---|
| **Families** | Ask for gear by sport and size. No income forms, no proof of need, just the kid's nickname. |
| **Donors** | Add gear their kid has outgrown. They see right away how many kids nearby need that exact size. |
| **Hubs** (rec centers, schools, clubs) | The public spot where gear is dropped off and picked up, each with a short code. Families and donors never need to share addresses or contact info. |

### How it works

1. **Ask.** A parent picks the sport, the item and the size (for example Soccer → Cleats → 4Y), enters the kid's nickname and picks the closest hub. They get a **pickup pass** with a QR code and the hub's hours.
2. **Give.** A donor enters what they have. Pass It Back shows the demand right away, like **"4 kids near you need size 4Y cleats"**, then gives them a **drop-off pass** for a hub.
3. **Match.** When the hub checks in the drop-off, it's matched to the next kid waiting for that size. The family's pass flips to **Ready for pickup**.
4. **Pass it back.** The family picks up the gear and taps **"It fits!"**, and the donor gets a thank-you.

## Designed for dignity

- **No proof of need.** Asking for cleats shouldn't feel like applying for something.
- **Nickname only.** No last names, photos or addresses for kids.
- **Public hubs.** Pickups and drop-offs happen at places families already go, using codes, not home addresses.
- **Plain, warm language.** We say *families*, *kids* and *gear*. We never say *needy* or *charity case*.
- **Accessible.**
  - Large tap targets and high-contrast text
  - Every status shown with an icon and a label, never color alone
  - Works on small phones

## What's real and what's demo-only

This is a class prototype. The hubs, kids, donations and counts are **sample data**. There are no real accounts, text messages or backend, and the app saves everything in your browser. The **Reset demo** link restores the starting data.

Future work:
- Real sign-in with phone numbers
- A hub staff app that scans QR codes
- Partnerships with real rec centers and leagues
- Moving gear between hubs
- A size helper
- More languages

## Built with

React · TypeScript · Vite · Tailwind CSS · shadcn/ui · React Router · Vitest

The visual design was made in **Figma Make** and ported into this codebase. The site is deployed to GitHub Pages by GitHub Actions.

## Run it locally

```bash
npm install
npm run dev      # start the dev server
npm test         # run the logic and demo-script tests
npm run build    # production build
```

## Project docs

- [Team checklist](docs/TEAM_CHECKLIST.md): who does what, and when
- [Design doc](docs/superpowers/specs/2026-12-07-pass-it-back-design.md): goals, screens, data model, matching rules, demo script
- [Build plan](docs/superpowers/plans/2026-12-07-pass-it-back.md): the task-by-task plan we built from
- [Work log](docs/WORKLOG.md): what we built, when, the decisions we made and how we used AI
- [Figma Make kit](design/figma-make/): the guidelines, prompts and visual directions behind the design

## Team

- **Jonathan Cheruiyot:** visual design in Figma Make, and porting that design into the code
- **Evan Soreefan** and **Sai Porumamilla:** the build

Built for **Project 3: UI for Good** in Dr. Jillian Aurisano's user interface course at the University of Cincinnati. It connects to the UN Sustainable Development Goals:
- **3**, Good Health and Well-being: keeping kids active
- **10**, Reduced Inequalities: cost shouldn't decide who plays
- **12**, Responsible Consumption: reusing gear that already exists

## AI use

We used AI tools and decided the problem, the features and the final design ourselves:

- **Claude Code:** Opus for planning and the design doc, Sonnet for writing code.
- **Figma Make:** generating and refining the visual design.

Details are in the [work log](docs/WORKLOG.md).

## Sources

1. Aspen Institute Project Play and Utah State University, "Survey: Low-income kids are 6 times more likely to quit sports due to costs." https://projectplay.org/news/low-income-kids-are-6-times-more-likely-to-quit-sports-due-to-costs
2. Aspen Institute Project Play, "Project Play survey: Family spending on youth sports rises 46% over five years" (Feb 2025). https://projectplay.org/news/2025/2/24/project-play-survey-family-spending-on-youth-sports-rises-46-over-five-years
