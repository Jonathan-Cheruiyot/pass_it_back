# Documentation format (from Project 2)

This outlines the format of our Project 2 documentation, `UI-Project-2-Documentation.pdf`, adapted for Project 3. The class asks us to "follow the format we have used for previous projects." The PDF itself stays on Jon's laptop (`Downloads/`) and out of this public repo. This file captures its structure and style.

**Output:**
- A Word document (or Google Doc) exported to PDF.
- About 30–40 pages, mostly screenshots.
- Source text lives in `docs/documentation/pass-it-back-documentation.md`.

---

## Page order and sections

| # | Section | What it holds in Project 3 | Where the material comes from |
|---|---|---|---|
| 1 | **Title page** | "User Interface Project 3: Pass It Back". *Prepared for:* Dr. Jillian Aurisano. *Prepared by:* Sai Porumamilla, Evan Soreefan, and Jonathan Cheruiyot. Date. "University of Cincinnati, 2600 Clifton Ave, Cincinnati, OH, 45221" with the UC seal. | Copy the Project 2 title page layout |
| 2 | **Table of contents** | Auto-generated, 3 levels deep | Word or Docs TOC |
| 3 | **Project overview** | What Pass It Back is. **Why the problem is important**, with cited stats. How the UI addresses it (the class requires both points). Our Food for Kicks connection. The UN SDGs (3, 10, 12). | Spec §1, README |
| 4 | **Research and methods** | Background research on youth sports costs and quitting. How families get gear today (buying new, Marketplace / Buy Nothing groups, team hand-me-downs, gear drives) and where each falls short. Close with a **"What needs to be addressed"** bullet list, each bullet with its source. Then **References** in APA style. | Web research on Tuesday; **verify every number** |
| 5 | **Design plans** | A **table: Problem → Design goal → Where it lives**. Then "What we kept" and "What we deliberately left out" (logins, a backend, texts), with reasons. | Spec §2, §5.3, §5.8 |
| 6 | **Sketches and prototypes** | "We went from ___ to Figma Make to code." Each early screen (paper sketch or Make first draft) **side by side with the final screen**, captioned *"Sketch: Home"* / *"Final: Home"*. **From sketch to final design:** bullets of what changed and why. **Figma Make prototype:** a link plus frames. **Feedback on the design:** the think-aloud quotes. **How the feedback maps to the final design:** a table. | `docs/process/*`, `docs/feedback.md`, `design/screens/` |
| 7 | **Interface walkthroughs** | One subsection per feature: Home · Ask for gear · Pickup pass · Give gear + the demand reveal · Drop-off pass · My activity + thank-you · Hub desk · About. Each opens with a **bold one-line summary**, then 3–6 bullets, then phone screenshots with italic captions. | `docs/process/final/`, spec §5.3–§5.5 |
| 8 | **Implementation** | A **Stack** table (Part → What we used). **Data:** sample data, stored in the browser, Reset demo. **Matching rules** (spec §5.5). A **Code structure** table (File or folder → What it does). **Testing:** unit tests plus the demo-script test. | The plan's File Structure, spec §5.2 |
| 9 | **AI use** | The tools: Claude Code (Opus for planning, Sonnet for building) and Figma Make. What each did, as bullets. **Where it helped. Where it fell short**, with concrete examples. **The design judgment that stayed with us:** the problem, the demo flow, the look, the dignity rules. | `docs/WORKLOG.md` (every entry has an AI line) |
| 10 | **Future work** | Bullets, each a bold lead-in plus one sentence. | Spec §7, plus the nice-to-haves we didn't build |
| 11 | **Links** | Live prototype · Source code · Figma Make file · Demo video. "Try these in the prototype" deep links, e.g. `…/pass_it_back/#/give`. | README |

---

## Style rules the Project 2 document followed

**Headings:**
- Section headings are bold.
- Subsections use bold-italic headings, e.g. "*Finding 1: …*" or "*Sketch 3: Live route*".

**Tables:**
- Two or three columns, with a gray header row.
- Problems, goals, results and the stack all go in tables, not paragraphs.

**Screenshots:**
- Phone-size, usually two side by side.
- An italic caption under each ("Final: Running now").

**Quotes:**
- Feedback quotes are set as indented italic blocks, one per sketch or screen.

**Voice:**
- First person plural ("we"), plain and specific.
- Every claim about users or the problem is cited, or is shown in a screenshot.

**AI use:**
- Honest about limits. Project 2 named specific bugs the AI missed and noted that "the design judgment stayed with us."

---

## What we capture tonight so this is easy on Tuesday

| Needed for | Captured in | By |
|---|---|---|
| Sketch / first draft vs. final (§6) | `docs/process/sketches/`, `docs/process/make-first-draft/`, `docs/process/final/` | Sai (sketches), Jon (Make), all (final) |
| Plain build vs. ported look | `docs/process/plain-build/` | Evan + Sai (Task A9) |
| Feedback quotes + mapping table (§6) | `docs/feedback.md` | Evan + Sai (Task D1) |
| AI use, decisions and their reasons (§9) | `docs/WORKLOG.md` | Whoever finishes each task |
| Walkthrough screenshots (§7) | `docs/process/final/` | All (Task D2) |
