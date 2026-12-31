# Discovery design

> **These are the designs from before building.** Each two-part design became one lab per class meeting, and steps changed during building and testing. The labs themselves are the current version.

**Status: proposed.** Numbers come from `mathematical-design.md`, where each is checked by code. Times are estimates; no student has tried these yet. This is the second version: an independent critique of the first found 15 problems, listed with their fixes in `quality-report.md`.

Part 1 details the three vertical-slice investigations, in recommended build order. Part 2 maps and ranks the rest.

How the nine functions in the brief appear: *hook, explore, guide, predict, conjecture, formalize, stress, transfer, reflect* are tagged on each step. They are not nine screens.

---

# Part 1. The first three

Three different kinds of doing:

| | Fog Walk | One Point | Two Throttles |
|---|---|---|---|
| Lessons | 11, 12 | 21, 22 | 1, 2 (leads to 3, 4) |
| Student's job | Navigate with only local information | Build a copy from sealed data | Steer with two separate controls |
| How evidence is made | Walks taken, and a robot running the student's own rule | Dials, meters, and one-shot builds | Throttle settings saved at gates |
| Big idea | Local slope, applied repeatedly, approximates a solution | Derivatives at one point force the coefficients | Slope is a ratio of rates; speed is a separate fact |

## 1. Fog Walk (Lessons 11 and 12)

### Designs considered

| | Interaction | Verdict |
|---|---|---|
| A | **Fog.** You see the slope only where you stand. Walk to x = 2. Then program a robot to do it. | **Chosen for Part 2.** Students need a method, so they invent one. |
| B | **Flags.** You get a limited number of slope readings, placed anywhere, to forecast where walkers end up. | **Chosen for Part 1.** The budget rewards seeing structure in the equation. |
| C | Sketch a curve over a complete slope field; the page scores the fit. | Rejected. Existing applets do this, and the field has already done the thinking. |

### Part 1: Twelve flags (Lesson 11, core 35–40 min)

The slope rule is y′ = x + y, but **students are not told it**. Three walkers start at x = 0, at heights −0.9, −1 and −1.1.

1. **Hook / predict.** "They start a tenth apart. How far apart will they be at x = 5?" Students type three heights, so the axes give nothing away. (True heights: 8.84, −6, −20.84.) A zoomed view near x = 0 shows that there really are three walkers.
2. **Explore.** An empty plane and 12 flags. A flag measures the slope where it is planted.
3. **Conjecture.** "What rule is setting these slopes?" Students type a rule and spend a flag to test it somewhere new. A flag spent testing is a flag not spent exploring, so placement matters.
4. **Guide.** "Without using a flag, name a whole *line* of places that share one slope." Then: "Is there a line whose own slope matches every flag planted on it?" Target: y = −x − 1, where the slope is −1. A walker who starts there never leaves.
5. **Reveal and compare.** The full field appears, then the three walkers go, beside each student's typed forecast.
6. **Formalize.** The words *slope field* and *solution curve*; a solution is tangent to every segment it touches. Students check by substitution that y = −x − 1 satisfies the equation.
7. **Transfer.** Four fields, four equations, no computing allowed: which one feature rules out each wrong match?
8. **Extension, stress.** "Can two walkers ever collide?" Going left, these paths look merged by x = −3, but zooming in always separates them. Uniqueness is stated as a theorem with its hypothesis; y′ = 3y^(2/3) shows why it needs one.

### Part 2: Walk in the fog (Lesson 12, core 35–40 min)

Equation: y′ = x − y, start (0, 1), goal x = 2. True height there: 1 + 2e⁻² ≈ 1.2707. Students are not told that a formula exists.

1. **Hook / predict.** Fog everywhere except a short slope mark underfoot. "Where will you be when x = 2?" Place and lock a flag. Many will look downhill, since the path starts at slope −1; it turns at x = ln 2.
2. **Explore.** Drag the end of your next step. The page does **not** snap to the slope, but it shows how many degrees each step missed the mark by. One partner walks in 2 steps, the other in 8. "You both followed the marks. Why did you land in different places?" This question appears only if both walks stayed close to their marks.
3. **Conjecture as a program.** "Give a robot a rule so that it needs no eyes." Two blanks:
   - `next y = ______`, typed using `x`, `y`, `m` (a slope reading) and `h` (step width)
   - *Read the slope:* once at the start / again at every stop

   **The robot runs whatever is typed, right or wrong.** Its first run is at h = 1, where the common slip `y + m` looks perfect.
4. **Guide: inspect the robot.** Run it at h = ½. At each stop the page draws the slope mark beside the step the robot took, and students enter both slopes for the first three stops. With `y + m` the robot's first step has slope −2 against a mark of −1. Students revise before going on.
5. **Guide: how good is it?** Halve h repeatedly. The table fills with the student's own runs: 1.0000, 1.1250, 1.2002, 1.2361, 1.2536. "Nobody has told you the true height. What do you think it is?" The jumps shrink by about half, so the remaining gap is about the size of the last jump. **Then a warning case:** the slip `y + m` gives 1, 1.5, 1.75, 1.875, an even neater table that settles on 2, which is wrong. *A table that settles does not prove the rule is right.*
6. **Predict.** Before the fog lifts: "At its third stop, whose slope does the robot use: the true curve's at that x, or that of a different curve?"
7. **Reveal.** The fog lifts. Behind the robot's trail, the solution curve through *every* stop is drawn. Each step leaves along a new curve. This targets a documented misconception (`research-landscape.md`, section 2).
8. **Stress.** The robot landed low every time. Why? Most students will say: *the curve is concave up.* The walk now extends to x = 6. "Find a step size that makes the robot land **too high** at some stop." At h = 1.5 the first stop is low (−0.5 against 0.95) and the second, at x = 3, is high (2.5 against 2.10), although the true curve is concave up throughout. The robot fell to where the *other* curves bend down. Also available: h = 1 is smooth and wrong; h = 2.5 blows up.
9. **Formalize.** yₙ₊₁ = yₙ + h·f(xₙ, yₙ), named Euler's method and set beside the student's robot rule. Three labels: *observed* (error at a fixed x roughly halves), *derived* (tangent-line step), *theorem* (error of order h when f is C¹ near the solution). A note says that errors shrinking along the walk is a feature of this equation, not of the method.
10. **Transfer.** One two-step estimate by hand, without the robot. Then y′ = y², y(0) = 1: the robot reports a height at x = 1 of 2.6, then 6.1, then 30.4 as h goes 0.5, 0.1, 0.01. "Should you believe any of them? What test would tell you?"
11. **Reflect.** "Which of your ideas survived the fog lifting, and which did not?"

**Hints for step 3.** (1) Stand at a stop. What two things do you know there? (2) A slope of 3 means 3 up for each 1 across. How far across is this step? (3) From (0, 1) with slope −1 and width 0.5, the change in height is −0.5. Now write that with letters.

**40 minutes:** steps 1–9, with 10 and 11 as homework. **75 minutes:** all of Part 2, or Part 1 followed by Part 2 through step 5.

---

## 2. One Point (Lessons 21 and 22)

### Designs considered

| | Interaction | Verdict |
|---|---|---|
| A | **Sealed function.** You are given only derivative values at one point and must build a copy with coefficient dials. | **Chosen** as the core. |
| B | **Two camps.** Fit a curve by eye, then put the fits under a microscope and argue about "best". | **Chosen** as the opening. It gives a reason to care about one point. |
| C | Degree slider on a finished polynomial. | Rejected as the core: it exists everywhere and does the building for students. Used only after students have built one. |

### Part 1: The sealed function (Lesson 21, core 35–40 min)

1. **Hook / explore.** sin x on [−π, π]. Four sliders for a cubic. "Make the best copy you can." Save it. No score is shown.
2. **Predict.** A rival copy appears: worse at the ends, no formula given. "At x = 0.1, whose is closer, and by roughly what factor?" The microscope zooms in at 0. A good interval fit misses by about 0.014; the rival misses by 0.00000008. At x = 3 the interval fit wins, 0.09 to 1.64. **Table question: which one is "best"?** The answer is that it depends on the job. The rival's maker saw *only the point x = 0*.
3. **Explore.** The curve is sealed. A card gives f(0), f′(0), f″(0), f‴(0), f⁗(0) = 1, 2, 4, 8, 16. Students write the five coefficients they expect. (Many will write 1, 2, 4, 8, 16.)
4. **Guide.** Now five meters show *their* polynomial's own derivatives at 0. **The first trial is their own guess.** The naive guess reads 1, 2, 8, 48, 384 against the card's 1, 2, 4, 8, 16. Two more trials to record: change one coefficient and note which meters move; set every coefficient to 1 and read the meters. Then match the card. Coefficients can be typed as fractions, since 4/3 and 2/3 are needed.
5. **Conjecture.** "The card has a fifth value, 32, but the lab has no meter for it. If c₅ went up by 0.1, how far would the missing meter move? Now give c₅ and say why." (12; 32/120.) A student who only spotted the factorial pattern still has to say what the 120 *does*.
6. **Formalize.** Students differentiate c·x⁵ one tap at a time, filling in each factor, and see 5·4·3·2·1. Why do the lower and higher terms not interfere at 0? That step is a proof, and it is labeled as one.
7. **Unseal.** The curve appears with the student's polynomial on it. "You were told about one point. How far did your copy hold?"
8. **Stress.** Two new cards, coefficients typed, no meters: derivatives 1, 1, 1, 1, 1 and derivatives 1, −2, 6, −24, 120. The tame-looking card gives fractions; the wild one gives 1, −2, 3, −4, 5. "Name *a* function that fits each card. Is it the only one?" It is not: five numbers fix the polynomial, not the function.
9. **Reflect.** "In step 3 you wrote ___. What would you tell that person?"

### Part 2: How far can you trust it? (Lesson 22, core 30–40 min)

1. **Predict.** ln(1 + x) at x = 1.1. Errors for degrees 1, 3, 5, 10: 0.358, 0.197, 0.153, 0.129. "Degree 20 will be…?" Lock.
2. **Explore.** Run it: 0.172 at degree 20, 1.22 at degree 50. Students map where more terms help and where they hurt, by dropping test points on the x-axis.
3. **Conjecture and stress.** For ln(1 + x) there is a good suspect: the function blows up at −1. So try 1/(1 + x²), which is smooth everywhere on the real line: at x = 1 the error is exactly ½ at every degree. The obstacle can be invisible on the graph (extension: it is at ±i). Then sin x at x = 6, which gets worse until degree 5 and then becomes excellent. **Neither a few good degrees nor a few bad ones settle convergence.**
4. **Predict, then explore: move the center.** Estimate √4.2 to within 0.001. Rank the centers 1, 2.25, 4 and 9 from best to worst, then run them. Students supply the first three derivative values at each center they try and the page continues the pattern. Degree needed: 1 at center 4, 7 at center 9, 12 at center 2.25. At center 1 the page can only show the errors growing; the reason is given, not claimed from the picture.

5. **Formalize.** Tₙ centered at a, with (x − a)ⁿ; the error term stated with its hypotheses. Whether Lagrange error is required or optional depends on the teacher's course scope.
6. **Transfer.** "Estimate ln 1.5 to within 0.001 as cheaply as you can. Say what you counted as cost." Several answers are defensible: center 1 (degree 6), center 2 (degree 4, but you must know ln 2), or −ln(2/3) (degree 5).
7. **Reflect.** One sentence: what does a function's behavior at one point tell you, and what does it not?

**Hints for step 5 of Part 1.** (1) Look at the trial where you moved one coefficient. (2) When c₄ goes up by 1, meter 4 goes up by 24. What would do that for c₃? (3) Differentiate x⁵ five times.

---

## 3. Two Throttles (Lessons 1 and 2)

### Designs considered

| | Interaction | Verdict |
|---|---|---|
| A | **Drive.** Separate horizontal and vertical throttles, a track to follow, and gates. | **Chosen.** Students must combine two rates into one direction. |
| B | **Detective.** Frozen photos of a moving particle; work out the tangent from clues. | Rejected: it reduces to exercises with a story. |
| C | **Etch.** Draw x(t) and y(t) separately to produce a target path. | Held for a second investigation. Excellent for covariation, too much for the tangent idea. |

**Drive in bursts, not in real time.** Students set both throttles, press Go, and the car moves a short way. Real-time steering would reward reflexes, exclude keyboard users and hide the reasoning.

Track: x = 3 sin t, y = 2 sin 2t, a figure eight. Throttles run from −5 to 5. The gate for steps 2–6 is at t = π/3, the point (2.60, 1.73), where the road's slope is −4/3. It is deliberately not the center, where the road crosses itself and two headings are correct. **Each burst covers the same distance along the heading, whatever the speed,** and the page shows how long it took. Heading is judged by angle, within 3°, so creeping slowly in a wrong direction does not pass.

1. **Hook / explore.** Drive from the start to the gate, a few bursts, no instructions beyond the two throttles.
2. **Predict.** At the gate, a setting that works is given: 1.5 across, −2 up. "Your partner halves both throttles. Same road, or off it?" Then run it.
3. **Guide.** "Find two more settings that keep you on the road, as different as you can make them." Saved to a table with the time each burst took.
4. **Conjecture under constraint.** The horizontal throttle is jammed at 0.9, and there is **one** try. (−1.2. Subtracting, copying or matching sizes all miss by more than 3°.) Then it is jammed at −1.5. The answer, +2, drives *up and backward* along a road of negative slope, which catches "negative slope means going down".
5. **Conjecture.** In the student's own words: what must two throttle settings share for the car to follow the same road, and what may differ?
6. **Reveal.** The settings saved *at this gate* are plotted as points: horizontal throttle across, vertical throttle up. They lie on a line through the origin. Slope is the direction to the point; speed is the distance to it. This is the velocity vector, met before it is named.
7. **Formalize.** Δy/Δx = (Δy/Δt)/(Δx/Δt), then the limit, with the condition dx/dt ≠ 0. Horizontal and vertical tangents follow, *with* the condition that the other rate is not zero.
8. **Stress A.** Now the center. "Find a setting that keeps you on the road. Now find one that is *not* a multiple of it." Slopes 4/3 and −4/3 both work. Slope belongs to a moment, not a place.
9. **Stress B.** "Both throttles read zero. What does the road look like there?" Predict for three cars, then watch: (t³, t³) pauses on a straight road, (t³, t⁶) pauses on a smooth curve, (t², t³) makes a cusp. 0/0 means *look closer*, not *no tangent*.
10. **Transfer.** A pebble in a tire: x = t − sin t, y = 1 − cos t. When is it rising at slope 1? (t = π/2 on the first turn.) What happens when it touches the road?
11. **Extension: which way does the road bend?** Students often propose (d²y/dt²)/(d²x/dt²). Test it on x = 3 cos t, y = 2 sin t at t = π/4: it gives +0.67 on a road that plainly bends down (true value −0.63).
12. **Reflect.** "Two cars follow the same road. What must be equal, and what need not be?"

**Core:** steps 1–7, 30–35 min. Steps 8–10 fill a 75-minute meeting. The existing `vector-explorer/` is the natural next stop for Lesson 3.

---

# Part 2. Opportunity map

Every teaching lesson, with at least two different interactions considered.

| Lesson | Working title | Option 1 | Option 2 | Leaning |
|---|---|---|---|---|
| 2, 9 | Arc Length Laboratory | Lay a fixed supply of straight rods along a curve; choose where to put them | Read only the speedometer on a trip and recover the distance | Speedometer for 2, rods for 9. Retraced path as the stress case |
| 3 | Motion Vector Studio | Steer a puck using only acceleration | Given a path, place the acceleration arrow, then test it | Steer the puck. Extends `vector-explorer/` |
| 4 | Radar Sweep | Two throttles again, now dr/dt and dθ/dt | Predict horizontal tangents from the r–θ graph, then check | Throttles: transfer from investigation 3 |
| 5 | Polar Area | Guess where the ½ comes from using sectors; then find limits that sweep once | Reshape a region without changing its area | `polar-area/` covers most of this. Add predictions, not a new app |
| 8 | Improper integrals | Built | | Split into two labs 2026-12-29: `endless-region/` (Type I), `hidden-wall/` (Type II). Limit comparison added 2026-12-30 |
| 9 | Average Value | Level sand in a tank by moving one partition | Bid on a height; see surplus and deficit area | Bidding, with signed area as the stress case |
| 10 | What does an equation know? | Audition candidate functions against a rule | Match real processes to rules about rate | Auditions, then matching |
| 16 | The Lost Solution | Sort equations by whether x and y can be separated, then find what division lost | One start point at a time: which branch, and where does the solution end? | Combine; equilibrium and domain as stress |
| 17 | Equal Times, Equal Factors | Measure a hidden process, choose when to sample, find k | Dilution: remove a fixed fraction and refill | Sampling |
| 18 | Growth Model Arena | Early data fit two models equally; pay for later data | Drive P by choosing dP/dt from the parabola | Both; about the exponential's limits and K/2 |
| 19 | Infinite Sum Machine | Pour fractions into a container; predict overflow | Adversary: opponent names a tolerance, you name how many terms | Adversary: it is the real definition |
| 19, 20 | Power Series Laboratory | Turn r into x: which x keep the machine stable? | Build new series from 1/(1 − x) using only allowed moves | Building with moves for 20 |
| 21, 22 | One Point | Detailed above | | In the slice |

## Ranking

Scores 1–5; judgment, not measurement. *Gap* is how poorly existing tools serve the idea. *Cost* 5 = most work.

| Investigation | Discovery | Instructional value | Gap | Cost | Notes |
|---|---|---|---|---|---|
| **Fog Walk** | 5 | 5 | 4 | 4 | Next up on the calendar |
| **One Point** | 5 | 5 | 3 | 4 | Hardest idea in the course to motivate on paper |
| **Two Throttles** | 5 | 4 | 4 | 3 | Lessons 1–2 appear to be over; use for review and next year |
| Growth Model Arena (18) | 4 | 5 | 4 | 3 | Reuses the Fog Walk field |
| Infinite Sum Machine (19) | 4 | 5 | 3 | 2 | Prepares for One Point |
| The Lost Solution (16) | 4 | 4 | 4 | 3 | Reuses the field |
| Motion Vector Studio (3) | 4 | 4 | 3 | 3 | |
| What does an equation know? (10) | 3 | 4 | 3 | 2 | Small |
| Arc Length Laboratory (2, 9) | 4 | 4 | 3 | 3 | |
| Average Value (9) | 3 | 4 | 3 | 2 | Small |
| Equal Times, Equal Factors (17) | 3 | 4 | 2 | 2 | |
| Power Series Laboratory (20) | 3 | 4 | 3 | 3 | |
| Radar Sweep (4) | 4 | 3 | 5 | 2 | Cheap once Two Throttles exists |
| Polar Area additions (5) | 2 | 3 | 1 | 1 | Mostly built |

---

# Part 3. The Lost Solution (Lesson 16, Wed Jan 27, 75 min)

**Status: approved and built 2026-12-29** as `lost-solution/`, with 11 steps. Stewart 9.3; AP 7.6 and 7.7. Checked in `verification/f_lost_solution.py`. This is the design as proposed; the build differs in two ways. The family in step 2 is y² = x³ + C and the equation to undo is y′ = −4x/y, because y′ = x/y through (0, 2) is Exercise 21 in Section 9.3. Adding C at the end has its own step.

**Target.** If the rate is a function of x times a function of y, the equation can be undone like a chain rule. The starting point then picks the constant, the branch and the interval, and dividing can lose a solution.

### Designs considered

| | Interaction | Verdict |
|---|---|---|
| A | **Undo it.** Differentiate curves such as y² = x² + C, then get only the differential equation and work back to the curves | **Chosen for the first half.** Students find the method themselves, and it explains why dy and dx can be "separated" |
| B | **Your formula against the field.** Drag a start point, type C, and see the student's formula drawn over the true path | **Chosen for the second half.** Wrong C, wrong branch and the lost solution all show up on the graph |
| C | Drag algebra tiles to separate the variables | Rejected. It practices the steps without giving a reason for them |

### Steps

1. **Hook.** Three starting points for y′ = 2xy²: (0, 1), (0, −1) and (0, 0). Sketch where each path goes.
2. **Explore.** Differentiate y² = x² + C and get y′ = x/y. Then the reverse: given a new equation, find the curves it came from.
3. **Conjecture.** Sort four equations into "can be undone this way" and "cannot," including y′ = x + y from Twelve flags. Write the test in your own words.
4. **Guide.** Undo y′ = 2xy². The student's own formula is drawn on the field. Adding C at the end visibly misses the field.
5. **Predict, stress.** From (0, 1) the formula is 1/(1 − x²). It gives −1/3 at x = 2. Does the path get there? It does not: it leaves the graph at x = 1.
6. **Stress.** From (0, −1) the same equation gives −1/(1 + x²), good for every x. From (0, 0) no value of C works. Find that solution, and the line of algebra that lost it.
7. **Name it.** Separable equation, general and particular solution, interval of the solution. By hand, with work shown.
8. **Transfer.** y′ = (y − 3)cos x with y(0) = 1. The absolute value matters: y = 3 − 2e^(sin x). Which constant solution was lost?
9. **Reflect.** Leads to Lesson 17: what if the rate depends only on y?

**Compared with the book.** Section 9.3 justifies the method with the chain rule after stating it, and mentions the lost solution y = 0 in one example. The lab makes both of these the students' own discoveries. None of its equations is a worked example in 9.3.

**Reuses** the slope field and equation reader. New: drawing a typed solution that stops at its interval's end.

**Teacher to decide:** the calendar calls Lesson 16 "PART 2." If Part 1 (perhaps in Lesson 10) already taught separating variables, steps 2 to 4 become a five-minute warm-up and the time goes to steps 5 to 8.
