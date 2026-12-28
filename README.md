# Math Tools

Interactive, single-page tools for calculus classes. Each tool lives in its own folder as one `index.html` file, so it runs in any browser and can be embedded in Canvas.

| Tool | Folder | Live address |
|---|---|---|
| Vector-valued function explorer | `vector-explorer/` | https://loganjester.github.io/math/vector-explorer/ |
| Volumes by slicing | `volumes-by-slicing/` | https://loganjester.github.io/math/volumes-by-slicing/ |
| Area in polar coordinates | `polar-area/` | https://loganjester.github.io/math/polar-area/ |
| Improper integrals: taming infinity (discovery lesson) | `improper-integrals/` | https://loganjester.github.io/math/improper-integrals/ |

The home page, https://loganjester.github.io/math/, lists every tool.

## Adding a new tool

1. Make a new folder with a short, lowercase, hyphenated name (for example `related-rates/`).
2. Put the tool in that folder as `index.html`.
3. Add a line for it to the list in the top-level `index.html` and to the table above, and give it its own section at the end of this README. Keep this README up to date with every change.

Don't rename folders once a tool is linked from Canvas: the address changes and the old links break.

## Embedding a tool in Canvas

Edit a Canvas page, open the HTML editor (`</>`), and paste:

```html
<iframe src="https://loganjester.github.io/math/vector-explorer/"
        width="100%" height="1100" style="border:0"
        title="Vector-valued function explorer" allowfullscreen></iframe>
```

## Vector-valued function explorer

Open it on a specific curve by adding the curve to the address:

```
https://loganjester.github.io/math/vector-explorer/?x=t^2&y=3t-t^2&t0=0&t1=3&t=2
```

`x` and `y` are the formulas, `t0` and `t1` the interval (they can use `pi`), and `t` the starting time. The tool's "Link to this curve" box builds this address for you.

## Area in polar coordinates

Shows the area swept out as θ increases, either inside one curve r = f(θ) or between an outer curve f and an inner curve g, with the integral ½∫r² dθ (or ½∫(f² − g²) dθ) beside it.

- Move θ with the slider, the play button, by dragging on the graph, or with the arrow keys.
- Switch to the sectors view to compare a sum of 1–60 sectors with the exact area.
- Area swept a second time shades noticeably darker (lighter in dark mode), so limits that trace a region twice stand out. Between two curves, any part where g is farther from the pole than f shades red as subtracted area.
- "Useful angles" lists where f = g and where r = 0 on 0 ≤ θ < 2π; click one to use it as a limit.

Type θ as `t` or `theta`, e.g. `1+cos(t)`, `2sin(3t)`, limits like `pi/6`. Recommended Canvas iframe height: 1150.

## Improper integrals: taming infinity

A self-guided discovery lesson for AP Calculus BC (Lesson 8, Jan 6), for students working alone or at their tables. Every station follows the same cycle, shown in a bar at the top of the page: **predict** (a locked-in guess), **explore** (an interactive graph), **check** (instant feedback aimed at common mistakes, with a hint after one wrong try and the solution after two), and **reflect** (writing collected on the **My work** page).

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
| My work | Everything the student did, with download, print-to-PDF and reset |

- Link straight to a station by adding its number to the address, e.g. `improper-integrals/#s3`.
- Answers can be typed exactly (`pi/2`, `1/ln(2)`, `3+3*2^(1/3)`) or as decimals; `inf` means diverges.
- Progress and writing save automatically, but only in each student's browser on that device; nothing is sent anywhere. Some browsers don't save data for pages embedded in another site, so link to this one in a new tab rather than embedding it in Canvas.
- **Keeping notes:** the My work page (last item in the station list) collects every prediction, reflection and table-discussion note, plus (optionally) each check with the student's answer, whether it was correct, the worked solution once reached, and each station's key ideas (definitions, pitfalls, beauty callouts). Students can **download it as a text file** (math written out in plain symbols, e.g. `∫[1 to ∞] 1/x^2 dx`) or **print / save as PDF** (typeset math).
- **Reset everything:** only on the My work page. It asks for a second click, then erases all saved answers, writing and the name in that browser (the light/dark choice is kept).
- Has a light/dark toggle in the top bar. Math is typeset with KaTeX (from jsDelivr) and fonts come from Google Fonts; if those are blocked, formulas show as raw code and the page falls back to system fonts.
- Pacing notes for the 75-minute block are at the bottom of the My work page.
- Design follows the "Calculus Discovery" design system (from Google Stitch): Space Grotesk, DM Sans and JetBrains Mono; teal for the main region, amber for highlights and pitfalls, red for negative area and errors, blue for comparisons and actions, green for correct answers.

## Planning documents

`docs/` holds the plan for Calculus Discovery Lab, a proposed set of investigations for the rest of the course. Nothing from it is live yet. Start with `docs/progress.md`. These files are project records, not student material.
