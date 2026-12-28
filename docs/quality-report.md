# Quality report

## Critique 1: designs, before any code (2026-12-28)

An independent critic simulated a fast clicker, a student with the common misconception and a student who already knows the formula, running the likely wrong answers through code. This is analysis, not student evidence. The orchestrator re-derived the key numbers in `verification/e_design_checks.py`.

| # | Level | Problem in version 1 | Fix in version 2 |
|---|---|---|---|
| 1 | P0 | Throttles: the figure eight crosses itself at the working gate, so two headings are right and the stated answer was wrong | Work at t = π/3; keep the center for the "two slopes" step |
| 2 | P0 | Throttles: slow bursts stayed on the road in any direction | Fixed-distance bursts, heading judged by angle |
| 3 | P0 | Fog Walk: the wrong rule `y + m` produces a neater table than the right one, settling on 2 | Students inspect the robot's steps first; the neat wrong table becomes a warning case |
| 4 | P1 | Fog Walk: flags were unnecessary because the equation was given | Equation hidden; flags are measurements |
| 5 | P1 | Fog Walk: "too high" is impossible at x = 2 for any step size | Walk extends to x = 6; "too high at some stop" |
| 6 | P1 | Fog Walk: hand wobble could swamp the difference between walks | Show degrees missed; compare 2 steps with 8 |
| 7 | P1 | Fog Walk: the 40-minute version dropped the stress test | Stress test is in the core; the repeated halving step is gone |
| 8 | P1 | Fog Walk: axes gave away the forecast | Typed forecasts and a zoomed view |
| 9 | P1 | One Point: students never saw their own wrong coefficients tested | Their guess is the first trial |
| 10 | P1 | One Point: c₅ could be answered by pattern-spotting | Also asks what a change in c₅ does to a meter that is not there |
| 11 | P1 | One Point: a "new" card had already been answered | Replaced with 1, −2, 6, −24, 120 |
| 12 | P2 | One Point: two overclaims, about naming the function and about why ln fails | Reworded |
| 13 | P2 | One Point: too much hand computation for distant centers | Three derivatives by hand; rank the centers first |
| 14 | P2 | Throttles: the prediction came after its answer, and doubling exceeded the range | Predict first, by halving; plot one gate at a time |
| 15 | P2 | Fog Walk: merging paths seem to break uniqueness, and Part 1 was too long | Zoom, extension status, longer estimate |

**Not yet re-critiqued:** version 2 as a whole. That happens on the built pages.

## Mathematical checks

`python3 docs/verification/run_all.py`: all five scripts pass (2026-12-28).

## Browser, accessibility and interaction tests

None. Nothing has been built.
