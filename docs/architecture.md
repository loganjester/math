# Architecture

**Status: option B approved and built. The layout and primitives below describe what exists.**

## Stack options

The master prompt suggests React, TypeScript, Vite and Tailwind as a starting point. `CLAUDE.md` says: no build step, and each tool is one self-contained `index.html`. Those cannot both hold.

| | A. Copy the template | **B. Shared browser modules (recommended)** | C. React + TypeScript + Vite |
|---|---|---|---|
| Build step | None | None | Yes, and a deploy workflow |
| What is in the repo is what is served | Yes | Yes | No |
| Reusable parts | Copied into each file | Imported from `lab/shared/` | Imported |
| Fix a bug in 12 investigations | 12 edits | 1 edit | 1 edit and a rebuild |
| Main risk | Copies drift apart (the template is already 153 KB) | A bad shared edit breaks every investigation; the tests are the guard | Dependencies age; a broken build blocks a fix the night before class |
| Changes `CLAUDE.md`? | No | One line: lab tools may import from `lab/shared/` | Two: self-contained, no build |

**Why B.** These pages are mostly one canvas plus a list of steps. React would manage a small part of the screen and would not draw the graph. Browsers load ES modules directly, so the primitives you asked for can be shared without a toolchain. JSDoc comments give editors type checking. D3 is not needed: axes, ticks and hit testing are a few hundred lines, and the current template already has most of them.

**What B gives up:** opening a page by double-clicking the file (modules need `http://`; GitHub Pages is fine), and saving one page as a complete offline copy.

Reconsider C if the lab ever needs accounts, a database or several developers.

## Layout

```
lab/shared/   lab.js (steps, questions, hints, saving, My work), plane.js (graph, dragging, slope marks),
              math.js (expression reader, Euler, accurate solver, number display), area.js (shading, sliders, typed formulas),
              closing.js (the last two steps of every lab), lab.css
endless-region/ hidden-wall/ straight-rods/ level-sand/ what-it-knows/ fog-walk/ twelve-flags/ lost-solution/ one-point/ how-far/ two-throttles/    index.html, lab.js, math.js in each
teacher/      calendar, plans and notes; not linked from student pages
tests/        one Playwright file per lab, plus harness.mjs
docs/         planning and quality records; curriculum.json also feeds the teacher page
```

How to write a lab: `building-a-lab.md`.

## State and privacy

- `localStorage` under `lab:<id>:v<version>` (raise the version when saved data would no longer fit), wrapped in try/catch. If storage is blocked, the page works and says that work will not be saved.
- **Save a copy** writes the saved state to a JSON file; **Open a saved copy** checks the app, lab and version, neutralizes HTML in it, and asks before replacing work (`readCopy`, `tame` in `lab.js`).
- **Copy my work** puts formatted text and plain text on the clipboard with a `copy` event, which works in an embedded page. Inside another site’s page (`framed` in `lab.js`), browsers keep separate storage, and Safari erases it when it quits; the lab says so.
- Nothing is sent anywhere. A teacher sees student work only when students download or print **My work**.
- Presentation mode uses a separate key, so a demonstration never overwrites saved work.

## Teacher information is not secret

The site is static and public. Teacher notes can be kept out of a student's *way* (a separate view, never linked from an investigation) but not out of reach: anyone can read the page source. Real separation needs a login or notes kept outside this repository. This is decision 3.

## Testing

| Layer | Tool | Covers |
|---|---|---|
| Mathematics | `docs/verification/run_all.py` | The numbers and claims the labs rely on |
| Saving | `node tests/saving.mjs` | Copies for every lab; wrong, damaged and doctored files |
| Guidance | `node tests/guidance.mjs` | Every hint names a real question; the “To do” line |
| Canvas | `node tests/canvas.mjs` | Every lab inside a page on another address; copy and paste; saving |
| Playtests | `tests/playtest/` | Simulated students; not a pass or fail test |
| Labs | `node tests/<lab>.mjs` | A complete run with common wrong answers, resuming after reload, console errors, every step at 390 px in light and dark |

Playwright is a development-time tool only. KaTeX still comes from cdn.jsdelivr.net, pinned. The cloud sandbox blocks that host, so page tests serve the same KaTeX version from npm.

## Performance budget

Interactive in under 2 s on a school laptop, 60 fps while dragging, under 150 KB of our own code per investigation, excluding KaTeX and fonts.
