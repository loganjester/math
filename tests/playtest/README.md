# Playtests by simulated students

Four agents in `.claude/agents/student-*.md` play a lab through its screen and report where they got stuck, what was unclear and how long it took. **They are simulations, not evidence about real students.** A model knows more calculus than a student at the same point in the course, so difficulty is probably understated. Timings come from assumed reading, typing and clicking speeds (`RATE` in `play.mjs`) plus the student's own estimate of paper work. They leave out class discussion, talking with a partner and getting started.

## What the class has met before each lab

Everyone has had a first calculus course: limits, derivatives, the chain rule, implicit differentiation, linearization, integrals, the Fundamental Theorem, substitution, area. This is an assumption from the course's first topics. **Needs teacher review.**

| Lab | Also taught by then | Not yet taught |
|---|---|---|
| Two throttles (Lessons 1 and 2) | Nothing more | Anything about parametric slopes or arc length |
| The region that never ends (Lesson 8, Part 1) | Parametric and polar calculus, vectors; integration by parts and L’Hôpital’s Rule | Improper integrals of any kind, the words converge and diverge for integrals, Gabriel’s horn, the p-test |
| The hidden wall (Lesson 8, Part 2) | The region that never ends, minutes earlier: improper integrals over infinite intervals, converge, diverge, \(1/x^p\) on [1, ∞) | Integrals of functions with vertical asymptotes |
| The region that never ends, step 8 (limit comparison) | Steps 1 to 7 of the same lab | Any comparison test |
| Straight rods (Lesson 9, Part 1) | Parametric calculus, including parametric arc length five weeks earlier; improper integrals | Arc length of y = f(x), average value |
| Level the sand (Lesson 9, Part 2) | Straight rods, minutes earlier | Average value, the Mean Value Theorem for Integrals |
| What does an equation know? (Lesson 10) | Arc length, average value | Anything about differential equations, slope fields, separation of variables |
| Twelve flags (Lesson 11) | Parametric and polar calculus, vectors, improper integrals, arc length, average value; one 40-minute introduction to differential equations: what one is, checking a solution, initial conditions | Slope fields, Euler's method, separation of variables |
| Walk in the fog (Lesson 12) | Slope fields, the day before | Euler's method, separation of variables |
| The lost solution (Lesson 16) | Euler's method, separation of variables | Exponential and logistic models |
| One point (Lesson 21) | Separable equations, exponential and logistic models, geometric series, power series, differentiating and integrating power series | Taylor and Maclaurin series and their coefficient formula |
| How far can you trust it? (Lesson 22) | Taylor series at 0, met one class earlier and still new | Taylor polynomials centered at a, error bounds |

## Rules for the player

1. Know only what your role and the table allow. When you recognize something not yet taught, do not use its name or method. Say in a `note` that a student could not have known it, and answer as your student would.
2. See the lab only through `play.mjs`. Do not open the repo's code, tests, docs or teacher notes: they contain the answers.
3. Commit to your student's own answer, right or wrong, before seeing feedback. Make the mistakes your student would really make; do not invent silly ones. When stuck, do what your student would do: a hint, a guess, “Show me”, “Move on anyway”.
4. Take a `shot` and look at the picture whenever the question depends on the graph, and at least once per step.
5. Log `paper` minutes for thinking and hand work, honestly for your student, not for you. Reading, typing and clicking are timed for you.
6. Log a `note` the moment an instruction is unclear, before working it out. Quote the words. Say what you first took them to mean.
7. Finish with `report`, then `stop`.

## Commands

`<session>` is a name you choose, and `N` is a number shown in brackets by `look`. `start <session> <lab> slow|typical|fast`, then `<session>` followed by: `look`, `shot`, `click N`, `type N text`, `set N value` (a slider), `keys N ArrowRight 5`, `tap X Y`, `drag X1 Y1 X2 Y2`, `paper <minutes> <what>`, `note <text>`, `report`, `stop`.

## Report

For each lab: the `report` table; the steps ranked by difficulty; where you were stuck and what got you out; every unclear instruction quoted with its step, what you took it to mean and better words; anything that gave an answer away; what your student could explain afterward in their own words, and what they still get wrong. Separate what happened from what you suspect. Do not praise.
