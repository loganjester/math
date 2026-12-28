# Working in this repository

This repo is Logan Jester's collection of interactive calculus tools, served by GitHub Pages at https://loganjester.github.io/math/.

## Every push

- **Update `README.md` in the same push.** The README is the repo's homepage. Any change to a tool (new tool, new feature, changed behavior, removed feature) must be reflected in that tool's README section, and new tools get a row in the table and their own section.
- **Update the top-level `index.html`** when a tool is added or renamed, so the Math Tools page lists it.

## Conventions

- Each tool lives in its own lowercase, hyphenated folder. No build step. Tools are one self-contained `index.html`; Calculus Discovery labs also share code in `lab/shared/`.
- Never rename or move a tool's folder: Canvas links point at those addresses.
- External files come only from cdn.jsdelivr.net (KaTeX, pinned version) and Google Fonts. Everything else is inline.
- Support light and dark mode, phone width with no sideways scrolling, keyboard focus, and `prefers-reduced-motion`.
- Students' work is saved only in their own browser (`localStorage`, wrapped in try/catch). Nothing is sent to a server.
- Before pushing, open the page in a headless browser and check for console errors, light and dark mode, and phone width. For discovery lessons, also confirm every answer key is accepted.

## Discovery lessons

Discovery lessons (starting with `improper-integrals/`) follow the "Calculus Discovery" design system from Google Stitch: Space Grotesk / DM Sans / JetBrains Mono; teal for the main region, amber for highlights and pitfalls, red for negative area and errors, blue for actions and comparisons, green for correct answers. Each station runs the cycle predict, explore, check, reflect, and everything a student does is collected on a "My work" page, the only place with the download, print and reset buttons. New ones are built as labs (below), not from the `improper-integrals/` template.

## Calculus Discovery labs

Investigations for MTH 590B, each matched to a class meeting in `docs/curriculum.json`: one large graph, one step at a time beside it. Start with `docs/progress.md`, then `docs/building-a-lab.md` and `docs/decisions.md`. Specialist agent roles are in `.claude/agents/`; who owns which file is in `docs/agent-handoffs.md`.

- `fog-walk/` is the reference lab. A change to `lab/shared/` affects every lab, so run every file in `tests/` after one.
- Every new lab gets notes in `teacher/notes.js`. Do not link to `teacher/` from student pages, and never put answers to graded work on the site.
- Every number shown to students must be checked in `docs/verification/` or `tests/`.
- Never state the rule before students have written their own version.
- Keep `docs/progress.md`, `decisions.md`, `agent-handoffs.md` and `quality-report.md` current.
