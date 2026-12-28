"""Investigation (b): slope fields / Euler. Run: python3 b_euler.py"""
from mpmath import mp, mpf, exp, log, e, cbrt, odefun, tan, pi
from sympy import symbols, Function, simplify, exp as E, diff, dsolve, Rational as R
mp.dps = 30

def euler(f, x, y, h, n):
    out = [(x, y)]
    for _ in range(n):
        y = y + h*f(x, y); x = x + h; out.append((x, y))
    return out
def near(a, b, tol=6e-7): assert abs(mpf(a) - mpf(b)) <= tol, (a, b)
def row(*a): print("| " + " | ".join(x if isinstance(x, str) else mp.nstr(x, 7) for x in a) + " |")

# --- MAIN DE y'=x-y, y(0)=1: y=x-1+2e^{-x}
x = symbols('x'); Y = x - 1 + 2*E(-x)
assert simplify(diff(Y, x) - (x - Y)) == 0 and Y.subs(x, 0) == 1
print("min at ln2 =", log(2)); 
f = lambda x, y: x - y
sol = lambda x: x - 1 + 2*exp(-x)
for h in (R(1), R(1, 2), R(1, 4), R(3, 2), R(5, 2)):          # closed form Y_n = x_n-1+2(1-h)^n, exact
    for n, (a, b) in enumerate(euler(f, R(0), R(1), h, 8)): assert b == a - 1 + 2*(1 - h)**n
print("\norder table y'=x-y, X=1 and X=2")
for X in (1, 2):
    prev = None
    for k in range(0, 8):
        h = mpf(1)/2**k; y = euler(f, mpf(0), mpf(1), h, X*2**k)[-1][1]; er = sol(mpf(X)) - y
        row(X, h, y, er, er/h, prev/er if prev else "-"); prev = er
    print("limit err/h ->", X*exp(-mpf(X)))
print("\norder table y'=y, X=1")
prev = None
for k in range(0, 8):
    h = mpf(1)/2**k; y = euler(lambda x, y: y, mpf(0), mpf(1), h, 2**k)[-1][1]; er = e - y
    row(h, y, er, er/h, prev/er if prev else "-"); prev = er

print("\nconvex solution, h too big: y'=x-y")
for h in (mpf('0.5'), mpf(1), mpf('1.5'), mpf(2), mpf('2.5')):
    print("h", h)
    for a, b in euler(f, mpf(0), mpf(1), h, 5): row(a, b, sol(a), "under" if b < sol(a) else "OVER" if b > sol(a) else "=")

print("\ninflection counterexample y'=(x-1)^2, y(0)=0, h=.5")
for a, b in euler(lambda x, y: (x - 1)**2, R(0), R(0), R(1, 2), 6):
    ex = ((a - 1)**3 + 1)/3; print(a, b, ex, "over" if b > ex else "under" if b < ex else "=")
print("\nlogistic y'=y(1-y/4), y(0)=1/2, inflection x=ln7=", log(7))
lg = lambda x, y: y*(1 - y/4); ls = lambda x: 4/(1 + 7*exp(-x))
for h in (mpf(1), mpf('.5')):
    for a, b in euler(lg, mpf(0), mpf('.5'), h, int(6/h)): row(a, b, ls(a), ls(a) - b)
print("logistic y(0)=10, h=1 (true ->4)")
g = lambda x: 4/(1 - mpf('.6')*exp(-x)); near(g(0), 10)
for a, b in euler(lg, mpf(0), mpf(10), mpf(1), 4): row(a, b, g(a))
print("logistic y(0)=1/2 with h=1.8, 2.3")
for h in (mpf('1.8'), mpf('2.3')): print(h, [mp.nstr(b, 5) for a, b in euler(lg, mpf(0), mpf('.5'), h, 14)])

print("\nstiff y'=-4y")
for h in ('.1', '.25', '.3', '.4', '.5', '.6'):
    h = mpf(h); print(h, "mult", mp.nstr(1 - 4*h, 4), [mp.nstr(b, 6) for a, b in euler(lambda x, y: -4*y, mpf(0), mpf(1), h, 6)])
print("\ny'=-2xy: h=.5 and h=1", )
for h in (R(1, 4), R(1, 2), R(1)): print(h, [str(b.evalf(6)) for a, b in euler(lambda x, y: -2*x*y, R(0), R(1), h, 8)])

print("\nblow-up y'=y^2, y(0)=1")
for h in ('.5', '.25', '.1', '.05', '.01', '.001'):
    hh = mpf(h); n = int(mp.nint(1/hh)); L = euler(lambda x, y: y*y, mpf(0), mpf(1), hh, n)
    row(h, L[n//2][1], L[-1][1])
hh = mpf('.1'); L = euler(lambda x, y: y*y, mpf(0), mpf(1), hh, 14)
for a, b in L: row(a, b, 1/(1 - a) if a < 1 - mpf(10)**-20 else "none")

print("\nnon-uniqueness y'=3 y^(2/3)")
c = lambda x, y: 3*cbrt(y*y)
print("from (0,0):", euler(c, mpf(0), mpf(0), mpf('.1'), 5)[-1])
for s in ('1e-3', '1e-6', '1e-9'):
    print("y0", s, "Euler h=.01 y(1)=", mp.nstr(euler(c, mpf(0), mpf(s), mpf('.01'), 100)[-1][1], 6), "exact", mp.nstr((1 + cbrt(mpf(s)))**3, 6))
for q in (1, 2, 3, 4, 5, 10, 20, 100, 1000):
    L = euler(c, mpf(-1), mpf(-1), mpf(1)/q, 2*q)
    row(str(q), L[q][1], L[-1][1])
# exact landing for h=1/3
assert abs(euler(c, mpf(-1), mpf(-1), mpf(1)/3, 6)[1][1]) < mpf(10)**-28

print("\ny'=x+y separatrix y=-x-1; y(0)=-1+d => y=-x-1+d e^x")
for d in ('.1', '0', '-.1'):
    d = mpf(d); s = lambda x: -x - 1 + d*exp(x)
    print(d, [mp.nstr(s(mpf(k)), 6) for k in range(6)], "Euler h=.5:", [mp.nstr(b, 6) for a, b in euler(lambda x, y: x + y, mpf(0), -1 + d, mpf('.5'), 10)][::2])

# ---------------- regression asserts for every number quoted in mathematical-design.md
def end(f, y0, h, n, x0=0): return euler(f, mpf(x0), mpf(y0), mpf(h), n)[-1][1]
for h, n, y, er in [(1, 2, 1, .2706706), (.5, 4, 1.125, .1456706), (.25, 8, 1.2002258, .0704447), (.125, 16, 1.2361342, .0345364), (.0625, 32, 1.2535776, .0170930), (.03125, 64, 1.2621681, .0085025)]:
    v = end(f, 1, h, n); near(v, y); near(sol(2) - v, er)
for h, n, er in [(1, 1, .7357589), (.5, 2, .2357589), (.25, 4, .1029464), (.125, 8, .0485410), (.0625, 16, .0236106)]: near(sol(1) - end(f, 1, h, n), er)
for h, n, er in [(1, 1, .7182818), (.5, 2, .4682818), (.25, 4, .2768756), (.125, 8, .1524973), (.0625, 16, .0803533)]: near(e - end(lambda x, y: y, 1, h, n), er)
near(sol(3), 2.0995741); near(end(f, 1, 1.5, 2), 2.5); near(end(f, 1, 1.5, 1), -.5); near(sol(1.5), .9462603)
near(end(lambda x, y: y*y, 1, .5, 2), 2.625)
for q, y in [(4, 3.651652), (10, 6.128898), (20, 9.552668), (100, 30.38966), (1000, 193.1368)]: near(end(lambda x, y: y*y, 1, mpf(1)/q, q), y, 6e-5)
near(end(lambda x, y: y*y, 1, mpf('.1'), 14), 398.15, .01)
near(end(lg, 10, 1, 1), -5); near(end(lg, 10, 1, 2), -16.25); near(end(lg, 10, 1, 3), -98.515625)
sg = [ls(a) - b for a, b in euler(lg, mpf(0), mpf('.5'), mpf(1), 6)]
assert sg[4] > 0 > sg[5]; near(sg[4], .0177092); near(sg[5], -.1244056); near(sg[2], .3988032)
for q, y in [(1, 6.762203), (2, 6.728493), (3, 0), (4, 3.535738), (5, 2.924969), (10, 1.853902), (100, 1.077349), (1000, 1.005914)]: near(end(c, -1, mpf(1)/q, 2*q, -1), y)
# theorem check: h<=1 keeps Euler on the same side of the invariant line y=x-1; h>1 does not
for h in ('.3', '.9', '1.2'):
    side = [b - (a - 1) for a, b in euler(f, mpf(0), mpf(1), mpf(h), 6)]
    assert all(s > 0 for s in side) == (mpf(h) < 1)
for d, y in [('.1', 8.841316), ('-.1', -20.841316)]: near(-6 + mpf(d)*exp(5), y)
print("b_euler OK")
