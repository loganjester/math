# Architecture

**Status: proposed. The first table is decision 1 for the teacher; see `decisions.md`.**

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
lab/                          Lab home: investigations by lesson; ?view=teacher adds notes
  shared/
    math/      numeric.js (Euler, RK4, Simpson), poly.js, expr.js     pure functions, no DOM
    view/      plane.js, point.js, vector.js, field.js, table.js      canvas primitives
    ui/        shell.js, steps.js, prompts.js, hints.js, work.js      investigation shell
    lab.css    Calculus Discovery tokens from improper-integrals/
  curriculum.json             copied from docs/ and used to build the index
two-throttles/index.html      one folder per investigation, at the top level like every other tool
fog-walk/index.html
one-point/index.html
tests/                        node --test for math, Playwright for pages
docs/                         planning and quality records
```

Each investigation folder holds `index.html` plus three modules: `definition.js` (text, steps, hints, model answers, teacher notes), `math.js` (its pure functions) and `scene.js` (its canvas).

## Primitives

| Requested | Module | Notes |
|---|---|---|
| CoordinatePlane | `view/plane.js` | Equal scales by default; pan and zoom; crisp on high-density screens |
| DraggablePoint | `view/point.js` | Mouse, touch, arrow keys; 44 px target; announces its position |
| DynamicCurve | `view/plane.js` | Function or parametric; breaks at discontinuities |
| VectorArrow | `view/vector.js` | True scale; an explicit "zero vector" mark |
| ParameterSlider, NumericalTable | `ui/`, `view/table.js` | Table rows are the student's saved trials |
| PredictionPrompt, ConjectureEditor | `ui/prompts.js` | Lock on submit; the original is kept when the student revises |
| HintSequence, EquationReveal | `ui/hints.js` | Records hints opened, for My work |
| InvestigationStepper | `ui/steps.js` | Steps unlock on what the student *did*; a "Move on anyway" link avoids dead ends and is recorded |
| TeacherControls | `ui/shell.js` | Presentation mode, jump to step, set parameters, reset |

## Definition format

```js
export default {
  id: 'fog-walk', version: 1, lessons: [11, 12],
  target: '…',                      // teacher view only
  steps: [
    { id: 'first-walk', role: 'explore', scene: { equation: 'A', h: 1 },
      prompt: '…', done: work => work.walks.length >= 2,
      hints: ['redirect', 'name a quantity', 'one worked move'] },
    { id: 'which-side', role: 'predict', choices: [...], reveal: '…' },
  ],
  teacher: { minutes: {...}, misconceptions: [...], questions: [...] }
}
```

`role` is one of hook, explore, guide, predict, conjecture, formalize, stress, transfer, reflect. A test fails if an investigation lacks a prediction, conjecture, stress test or transfer, or if a formal statement comes before the student's conjecture.

## State and privacy

- `localStorage` under `lab:<id>:v<version>`, wrapped in try/catch. If storage is blocked, the page works and says that work will not be saved.
- Nothing is sent anywhere. A teacher sees student work only when students download or print **My work**.
- Presentation mode uses a separate key, so a demonstration never overwrites saved work.

## Teacher information is not secret

The site is static and public. Teacher notes can be kept out of a student's *way* (a separate view, never linked from an investigation) but not out of reach: anyone can read the page source. Real separation needs a login or notes kept outside this repository. This is decision 3.

## Testing

| Layer | Tool | Covers |
|---|---|---|
| Mathematics | `node --test`, built into Node | Numerical methods against closed forms; the values in `mathematical-design.md` |
| Definitions | `node --test` | Required roles, order, hint count, teacher notes |
| Pages | Playwright | Complete run by mouse and by keyboard, console errors, light and dark, 390 px, 1366×768, reduced motion, storage blocked |

Playwright is a development-time tool only. KaTeX still comes from cdn.jsdelivr.net, pinned. The cloud sandbox blocks that host, so page tests serve the same KaTeX version from npm.

## Performance budget

Interactive in under 2 s on a school laptop, 60 fps while dragging, under 150 KB of our own code per investigation, excluding KaTeX and fonts.
