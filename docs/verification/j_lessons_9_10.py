"""Lessons 9 and 10 (straight-rods, level-sand, what-it-knows) and the limit comparison step: answers, feedback values, sheets. Run: python3 j_lessons_9_10.py"""
from sympy import *
from mpmath import quad, mpf
import math
x, m, C, k, c = symbols('x m C k c'); s = symbols('s', positive=True); R = Rational
def eq(a, b): assert simplify(a - b) == 0, (a, b)
def close(a, b, d=5e-3): assert abs(float(a) - float(b)) <= d, (a, b)
def length(f, a, b): g = lambdify(s, sqrt(1 + diff(f, s)**2), 'mpmath'); return quad(g, [a, (mpf(a) + b)/2, b])
# ---- straight rods
hill = 4*s - s**2; TRUE = 2*math.sqrt(17) + math.asinh(4)/2; close(length(hill, 0, 4), TRUE, 1e-9); close(TRUE, 9.2936, 5e-5)
f = lambda u: 4*u - u*u; tot = lambda X: sum(math.hypot(b - a, f(b) - f(a)) for a, b in zip(X, X[1:])); st = lambda X: sum(b - a + abs(f(b) - f(a)) for a, b in zip(X, X[1:])); ev = lambda n: [4*i/n for i in range(n + 1)]
for n, v in [(1, 4), (2, 8.9443), (4, 9.1530), (8, 9.2534), (16, 9.2835), (32, 9.2910), (64, 9.2929)]: close(tot(ev(n)), v, 6e-5); assert tot(ev(n)) < TRUE
for n in (2, 4, 8, 128): close(st(ev(n)), 12, 1e-9)
assert max(tot([0, a/40, b/40, d/40, 4]) for a in range(4, 80, 2) for b in range(a + 2, 120, 2) for d in range(b + 2, 158, 2)) > 9.1
close(math.hypot(.1, .19), .2147, 5e-5); close(math.sqrt(.29), .5385, 5e-5)
eq(diff(R(2, 3)*s**R(3, 2), s)**2, s); eq(diff(R(2, 3)*(1 + s)**R(3, 2), s), sqrt(1 + s)); assert R(2, 3)*(8 - 1) == R(14, 3) and R(2, 3)*8 == R(16, 3); close(length(R(2, 3)*s**R(3, 2), 0, 3), R(14, 3), 1e-6)
assert integrate(1 + s, (s, 0, 3)) == R(15, 2); eq(integrate(1 + sqrt(s), (s, 0, 3)), 3 + 2*sqrt(3))
q = s**2/2 - log(s)/4; eq(1 + diff(q, s)**2, (s + 1/(4*s))**2); eq(integrate(s + 1/(4*s), (s, 1, 2)), R(3, 2) + log(2)/4); eq(integrate(s - 1/(4*s), (s, 1, 2)), R(3, 2) - log(2)/4)
eq(diff((1 + 4*s)**R(3, 2)/6, s), sqrt(1 + 4*s)); assert R(27 - 1, 6) == R(13, 3) and integrate(1 + 4*s, (s, 0, 2)) == 10 and 4*R(13, 3) == R(52, 3) and R(27, 6) == R(9, 2); eq(integrate(1 + 2*sqrt(s), (s, 0, 2)), 2 + R(4, 3)*2**R(3, 2))
assert integrate(1 + 2*s, (s, 0, 1)) == 2; close(length(s**2, 0, 1), 1.48); close(sqrt(5), 2.24); close(2*sqrt(10), 6.32); assert length(s**2/2, 0, 2) < 3 < 4 < 2*math.sqrt(10)
eq(diff(R(2, 27)*(1 + 9*s)**R(3, 2), s), sqrt(1 + 9*s)); eq(diff(2*s**R(3, 2), s)**2, 9*s); close(R(2, 27)*(10*sqrt(10) - 1), 2.27)
# ---- level the sand
g = s**2/4; A = integrate(g, (s, 0, 6)); assert A == 18 and A/6 == 3 and R(9, 2)*6 == 27 and g.subs(s, 6)/6 == R(3, 2) and g.subs(s, 3) == R(9, 4)
h = symbols('h', positive=True); gapv = integrate(h - g, (s, 0, 2*sqrt(h))); eq(gapv, R(4, 3)*h**R(3, 2)); eq(integrate(g - h, (s, 2*sqrt(h), 6)), 18 - 6*h + gapv)
eq(integrate(sin(s), (s, 0, pi))/pi, 2/pi); assert integrate(g - 4, (s, 0, 6)) == -6 and (integrate(4 - g, (s, 0, 4)) + integrate(g - 4, (s, 4, 6)))/6 == R(23, 9); assert solve(Eq(g, 3), s) == [2*sqrt(3)]
assert integrate(3*sqrt(s), (s, 0, 9)) == 54 and (1*1 + 5*1)/2 == 3 and integrate(s**3, (s, 1, 3)) == 20 and R(27 - 1, 2) == 13 and integrate(3*s**2, (s, 1, 3))/2 == 13 and R(1 + 27, 2) == 14
eq(integrate(exp(s/2), (s, 0, 2))/2, E - 1); assert integrate(s**2, (s, 0, 4))/4 == R(16, 3); assert 4*5 == 20 and (20 + 3*5)/5 == 7 and (20 + 3)/5 == 4.6
assert integrate(s**3, (s, 0, 2))/2 == 2; close(cbrt(2), 1.26)
# ---- what does an equation know?
res = lambda y: simplify(diff(y, x) - (3 - y))
assert res(3 + 0*x) == 0 and res(3 - 2*exp(-x)) == 0 and res(3 + 5*exp(-x)) == 0 and res(3 + C*exp(-x)) == 0; eq(diff(3 + 5*exp(-x), x), -5*exp(-x))
assert solve(res(3*x), x) == [0] and res(1 + exp(-x)) == -2
for y, good in [(exp(-x) + C, 3), (3 + exp(-x) + C, 0), (C*(3 + exp(-x)), 1)]: assert res(y) != 0 and simplify(res(y).subs(C, good)) == 0      # each wrong family holds one real solution
eq(diff(exp(x)*(C + 0*x), x), C*exp(x)); assert limit(3 + 2*exp(-x), x, oo) == 3 and (3 + 2*exp(-x)).subs(x, 0) == 5
eq(s*diff(s**4, s), 4*s**4); y = 4 + C*exp(-2*x); eq(diff(y, x), 8 - 2*y); assert solve(y.subs(x, 0) - 1, C) == [-3] and limit(4 - 3*exp(-2*x), x, oo) == 4
assert simplify(diff(exp(x) + 5, x) - (exp(x) + 5)) == -5; eq(diff(C*exp(x), x), C*exp(x)); eq(diff(x*exp(x), x), x*exp(x) + exp(x))
# ---- limit comparison
F = (2*s + 1)/(s**3 + 5); assert limit(F*s**2, s, oo) == 2 and F.subs(s, 0) == R(1, 5); assert limit(sqrt(s)/(s**2 + 1)*s**R(3, 2), s, oo) == 1 and limit((s + 1)/sqrt(s**4 + 3)*s, s, oo) == 1
B = lambda b: quad(lambdify(s, F, 'mpmath'), [1, 10, 100, b]); assert B(1e4) - B(1e3) < 2e-3
for v, t in [(10, 2.0896), (100, 2.0100), (1000, 2.0010), (10**4, 2.0001)]: close(F.subs(s, v)*v**2, t, 6e-5)
assert expand(3*(s**3 + 5) - s**2*(2*s + 1)) == s**3 - s**2 + 15 and min(u**3 - u**2 + 15 for u in [1 + i/50 for i in range(500)]) > 0      # so F < 3/x^2 for x >= 1
assert tot(ev(3)) < tot(ev(2)); close(tot([0, 1.4, 2, 2.6, 4]), 9.199, 1e-3)
def gap(n): return max(max(abs(f(b) - f(u)), abs(f(a) - f(u))) for a, b in zip(ev(n), ev(n)[1:]) for u in [a + (b - a)*i/200 for i in range(201)])
for n, v in [(8, 1.750), (16, .938), (32, .484), (64, .246), (128, .124)]: close(gap(n), v, 1e-3)
print("j_lessons_9_10 OK")
