"""Investigation (a): parametric tangents. Exact (sympy) checks. Run: python3 a_parametric.py"""
from sympy import *
t = symbols('t', real=True)

def V(c, t0): return tuple(simplify(diff(f, t).subs(t, t0)) for f in c)
def P(c, t0): return tuple(simplify(f.subs(t, t0)) for f in c)
def slope(c): return simplify(diff(c[1], t) / diff(c[0], t))
def d2(c): return simplify(diff(slope(c), t) / diff(c[0], t))
def eq(a, b): assert simplify(a - b) == 0, (a, b)
def same(p, q):
    for a, b in zip(p, q): eq(sympify(a), sympify(b))

# --- Track 1: one parabola y=x^2, five drivers, all through (1,1)
print("parabola drivers at (1,1): velocity, speed, slope")
drivers = [((t, t**2), 1, (1, 2)), ((2*t, 4*t**2), Rational(1, 2), (2, 4)),
           ((t**3, t**6), 1, (3, 6)), ((-t, t**2), -1, (-1, -2)),
           ((t/2, t**2/4), 2, (Rational(1, 2), 1))]
for c, t0, v in drivers:
    eq(c[1], c[0]**2); same(P(c, t0), (1, 1)); same(V(c, t0), v)
    eq(Rational(v[1]) / v[0], 2)
    print(c, "t0=", t0, v, sqrt(v[0]**2 + v[1]**2))
same(V((t**3, t**6), 0), (0, 0))          # stops at the smooth vertex

# --- Track 2: figure eight x=3 sin t, y=2 sin 2t
F = (3*sin(t), 2*sin(2*t))
same(V(F, 0), (3, 4)); same(V(F, pi), (-3, 4)); same(P(F, 0), (0, 0)); same(P(F, pi), (0, 0))
for k, p in [(1, (1, 1)), (3, (1, -1)), (5, (-1, 1)), (7, (-1, -1))]:
    T = k*pi/4; same(P(F, T), (p[0]*3*sqrt(2)/2, 2*p[1])); eq(V(F, T)[1], 0); assert V(F, T)[0] != 0
same(P(F, pi/2), (3, 0)); same(V(F, pi/2), (0, -4))
same(P(F, 3*pi/2), (-3, 0)); same(V(F, 3*pi/2), (0, -4))
same(P(F, pi/6), (Rational(3, 2), sqrt(3))); same(V(F, pi/6), (3*sqrt(3)/2, 2))
same(P(F, pi/3), (3*sqrt(3)/2, sqrt(3))); same(V(F, pi/3), (Rational(3, 2), -2))
eq(slope(F).subs(t, pi/6), 4*sqrt(3)/9); eq(slope(F).subs(t, pi/3), -Rational(4, 3))
# implicit form: 81 y^2 = 16 x^2 (9 - x^2)
eq(expand_trig(81*F[1]**2 - 16*F[0]**2*(9 - F[0]**2)), 0)
u = symbols('u', real=True)               # u = cos^2 t: speed^2 = 9u+16(2u-1)^2
s2 = 9*u + 16*(2*u - 1)**2
um = solve(diff(s2, u), u)[0]; assert um == Rational(55, 128)
smin = sqrt(s2.subs(u, um)); print("eight: speed max 5 at crossing; min", smin, N(smin), "at cos^2 t =", um)
assert max(s2.subs(u, 0), s2.subs(u, 1)) == 25
ang = N(deg(pi - 2*atan(Rational(4, 3)))); print("crossing angle deg", ang); assert abs(ang - 73.7398) < 1e-3
curv = lambda c: (diff(c[0], t)*diff(c[1], t, 2) - diff(c[1], t)*diff(c[0], t, 2)) / (diff(c[0], t)**2 + diff(c[1], t)**2)**Rational(3, 2)
print("eight: |curvature| at t=pi/2, pi/4, 0:", [N(curv(F).subs(t, s)) for s in (pi/2, pi/4, 0)])
eq(curv(F).subs(t, pi/2), -Rational(3, 16)); eq(curv(F).subs(t, pi/4), -Rational(16, 9))
kmax = max(abs(N(curv(F).subs(t, 2*pi*i/20000))) for i in range(0, 5001, 5)); print("max |kappa| ~", kmax); assert abs(kmax - 1.97) < 1e-3

# --- Track 3: loop x=t^2, y=t^3-3t
L = (t**2, t**3 - 3*t)
for s in (1, -1):
    same(P(L, s*sqrt(3)), (3, 0)); same(V(L, s*sqrt(3)), (2*s*sqrt(3), 6)); eq(slope(L).subs(t, s*sqrt(3)), s*sqrt(3))
    same(P(L, s), (1, -2*s)); same(V(L, s), (2*s, 0))
same(P(L, 0), (0, 0)); same(V(L, 0), (0, -3))
eq(d2(L), 3*(t**2 + 1)/(4*t**3)); eq(diff(L[1], t, 2)/diff(L[0], t, 2), 3*t)
print("loop: d2y/dx2 at t=1:", d2(L).subs(t, 1), " trap y''/x'':", 3)

# --- Second-derivative trap: ellipse gives the WRONG SIGN; line gives nonzero
E = (3*cos(t), 2*sin(t))
eq(d2(E), -2/(9*sin(t)**3)); trap = diff(E[1], t, 2)/diff(E[0], t, 2); eq(trap, 2*tan(t)/3)
print("ellipse t=pi/4: true", d2(E).subs(t, pi/4), N(d2(E).subs(t, pi/4)), " trap", trap.subs(t, pi/4))
eq(d2(E).subs(t, pi/4), -4*sqrt(2)/9)
for c, want, tr in [((t**2, t**2), 0, 1), ((t, t**2), 2, zoo)]:
    eq(d2(c), want); q = sympify(diff(c[1], t, 2))/diff(sympify(c[0]), t, 2); assert q == tr
# correct formula
X, Y = Function('x')(t), Function('y')(t)
gen = diff(diff(Y, t)/diff(X, t), t)/diff(X, t)
eq(gen, (diff(X, t)*diff(Y, t, 2) - diff(Y, t)*diff(X, t, 2))/diff(X, t)**3)

# --- Zero-velocity zoo: all have velocity (0,0) at t=0
print("zero-velocity zoo: slope limit t->0-, t->0+ ; unit direction before / after")
Zoo = [("cusp", (t**2, t**3), 0, 0, (-1, 0), (1, 0)),
       ("vertical cusp", (t**3, t**2), -oo, oo, (0, -1), (0, 1)),
       ("line, stop", (t**3, t**3), 1, 1, (1/sqrt(2), 1/sqrt(2)), (1/sqrt(2), 1/sqrt(2))),
       ("parabola, stop", (t**3, t**6), 0, 0, (1, 0), (1, 0)),
       ("U-turn on a line", (t**2, t**2), 1, 1, (-1/sqrt(2), -1/sqrt(2)), (1/sqrt(2), 1/sqrt(2))),
       ("cycloid", (t - sin(t), 1 - cos(t)), -oo, oo, (0, -1), (0, 1)),
       ]
for name, c, lm, lp, dm, dp in Zoo:
    same(V(c, 0), (0, 0)); m = slope(c)
    assert limit(m, t, 0, '-') == lm and limit(m, t, 0, '+') == lp, name
    sp2 = simplify(diff(c[0], t)**2 + diff(c[1], t)**2)
    for side, want in ((-1, dm), (1, dp)):
        for k in (0, 1):
            val = N((diff(c[k], t)/sqrt(sp2)).subs(t, side*Rational(1, 10**5)), 30)
            assert abs(val - N(want[k])) < 1e-3, (name, side, val)
    print(name, c, lm, lp, dm, dp)
# corner with C^2 motion: (t^3, |t|^3) on y=|x|
g = Piecewise((-t**3, t < 0), (t**3, True))
for k in range(3):
    assert limit(diff(-t**3, t, k), t, 0) == limit(diff(t**3, t, k), t, 0) == 0
print("corner (t^3,|t|^3): slopes -1 / +1; C^2 motion")
# cycloid: slope = cot(t/2), via cross-multiplication
eq(expand_trig((sin(t)*sin(t/2) - (1 - cos(t))*cos(t/2)).subs(t, 2*u)), 0)
# drift when throttles are frozen for distance d from a tangent point: kappa d^2/2
k_, d_ = symbols('k d', positive=True)
eq(series(sqrt(1/k_**2 + d_**2) - 1/k_, d_, 0, 3).removeO(), k_*d_**2/2)
for d in (0.25, 0.5, 1): print("frozen-throttle drift on circle R=2, d=", d, float(sqrt(4 + d*d) - 2), "approx", d*d/4)
kt = abs(N(curv(F).subs(t, 0.8518))); assert abs(kt - kmax) < 1e-5 and abs(N(F[0].subs(t, 0.8518)) - 2.2574) < 1e-3 and abs(N(F[1].subs(t, 0.8518)) - 1.9824) < 1e-3
print("a_parametric OK")
