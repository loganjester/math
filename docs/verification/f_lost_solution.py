"""The lost solution (Lesson 16): every equation, solution and number in lost-solution/. Run: python3 f_lost_solution.py"""
from sympy import *
x, C = symbols('x C', real=True); y = Function('y'); Y = symbols('Y', real=True); R = Rational
def zero(a): assert simplify(a) == 0, a
def solves(s, rhs): zero(diff(s, x) - rhs(x, s))
main = lambda x, y: 2*x*y**2
# families: implicit differentiation, G'(y) y' = H'(x)
for G, H, rhs in [(Y**2, x**3, 3*x**2/(2*Y)), (Y**2/2, -2*x**2, -4*x/Y), (-1/Y, x**2, 2*x*Y**2)]: zero(diff(H, x)/diff(G, Y) - rhs)
# main equation and its three starts
solves(1/(1 - x**2), main); solves(-1/(1 + x**2), main); solves(Integer(0)*x, main); solves(-1/(x**2 + C), main)
a = 1/(1 - x**2); assert (a.subs(x, 0), a.subs(x, 2)) == (1, -R(1, 3)); assert (-1/(1 + x**2)).subs(x, 2) == -R(1, 5)
assert limit(a, x, 1, '-') == oo and limit(a, x, -1, '+') == oo
for v, h in [('0.9', 5.26), ('0.99', 50.25), ('0.999', 500.25)]: assert round(float(a.subs(x, Rational(v))), 2) == h
k = symbols('k', positive=True); p = k/(1 - k*x**2); solves(p, main); assert limit(1/p, x, 1/sqrt(k)) == 0     # start k > 0 ends at 1/sqrt(k)
q = -k/(1 + k*x**2); solves(q, main); assert solve(1 + k*x**2, x) == []                                       # start below 0: every x
assert solve(Eq(-1/Y, C), Y) == [-1/C]                                                                        # y = -1/(x^2+C) is never 0
# C added at the end: -1/x^2 + C matches at x=1 only when C = 0 or 2, at x=2 only when C = 0 or 1/2, so always only when C = 0
late = -1/x**2 + C; res = lambda v: solveset((diff(late, x) - main(x, late)).subs(x, v), C)
assert res(1) == {0, 2} and res(2) == {0, R(1, 2)}
# by hand: y' = -4x/y, y(0) = -6
h = -sqrt(36 - 4*x**2); solves(h, lambda x, y: -4*x/y); assert h.subs(x, 0) == -6 and solve(36 - 4*x**2, x) == [-3, 3]
# transfer
t = 3 - 2*exp(sin(x)); solves(t, lambda x, y: (y - 3)*cos(x)); assert t.subs(x, 0) == 1; solves(Integer(3) + 0*x, lambda x, y: (y - 3)*cos(x))
solves(3 + C*exp(sin(x)), lambda x, y: (y - 3)*cos(x)); assert (3 + C*exp(sin(x))).subs(C, 0) == 3                # C = 0 brings the lost one back
# sorting: a product g(x)f(y) satisfies F(a,c)F(b,d) = F(a,d)F(b,c)
b, c, d, e = symbols('b c d e')
def cross(F): return simplify(F(b, d)*F(c, e) - F(b, e)*F(c, d))
assert cross(main) == 0 and cross(lambda x, y: x*y + 2*x) == 0 and cross(lambda x, y: x + y) != 0 and cross(lambda x, y: x*y + 1) != 0
print("f_lost_solution OK")
