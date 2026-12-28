# Mathematical design

Owner: mathematics researcher. Every number below is computed or asserted in `docs/verification/` (`python3 docs/verification/run_all.py`; needs `sympy`, `mpmath`).

Evidence labels: **[T]** theorem, hypotheses stated. **[D]** derivation or exact symbolic check. **[N]** numerical evidence only. A pattern a student sees in a table is always [N] and the page should say so.

---

# Part 1. First three investigations

## A. Parametric tangents (two throttles)

Notation: $x'=dx/dt$, $y'=dy/dt$.

### A1. Statements

| # | Statement | Label |
|---|---|---|
| A1.1 | $x,y\in C^1$ near $t_0$ and $x'(t_0)\ne0$: near $t_0$ the path is a graph $y=F(x)$ and $F'(x(t_0))=y'(t_0)/x'(t_0)$. | [T] inverse function theorem + chain rule |
| A1.2 | Horizontal tangent if $y'=0$ **and** $x'\ne0$. Vertical tangent if $x'=0$ **and** $y'\ne0$. | [T] |
| A1.3 | Nonzero $C^1$ velocity: a tangent line exists for that pass. | [T] |
| A1.4 | $x'=y'=0$: no conclusion. Study $\lim y'/x'$ from each side **and** the direction of travel on each side. | [D] table A4 |
| A1.5 | Replacing $t$ by $g(t)$, $g'\ne0$, multiplies both rates by $g'$. Ratio unchanged; speed multiplied by $\lvert g'\rvert$. | [T] chain rule |
| A1.6 | $\dfrac{d^2y}{dx^2}=\dfrac{(y'/x')'}{x'}=\dfrac{x'y''-y'x''}{(x')^3}$, for $x'\ne0$ and twice differentiable $x,y$. | [T] |

Representation worth building: plot the throttle setting $(x',y')$ as a point on a "velocity pad". Slope = slope of the ray from the origin to that point; speed = its distance from the origin. Moving along the ray changes speed only; the opposite ray reverses travel and keeps the slope. At the origin there is no ray, which is why zero velocity says nothing.

### A2. Track 1: one parabola, many drivers (reparametrization)

All satisfy $y=x^2$ and pass $(1,1)$, where the slope is 2. [D]

| Driver | $t$ at $(1,1)$ | $(x',y')$ | Speed | Slope |
|---|---|---|---|---|
| $(t/2,\;t^2/4)$ | 2 | $(\tfrac12,1)$ | $\sqrt5/2\approx1.118$ | 2 |
| $(t,\;t^2)$ | 1 | $(1,2)$ | $\sqrt5\approx2.236$ | 2 |
| $(2t,\;4t^2)$ | $\tfrac12$ | $(2,4)$ | $2\sqrt5\approx4.472$ | 2 |
| $(t^3,\;t^6)$ | 1 | $(3,6)$ | $3\sqrt5\approx6.708$ | 2 |
| $(-t,\;t^2)$, travels left | $-1$ | $(-1,-2)$ | $\sqrt5$ | 2 |

The backward driver tests "slope 2 means going up". $(t^3,t^6)$ also stops at the smooth vertex and continues (A4).

### A3. Track 2 (recommended main track): figure eight $x=3\sin t,\;y=2\sin2t$

Closed, fits $[-3,3]\times[-2,2]$, $C^\infty$, never stops, and its crossing gives a 3-4-5 triangle. $x'=3\cos t$, $y'=4\cos2t$. Cartesian form $81y^2=16x^2(9-x^2)$. Throttle range $[-5,5]$ suffices ($\lvert x'\rvert\le3$, $\lvert y'\rvert\le4$ at the natural pace). [D]

| $t$ | Point | $(x',y')$ | Speed | Tangent |
|---|---|---|---|---|
| $0$ | $(0,0)$ | $(3,4)$ | 5 (maximum) | slope $4/3$ |
| $\pi/6$ | $(1.5,\sqrt3)$ | $(\tfrac{3\sqrt3}2,2)$ | 3.279 | $4\sqrt3/9\approx0.770$ |
| $\pi/4$ | $(\tfrac{3\sqrt2}2,2)\approx(2.121,2)$ | $(2.121,0)$ | 2.121 | horizontal |
| $\pi/3$ | $(\tfrac{3\sqrt3}2,\sqrt3)$ | $(1.5,-2)$ | 2.5 | $-4/3$ |
| $\pi/2$ | $(3,0)$ | $(0,-4)$ | 4 | vertical |
| $3\pi/4$ | $(2.121,-2)$ | $(-2.121,0)$ | 2.121 | horizontal |
| $\pi$ | $(0,0)$ again | $(-3,4)$ | 5 | slope $-4/3$ |
| $5\pi/4,\,7\pi/4$ | $(-2.121,2),\,(-2.121,-2)$ | $(-2.121,0),\,(2.121,0)$ | 2.121 | horizontal |
| $3\pi/2$ | $(-3,0)$ | $(0,-4)$ | 4 | vertical |

- Minimum speed $3\sqrt{119}/16\approx2.045$ at $\cos^2t=55/128$: not at a horizontal, a vertical or the crossing. Steepness does not order speed (vertical: 4; slope $4/3$: 5 at $t=0$ but 2.5 at $t=\pi/3$).
- Crossing angle $73.74^\circ$.
- Steering tolerance: throttles frozen while covering distance $d$ from a tangent point drift about $\kappa d^2/2$ off the track [D]. Curvature $\kappa$: 0 at the crossing, $3/16$ at $(\pm3,0)$, $16/9$ at the horizontals, maximum $\approx1.970$ [N] near $(\pm2.257,\pm1.982)$. For drift $\le0.1$ at the tightest point, $d\lesssim0.32$. Slow the clock there or widen the track; $x$-extremes are easy, the "shoulders" are hard.

### A3b. Track 3: loop $x=t^2,\;y=t^3-3t$ [D]

| $t$ | Point | $(x',y')$ | Tangent | $d^2y/dx^2=\frac{3(t^2+1)}{4t^3}$ |
|---|---|---|---|---|
| $-\sqrt3$ | $(3,0)$ | $(-2\sqrt3,6)$ | $-\sqrt3$ | $-\tfrac{1}{\sqrt3}\approx-0.577$ |
| $-1$ | $(1,2)$ | $(-2,0)$ | horizontal | $-3/2$ |
| $0$ | $(0,0)$ | $(0,-3)$ | vertical | undefined |
| $1$ | $(1,-2)$ | $(2,0)$ | horizontal | $3/2$ |
| $\sqrt3$ | $(3,0)$ | $(2\sqrt3,6)$ | $\sqrt3$ | $+0.577$ |

Tangents cross at $60^\circ$. Trap: averaging $\pm\sqrt3$ gives 0, but there is no horizontal tangent at $(3,0)$. Slope belongs to a **time**, not to a point.

### A4. Zero-velocity zoo: all have $x'=y'=0$ at $t=0$ [D]

| Path | Slope limit $0^-$ / $0^+$ | Unit direction before / after | What is seen |
|---|---|---|---|
| $(t^3,t^3)$ | 1 / 1 | same | straight line, driver pauses |
| $(t^3,t^6)$ | 0 / 0 | same | smooth parabola, driver pauses |
| $(t^2,t^2)$ | 1 / 1 | reversed | U-turn on a straight ray |
| $(t^2,t^3)$ | 0 / 0 | $(-1,0)$ / $(1,0)$ | cusp, tangent line $y=0$ |
| $(t^3,t^2)$ | $-\infty$ / $+\infty$ | $(0,-1)$ / $(0,1)$ | cusp, vertical tangent |
| $(t-\sin t,\,1-\cos t)$ | $-\infty$ / $+\infty$ | $(0,-1)$ / $(0,1)$ | cycloid cusp (point on a rolling wheel); slope $\cot(t/2)$ |
| $(t^3,\lvert t\rvert^3)$ | $-1$ / $+1$ | $(1,-1)/\sqrt2$, $(1,1)/\sqrt2$ | corner on $y=\lvert x\rvert$; position is still $C^2$ in $t$ |

Precision: "a cusp has no tangent" is false for $(t^2,t^3)$; the secants tend to $y=0$. What fails is smoothness and forward direction. Say "the formula gives $0/0$", never "the tangent does not exist". Comparing $(t^2,t^3)$ with $(t^3,t^6)$ is sharpest: both limits are 0, yet one is a cusp; only direction separates them.

### A5. Second-derivative trap

| Curve | True $d^2y/dx^2$ | Trap $y''/x''$ | Failure |
|---|---|---|---|
| **$(3\cos t,2\sin t)$, $t=\pi/4$** | $-\frac{2}{9\sin^3t}=-\frac{4\sqrt2}{9}\approx-0.629$ | $\frac23\tan t=+\frac23$ | **wrong sign** (use this one) |
| $(t^2,t^2)$, $t\neq0$ | 0 (straight) | 1 | invents concavity |
| $(t,t^2)$ | 2 | $2/0$ | undefined |
| $(t^2,t^3-3t)$, $t=1$ | $3/2$ | 3 | right sign, wrong size: weak example |

The loop is a poor place for the trap: there $3t$ and $\frac{3(t^2+1)}{4t^3}$ always share a sign, so sketching never exposes the error.

### A6. False conjectures

| Tempting | Counterexample |
|---|---|
| Faster means steeper | figure eight, table A3 |
| $dx/dt=0$ gives a vertical tangent | $(t^3,t^6)$ at 0 is horizontal |
| $dy/dt=0$ gives a horizontal tangent | $(t^3,t^3)$ at 0 has slope 1 |
| Stopping makes a corner | $(t^3,t^3)$ |
| Smooth $x(t),y(t)$ give a smooth path | $(t^2,t^3)$ |
| Every revisited point has two tangents | circle traversed twice |

---

## B. Slope fields and Euler (fog)

### B1. Recommended main DE: $y'=x-y,\;y(0)=1$

Exact $y=x-1+2e^{-x}$; Euler exactly $Y_n=x_n-1+2(1-h)^n$ [D]. One DE carries the whole investigation:

| Feature | Fact |
|---|---|
| Surprise 1 | Starts downhill (slope $-1$), bottoms at $x=\ln2\approx0.693$, $y=\ln2$ (minimum lies on the zero-slope line $y=x$), then climbs. |
| Surprise 2 | Approaches the line $y=x-1$, itself a solution; every solution does. |
| Concavity | $y''=1-x+y$: positive above the line, negative below, zero on it. No solution crosses it. |
| Stability | Gap to the line is multiplied by $1-h$ each step, so $h=1$ and $h=2$ are the thresholds. |

Fog extension, $y'=x+y$: $y=-x-1+Ce^x$. The line $y=-x-1$ is a watershed.

| $y(0)$ | exact $y(5)$ | Euler $h=0.5$ at $x=5$ |
|---|---|---|
| $-0.9$ | $8.841$ | $-0.233$ |
| $-1$ | $-6$ | $-6$ (exact) |
| $-1.1$ | $-20.841$ | $-11.767$ |

Other candidates: $y'=y$ shows no surprise (use for error only); $y'=-2xy$ has flat starts and its own step trap ($h=\tfrac12$ gives $1,1,\tfrac12,0,0,\dots$; $h=1$ gives $1,1,-1,3,-15,105,\dots$, although the true solution $e^{-x^2}$ decays); the logistic is best for over/under and equilibrium jumps.

### B2. Error is first order

$y'=x-y,\;y(0)=1$ at $X=2$: true $1+2e^{-2}\approx1.270671$. [D]

| $h$ | Steps | $Y$ | Error | Previous/this |
|---|---|---|---|---|
| 1 | 2 | 1.000000 | 0.270671 | |
| 0.5 | 4 | 1.125000 | 0.145671 | 1.858 |
| 0.25 | 8 | 1.200226 | 0.070445 | 2.068 |
| 0.125 | 16 | 1.236134 | 0.034536 | 2.040 |
| 0.0625 | 32 | 1.253578 | 0.017093 | 2.021 |
| 0.03125 | 64 | 1.262168 | 0.008503 | 2.010 |

**Use $X=2$, not $X=1$.** At $X=1$ the errors are $0.7358,0.2358,0.1029,0.0485,0.0236$ with ratios $3.12,2.29,2.12,2.06$; a student with only two runs would not conclude "half".

$y'=y,\;y(0)=1$ at $X=1$: $Y=2,\;2.25,\;2.441406,\;2.565785,\;2.637928$; errors $0.71828,0.46828,0.27688,0.15250,0.08035$; ratios $1.53,1.69,1.82,1.90$ (from below). "Halves" is a limit, not an identity.

[T] If $f$ is $C^1$ on a region containing the solution and the Euler points on $[x_0,X]$, the global error is $O(h)$. For small $h$ the ratio tends to 2 provided the leading coefficient is nonzero. Here error$/h\to Xe^{-X}$.

### B3. Over or under: correct hypotheses

| Claim | Status |
|---|---|
| $y''>0$ at the start implies underestimate | **False** |
| $y''>0$ along the whole exact solution implies underestimate for every $h$ | **False** (true when $f$ depends on $x$ only) |
| Let $f$ be $C^1$ and $f_x+f f_y>0$ throughout a region containing the exact solution, the Euler points, and the solution curves through each Euler point over the next step. Then Euler underestimates at every step after the start. | **[T]** |
| $y''>0$ along the exact solution on the interval **and** $1+h\,\partial f/\partial y\ge0$ between the exact and Euler values implies underestimate. | **[T]** |

Reverse all signs for overestimates.

*Proof of the third.* Each Euler step follows a tangent line to the solution curve through the current Euler point. That curve is concave up, so the step lands below it. That curve starts at or below the exact solution and distinct solutions cannot cross. $\square$

*Proof of the fourth.* With $e_n=y(x_n)-Y_n$, Taylor and the mean value theorem give $e_{n+1}=e_n\,(1+h f_y(x_n,\eta))+\tfrac{h^2}{2}y''(\xi)$, and $e_0=0$. Induct. $\square$

**Student wording:** "If the solution curves are concave up everywhere the walk goes, each step lands below the true curve." For the main DE with $0<h<1$, Euler stays above $y=x-1$ and the theorem applies.

**Counterexample 1 (concavity changes):** $y'=(x-1)^2,\;y(0)=0,\;h=\tfrac12$.

| $x$ | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 |
|---|---|---|---|---|---|---|
| Euler | 1/2 | 5/8 | 5/8 | 3/4 | 5/4 | 19/8 |
| Exact | 7/24 | 1/3 | 3/8 | 2/3 | 35/24 | 3 |
| | over | over | over | over | under | under |

The verdict flips after $x=2$, not at the inflection $x=1$: accumulated error must first be repaid. Logistic $y'=y(1-y/4),\;y(0)=\tfrac12,\;h=1$ does the same: inflection at $x=\ln7\approx1.946$, but exact minus Euler is $0.181,0.399,0.341,0.018,-0.124,-0.067$ at $x=1,\dots,6$.

**Counterexample 2 (exact solution always concave up, Euler still over):** main DE, $h=1.5$. $Y(1.5)=-0.5$ against $0.9463$ (under), then $Y(3)=2.5$ against $2.0996$ (**over**). The first step jumped below $y=x-1$, where curves are concave down.

### B4. Instability

[D] For $y'=-ky$, $k>0$: $Y_n=(1-kh)^nY_0$. Shown for $k=4$, $Y_0=1$; true solution $e^{-4x}$ is positive and decreasing.

| $h$ | Regime | Multiplier | First values |
|---|---|---|---|
| 0.1 | $h<1/k$ | 0.6 | 1, .6, .36, .216 |
| 0.25 | $h=1/k$ | 0 | 1, 0, 0, 0 |
| 0.4 | $1/k<h<2/k$ | $-0.6$ | 1, −.6, .36, −.216 (decaying oscillation) |
| 0.5 | $h=2/k$ | $-1$ | 1, −1, 1, −1 (never dies) |
| 0.6 | $h>2/k$ | $-1.4$ | 1, −1.4, 1.96, −2.744 (grows) |

The main DE has the same thresholds with $k=1$, so no new DE is needed. $h=1$: $1,0,1,2,3,\dots$ lands exactly on the line $y=x-1$ and stays there, perfectly smooth and wrong. $h=2$: $1,-1,5,3,9,7$ at $x=0,2,\dots,10$. $h=2.5$: $1,-1.5,8.5,-0.25,19.125,-3.6875$. Lesson: a smooth-looking answer is not a correct one; halve the step and compare.

### B5. Jumping things a solution cannot cross

| Case | True | Euler |
|---|---|---|
| Logistic $y'=y(1-y/4),\;y(0)=10,\;h=1$ | decreases to 4: $5.133, 4.354, 4.123$ | $10,-5,-16.25,-98.5$: leaps past **both** equilibria 4 and 0, then runs to $-\infty$ |
| Same, $y(0)=\tfrac12,\;h=1.8$ | increases to 4 | $1.29,2.86,4.33,3.69,4.20,3.82,\dots$ overshoots, settles |
| Same, $h=2.3$ | increases to 4 | [N] settles to a repeating hop near $2.75\leftrightarrow4.73$ |
| $y'=y^2,\;y(0)=1$: $y=\frac1{1-x}$ on $(-\infty,1)$ | no value at $x=1$ | finite at $x=1$ for every $h$, see below |

| $h$ | 0.5 | 0.25 | 0.1 | 0.05 | 0.01 | 0.001 |
|---|---|---|---|---|---|---|
| Euler $Y(0.5)$ (true 2) | 1.5 | 1.6406 | 1.8005 | 1.8844 | 1.9734 | 1.9972 |
| Euler $Y(1)$ (true: none) | 2.625 | 3.652 | 6.129 | 9.553 | 30.39 | 193.1 |

Diagnostic for students: refine $h$. At $x=0.5$ values settle; at $x=1$ they never do. With $h=0.1$ Euler carries on past the wall: $9.885,19.66,58.30,398.2$ at $x=1.1,\dots,1.4$. Do not draw $\frac1{1-x}$ for $x>1$ as the continuation of this solution.

### B6. Non-uniqueness (extension): $y'=3y^{2/3}$

$\partial f/\partial y=2y^{-1/3}$ is unbounded at 0, so the uniqueness theorem does not apply on $y=0$. Through $(0,0)$ pass $y=0$, $y=x^3$, and "wait until $c\ge0$, then $(x-c)^3$". [D]

| Start | What Euler does |
|---|---|
| $(0,0)$ | returns $y=0$ for every $h$; it cannot find $x^3$ |
| $(-1,-1)$, $h=\tfrac13$ | $-1+3\cdot\tfrac13=0$ in one step, then stuck at 0 forever |
| $(-1,-1)$, $h=1,\tfrac12,\tfrac14,\tfrac15,\tfrac1{10},\tfrac1{100},\tfrac1{1000}$ | $Y(1)=6.762,\,6.728,\,3.536,\,2.925,\,1.854,\,1.077,\,1.006$ |

All true solutions through $(-1,-1)$ have $0\le y(1)\le1$. The runs above appear to tend to 1, the largest of them [N]. Implementation: use `Math.cbrt(y)**2`; `Math.pow(negative, 2/3)` is `NaN`.

### B7. False conjectures

| Tempting | Counterexample |
|---|---|
| Halving $h$ halves the error exactly | ratios in B2 |
| Convex solution means underestimate | main DE, $h=1.5$ |
| The verdict flips at the inflection point | B3, counterexample 1 |
| A smooth Euler path is a good one | main DE, $h=1$ |
| Euler giving a number means a solution exists there | $y'=y^2$ at $x=1$ |

---

## C. Taylor polynomials from derivative data

### C1. Where the factorial comes from

[D] For $P(x)=\sum c_k(x-a)^k$: $P^{(n)}(a)=n!\,c_n$, with no contribution from any other coefficient. Lower powers have been differentiated away; higher powers still contain a factor $x-a$. So (i) each control moves exactly one meter, and earlier matches are never disturbed; (ii) meter $n$ moves at rate $n!$. Student evidence: set $c_n=1$ and read the meters $1,1,2,6,24,120$. The factorial is then the student's reading, not ours. $n=0$: $0!=1$.

[T] If $f^{(n)}(a)$ exists, exactly one polynomial of degree $\le n$ matches $f,f',\dots,f^{(n)}$ at $a$, with $c_k=f^{(k)}(a)/k!$. It is also the only polynomial of degree $\le n$ with $f(x)-P(x)=o((x-a)^n)$ (Peano).

### C2. Data cards (derivatives at 0)

| Hidden function | $f,f',f'',f''',f^{(4)},f^{(5)}$ | Coefficients | Use |
|---|---|---|---|
| $\frac1{1-x}$ | $1,1,2,6,24,120$ | $1,1,1,1,1,1$ | **with $e^x$: the pair that exposes $n!$** |
| $e^x$ | $1,1,1,1,1,1$ | $1,1,\frac12,\frac16,\frac1{24},\frac1{120}$ | |
| $e^{2x}$ | $1,2,4,8,16,32$ | $1,2,2,\frac43,\frac23,\frac4{15}$ | separates $f^{(n)}$ from $n!$ |
| $\sqrt{1+x}$ | $1,\frac12,-\frac14,\frac38,-\frac{15}{16},\frac{105}{32}$ | $1,\frac12,-\frac18,\frac1{16},-\frac5{128},\frac7{256}$ | transfer |
| $\frac1{(1+x)^2}$ | $1,-2,6,-24,120,-720$ | $1,-2,3,-4,5,-6$ | integer coefficients, good check |
| $\sin x+\cos x$ | $1,1,-1,-1,1,1$ | $1,1,-\frac12,-\frac16,\frac1{24},\frac1{120}$ | no zero coefficients |
| $e^x\cos x$ | $1,1,0,-2,-4,-4$ | $1,1,0,-\frac13,-\frac16,-\frac1{30}$ | zero in the middle; skipped degree |
| $\cos x$ | $1,0,-1,0,1,0$ | $1,0,-\frac12,0,\frac1{24},0$ | adding degree 3 changes nothing |

Avoid $e^x$ as the *first* card: all derivatives are 1, so students cannot tell which data matter. First card: $e^{2x}$.

### C3. The naive coefficient $c_n=f^{(n)}(0)$ fails visibly

| $x$ | $\cos x$ | $1-x^2$ (naive) | $1-\frac{x^2}2$ | $e^x$ | $1+x+x^2$ (naive) | $1+x+\frac{x^2}2$ |
|---|---|---|---|---|---|---|
| 0.5 | 0.87758 | 0.75 | 0.875 | 1.64872 | 1.75 | 1.625 |
| 1 | 0.54030 | 0 | 0.5 | 2.71828 | 3 | 2.5 |

Why $\tfrac12$ is special, from the student's own errors: $e^x-(1+x+c_2x^2)$, halving $x$ from 0.2 to 0.1 to 0.05. [N]

| $c_2$ | Errors | Ratios |
|---|---|---|
| 0.4 | $5.40\text{e-}3,\;1.17\text{e-}3,\;2.71\text{e-}4$ | 4.6, 4.3 |
| **0.5** | $1.40\text{e-}3,\;1.71\text{e-}4,\;2.11\text{e-}5$ | **8.2, 8.1** |
| 0.6 | $-2.60\text{e-}3,\;-8.29\text{e-}4,\;-2.29\text{e-}4$ | 3.1, 3.6 |

Every wrong coefficient leaves an error that shrinks like $x^2$ (ratio 4); only $\tfrac12$ reaches $x^3$ (ratio 8).

### C4. More terms can be worse

$\lvert\ln(1+x)-T_n(x)\rvert$, centre 0:

| $n$ | $x=0.5$ | $0.9$ | $1$ | $1.1$ | $1.5$ |
|---|---|---|---|---|---|
| 1 | 0.0945 | 0.2581 | 0.3069 | 0.3581 | 0.5837 |
| 2 | 0.0305 | 0.1469 | 0.1931 | 0.2469 | **0.5413** |
| 3 | 0.0112 | 0.0961 | 0.1402 | 0.1967 | 0.5837 |
| 5 | 0.00183 | 0.0502 | 0.0902 | 0.1528 | 0.8368 |
| 10 | 3.05e-5 | 0.0157 | 0.0475 | **0.1294** | 3.319 |
| 20 | 1.54e-8 | 0.00280 | 0.0244 | 0.1720 | 97.7 |
| 50 | 5.8e-18 | 4.83e-5 | 0.00990 | 1.218 | 7.59e6 |

**Trap at $x=1.1$:** the error improves up to $n=10$, then grows without bound. A student who stops at 10 concludes "it converges, slowly". Best degree: $x=1.05\to20$; $1.1\to10$; $1.2\to5$; $1.5\to2$ [N], near $1/\ln x$. Let the degree control reach at least 30.

[T] For $x>0$: $\frac{x^{n+1}}{(n+1)(1+x)}\le\lvert R_n(x)\rvert\le\frac{x^{n+1}}{n+1}$, because $\lvert R_n\rvert=\int_0^x\frac{t^n}{1+t}\,dt$. Hence convergence for $0<x\le1$ and divergence for $x>1$: a proof, not a table.

$\frac1{1+x^2}$, degree $2m$: error **exactly** $\frac{x^{2m+2}}{1+x^2}$ [D].

| Degree | $x=0.5$ | $0.9$ | $1$ | $1.1$ | $1.5$ |
|---|---|---|---|---|---|
| 2 | 0.05 | 0.3625 | 0.5 | 0.6625 | 1.558 |
| 4 | 0.0125 | 0.2936 | 0.5 | 0.8016 | 3.505 |
| 10 | 1.95e-4 | 0.1560 | 0.5 | 1.420 | 39.92 |
| 20 | 1.91e-7 | 0.0544 | 0.5 | 3.683 | 2302 |
| 50 | 1.8e-16 | 0.00231 | 0.5 | 64.27 | 4.4e8 |

At $x=1$ the error is exactly $\tfrac12$ at every degree. This function is smooth on all of $\mathbb R$, with no visible wall at $\pm1$ (the cause is $\pm i$): the best stress test, because "it fails since $\ln$ blows up at $-1$" is unavailable.

**Contrast, needed for honesty:** for $\sin x$ at $x=6$ the errors at degree $1,3,5,7,9,11,13,15$ are $6.28,29.7,35.1,20.5,7.31,1.78,0.317,0.043$: worse first, then convergent. Neither "getting better" nor "getting worse" over a few degrees decides convergence.

### C5. A fit that beats Taylor on an interval

Least-squares fit of the same degree. [N, high-precision quadrature]

| Function, interval | Taylor | Interval fit | Max error T / fit | RMS T / fit | Taylor closer until |
|---|---|---|---|---|---|
| **$\sin x$ on $[-\pi,\pi]$, deg 3** | $x-0.16667x^3$ | $0.85698x-0.09339x^3$ | 2.026 / 0.203 | 0.633 / 0.066 | $\lvert x\rvert\approx1.40$ |
| $e^x$ on $[-1,1]$, deg 2 | $1+x+0.5x^2$ | $0.99629+1.10364x+0.53672x^2$ | 0.2183 / 0.0816 | 0.0670 / 0.0268 | $x\approx0.55$ |
| $\cos x$ on $[-\frac\pi2,\frac\pi2]$, deg 2 | $1-0.5x^2$ | $0.98016-0.41770x^2$ | 0.2337 / 0.0505 | 0.0791 / 0.0173 | $\lvert x\rvert\approx0.49$ |
| $\frac1{1+x^2}$ on $[-2,2]$, deg 8 | $1-x^2+x^4-x^6+x^8$ | see `c_taylor.py` | 204.8 / 0.0172 | 48.4 / 0.0058 | $\lvert x\rvert\approx0.63$ |

Near the centre, $\sin x$: at $x=0.1$ Taylor errs by $8.3\times10^{-8}$, the fit by $0.0142$; at $x=3$, $1.641$ against $0.092$. "Best" depends on the question. The fit needs values across the interval; Taylor needs data at one point only. For sine, Taylor is closer only for $\lvert x\rvert<1.40$ (grid check). For the $\cos$ row the two errors trade places again further out, so say "near the centre", not "exactly up to". Least squares minimizes RMS error, not maximum error.

### C6. Choosing the centre

Smallest degree after which the error stays below the tolerance. [N]

| Target | Centre $a$ | $\lvert x-a\rvert/R$ | $10^{-2}$ | $10^{-3}$ | $10^{-6}$ | $10^{-9}$ |
|---|---|---|---|---|---|---|
| $\sqrt{4.2}\approx2.0493902$ | 4 | 0.05 | 1 | 1 | 3 | 5 |
| | 9 | 0.533 | 4 | 7 | 16 | 26 |
| | 2.25 | 0.867 | 5 | 12 | 46 | 87 |
| | 1 | 3.2 | never | never | never | never |
| $\ln1.5\approx0.4054651$ | 1 | 0.5 | 4 | 6 | 15 | 24 |
| | 2 (needs $\ln2$) | 0.25 | 2 | 4 | 8 | 13 |
| | $e$ (needs $e$) | 0.448 | 4 | 6 | 14 | 22 |
| $-\ln\frac23$ (same number) | 1 | 0.333 | 3 | 5 | 10 | 16 |

For $\sqrt x$ and $\ln x$ expanded at $a>0$, $R=a$. Centre 4 for $\sqrt{4.2}$: errors $0.0494,\;6.1\text{e-}4,\;1.5\text{e-}5,\;4.7\text{e-}7$ for degrees 0 to 3. Distance alone is not the measure: for $\ln1.5$, centres 1 and 2 are both 0.5 away, yet 2 needs half the degree because $R$ is larger. The cost is knowing the derivatives there. For $\ln3$, centre 1 never works; centre 2 reaches $10^{-2}$ at degree 4.

### C7. Error scaling

[T] (Lagrange) If $f^{(n+1)}$ exists between $a$ and $x$, then $R_n(x)=\frac{f^{(n+1)}(z)}{(n+1)!}(x-a)^{n+1}$ for some $z$ between them. If $f^{(n+1)}$ is continuous near $a$ and $f^{(n+1)}(a)\ne0$, halving the distance divides the error by a factor tending to $2^{n+1}$.

Ratio of errors at $x$ and $x/2$, from $x=1$ downward. [N]

| $f$, degree | $1\to\frac12$ | $\frac12\to\frac14$ | $\frac14\to\frac18$ | $\frac18\to\frac1{16}$ | Limit |
|---|---|---|---|---|---|
| $e^x$, 1 | 4.83 | 4.37 | 4.18 | 4.09 | 4 |
| $e^x$, 2 | 9.20 | 8.55 | 8.26 | 8.13 | 8 |
| $e^x$, 3 | 17.87 | 16.86 | 16.41 | 16.20 | 16 |
| **$\cos x$, 2** | 15.61 | 15.90 | 15.97 | 15.99 | **16, not 8** |
| $\sin x$, 1 | 7.71 | 7.93 | 7.98 | 8.00 | 8, not 4 |

The $\cos$ and $\sin$ rows break "always $2^{n+1}$": the next coefficient is 0, so $T_2=T_3$ for $\cos$.

### C8. Extension: a function with no fingerprint

$f(x)=e^{-1/x^2}$, $f(0)=0$. [T] Every derivative at 0 is 0 (standard result; the first six are checked symbolically). Every Taylor polynomial at 0 is 0; the series converges everywhere, but equals $f$ only at 0. Values: $f(0.2)=1.39\text{e-}11$, $f(0.3)=1.49\text{e-}5$, $f(0.5)=0.0183$, $f(1)=0.3679$. "The series converges" and "it converges to $f$" are different claims; the second needs $R_n\to0$.

### C9. False conjectures

| Tempting | Counterexample |
|---|---|
| Higher degree is always better | C4, $x=1.1$ and beyond |
| Error dropping for 10 terms means convergence | $\ln(1+x)$ at 1.1 |
| Error growing means divergence | $\sin x$ at 6 |
| Smooth everywhere means the series works everywhere | $\frac1{1+x^2}$, and C8 |
| Taylor is the best polynomial of its degree | C5 |
| Degree $n$ always gives scaling $2^{n+1}$ | $\cos$, degree 2 |

---

# Part 2. Remaining topics

All values exact or asserted in `d_remaining.py`.

### Arc length
- **Example.** $y=x^2$ on $[0,1]$: $L=\frac{\sqrt5}2+\frac14\sinh^{-1}2\approx1.478943$. Inscribed polygons with 1, 2, 4, 8 pieces: $1.414214,1.460405,1.474280,1.477778$. Clean transfer: $y=x^{3/2}$ on $[0,4]$, $L=\frac8{27}(10\sqrt{10}-1)\approx9.0734$. No elementary antiderivative: $y=x^3$ on $[0,1]$, $L\approx1.547866$.
- **False:** "curves that get uniformly close have close lengths". An $N$-step staircase on the unit diagonal always has length 2 while its distance from the diagonal tends to 0; the diagonal is $\sqrt2$. Slopes must converge too, which inscribed chords achieve for a $C^1$ curve.
- **False:** "$\int$ speed is the length of the curve". $(\cos t,\sin t)$ on $[0,4\pi]$ gives $4\pi$; $(t^2,t^2)$ on $[-1,1]$ gives $2\sqrt2$ for a segment of length $\sqrt2$. It is distance travelled, equal to curve length only when the curve is traced once.
- **[T]** $L=\int_a^b\sqrt{1+(f')^2}\,dx$ for $f'$ continuous on $[a,b]$.

### Motion vectors
- **Example.** $\mathbf r=(t,t^2)$: $\mathbf a=(0,2)$ constant, yet speed $\sqrt{1+4t^2}$ varies. $a_T=\frac{4t}{\sqrt{1+4t^2}}$, $a_N=\frac{2}{\sqrt{1+4t^2}}$; at $t=1$, $1.789$ and $0.894$; $a_T^2+a_N^2=4$.
- **False:** "$\lvert\mathbf a\rvert$ is the rate of change of speed". Uniform circular motion has $\lvert\mathbf a\rvert\ne0$ and constant speed. $\frac{d}{dt}\lvert\mathbf v\rvert=\frac{\mathbf v\cdot\mathbf a}{\lvert\mathbf v\rvert}$ where $\mathbf v\ne0$.
- Speeding up iff $\mathbf v\cdot\mathbf a>0$. Ellipse $(3\cos t,2\sin t)$: $\mathbf v\cdot\mathbf a=5\sin t\cos t$, so it speeds up on $(0,\frac\pi2)$ and slows on $(\frac\pi2,\pi)$.
- Displacement against distance: $v=(t-1)(t-3)$ on $[0,4]$ gives $\frac43$ and $4$.

### Polar tangents
- **Example.** $r=2\sin\theta$ (circle, centre $(0,1)$). At $\frac\pi4$: $\frac{dr}{d\theta}=\sqrt2$, tangent vertical. At $\frac\pi3$: $\frac{dr}{d\theta}=1$, slope $-\sqrt3$. **Avoid $\frac\pi6$**: both equal $\sqrt3$ by coincidence and would confirm the misconception.
- **False:** "$\frac{dr}{d\theta}=0$ means horizontal". $r=1+\cos\theta$ at 0: vertical. Circle $r=c$: $\frac{dr}{d\theta}=0$ everywhere, slope $-\cot\theta$.
- Cardioid $r=1+\cos\theta$: horizontal at $\frac\pi3,\frac{5\pi}3$; vertical at $0,\frac{2\pi}3,\frac{4\pi}3$. At $\theta=\pi$ both rates are 0; the slope limit is 0 and it is a cusp.
- **At the pole [T]:** if $r(\alpha)=0$ and $r'(\alpha)\ne0$, the tangent is the line $\theta=\alpha$. $r=1+2\cos\theta$: slopes $-\sqrt3$ and $\sqrt3$ at $\frac{2\pi}3,\frac{4\pi}3$, two tangents at one point (links to A3).

### Polar area
- **Repeated tracing.** $r=\cos3\theta$: $\frac\pi4$ on $[0,\pi]$, $\frac\pi2$ on $[0,2\pi]$. $r=2\cos\theta$: $\pi$ and $2\pi$.
- **Limaçon** $r=1+2\cos\theta$: $\frac12\int_0^{2\pi}r^2d\theta=3\pi\approx9.425$ counts the inner loop twice. Region enclosed $8.881$; inner loop $\pi-\frac{3\sqrt3}2\approx0.544$; between loops $8.338$.
- **$r^2=\cos2\theta$:** integrating over $[0,2\pi]$ gives 0; true area 1 (only where $\cos2\theta\ge0$).
- **Missed intersections.** $r=1+\cos\theta$, $r=3\cos\theta$: solving gives $\theta=\pm\frac\pi3$ but not the pole, reached at different $\theta$. $r=1$, $r=2\cos2\theta$: equating gives 4 points; there are 8 (four have $r=-1$).
- **False:** area between is $\frac12\int(R-r)^2$. Inside $3\cos\theta$, outside $1+\cos\theta$: correct $\frac12\int(R^2-r^2)=\pi$; the false formula gives $0.544$. Area common to both: $\frac{5\pi}4$.

### Improper integrals (built; pitfalls to respect only)
- Split at every singularity and at both infinite ends; all pieces must converge separately. $\int_{-1}^1x^{-2}dx$ diverges; blind evaluation gives $-2$.
- Symmetric limits prove nothing: $\int_{-b}^{b}\frac{x}{1+x^2}dx=0$, but $\int_{-b}^{2b}\to\ln2$.
- $f\to0$ is not sufficient ($\frac1x$). Nor is it necessary: narrow spikes give a convergent integral without $f\to0$.
- $p$-test directions reverse between $(0,1]$ and $[1,\infty)$; $p=1$ diverges at both. Slow growth looks like convergence: $\int_1^{10^6}\frac{dx}x\approx13.8$.
- Comparison needs $0\le f\le g$ and the right direction.

### Average value
- **Example.** $x^2$ on $[0,3]$: average 3, attained at $c=\sqrt3$. $\sin x$ on $[0,\pi]$: $\frac2\pi\approx0.6366$.
- **[T]** $f$ continuous on $[a,b]$ gives $c$ in $[a,b]$ with $f(c)=f_{avg}$. **Needs continuity:** step function 0 on $[0,1)$, 1 on $[1,2]$ has average $\frac12$, never attained. Sufficient, not necessary; $c$ need not be unique.
- **False:** "average the endpoints" ($x^2$ on $[0,3]$ gives 4.5). "Average of $f^2$ = square of the average": $\sin$ on $[0,\pi]$ gives $\frac12$ against $0.405$. Average over what: equal distances at 30 and 60 give 40, not 45.

### Separable equations
- **Best example.** $y'=2xy^2$. $y(0)=1$: $y=\frac1{1-x^2}$ on $(-1,1)$ only. $y(0)=-1$: $y=\frac{-1}{1+x^2}$ on all of $\mathbb R$. $y(0)=0$: $y=0$, **lost when dividing by $y^2$**. The domain depends on the initial condition and is invisible in the DE.
- **Domain:** always an open interval containing $x_0$. $y'=-\frac xy,\;y(0)=5$: $y=\sqrt{25-x^2}$ on $(-5,5)$, not the whole circle.
- **Absolute value:** $y'=xy,\;y(0)=-2$: $y=-2e^{x^2/2}$. Dropping $\lvert\cdot\rvert$ and writing $y=e^{x^2/2+C}$ cannot produce it.
- **False:** "add $C$ at the end". $e^x+1$ does not solve $y'=y$.

### Exponential against logistic
- $P'=rP(1-\frac PK)$: $P''=r^2P(1-\frac PK)(1-\frac{2P}K)$, inflection at $\frac K2$ **only if** the solution passes $\frac K2$ [D]. Starting in $(\frac K2,K)$: growth is concave down from the start. Starting above $K$: decreasing, concave up, no inflection.
- **Reveal.** $P_0=1,\;r=1$:

| $t$ | 0 | 1 | 2 | 3 | 4 | 6 | 8 |
|---|---|---|---|---|---|---|---|
| Exponential | 1 | 2.72 | 7.39 | 20.1 | 54.6 | 403 | 2981 |
| Logistic, $K=100$ | 1 | 2.67 | 6.95 | 16.9 | 35.5 | 80.3 | 96.8 |
| Logistic, $K=1000$ | 1 | 2.71 | 7.34 | 19.7 | 51.8 | 288 | 749 |

- **False:** "a good early fit justifies the forecast". A log-linear fit to the $K=100$ data at $t=0,0.5,\dots,2$ ($P\approx1.006e^{0.9697t}$) is within $0.8\%$ there and predicts 2354 at $t=8$; true value 96.8. Early data barely constrain $K$. Exact inflection: $t=\ln99\approx4.595$.
- Assumptions: constant $r$ and $K$, no delay, no random effects. An S-shape alone does not establish them.

### Geometric series
- **Example.** Ball dropped from 1 with rebound ratio $\frac35$: total distance $1+\frac{2(3/5)}{1-3/5}=4$. Start index matters: $\frac13+\frac19+\dots=\frac12$, not $\frac32$.
- **[T]** For $a\ne0$: $\sum_{n\ge0} ar^n$ converges iff $\lvert r\rvert<1$, to $\frac a{1-r}$.
- **False:** "terms tend to 0, so it converges". Harmonic partial sums first pass 5 at $n=83$ and 10 at $n=12367$. **False:** "$\frac a{1-r}$ always applies": $r=2$ gives $-1$ for $1+2+4+\cdots$.
- Remainder after $n$ terms is the fraction $r^n$ of the total ($0<r<1$): with $r=0.9$, 22 terms are needed to pass 90%.

### Power series
- **Best example: one chain, one radius, three intervals** ($R=1$):

| Series | Interval |
|---|---|
| $\sum\frac{x^n}{n^2}$ | $[-1,1]$ |
| derivative $\sum\frac{x^{n-1}}n$ | $[-1,1)$ |
| second derivative $\sum\frac{(n-1)x^{n-2}}n$ | $(-1,1)$ |

- **[T]** Term-by-term differentiation and integration keep $R$. Differentiating can only lose endpoints; integrating can only gain them. $\frac1{1+x^2}$ on $(-1,1)$ integrates to $\arctan x$ on $[-1,1]$, value $\frac\pi4$ at 1 (Abel's theorem).
- **False:** "the ratio test settles the endpoints"; it always gives 1 there. **False:** "$\sum\frac{x^{2n}}{4^n}$ has $R=4$"; $R=2$.
- **Why $R=1$ for $\frac1{1+x^2}$:** at centre $a$, $R=\sqrt{1+a^2}$, the distance to $\pm i$ [T, complex analysis]. At $a=1$ the coefficients confirm $R=\sqrt2$ [N]. $\sum n!\,x^n$ converges only at 0.

---

# Unverified or open

- Pedagogical claims (what students will conjecture) are expectations, not evidence. **Needs teacher review.**
- B6 convergence of Euler to the largest solution, and the B5 period-2 hop at $h=2.3$, are numerical observations.
- C5 crossover points come from a 4001-point grid (two to three digits).
