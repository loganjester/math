"""Practice problems at the end of every lab: every answer, and the numbers quoted in their feedback. Run: python3 h_practice.py"""
from sympy import *
x, t = symbols('x t', real=True); b, s = symbols('b s', positive=True); C = symbols('C'); R = Rational
def eq(a, c): assert simplify(a - c) == 0, (a, c)
# The region that never ends
eq(diff(-10/sqrt(s), s), 5*s**R(-3, 2)); assert limit(5 - 10/sqrt(b), b, oo) == 5 and limit(10 - 10/sqrt(b), b, oo) == 10
eq(integrate(x**3, (x, 0, b)), b**4/4); assert limit(3*log(b), b, oo) == oo and R(101, 100) > 1 and R(1, 2) < 1
# The hidden wall
eq(diff(R(3, 2)*s**R(2, 3), s), s**R(-1, 3)); assert R(3, 2)*Integer(8)**R(2, 3) == 6
F = -1/(2*(x - 2)**2); eq(diff(F, x), 1/(x - 2)**3); assert F.subs(x, 3) - F.subs(x, 0) == -R(3, 8) and F.subs(x, 3) == -R(1, 2) and -F.subs(x, 0) == R(1, 8) and limit(F, x, 2, '-') == -oo
for p, tail, wall in [(R(3, 2), True, False), (R(2, 3), False, True)]:
    G = s**(1 - p)/(1 - p); eq(diff(G, s), s**-p); assert limit(G, s, oo).is_finite == tail and limit(G, s, 0, '+').is_finite == wall
# Twelve flags
f = lambda x, y: x - 2*y; assert f(4, 1) == 2 and f(6, 3) == 0 and f(1, 4) == -7 and f(6, 0) == 6
y = 2*x + 2; eq(diff(y, x), y - 2*x); w = x*C - x**2 + 1; assert simplify(diff(w, x) - (w - 2*x)) != 0
# Walk in the fog
g = lambda x, y: x + 2*y; h = R(1, 2); y1 = 1 + h*g(0, 1); assert y1 == 2 and y1 + h*g(h, y1) == R(17, 4)
assert y1 + h*g(0, 1) == 3 and y1 + h*g(0, y1) == 4 and y1 + h*g(1, y1) == R(9, 2) and (1 + 2) + g(h, 3) == R(19, 2)
true = R(5, 4)*exp(2*x) - x/2 - R(1, 4); eq(diff(true, x), g(x, true)); assert true.subs(x, 0) == 1 and round(float(true.subs(x, h)), 2) == 2.90; assert abs(.24*(.05/.2) - .06) < 1e-12
# The lost solution
q = 1/(8 - x**3); eq(diff(q, x), 3*x**2*q**2); assert q.subs(x, 0) == R(1, 8) and q.subs(x, 1) == R(1, 7) and limit(q, x, 2, '-') == oo
v = 5 - 1/(x + C); eq(diff(v, x), (v - 5)**2); assert solve(Eq(v, 5), C) == []
a, c = symbols('a c'); cross = lambda F: simplify(F(1, a)*F(2, c) - F(1, c)*F(2, a)); assert cross(lambda x, y: x*y - 3*y) == 0 and cross(lambda x, y: exp(x + y)) == 0 and cross(lambda x, y: x**2 - y) != 0
# One point
P = 5 - 3*x**2 + 3*x**3; assert [diff(P, x, k).subs(x, 0) for k in range(4)] == [5, 0, -6, 18]
Q = 1 + 3*x - x**2 + 5*x**4; assert [diff(Q, x, k).subs(x, 0) for k in (2, 3, 4)] == [-2, 0, 120]; assert R(48, factorial(4)) == 2 and diff(12*x**4, x, 4) == 288
# How far
T = series(10/x, x, 2, 3).removeO(); eq(expand(T), expand(5 - R(5, 2)*(x - 2) + R(5, 4)*(x - 2)**2)); assert T.subs(x, R(11, 5)) == R(91, 20) and round(10/2.2, 3) == 4.545
L = lambda n, X: abs(sum((-1)**(k + 1)*X**k/k for k in range(1, n + 1)) - log(1 + X)); assert L(50, 2.0) > L(10, 2.0) > .5
def ln_err(c, n): return abs(log(c) + sum((-1)**(k + 1)*((2.5 - c)/c)**k/k for k in range(1, n + 1)) - log(2.5))
assert ln_err(1, 40) > ln_err(1, 10) and ln_err(2, 40) < 1e-9 and ln_err(3, 40) < 1e-9
# Two throttles
X, Y = t**2 + 1, t**3 - 3*t; dX, dY = diff(X, t), diff(Y, t); assert (dY/dX).subs(t, 2) == R(9, 4) and (Y/X).subs(t, 2) == R(2, 5) and dY.subs(t, 2)*dX.subs(t, 2) == 36
assert set(solve(dY, t)) == {-1, 1} and solve(dX, t) == [0]; assert R(-3, 2) == R(6, -4) and sqrt(52) == 2*sqrt(13)
print("h_practice OK")
