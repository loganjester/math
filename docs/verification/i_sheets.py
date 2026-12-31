"""Summary sheets: every example, and the rules with numbers in them. Run: python3 i_sheets.py"""
from sympy import *
x, t = symbols('x t', real=True); b, s = symbols('b s', positive=True); R = Rational
def eq(a, c): assert simplify(a - c) == 0, (a, c)
# improper integrals
eq(diff(-3/s, s), 3/s**2); eq((-3/b) - (-3/Integer(3)), 1 - 3/b); assert limit(1 - 3/b, b, oo) == 1 and limit(log(b), b, oo) == oo
eq(diff(2*sqrt(s), s), 1/sqrt(s)); assert 2*sqrt(4) == 4 and limit(4 - 2*sqrt(s), s, 0, '+') == 4 and limit(1/s - 1, s, 0, '+') == oo and limit(sin(x)/x, x, 0) == 1
for p in (R(1, 2), R(9, 10), R(11, 10), Integer(2), Integer(3)):
    G = s**(1 - p)/(1 - p); eq(diff(G, s), s**-p); up, down = limit(G, s, oo) - G.subs(s, 1), G.subs(s, 1) - limit(G, s, 0, '+')
    assert (up == 1/(p - 1)) if p > 1 else up == oo; assert (down == 1/(1 - p)) if p < 1 else down == oo
# slope fields
y = 3*exp(2*x); eq(diff(y, x), 2*y)
# Euler
f = lambda u, v: u + v; h = R(1, 2); y1 = 2 + h*f(0, 2); assert y1 == 3 and f(h, y1) == R(7, 2) and y1 + h*f(h, y1) == R(19, 4)
for n in (100, 200):   # half the step, about half the error
    v, d = 2.0, 1/n
    for k in range(n): v += d*(k*d + v)
    if n == 100: e1 = abs(3*float(E) - 2 - v)
    else: assert 1.9 < e1/abs(3*float(E) - 2 - v) < 2.1
# separable
z = 3*exp(x**2); eq(diff(z, x), 2*x*z); assert z.subs(x, 0) == 3
# Taylor
assert [diff(exp(3*x), x, k).subs(x, 0) for k in range(4)] == [1, 3, 9, 27]; eq(series(exp(3*x), x, 0, 4).removeO(), 1 + 3*x + R(9, 2)*x**2 + R(9, 2)*x**3); eq(series(sin(x), x, 0, 6).removeO(), x - x**3/6 + x**5/120)
P = 2 + 4*(x - 3) - 3*(x - 3)**2; assert [diff(P, x, k).subs(x, 3) for k in range(3)] == [2, 4, -6] and P.subs(x, R(31, 10)) == R(237, 100)
lnt = lambda n, r: abs(r)**n/n; sq = lambda n, r: abs(float(binomial(R(1, 2), n)))*abs(r)**n   # sizes of the terms, r = (x - a)/a, so R = a
for T in (lnt, sq): assert T(150, .9) < 1e-6 and T(300, 1.1) > T(150, 1.1) > 1
# parametric
X, Y = t**2, t**3 + t; assert diff(X, t).subs(t, 1) == 2 and diff(Y, t).subs(t, 1) == 4 and sqrt(20) == 2*sqrt(5)
print("i_sheets OK")
