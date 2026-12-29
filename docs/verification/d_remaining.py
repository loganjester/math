"""Part 2 topics: checks for every number quoted. Run: python3 d_remaining.py"""
from sympy import *
from mpmath import mp, quad as mq, mpf
import mpmath as mm
t, x, n = symbols('t x n', real=True); R = Rational
def eq(a, b): assert simplify(sympify(a) - sympify(b)) == 0, (a, b)
def near(a, b, tol=6e-6): assert abs(float(a) - float(b)) <= tol, (float(a), b)

# 1 ARC LENGTH
near(sqrt(5)/2 + asinh(2)/4, 1.478943); near(mq(lambda s: mm.sqrt(1 + 4*s*s), [0, 1]), 1.478943)
near(mq(lambda s: mm.sqrt(1 + 9*s**4), [0, 1]), 1.547866)
eq(integrate(sqrt(1 + R(9, 4)*x), (x, 0, 4)), R(8, 27)*(10*sqrt(10) - 1)); near(R(8, 27)*(10*sqrt(10) - 1), 9.073415)
# inscribed polygons for y=x^2 on [0,1]
for N_, L in [(1, 1.414214), (2, 1.460405), (4, 1.474280), (8, 1.477778)]:
    v = sum(mm.sqrt(mpf(1)/N_**2 + (mpf(k + 1)**2 - mpf(k)**2)**2/mpf(N_)**4) for k in range(N_)); near(v, L)
# staircase with N steps on the diagonal: length 2, max gap 1/(N sqrt2) -> 0, diagonal sqrt2
# double tracing
eq(integrate(1, (t, 0, 4*pi)), 4*pi)
eq(integrate(sqrt(8)*Abs(t), (t, -1, 1)), 2*sqrt(2))           # (t^2,t^2) on [-1,1]: segment sqrt2 long
# 2 MOTION r=(t,t^2)
v = Matrix([1, 2*t]); a = Matrix([0, 2]); sp = sqrt(1 + 4*t**2)
aT = v.dot(a)/sp; aN = (v[0]*a[1] - v[1]*a[0])/sp; eq(diff(sp, t), aT); eq(aT**2 + aN**2, 4)
near(aT.subs(t, 1), 1.788854); near(aN.subs(t, 1), .894427)
# particle (3cos t, 2 sin t): speeding up?
E = Matrix([3*cos(t), 2*sin(t)]); d1 = diff(E, t); d2_ = diff(E, t, 2); eq(d1.dot(d2_), 5*sin(t)*cos(t))
# (cos t^2, sin t^2): |r| const, v.a = 4t
C = Matrix([cos(t**2), sin(t**2)]); eq(diff(C, t).dot(diff(C, t)), 4*t**2)
# line motion v=(t-1)(t-3) speed-up intervals
w = (t - 1)*(t - 3); eq(integrate(w, (t, 0, 4)), R(4, 3)); eq(integrate(w, (t, 0, 1)) - integrate(w, (t, 1, 3)) + integrate(w, (t, 3, 4)), 4)
# 3 POLAR TANGENT
def pol(r): X, Y = r*cos(t), r*sin(t); return diff(X, t), diff(Y, t)
dx, dy = pol(2*sin(t)); eq(dx.subs(t, pi/4), 0); eq(dy.subs(t, pi/4), 2); eq(diff(2*sin(t), t).subs(t, pi/4), sqrt(2))
eq(dy.subs(t, pi/6)/dx.subs(t, pi/6), sqrt(3)); eq(diff(2*sin(t), t).subs(t, pi/6), sqrt(3))   # coincidence! dr/dtheta == slope at pi/6
eq(dy.subs(t, pi/3)/dx.subs(t, pi/3), -sqrt(3)); eq(diff(2*sin(t), t).subs(t, pi/3), 1)
dx, dy = pol(1 + cos(t))
for s in (pi/3, 5*pi/3): eq(dy.subs(t, s), 0); assert simplify(dx.subs(t, s)) != 0
for s in (0, 2*pi/3, 4*pi/3): eq(dx.subs(t, s), 0); assert simplify(dy.subs(t, s)) != 0
eq(dx.subs(t, pi), 0); eq(dy.subs(t, pi), 0); assert limit(dy/dx, t, pi) == 0
eq(diff(1 + cos(t), t).subs(t, 0), 0)                             # dr/dtheta=0 but tangent vertical
dx, dy = pol(1 + 2*cos(t)); eq((dy/dx).subs(t, 2*pi/3), -sqrt(3)); eq((dy/dx).subs(t, 4*pi/3), sqrt(3))
dx, dy = pol(sin(2*t)); eq((dy/dx).subs(t, 0), 0); eq(dx.subs(t, pi/2), 0); eq(dy.subs(t, pi/2), -2)
# 4 POLAR AREA
A = lambda r, a, b: integrate(r**2/2, (t, a, b))
eq(A(cos(3*t), 0, pi), pi/4); eq(A(cos(3*t), 0, 2*pi), pi/2); eq(A(2*cos(t), 0, pi), pi); eq(A(2*cos(t), 0, 2*pi), 2*pi)
eq(integrate(cos(2*t)/2, (t, 0, 2*pi)), 0); eq(4*integrate(cos(2*t)/2, (t, 0, pi/4)), 1)
# inside r=3cos, outside r=1+cos: pi ; common region 5pi/4 ; wrong 1/2 int (R-r)^2
eq(integrate((9*cos(t)**2 - (1 + cos(t))**2)/2, (t, -pi/3, pi/3)), pi)
eq(2*(A(1 + cos(t), 0, pi/3) + A(3*cos(t), pi/3, pi/2)), 5*pi/4)
wr = integrate((2*cos(t) - 1)**2/2, (t, -pi/3, pi/3)); near(wr, 0.543516); print("wrong between-area", wr, N(wr))
# r=1 with r=2cos2theta: |r|=1 at 8 angles, r=+1 at 4
assert len([s for s in solveset(2*cos(2*t) - 1, t, Interval.Ropen(0, 2*pi))]) == 4
assert len([s for s in solveset(2*cos(2*t) + 1, t, Interval.Ropen(0, 2*pi))]) == 4
# limacon 1+2cos inner loop
il = integrate((1 + 2*cos(t))**2/2, (t, 2*pi/3, 4*pi/3)); eq(il, pi - 3*sqrt(3)/2); tot = integrate((1 + 2*cos(t))**2/2, (t, 0, 2*pi)); eq(tot, 3*pi)
print("limacon: naive total 3pi =", N(3*pi), "true enclosed", N(tot - il), "inner", N(il), "between", N(tot - 2*il))
near(tot - il, 8.881261); near(il, .543516); near(tot - 2*il, 8.337745)
# 5 IMPROPER
eq(integrate(1/sqrt(x), (x, 0, 1)), 2); near(log(10**6), 13.815511)
b = symbols('b', positive=True); assert limit(log(2*b) - log(b), b, oo) == log(2)     # int_{-b}^{2b} x/(1+x^2) -> ln2, symmetric -> 0
eq(limit((1 + 4*b**2)/(1 + b**2), b, oo), 4)   # (1/2)ln 4 = ln 2
# 6 AVERAGE VALUE
eq(integrate(x**2, (x, 0, 3))/3, 3); eq(2/(R(1, 30) + R(1, 60)), 40); eq(integrate(sin(x), (x, 0, pi))/pi, 2/pi)
eq(integrate(sin(x)**2, (x, 0, pi))/pi, R(1, 2)); near(4/pi**2, .405285)                # avg(f^2) != (avg f)^2
# 7 SEPARABLE
def ode(y, rhs): eq(diff(y, x), rhs(x, y))
ode(3 - 2*exp(sin(x)), lambda x, y: (y - 3)*cos(x)); ode(-sqrt(x**2 + 4), lambda x, y: x/y); ode(1/(1 - x**2), lambda x, y: 2*x*y**2); ode(-1/(1 + x**2), lambda x, y: 2*x*y**2); ode(sqrt(25 - x**2), lambda x, y: -x/y)
ode(-2*exp(x**2/2), lambda x, y: x*y); assert simplify(diff(exp(x) + 1, x) - (exp(x) + 1)) != 0
# 8 LOGISTIC
Lg = lambda P0, K, s: K/(1 + (K/P0 - 1)*mm.exp(-s))
near(mm.log(99), 4.595120); near(Lg(mpf(1), 100, mm.log(99)), 50)
yk, K, r = symbols('y K r', positive=True); g = r*yk*(1 - yk/K); assert solve(diff(g, yk), yk) == [K/2]
# y'' = g g'
eq(diff(g, yk)*g, r**2*yk*(1 - yk/K)*(1 - 2*yk/K))
print("early data P0=1, r=1: t, exp, logistic K=100, K=1000")
for s in range(0, 9): print(s, *[mm.nstr(z, 5) for z in (mm.exp(s), Lg(mpf(1), 100, s), Lg(mpf(1), 1000, s))])
ts = [mpf(k)/2 for k in range(0, 5)]; ys = [mm.log(Lg(mpf(1), 100, s)) for s in ts]
mt = sum(ts)/5; my = sum(ys)/5; rr = sum((a - mt)*(b_ - my) for a, b_ in zip(ts, ys))/sum((a - mt)**2 for a in ts); P0 = mm.exp(my - rr*mt)
print("log-linear fit on t=0..2 step .5: P0", mm.nstr(P0, 5), "r", mm.nstr(rr, 5), "max rel err", mm.nstr(max(abs(P0*mm.exp(rr*s)/Lg(mpf(1), 100, s) - 1) for s in ts), 4),
      "predicts t=8:", mm.nstr(P0*mm.exp(rr*8), 6), "true", mm.nstr(Lg(mpf(1), 100, 8), 5))
near(Lg(mpf(1), 100, 2), 6.945, 1e-3); near(Lg(mpf(1), 1000, 2), 7.3424, 1e-3); near(Lg(mpf(1), 100, 8), 96.7863, 1e-3)
# 9 GEOMETRIC
eq(R(1, 3)/(1 - R(1, 3)), R(1, 2)); H = 0.0; k = 0; marks = {}
while H <= 10:
    k += 1; H += 1/k
    for m in (5, 10):
        if H > m and m not in marks: marks[m] = k
assert marks == {5: 83, 10: 12367}
eq(1 + 2*R(3, 5)/(1 - R(3, 5)), 4)                              # ball from height 1, ratio 3/5: distance 4
assert R(9, 10)**21 > R(1, 10) > R(9, 10)**22                    # tail fraction r^n: r=.9 needs 22 terms for 90%
# 10 POWER SERIES
assert Sum(1/n**2, (n, 1, oo)).is_convergent() and Sum((-1)**n/n, (n, 1, oo)).is_convergent() and not Sum(1/n, (n, 1, oo)).is_convergent()
near(mm.nsum(lambda k: (-1)**k/(2*k + 1), [0, mm.inf]), pi/4)
# 1/(1+x^2) about a=1: coefficients c_n = Im-part formula, |c_n|^(1/n) -> 1/sqrt2
co = mm.taylor(lambda z: 1/(1 + z*z), 1, 8); g_ = lambda k: mm.im(((mm.mpc(1, -1))**(-(k + 1))))*(-1)**k   # partial fractions: 1/(1+z^2)=Im 1/(z-i)
for k in range(9): near(co[k], g_(k), 1e-8)
near(max(abs(g_(k))**(mpf(1)/k) for k in (400, 401, 402)), 1/sqrt(2), 2e-3)
print("d_remaining OK")
