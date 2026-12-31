# Math Tools

Interactive, single-page tools for calculus classes. Each tool lives in its own folder as one `index.html` file, so it runs in any browser and can be embedded in Canvas.

## By date and lesson

The order follows the MTH 590B calendar, 2026–27. Lessons without a tool are not listed.

| Date | Lesson | Topic | Lab or tool | Folder |
|---|---|---|---|---|
| Wed Dec 2, Fri Dec 4 | 1–2 | Parametric equations: derivatives | [Two throttles](https://loganjester.github.io/math/two-throttles/) (lab) | `two-throttles/` |
| Mon Dec 7 | 3 | Velocity and acceleration vectors | [Vector-valued function explorer](https://loganjester.github.io/math/vector-explorer/) (tool) | `vector-explorer/` |
| Fri Dec 11 | 5 | Area bounded by a polar curve | [Area in polar coordinates](https://loganjester.github.io/math/polar-area/) (tool) | `polar-area/` |
| Wed Jan 6 | 8, Part 1 | Improper integrals, Type I | [The region that never ends](https://loganjester.github.io/math/endless-region/) (lab) | `endless-region/` |
| Wed Jan 6 | 8, Part 2 | Improper integrals, Type II | [The hidden wall](https://loganjester.github.io/math/hidden-wall/) (lab) | `hidden-wall/` |
| After Jan 6 | 8, extra | Improper integrals: review and going further | [Improper integrals: taming infinity](https://loganjester.github.io/math/improper-integrals/) (lesson) | `improper-integrals/` |
| Fri Jan 8 | 9, Part 1 | Arc length | [Straight rods](https://loganjester.github.io/math/straight-rods/) (lab) | `straight-rods/` |
| Fri Jan 8 | 9, Part 2 | Average value | [Level the sand](https://loganjester.github.io/math/level-sand/) (lab) | `level-sand/` |
| Mon Jan 11 | 10 | Introduction to differential equations | [What does an equation know?](https://loganjester.github.io/math/what-it-knows/) (lab) | `what-it-knows/` |
| Wed Jan 13 | 11 | Slope fields | [Twelve flags](https://loganjester.github.io/math/twelve-flags/) (lab) | `twelve-flags/` |
| Fri Jan 15 | 12 | Euler’s method | [Walk in the fog](https://loganjester.github.io/math/fog-walk/) (lab) | `fog-walk/` |
| Wed Jan 27 | 16 | Separable differential equations | [The lost solution](https://loganjester.github.io/math/lost-solution/) (lab) | `lost-solution/` |
| Wed Feb 10 | 21 | Introduction to Taylor series | [One point](https://loganjester.github.io/math/one-point/) (lab) | `one-point/` |
| Fri Feb 12 | 22 | Taylor polynomials centered at x = a | [How far can you trust it?](https://loganjester.github.io/math/how-far/) (lab) | `how-far/` |
| Any time | – | Volumes (not on this course’s calendar) | [Volumes by slicing](https://loganjester.github.io/math/volumes-by-slicing/) (tool) | `volumes-by-slicing/` |

The home page, https://loganjester.github.io/math/, lists every tool. **Labs** are guided investigations that share one design ([how they work](#how-the-labs-work)). **Tools** are graphs to explore freely.

## Lessons 1–2 · Wed Dec 2, Fri Dec 4 · Two throttles

**Parametric equations: derivatives.** Steer a car with separate horizontal and vertical rates, and find what working settings have in common.

## Lesson 3 · Mon Dec 7 · Vector-valued function explorer

**Velocity and acceleration vectors.** Type a 2D parametrization and see the position, velocity and acceleration vectors drawn to true scale as t moves.

Open it on a specific curve by adding the curve to the address:

```
https://loganjester.github.io/math/vector-explorer/?x=t^2&y=3t-t^2&t0=0&t1=3&t=2
```

`x` and `y` are the formulas, `t0` and `t1` the interval (they can use `pi`), and `t` the starting time. The tool's "Link to this curve" box builds this address for you.

## Lesson 5 · Fri Dec 11 · Area in polar coordinates

**Area bounded by a polar curve.** Shows the area swept out as θ increases, either inside one curve r = f(θ) or between an outer curve f and an inner curve g, with the integral ½∫r² dθ (or ½∫(f² − g²) dθ) beside it.

- Move θ with the slider, the play button, by dragging on the graph, or with the arrow keys.
- Switch to the sectors view to compare a sum of 1–60 sectors with the exact area.
- Area swept a second time shades noticeably darker (lighter in dark mode), so limits that trace a region twice stand out. Between two curves, any part where g is farther from the pole than f shades red as subtracted area.
- "Useful angles" lists where f = g and where r = 0 on 0 ≤ θ < 2π; click one to use it as a limit.

Type θ as `t` or `theta`, e.g. `1+cos(t)`, `2sin(3t)`, limits like `pi/6`. Recommended Canvas iframe height: 1150.

## Lesson 8, Part 1 · Wed Jan 6 · The region that never ends

**Improper integrals, Type I.** Move a finish line outward under 1/x² and 1/x, settle with a formula what a table can’t, find the border at p = 1, and see why each end needs its own limit. An optional step leads to the limit comparison test.

## Lesson 8, Part 2 · Wed Jan 6 · The hidden wall

**Improper integrals, Type II.** Get −2 for a region above the axis, stop just before the asymptote, find out why the p rule turns around, and pick out hidden asymptotes in five integrals.

## Lesson 8, extra · After Jan 6 · Improper integrals: taming infinity

**Improper integrals: review and going further.** A longer self-guided lesson for AP Calculus BC. In class, the two shorter labs for Lesson 8, [The region that never ends](https://loganjester.github.io/math/endless-region/) and [The hidden wall](https://loganjester.github.io/math/hidden-wall/), now cover the core of stations 0 to 4. Use this one for review, for the pitfall gallery, or to go further: comparison, n! and Gabriel’s horn. It is for students working alone or at their tables. Every station follows the same cycle, shown in a bar at the top of the page: **predict** (a locked-in guess), **explore** (an interactive graph), **check** (instant feedback aimed at common mistakes, with a hint after one wrong try and the solution after two), and **reflect** (writing collected on the **My work** page).

| Station | Topic |
|---|---|
| 0 · Can infinity have an area? | Predictions for the areas under 1/x and 1/x² |
| 1 · Chasing the tail | Infinite intervals as limits; limit notation |
| 2 · The tipping point | p-integrals on [1, ∞) and (0, 1]; the reflection across y = x |
| 3 · Hidden asymptotes | Interior and endpoint discontinuities; why FTC gives −2 for ∫₋₁¹ 1/x² dx |
| 4 · Both directions at once | ∫ from −∞ to ∞; symmetric versus independent limits; π from the witch of Agnesi |
| 5 · Racing to zero | Integration by parts and L'Hôpital; ∫₀^∞ xⁿe⁻ˣ dx = n! |
| 6 · Deciding without computing | Comparison and the Basel staircase (optional, beyond the AP exam; previews the Integral Test) |
| 7 · Gabriel's horn | Finite volume, infinite surface area |
| 8 · Pitfall gallery | Ten mixed checkpoint problems |
| My work | Everything the student did, with copy for Canvas, download, print-to-PDF and reset |

- Link straight to a station by adding its number to the address, e.g. `improper-integrals/#s3`.
- Answers can be typed exactly (`pi/2`, `1/ln(2)`, `3+3*2^(1/3)`) or as decimals; `inf` means diverges.
- Progress and writing save automatically, but only in each student's browser on that device; nothing is sent anywhere. Inside a Canvas page, Safari erases saved work when the browser quits, so a link to its own tab is safer for work done over several days.
- **Keeping notes:** the My work page (last item in the station list) collects every prediction, reflection and table-discussion note, plus (optionally) each check with the student's answer, whether it was correct, the worked solution once reached, and each station's key ideas (definitions, pitfalls, beauty callouts). Students can **copy it and paste it into Canvas**, **download it as a text file** (math written out in plain symbols, e.g. `∫[1 to ∞] 1/x^2 dx`) or **print / save as PDF** (typeset math).
- **Reset everything:** only on the My work page. It asks for a second click, then erases all saved answers, writing and the name in that browser (the light/dark choice is kept).
- Has a light/dark toggle in the top bar. Math is typeset with KaTeX (from jsDelivr) and fonts come from Google Fonts; if those are blocked, formulas show as raw code and the page falls back to system fonts.
- Pacing notes for the 75-minute block are at the bottom of the My work page.
- Design follows the "Calculus Discovery" design system (from Google Stitch): Space Grotesk, DM Sans and JetBrains Mono; teal for the main region, amber for highlights and pitfalls, red for negative area and errors, blue for comparisons and actions, green for correct answers.

## Lesson 9, Part 1 · Fri Jan 8 · Straight rods

**Arc length.** Lay straight rods along a trail over a hill, find what one short rod is worth, and see why stairs that hug the trail give the wrong length.

## Lesson 9, Part 2 · Fri Jan 8 · Level the sand

**Average value of a function.** Shake a tank of sand flat and find the level: first by eye, then with an integral, then for a curve that goes below the axis.

## Lesson 10 · Mon Jan 11 · What does an equation know?

**Introduction to differential equations.** Test functions against a rule about slope, prove that one follows it at every x, and use a starting value to choose one curve from a family.

## Lesson 11 · Wed Jan 13 · Twelve flags

**Slope fields.** Measure slopes with 12 flags, find the equation behind them, and explain why walkers who start a tenth apart end up nearly 30 apart. Then sketch a solution and match other fields.

## Lesson 12 · Fri Jan 15 · Walk in the fog

**Euler’s method.** Walk by local slope, write a rule for a robot (it runs whatever is typed, right or wrong), shrink the steps, lift the fog, and find a step size that breaks “concave up means too low.”

## Lesson 16 · Wed Jan 27 · The lost solution

**Separable differential equations.** For students who can already separate variables. See typed formulas drawn on the slope field, find out which equations can be separated, why one path stops at x = 1, and which solution the method loses.

## Lesson 21 · Wed Feb 10 · One point

**Introduction to Taylor series.** Build a copy of a sealed function from its derivatives at one point, and find out where the factorials come from.

## Lesson 22 · Fri Feb 12 · How far can you trust it?

**Taylor polynomials centered at x = a.** Find where more terms help and where they hurt, then choose a center that makes an estimate easier.

## Any time · Volumes by slicing

Cut a solid into thin pieces, add up the pieces, and watch the sum close in on the integral. Known cross sections and solids of revolution.

## How the labs work

Eight labs for MTH 590B, each matched to a class meeting. One large graph fills the page, with one step at a time beside it. Students predict, try things, write their own version of the rule, test it on a case chosen to break it, and only then see the formal version.

- **Steps:** an item appears when the one before it is done. “Move on anyway” is always available and is noted on My work. Hints open one at a time, directly under the question they belong to. A “To do” line above the buttons says what is left and jumps to it.
- **Feedback:** predictions are locked but never graded. Checked questions respond to common mistakes, and offer the answer after two misses. Writing is saved, not graded; students can compare it with a sample answer and add a second thought.
- **The ending:** every lab closes with the same two steps. Students first write what they found out, from memory. Then the page shows what they wrote earlier beside the lab’s main ideas, and they mark each idea and fix one thing. A one-page **summary sheet** (rules with their conditions, how to choose, an example, common mistakes) then opens at the top of My work, to print or come back to. Last come three short practice problems, one of which asks them to find a classmate’s mistake and explain it. “Go to the ending,” at the top of every step, jumps there when class time runs short.
- **My work:** collects predictions, first and final answers, number of tries, trials from the graph, writing and key ideas. It is the only place with copy, print, download and Start over.
- **Saving:** work saves by itself, only in the student’s own browser. To hand it in, students press **Copy my work** and paste into a Canvas Text Entry submission, or print it, save a PDF or download text. To finish on another device, or on a shared one, they press **Save a copy** and later **Open a saved copy**. A copy opens only in the lab it came from.
- **Link to a step** by number, e.g. `fog-walk/#3`. Students can open only steps they have reached.
- **For teachers:** `teacher/` has the course calendar, a 75-minute plan for each lab, the matching sections of Stewart (9th edition), likely misconceptions, questions to ask and answers. No student page links to it, but the site is public. Add `?present=1` to a lab’s address for projector mode (larger type, “Show next part” in place of answering) or `?open=1` to preview every step. Both keep their data separate.
- **In Canvas:** make an assignment that accepts Text Entry, and paste the lab’s embed code into the description’s HTML view. The teacher page has a **Copy Canvas code** button for each lab. A lab in Canvas and the same lab in its own tab save separately, and Safari erases embedded work when the browser quits, so students who stop partway should save a copy.
- **Keyboard:** every draggable point can be moved with the arrow keys (Shift for bigger steps).
- The labs share code in `lab/shared/`, so they must be opened from the website, not by double-clicking a file. Tests are in `tests/` (`node tests/fog-walk.mjs`, and so on; they need Playwright).

The class plans are estimates. The labs have not been used with students yet. AI agents playing four kinds of student have worked through the labs (`tests/playtest/`). Their times are in the teacher notes and `docs/quality-report.md`, and they are a rough guide only.

## Embedding a tool in Canvas

Edit a Canvas page, open the HTML editor (`</>`), and paste:

```html
<iframe src="https://loganjester.github.io/math/vector-explorer/"
        width="100%" height="1100" style="border:0"
        title="Vector-valued function explorer" allowfullscreen></iframe>
```

## Adding a new tool

1. Make a new folder with a short, lowercase, hyphenated name (for example `related-rates/`).
2. Put the tool in that folder as `index.html`. A Calculus Discovery lab also has `lab.js` and `math.js`; see `docs/building-a-lab.md`.
3. Add a line for it to the list in the top-level `index.html` and to the table at the top of this README, and give it its own section, both in date order. Keep this README up to date with every change.

Don't rename folders once a tool is linked from Canvas: the address changes and the old links break.

## Planning documents

`docs/` holds the course map, verified mathematics, design notes, decisions and test results for the labs. Start with `docs/progress.md`. These are project records, not student material.
