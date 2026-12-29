"""Improper integrals (Lesson 8): every integral, limit and number in endless-region/ and hidden-wall/. Run: python3 g_improper.py"""
from sympy import *
x = symbols('x', real=True); b, t = symbols('b t', positive=True); R = Rational
def eq(a, c): assert simplify(a - c) == 0, (a, c)
def anti(F, f): eq(diff(F, x), f)
# Part 1
eq(integrate(1/x**2, (x, 1, b)), 1 - 1/b); eq(integrate(1/x, (x, 1, b)), log(b)); assert round(float(log(10**6)), 1) == 13.8
assert '%.1e' % float(exp(100)) == '2.7e+43' and round(float(log(100)), 1) == 4.6
for p in [R(1, 2), R(3, 2), R(2), R(11, 10)]: eq(integrate(x**-p, (x, 1, b)), (b**(1 - p) - 1)/(1 - p)); eq(integrate(x**-p, (x, t, 1)), (1 - t**(1 - p))/(1 - p))
assert R(1)/(R(5, 4) - 1) == 4 and round((10**(30*-.1) - 1)/-.1, 2) == 9.99
for p in [R(3, 2), R(5, 4), R(2), R(11, 10)]: assert limit((b**(1 - p) - 1)/(1 - p), b, oo) == 1/(p - 1)
assert limit((b**R(1, 2) - 1)*2, b, oo) == oo
net = lambda a, c: (log(1 + c**2) - log(1 + a**2))/2
anti(log(1 + x**2)/2, x/(1 + x**2)); eq(net(-b, b), 0); assert limit(net(-b, 2*b), b, oo).equals(log(2)); assert round(float(net(0, 10)), 1) == 2.3 and round(float(net(0, 1000)), 1) == 6.9
anti(-3/x**2, 6/x**3); assert limit(-3/b**2 + R(3, 4), b, oo) == R(3, 4); anti(3*exp(x/3), exp(x/3)); assert limit(3 - 3*exp(-b/3), b, oo) == 3
anti(sin(x), cos(x)); assert limit(sin(b), b, oo) == AccumBounds(-1, 1); anti(-x*exp(-x) - exp(-x), x*exp(-x)); assert limit(1 - b*exp(-b) - exp(-b), b, oo) == 1
# Part 2
F = -1/x; assert F.subs(x, 1) - F.subs(x, -1) == -2; eq(integrate(1/sqrt(x), (x, t, 1)), 2 - 2*sqrt(t)); eq(integrate(1/x**2, (x, t, 1)), 1/t - 1)
assert limit(2 - 2*sqrt(t), t, 0, '+') == 2 and limit(1/t - 1, t, 0, '+') == oo and limit(-log(t), t, 0, '+') == oo and round(float(-log(R(1, 1000))), 1) == 6.9
l, r = symbols('l r', positive=True); gap = log(l) - log(r)                      # [ln|x-1|] on 0..1-l and 1+r..2
eq(expand_log(gap.subs(r, l/2)), log(2)); eq(gap.subs(r, l), 0)
anti(-2*sqrt(9 - x), 1/sqrt(9 - x)); assert limit(-2*sqrt(9 - x) + 6, x, 9, '-') == 6
u = symbols('u', positive=True); eq(diff(3*u**R(1, 3), u), u**-R(2, 3)); assert 3*1 + 3*real_root(8, 3) == 9    # left 3, right 6
anti(x*log(x) - x, log(x)); assert limit(-1 - t*log(t) + t, t, 0, '+') == -1
# walls
assert limit(1/(x**2 - 9), x, 3, '+') == oo and limit(1/cos(x), x, pi/2, '-') == oo and limit(log(t), t, 0, '+') == -oo and limit(sin(x)/x, x, 0) == 1
assert 0 < 3 < 4 and 0 < pi/2 < 3 and 3 > 2
G = -1/(x - 3); assert G.subs(x, 4) - G.subs(x, 0) == -R(4, 3)
print("g_improper OK")
