# Curriculum map: MTH 590B, Winter 2027

Textbook: Stewart, *Calculus: Early Transcendentals*, 9th edition. The same data, in machine-readable form, is in `docs/curriculum.json`.

Dates, meeting lengths, topics and homework are from the teacher's one-page summary (Periods 1 and 2). Discovery targets, prerequisites and misconceptions are proposals based on the mathematics, not on classroom data.

## Calendar

| Lesson | Date | Minutes | Topic, as printed | Homework | Lab |
|---|---|---|---|---|---|
| 1 | Wed Dec 2 | 40 | Parametric Equations: differential calculus and arc length PART 1 | HW 1 WebAssign | `two-throttles/` |
| 2 | Fri Dec 4 | 75 | Parametric Equations: differential calculus and arc length PART 2 + Intro to Vectors | HW 2 CANVAS | `two-throttles/` |
| 3 | Mon Dec 7 | 40 | Velocity and acceleration vectors | HW 3 CANVAS | – |
| 4 | Wed Dec 9 | 75 | The Differential Calculus of Polar Coordinates | HW 4 WebAssign | – |
| 5 | Fri Dec 11 | 75 | Area bounded by a polar curve | HW 5 WebAssign | – |
| 6 | Mon Dec 14 | 75 | REVIEW for TEST 1 | REVIEW for TEST 1 | – |
| 7 | Wed Dec 16 | 75 | TEST 1 | Enjoy the break! | – |
| 8 | Wed Jan 6 | 75 | Improper Integrals PART 1, PART 2 | HW 6 WebAssign, HW 7 WebAssign | `endless-region/`, `hidden-wall/`; more in `improper-integrals/` |
| 9 | Fri Jan 8 | 75 | Arc Length and Average Value | HW 8 WebAssign | `straight-rods/`, `level-sand/` |
| 10 | Mon Jan 11 | 40 | Introduction to Differential Equations | HW 9 WebAssign | `what-it-knows/` |
| 11 | Wed Jan 13 | 75 | Slope Fields | HW 10 WebAssign | `twelve-flags/` |
| 12 | Fri Jan 15 | 75 | Euler's Method | Read materials in Module Lesson 16 | `fog-walk/` |
| 13 | Wed Jan 20 | 75 | REVIEW for Test 2 (MLK 1/18) | HW 11 WebAssign | – |
| 14 | Fri Jan 22 | 75 | TEST 2 | REVIEW for TEST 2 | – |
| 15 | Mon Jan 25 | 75 | HOS Day? Place holder….we will adjust… | – | – |
| 16 | Wed Jan 27 | 75 | Solving a Separable Differential Equation and Initial Value Problems PART 2 | HW 12 WebAssign | `lost-solution/` |
| 17 | Fri Jan 29 | 75 | Exponential Growth and Decay | HW 13 WebAssign | – |
| 18 | Wed Feb 3 | 75 | Logistic Growth Models (Dept Day 2/1) | HW 14 WebAssign | – |
| 19 | Fri Feb 5 | 75 | Introductions to Geometric Series and Power Series | HW 15 Amplify | – |
| 20 | Mon Feb 8 | 40 | Differentiating and Integrating Power Series | HW 16 Amplify | – |
| 21 | Wed Feb 10 | 75 | Intro to Taylor series | HW 17 Amplify | `one-point/` |
| 22 | Fri Feb 12 | 75 | Taylor Polynomials centered at x=a | HW 18 Amplify | `how-far/` |
| 23 | Wed Feb 17 | 75 | REVIEW for TEST 3 (no classes 2/15) | REVIEW for TEST 3 | – |
| 24 | Fri Feb 19 | 75 | TEST 3 | REVIEW for TEST 4 | – |
| 25 | Mon Feb 22 | 40 | REVIEW for TEST 4 | REVIEW for TEST 4 | – |
| 26 | Wed Feb 24 | 75 | REVIEW for TEST 4 | REVIEW for TEST 4 | – |
| 27 | Fri Feb 26 | 75 | REVIEW for TEST 4 | REVIEW for TEST 4 | – |
| 28 | Mon Mar 1 | 80 | Test 4: Cumulative Final Exam | Enjoy the break! | – |

Lesson 16 is labeled "PART 2"; the teacher confirmed that students can separate variables by then. No classes on January 18, February 1 or February 15. The Lesson 13 and 14 homework entries look swapped (HW 11 on the review day, "Review for Test 2" on the test day), which may be intended.

## Alignment

Stewart sections were read from the 9th edition’s contents page. AP numbers without a star were seen with their titles in a search excerpt from a named source; a star (\*) means not confirmed. See "How the numbers were checked".

| Lesson | Topic | Strand | Builds on | AP topics | Stewart 9e | Existing tool |
|---|---|---|---|---|---|---|
| 1 | Parametric equations, differential calculus, arc length (shared across 1–2) | A | – | 9.1, 9.2 | 10.1, 10.2 | – |
| 2 | Parametric equations, differential calculus, arc length (shared across 1–2); Introduction to vectors | A | 1 | 9.3, 9.4 | 10.2, 12.2 | – |
| 3 | Velocity and acceleration vectors | A | 1, 2 | 9.4, 9.5\*, 9.6 | 13.1, 13.2, 13.4 | `vector-explorer/` |
| 4 | Differential calculus of polar coordinates | B | 1 | 9.7 | 10.3, 10.4 | – |
| 5 | Area bounded by polar curves | B | 4 | 9.8, 9.9 | 10.4 | `polar-area/` |
| 6 | Review | – | – | – | – | – |
| 7 | Assessment | – | – | – | – | – |
| 8 | Improper integrals, Part 1; Improper integrals, Part 2 | C | – | 6.13 | 7.8 | `endless-region/`, `hidden-wall/`, `improper-integrals/` |
| 9 | Arc length; Average value | C | 2 | 8.1, 8.13 | 6.5, 8.1 | `straight-rods/`, `level-sand/` |
| 10 | Introduction to differential equations | C | – | 7.1, 7.2 | 9.1 | `what-it-knows/` |
| 11 | Slope fields | C | 10 | 7.3, 7.4 | 9.2 | – |
| 12 | Euler's method | C | 11 | 7.5 | 9.2 | – |
| 13 | Review | – | – | – | – | – |
| 14 | Assessment | – | – | – | – | – |
| 15 | Tentative placeholder, left empty | – | – | – | – | – |
| 16 | Separable differential equations; Initial value problems | D | 10, 11 | 7.6, 7.7 | 9.3 | – |
| 17 | Exponential growth and decay | D | 16 | 7.8 | 3.8, 9.3, 9.4 | – |
| 18 | Logistic growth | D | 11, 16, 17 | 7.9 | 9.4 | – |
| 19 | Geometric series; Power series | E | 8 | 10.1, 10.2, 10.13, 10.15 | 11.2, 11.8, 11.9 | – |
| 20 | Differentiation of power series; Integration of power series | E | 19 | 10.15, 10.13 | 11.9 | – |
| 21 | Introduction to Taylor series | E | 20 | 10.14, 10.15 | 11.10 | – |
| 22 | Taylor polynomials centered at x = a | E | 21 | 10.11, 10.12 | 11.10, 11.11 | – |
| 23 | Review | – | – | – | – | – |
| 24 | Assessment | – | – | – | – | – |
| 25 | Review | – | – | – | – | – |
| 26 | Review | – | – | – | – | – |
| 27 | Review | – | – | – | – | – |
| 28 | Assessment | – | – | – | – | – |

Strands: **A** parametric calculus and vectors, **B** polar calculus, **C** integration and differential equations, **D** differential equation models, **E** series and approximations, as given in the project brief.

`volumes-by-slicing/` is not on this course's topic list.

## How the ideas connect

Solid arrows are prerequisites. Dotted arrows are connections worth pointing out but not required.

```mermaid
graph TD
  L1["1 Parametric slope"] --> L2["2 Parametric length, vectors"]
  L1 --> L3["3 Velocity, acceleration"]
  L2 --> L3
  L1 --> L4["4 Polar slope"]
  L4 --> L5["5 Polar area"]
  L2 --> L9["9 Arc length, average value"]
  L10["10 What a DE says"] --> L11["11 Slope fields"]
  L11 --> L12["12 Euler's method"]
  L10 --> L16["16 Separable DEs"]
  L11 --> L16
  L16 --> L17["17 Exponential"]
  L11 --> L18["18 Logistic"]
  L16 --> L18
  L17 --> L18
  L8["8 Improper integrals"] --> L19["19 Geometric, power series"]
  L19 --> L20["20 Term-by-term calculus"]
  L20 --> L21["21 Taylor series"]
  L21 --> L22["22 Polynomials at x = a"]
  L8 -.-> L9
  L3 -.-> L11
  L12 -.-> L22
```

Three ideas recur, and investigations should name them each time:

- **Accumulate small pieces.** Hypotenuses (2, 9), sectors (5), Euler steps (12), partial sums (19).
- **Local information predicts nearby behavior.** Tangents (1, 4), slope fields (11), Euler (12), Taylor (21, 22).
- **A limit decides whether an infinite process has a value.** Improper integrals (8), series (19).

## Topic by topic

### Lesson 1: parametric equations and slope

**Discovery target.** The slope of a parametric curve compares how fast y and x are changing at the same moment, so the path's shape and the speed along it are separate facts.

**Bottleneck.** Students must hold three quantities at once (t, x, y) and see that t is not on the graph.

### Lesson 2: parametric arc length and vectors

**Discovery target.** Adding up tiny hypotenuses built from dx and dy gives the distance traveled along a path, which equals the curve's length only when no part is retraced.

**Bottleneck.** Going from "add the pieces" to an integral in t. The step where dt is factored out of the square root is the one to make visible.

### Lesson 3: velocity and acceleration vectors

**Discovery target.** Velocity points along the path and its length is the speed, while acceleration can point off the path because it records turning as well as speeding up.

**Bottleneck.** Seeing acceleration as the change in the velocity arrow, not as "more speed". Uniform circular motion is the case that forces the issue.

### Lesson 4: polar slope

**Discovery target.** A polar curve is a parametric curve with theta as the parameter, so its slope mixes turning with moving outward and is not dr/dtheta.

**Bottleneck.** Reading r as a signed distance along a turning ray. Until that is secure, slope and symmetry arguments do not hold.

### Lesson 5: polar area

**Discovery target.** Polar area is built from thin sectors rather than rectangles, so radius counts squared, and the limits must sweep the region exactly once.

**Bottleneck.** Choosing limits. The formula is quick to learn; knowing which angles trace the region once is not.

### Lesson 8: improper integrals

**Discovery target.** An unbounded region can have finite area, and whether it does depends on how fast the function shrinks or blows up, which a limit decides.

**Bottleneck.** Accepting that "goes to zero" and "goes to zero fast enough" are different claims.

### Lesson 9: arc length and average value

**Discovery target.** Arc length of y = f(x) is the parametric length with x as the parameter, and average value is the height of the rectangle with the same signed area.

**Bottleneck.** These are two unrelated ideas in one meeting. Average value is a level; arc length is a distance. Keep them as separate activities.

### Lesson 10: introduction to differential equations

**Discovery target.** A differential equation states a rule about change, its solutions are functions rather than numbers, and one starting value usually picks out one of them.

**Bottleneck.** The unknown is a whole function. Students need to test candidate functions before they try to find one.

### Lesson 11: slope fields

**Discovery target.** The equation alone gives the slope at every point, so the shape and long-run behavior of solutions can be read without solving anything.

**Bottleneck.** Moving from a point-by-point reading of slopes to a statement about a whole family of curves.

### Lesson 12: Euler's method

**Discovery target.** Following each tangent for a short step and then re-reading the slope approximates a solution, and concavity tells which side the error falls on.

**Bottleneck.** The second step. The new slope comes from the estimated point, not from the true curve.

### Lesson 16: separable equations and initial value problems

**Discovery target.** When the rate factors into an x-part and a y-part, each side can be integrated on its own, and the initial condition fixes both the constant and the branch.

**Bottleneck.** Treating dy and dx as separable needs a reason (the chain rule in reverse), and solutions lost when dividing by zero need to be noticed.

### Lesson 17: exponential growth and decay

**Discovery target.** If a quantity changes at a rate proportional to itself, equal time steps multiply it by equal factors, and exponentials are the only functions that do this.

**Bottleneck.** Linking "rate proportional to amount" with "equal ratios over equal times". Students usually know both and do not see that they are the same fact.

### Lesson 18: logistic growth

**Discovery target.** Growth limited by a ceiling has its peak rate at half the carrying capacity, and this and the long-run value can be read from the equation without solving it.

**Bottleneck.** Reading dP/dt against P instead of P against t. The parabola explains the S-curve.

### Lesson 19: geometric and power series

**Discovery target.** Partial sums can settle on a number, a geometric series does so exactly when |r| < 1, and letting the ratio be x turns the sum into a function on an interval.

**Bottleneck.** Separating the sequence of terms from the sequence of partial sums, then letting the ratio be a variable.

### Lesson 20: calculus on power series

**Discovery target.** Inside its radius of convergence a power series can be differentiated and integrated term by term, so one known series produces many new functions.

**Bottleneck.** Seeing a series as a function that can be built from others, with the interval of convergence as part of its definition.

### Lesson 21: introduction to Taylor series

**Discovery target.** Matching a function's derivatives at one point forces each coefficient to be the nth derivative over n factorial, so local information can rebuild a function far away.

**Bottleneck.** Why the coefficients are forced. Students should build the factorials by matching derivatives before seeing the formula.

### Lesson 22: Taylor polynomials centered at x = a

**Discovery target.** Moving the center changes where a polynomial is trustworthy, and its error grows with distance from the center and shrinks with degree when the derivatives are controlled.

**Bottleneck.** Choosing a center on purpose, and describing error as a function of both distance and degree.

## Misconceptions to plan for

Each entry is the mistaken belief itself. They are proposals based on the mathematics, not research findings.

| Lesson | A student may think |
|---|---|
| 1 | dy/dt is the slope of the curve; The same path must come from the same equations; d2y/dx2 equals (d2y/dt2)/(d2x/dt2); dx/dt = 0 always gives a vertical tangent |
| 2 | Arc length equals straight-line displacement; The integral always gives the length of the picture, even when the path is retraced; The square root of a sum splits into a sum; A vector is tied to one location |
| 3 | Acceleration always points in the direction of motion; Zero acceleration in one component means constant speed; Speed is the derivative of distance from the origin; Displacement and distance traveled are the same |
| 4 | dr/dtheta is the slope of the tangent line; dr/dtheta = 0 gives a horizontal tangent; Each point has one polar name; Negative r means the point is not plotted |
| 5 | Area is the integral of r dtheta; Area between curves uses (f - g) squared; Limits are always 0 to 2 pi; Solving f = g finds every intersection, including the pole |
| 8 | An infinitely long region must have infinite area; If f(x) goes to 0 the integral converges; The Fundamental Theorem can be applied across an interior asymptote; Opposite infinite areas cancel |
| 9 | Average value is the mean of the two endpoint values; Average value is the same as average rate of change; Longer interval or larger area always means longer curve; sqrt(1 + f'(x)^2) simplifies to 1 + f'(x) |
| 10 | The solution is a number; The constant can be added at the end; 'Proportional to y' and 'proportional to t' mean the same; A constant function cannot be a solution |
| 11 | The segments are pieces of one curve; Solution curves can cross where the slope is uniquely defined; Slopes always depend on x; Equilibrium means the slope is zero at one point only |
| 12 | Every step uses the first slope; Euler's points lie on the true solution; Smaller steps remove the error completely; Euler's method always underestimates |
| 16 | Any equation can be separated; The constant is added after solving for y; Dividing by y loses nothing; The solution is valid for every x |
| 17 | Constant percent growth means constant amount growth; Half-life depends on the starting amount; k is the percent change over one time unit; After two half-lives nothing is left |
| 18 | Growth is fastest at the start or near the ceiling; Every solution is S-shaped; The population stops exactly at the carrying capacity in finite time; A population cannot start above the carrying capacity |
| 19 | Infinitely many positive terms must add to infinity; Terms going to 0 guarantees convergence; The first term is always 1; 1/(1 - x) equals its series for every x |
| 20 | The constant of integration can be ignored; The radius of convergence changes; Endpoint behavior is always kept; The method only works for polynomials |
| 21 | The factorials are a convention; A Taylor series always equals its function everywhere; Matching the value at a point is enough; More terms help at every x |
| 22 | Use x to the n instead of (x - a) to the n; Evaluate derivatives at x instead of a; The nth-degree polynomial always has n + 1 nonzero terms; The next term is always the error bound |

## Topics that merit more than one investigation

| Topic | Suggested split |
|---|---|
| Parametric (1–2) | (a) same path, different motion, and slope; (b) building length from segments, including a retraced path |
| Polar area (5) | (a) sectors and the one-half r² idea; (b) limits, inner loops and intersections the algebra misses |
| Arc length and average value (9) | One short investigation each |
| Separable and exponential (16–17) | (a) separating and choosing a branch; (b) constant-ratio change in a real context |
| Series (19) | (a) when a geometric sum settles; (b) replacing the ratio with x |
| Taylor (21–22) | (a) forcing the coefficients; (b) moving the center and watching the error |

Slope fields and Euler's method (11–12) work better as one connected pair sharing a graph. Improper integrals (8) is two short labs, one for infinite intervals and one for vertical asymptotes. The older nine-station lesson is kept for review and going further.

## Fitting a meeting

The predict, explore, check, reflect cycle stays the same; what changes is how much happens in class.

| Part | 40 minutes | 75 minutes |
|---|---|---|
| Hook and locked-in prediction | 4 | 6 |
| Core exploration | 16 | 22 |
| Table talk, state a conjecture | 5 | 10 |
| Formalize and justify | 8 | 15 |
| Checks aimed at misconceptions | 4 | 10 |
| Transfer problem | assign after class | 8 |
| Written reflection | 3 | 4 |

In 40 minutes, run one discovery target. In 75, add a second representation or case and do the transfer in class. An 80-minute meeting is the 75-minute plan with five more minutes of transfer. These times are planning estimates and have not been tried with students.

## Where the course and the AP exam differ

The exam-scope statements here are from general knowledge and were not checked against the Course and Exam Description, except that search excerpts confirm 6.13, 7.9 and 8.13 as BC-only.

- **Order.** The course starts with AP Unit 9 material (parametric, vectors, polar), then moves to parts of Units 6 and 8, then 7, then 10. Parametric length therefore comes before y = f(x) length, so Lesson 9 can present the second as a special case.
- **Series gap.** The topic list goes from geometric and power series to Taylor. It does not name the convergence tests (within AP 10.3–10.9), alternating series error (10.10), interval of convergence (10.13) or the Lagrange error bound (10.12). These are on the BC exam. They may be taught in another course or in lessons not described here.
- **Logistic.** BC expects students to interpret the equation: limiting value, and size at fastest growth. Deriving the full formula with partial fractions goes further than the exam usually asks.
- **Polar arc length** is in the same Stewart section as polar area but is not a BC topic. The brief lists only area for Lesson 5.
- **Comparison for improper integrals** and **surface area** (Gabriel's horn) are in the existing Lesson 8 tool. Neither is tested. The tool already labels comparison as beyond the exam.
- **Vectors.** The exam uses plane motion only. Stewart Chapter 13 works in space, so restrict examples to two components.

## How the numbers were checked

The College Board and WebAssign pages could not be opened from this session because the network policy blocks them. Checks used web-search excerpts instead.

- **AP topics:** titles match listings on Flipped Math, Teaching Calculus and a posted Unit 9 overview. These are secondary sources, so small wording differences from the College Board are possible. Topic 9.5 was not confirmed.
- **Stewart 9e:** all section numbers and titles were read from the contents page of the teacher’s copy on 2026-12-28. In the 9th edition, tangents to polar curves (Lesson 4) are in 10.4, with area and arc length, not in 10.3.
- **Series gap in the book:** the convergence tests are 11.3–11.7, interval of convergence is 11.8, and the error bound (Taylor’s Inequality) is in 11.10 and 11.11.

## Needs teacher review

1. Where convergence tests, interval of convergence and error bounds are taught. The Lesson 8 tool tells students the Integral Test and p-series come "Lesson 19 on", but the topic list does not mention them.
2. Lesson 15: still a placeholder, so nothing is planned for it.
3. AP topic 9.5.
