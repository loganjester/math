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

## Critique 2: the built labs (2026-12-28)

Independent critics played each built lab in a browser as a fast clicker, a student with common misconceptions, and a student who knows the content. They are simulations, not student evidence. Every finding below was fixed unless marked open, and most now have a test.

| Lab | Most serious problems found | Fix |
|---|---|---|
| Walk in the fog (14 findings) | Half-right rules praised; My work showed evidence the student never collected; careless walking was rewarded; projector mode gave away reveals | Messages name what is wrong; records only what was done; a walk must average within 6°; one part at a time |
| Twelve flags | **P0:** the wrong rule `xy + 1` fits every flag in row y = 1 or column x = 1, and the lab confirmed it | If a wrong rule survives the student's tests, the lab plants a flag that breaks it |
| | Results could be seen before predicting; no sketching; matching could be solved by elimination | Buttons wait for the prediction; new sketching step; no count of correct matches, and "Show me" after two misses |
| Two throttles | Results before predictions; a setting counted while dragging past it; scope unclear | Go waits; the dot must rest; labeled as slope only, with a stopping point in the teacher notes |
| One point | `!` could not be typed; correct rounded answers got "Not yet"; little about series | `!` works in every lab; "Right idea, but rounded"; new questions on the next terms and general term of sin x |
| How far can you trust it? | Sweeping the slider "found" the answers; wrong suspects seemed confirmed; too long, with the day's topic starting late | A degree counts on release; a reply to each suspect; three writing prompts removed, step 8 optional, students compute the derivatives at 4 |

**Open**
- How far can you trust it? still spends four short steps at center 0 before the day's topic. The teacher notes say how to start at step 5.
- Two throttles does not cover arc length or vectors, which share Lessons 1 and 2.
- The fixes were tested by the builder. No critic has played the labs again since.

## Critique 3: The lost solution (2026-12-29)

One independent critic played it as a careful student, a guesser, a student who knows the method, on a phone, and by keyboard. No P0; 5 P1 and 7 P2, all addressed, most with a test. It is a simulation, not student evidence.

| Level | Problem | Fix |
|---|---|---|
| P1 | The success message in step 3 stated the method just before students write it | It now confirms the curves only; the method is in “Show me” and the sample answer |
| P1 | `C - 4x^2` refused with wrong advice | C is accepted at either end |
| P1 | Unreadable answers never unlocked “Show me” | They count as tries |
| P1 | `x = 3` accepted as the constant solution y = 3 | Only `y =` or `y(x) =` may come before the formula |
| P1 | The first prediction accepted only numbers, so “never gets there” was refused | Words are allowed |
| P2 | Misleading messages for rounded and near-zero answers; a definition of general solution that step 8 contradicts; a curve drawn short of its ends; the walk's readout leaking into the next step; the transfer question giving away the lost solution | Fixed |
| P2 | Too long for 75 minutes | Two prompts are optional; the teacher notes name a stopping point after step 9. **Still full; watch it in class** |

## Playtests by simulated students (2026-12-29)

Eight AI agents played the labs through the screen only, two per kind of student. **This is not evidence about real students.** Minutes combine assumed reading, typing and pointing speeds with the agents' own guesses for paper work. They leave out class discussion, and were taken **before** the changes below. Models know more calculus than the students they play, so difficulty is probably understated.

| Lab | Strong | Typical | Struggling | Careful reader learning English |
|---|---|---|---|---|
| Twelve flags | 30 | 63 | 43, skipped steps | 75 |
| Walk in the fog | 29 | 64 | 54, skipped a step | 72 |
| The lost solution | 34 | 84 | 71, skipped parts | 92 |
| One point | 24 | 46 | 89 | 94 |
| How far can you trust it? | 34 | 65 | 91 | 108 |
| The region that never ends | – | 31 | – | 46 |
| The hidden wall | – | 40 | – | 64 |
| Two throttles | 29 | 55 | 104 | 101 |

| Found | Changed |
|---|---|
| Hints for finished questions, or for things not yet shown | Hints are tied to questions |
| Gray Next with no visible reason | “To do” line that names what is missing and goes there |
| Tasks that did not name the button, the goal or the form of the answer | Reworded in all six labs |
| Idioms and undefined words: jammed, sealed, microscope, suspect, cheapest | Plainer words, mostly; “seal” remains as a button name |
| Boxes refusing honest answers such as unsimplified expressions or √ | Accepted, with messages that name the box |
| Labs too long for slower students | More optional steps (`decisions.md`) |
| On a phone, My work opened to an empty screen | Fixed; tested in `saving.mjs` |

**Still open:** strong students finish in about half an hour, and slower ones may not finish in 75 minutes. The shortened labs have not been timed again.

**Replay after rewording.** One careful-reader agent went back to 15 of the steps that had caused trouble. Four were fully clear and the rest had smaller problems: a formula shown as raw code in One point (introduced by the rewording, never live), some unclear phrases, and hints or “To do” lines that did not fit. The unclear instructions, hints and “To do” lines were then fixed. The lab tests now stop if raw math code shows. That last round has not been replayed.

**The two improper integrals labs.** Played by a typical student and a careful reader, one run each. Fixed after the runs: areas were computed from an unrounded slider value (0.4988 shown where 0.5 was right); tables rounded up to the limit; the table task counted p = 1.1 as growing forever; “Yes.” after −2 looked like approval; ∫₀⁹ (x−1)^(−2/3) dx accepted 9 from students who ignored the wall, so it now asks for each piece; feedback named the wrong item in a two-choice question on the first miss; idioms and “next to the graph” reworded. The two times for The hidden wall subtract minutes the player lost working the menus. **Not replayed since.** Both labs together take a typical student about 70 minutes with no discussion, so they do not both fit in one 75-minute class.

**The new endings.** A careful reader and a struggling student each played four of them (2026-12-29), without playing the lab first. The two steps took them 19 to 29 minutes, against 12 in the plans. Afterward the summary went from two boxes to one, How far’s Problem 1 got shorter, and unclear wording was fixed. Not timed again. No wrong mathematics and no correct answer refused. Known limit: the main ideas appear one step before the problems, so students can go back to them.

**The Lesson 9 and 10 labs.** Played on 2026-12-30 by four simulated students, one run each, with no discussion. Minutes:

| Lab | Strong | Typical | Careful reader learning English | Struggling |
|---|---|---|---|---|
| Straight rods | 25 | 41 | 61 | 102 |
| Level the sand | 19 | 35 | 54 | 106 |
| What does an equation know? | 19 | 35 | 60 | 89 |

| Found | Changed |
|---|---|
| Two rod joints close together could not be pulled apart, and one student had to skip the step | Joints push each other; tested |
| A correct answer typed as 4 2/3 was refused | Mixed numbers and √3 without parentheses work in every lab |
| “The stairs get as close to the trail as the rods do” is false | “as close as you like” |
| “You cannot just add C” had no condition (false for y′ = 2x) | Limited to equations with y on the right side |
| A “wrong” choice, the slope at every point, does pick out one curve | Replaced |
| Problem 1 of Lesson 10 never said “find,” beside a graph of a different equation | Reworded; empty graph |
| Wrong choices too easy to rule out; a graph or feedback that gave an answer away | Rewritten in seven questions |
| Four feedback messages that were wrong or could never appear | Fixed; `guidance.mjs` now looks for hidden feedback in number questions in every lab |

The mathematics researcher checked the finished labs and found no wrong answer key. The labs have not been replayed since the fixes. **Open:** struggling students need about twice the class time.

## Mathematical checks

`python3 docs/verification/run_all.py`: all ten scripts pass (2026-12-30). Each lab test also checks the numbers its lab uses.

## Browser tests

All sixteen pass (2026-12-30): `endless-region`, `hidden-wall`, `straight-rods`, `level-sand`, `what-it-knows`, `twelve-flags`, `fog-walk`, `lost-solution`, `one-point`, `how-far`, `two-throttles`, `teacher`, `saving`, `guidance`, `canvas`, `sheet`. Each lab test plays the lab to the end with common wrong answers, checks My work and console errors, and opens every step at 390 px in light and dark. All but Twelve flags also check resuming after a reload. `teacher` checks that every lab has notes, a README entry and a home page entry, and that no link is broken.

## Not tested

- Students. All timings are estimates.
- The real Canvas. `canvas.mjs` uses a stand-in page on another address.
- A real phone, tablet, projector or screen reader, and browsers other than Chromium.

## Live site

Checked 2026-12-29 after merging to `main`: the home page, the five labs built by then, the teacher page and `improper-integrals/` load without errors, with the real fonts and KaTeX.

## Check against the textbook

2026-12-28, on the teacher's Mac: labs compared with Stewart, 9th edition, Sections 9.2, 10.2, 11.10 and 11.11 (text only, not figures). No mathematical conflicts found. Two names added to match the book: “direction field” in Twelve flags and “Taylor’s Inequality” in How far can you trust it? After those edits, all six browser tests and all five verification scripts passed.
