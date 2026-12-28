"""Investigation (c): Taylor polynomials. Run: python3 c_taylor.py"""
from mpmath import mp, mpf, mpc, exp, log, sqrt, sin, cos, atan, pi, factorial, quad, legendre, linspace, e, taylor, polyval, matrix, lu_solve, findroot
import sympy as sp
mp.dps = 40
def P(coefs, x): return sum(c*x**k for k, c in enumerate(coefs))
def row(*a): print("| " + " | ".join(x if isinstance(x, str) else mp.nstr(x, 6) for x in a) + " |")

print("derivative data -> coefficients")
X = sp.symbols('x')
for name, f in [("1/(1-x)", 1/(1 - X)), ("exp", sp.exp(X)), ("exp(2x)", sp.exp(2*X)), ("sqrt(1+x)", sp.sqrt(1 + X)), ("ln(1+x)", sp.log(1 + X)), ("cos", sp.cos(X)),
                ("sin x+cos x", sp.sin(X)+sp.cos(X)), ("1/(1+x)^2", 1/(1+X)**2), ("exp(x)cos x", sp.exp(X)*sp.cos(X))]:
    D = [sp.diff(f, X, k).subs(X, 0) for k in range(6)]; C = [d/sp.factorial(k) for k, d in enumerate(D)]
    assert sp.expand(sp.series(f, X, 0, 6).removeO() - sum(c*X**k for k, c in enumerate(C))) == 0
    print(name, D, C)
# k-th derivative of the whole polynomial at 0 depends only on c_k
cs = sp.symbols('c0:6'); poly = sum(c*X**k for k, c in enumerate(cs))
for k in range(6): assert sp.diff(poly, X, k).subs(X, 0) == sp.factorial(k)*cs[k]

print("\nnaive c_k=f^(k)(0) versus Taylor for e^x")
for x in ('0.1', '0.2', '0.4', '0.5', '1'):
    x = mpf(x); row(x, exp(x), 1 + x + x**2, 1 + x + x**2/2, 1 + x + x**2 + x**3, 1 + x + x**2/2 + x**3/6)
print("quadratic term candidates c2 for e^x: error at .2,.1,.05 and ratio")
for c2 in ('0.4', '0.5', '0.6', '1'):
    E = [exp(x) - 1 - x - mpf(c2)*x*x for x in (mpf('.2'), mpf('.1'), mpf('.05'))]; row(c2, *E, E[0]/E[1], E[1]/E[2])

degs = [1, 2, 3, 4, 5, 8, 10, 11, 12, 20, 50, 100]
def Tln(n, x): return sum((-1)**(k + 1)*mpf(x)**k/k for k in range(1, n + 1))
print("\n|error| ln(1+x), columns x"); xs = ['0.5', '0.9', '1', '1.1', '1.5', '2']
row("n", *xs)
for n in degs:
    E = [abs(log(1 + mpf(x)) - Tln(n, x)) for x in xs]; row(str(n), *E)
    for x, er in zip(xs, E):
        x = mpf(x); assert x**(n + 1)/((n + 1)*(1 + x)) <= er <= x**(n + 1)/(n + 1)
for x in ('1.05', '1.1', '1.2', '1.5'):
    er = [abs(log(1 + mpf(x)) - Tln(n, x)) for n in range(1, 60)]; m = min(range(59), key=lambda i: er[i]); print("x", x, "best degree", m + 1, mp.nstr(er[m], 6), "n~1/ln x", mp.nstr(1/log(mpf(x)), 4))
print("values of T_n(1.5), true", log(mpf('2.5')), [mp.nstr(Tln(n, '1.5'), 6) for n in (1, 2, 3, 5, 10, 20)])
print("\n|error| 1/(1+x^2)"); row("deg", *xs)
for n in (0, 2, 4, 6, 8, 10, 20, 50):
    E = []
    for x in xs:
        x = mpf(x); er = abs(1/(1 + x*x) - sum((-1)**j*x**(2*j) for j in range(n//2 + 1))); assert abs(er - x**(n + 2)/(1 + x*x)) < mpf(10)**-25*(1 + er); E.append(er)
    row(str(n), *E)
print("\ncontrast sin x at x=6: error by degree (gets worse, then converges)")
for n in (1, 3, 5, 7, 9, 11, 13, 15, 17, 21): row(str(n), abs(sin(mpf(6)) - sum((-1)**j*mpf(6)**(2*j + 1)/factorial(2*j + 1) for j in range((n + 1)//2))))

print("\nflat function exp(-1/x^2):", [(x, mp.nstr(exp(-1/mpf(x)**2), 5)) for x in ('.1', '.2', '.3', '.5', '1', '2')])
fl = sp.exp(-1/X**2)
for k in range(6): assert sp.limit(sp.diff(fl, X, k)/X, X, 0, '+') == 0 and sp.limit(sp.diff(fl, X, k)/X, X, 0, '-') == 0
for K in (2, 6, 20): print("ratio f/x^K at .1", K, mp.nstr(exp(-100)/mpf('.1')**K, 4))

print("\n--- best fit on interval vs Taylor")
def L2(f, a, b, n, even=None):
    idx = [k for k in range(n + 1) if even is None or k % 2 == even]
    A = matrix(len(idx)); B = matrix(len(idx), 1)
    for i, p in enumerate(idx):
        B[i] = quad(lambda x: f(x)*x**p, linspace(a, b, 9))
        for j, q in enumerate(idx): A[i, j] = (mpf(b)**(p + q + 1) - mpf(a)**(p + q + 1))/(p + q + 1)
    s = lu_solve(A, B); C = [mpf(0)]*(n + 1)
    for i, p in enumerate(idx): C[p] = s[i]
    return C
def rep(name, f, T, Q, a, b):
    g = [a + (b - a)*mpf(i)/4000 for i in range(4001)]
    et = [abs(f(x) - P(T, x)) for x in g]; eq = [abs(f(x) - P(Q, x)) for x in g]
    rms = lambda C: sqrt(quad(lambda x: (f(x) - P(C, x))**2, linspace(a, b, 9))/(b - a))
    print(name, "fit coefs", [mp.nstr(c, 6) for c in Q]); print("  max err Taylor", mp.nstr(max(et), 6), "fit", mp.nstr(max(eq), 6), "| rms", mp.nstr(rms(T), 6), mp.nstr(rms(Q), 6))
    for x in (0, '.01', '.1', '.25', '.5', '1', '2', '3'):
        x = mpf(x)
        if x <= b: print("   x", mp.nstr(x, 3), "Taylor", mp.nstr(abs(f(x) - P(T, x)), 5), "fit", mp.nstr(abs(f(x) - P(Q, x)), 5))
    # Taylor-wins set (grid)
    w = [g[i] for i in range(4001) if et[i] < eq[i]]; print("  Taylor smaller on fraction", mp.nstr(mpf(len(w))/4001, 4), "around centre until", mp.nstr(next(x for i, x in enumerate(g) if x > 0 and et[i] >= eq[i]), 5))
Te = [mpf(1), mpf(1), mpf(1)/2]
rep("exp deg2 [-1,1]", exp, Te, L2(exp, mpf(-1), mpf(1), 2), mpf(-1), mpf(1))
Ts = [0, mpf(1), 0, -mpf(1)/6]
rep("sin deg3 [-pi,pi]", sin, Ts, L2(sin, -pi, pi, 3, 1), -pi, pi)
Tc = [mpf(1), 0, -mpf(1)/2]
rep("cos deg2 [-pi/2,pi/2]", cos, Tc, L2(cos, -pi/2, pi/2, 2, 0), -pi/2, pi/2)
Tc4 = [mpf(1), 0, -mpf(1)/2, 0, mpf(1)/24]
rep("cos deg4 [-pi,pi]", cos, Tc4, L2(cos, -pi, pi, 4, 0), -pi, pi)
r = lambda x: 1/(1 + x*x)
for n in (4, 8, 12): rep("1/(1+x^2) deg%d [-2,2]" % n, r, [mpf((-1)**(k//2)) if k % 2 == 0 else 0 for k in range(n + 1)], L2(r, mpf(-2), mpf(2), n, 0), mpf(-2), mpf(2))

print("\n--- centre choice")
def deg_needed(coef, dx, true, tol, nmax=200):
    s = mpf(0); ok = None
    for n in range(nmax + 1):
        s += coef(n)*dx**n
        if abs(s - true) < tol: 
            if ok is None: ok = n
        else: ok = None
    return ok
def csqrt(a): return lambda n: mp.binomial(mpf(1)/2, n)*mpf(a)**(mpf(1)/2 - n)
def cln(a): return lambda n: log(mpf(a)) if n == 0 else mpf((-1)**(n + 1))/(n*mpf(a)**n)
S = sqrt(mpf('4.2')); print("sqrt4.2", S)
for a in ('4', '4.41', '6.25', '9', '1', '2.25'):
    d = mpf('4.2') - mpf(a); print("sqrt centre", a, "ratio", mp.nstr(abs(d)/mpf(a), 4), [deg_needed(csqrt(a), d, S, mpf(10)**-k) for k in (2, 3, 6, 9)], [mp.nstr(abs(S - sum(csqrt(a)(j)*d**j for j in range(n + 1))), 4) for n in range(6)])
v = log(mpf('1.5')); print("ln1.5", v)
for a in ('1', '2', e): 
    d = mpf('1.5') - mpf(a); print("ln centre", mp.nstr(mpf(a), 5), "ratio", mp.nstr(abs(d)/mpf(a), 4), [deg_needed(cln(a), d, v, mpf(10)**-k) for k in (2, 3, 6, 9)], [mp.nstr(sum(cln(a)(j)*d**j for j in range(n + 1)), 7) for n in range(1, 6)])
print("ln1.5=-ln(2/3), centre 1, x=-1/3:", [deg_needed(lambda n: 0 if n == 0 else -mpf((-1)**(n + 1))/n, -mpf(1)/3, v, mpf(10)**-k) for k in (2, 3, 6, 9)])
v2 = log(mpf(3)); print("ln3 centre 1 (d=2):", deg_needed(cln('1'), mpf(2), v2, mpf('.01')), " centre 2 (d=1):", [deg_needed(cln('2'), mpf(1), v2, mpf(10)**-k) for k in (2, 3, 6)])

print("\n--- error scaling: err(x)/err(x/2)")
def scal(name, f, T, x0):
    E = [abs(f(x0/2**k) - P(T, x0/2**k)) for k in range(5)]; print(name, [mp.nstr(z, 5) for z in E], "ratios", [mp.nstr(E[i]/E[i + 1], 5) for i in range(4)]); return E
for n in range(0, 5): scal("exp deg%d" % n, exp, [1/factorial(k) for k in range(n + 1)], mpf(1))
z = scal("cos deg2", cos, Tc, mpf(1)); assert abs(z[3]/z[4] - 16) < .1
scal("sin deg1", sin, [0, mpf(1)], mpf(1)); scal("ln deg2", lambda x: log(1 + x), [0, mpf(1), -mpf(1)/2], mpf('.8')); scal("sqrt deg1", lambda x: sqrt(1+x), [1, mpf(1)/2], mpf('.8'))
# flat vs naive

# ---------------- regression asserts for quoted numbers
def near(a, b, rel=1e-4): assert abs(mpf(a) - mpf(b)) <= rel*max(abs(mpf(b)), mpf(10)**-12), (a, b)
Q = [["0.5", .0945349, .0304651, .0112016, .00182656, 3.04603e-5], ["0.9", .258146, .146854, .0961461, .0502191, .0156558], ["1", .306853, .193147, .140186, .0901862, .0475123],
     ["1.1", .358063, .246937, .196729, .152806, .129394], ["1.5", .583709, .541291, .583709, .836834, 3.31939]]
for r_ in Q:
    for n, v_ in zip((1, 2, 3, 5, 10), r_[1:]): near(abs(log(1 + mpf(r_[0])) - Tln(n, r_[0])), v_)
for x_, v20, v50 in [("0.9", .00280396, 4.83119e-5), ("1", .0243758, .00990002), ("1.1", .171997, 1.21809), ("1.5", 97.7449, 7.59001e6)]:
    near(abs(log(1 + mpf(x_)) - Tln(20, x_)), v20); near(abs(log(1 + mpf(x_)) - Tln(50, x_)), v50)
for x_, best in [("1.05", 20), ("1.1", 10), ("1.2", 5), ("1.5", 2)]:
    er = [abs(log(1 + mpf(x_)) - Tln(n, x_)) for n in range(1, 60)]; assert er.index(min(er)) + 1 == best
fe = L2(exp, mpf(-1), mpf(1), 2)
for g_, v_ in zip(fe, (.996294, 1.10364, .536722)): near(g_, v_)
assert abs(P(fe, 1) - mpf('2.63666')) < 1e-4
near(exp(mpf(1)) - P(fe, 1), .0816280); near(exp(mpf('.1')) - P(fe, mpf('.1')), -.0068541)
fs = L2(sin, -pi, pi, 3, 1); near(fs[1], .856983); near(fs[3], -.0933877)
near(abs(P(Ts, pi)), 2.02612); near(abs(P(fs, pi)), .203312)
assert deg_needed(csqrt(4), mpf('.2'), S, mpf(10)**-6) == 3 and deg_needed(csqrt(9), mpf('-4.8'), S, mpf(10)**-6) == 16 and deg_needed(csqrt(1), mpf('3.2'), S, mpf('.01')) is None
assert deg_needed(cln(1), mpf('.5'), v, mpf(10)**-6) == 15 and deg_needed(cln(2), -mpf('.5'), v, mpf(10)**-6) == 8
near(cos(mpf('.5')), .87758256); near(cos(mpf(1)), .54030231)
# sine row of C5: Taylor closer exactly on |x|<1.398 (grid); cos deg 2 row: swaps back further out
closer = lambda f, T, F, xs: [abs(f(z) - P(T, z)) < abs(f(z) - P(F, z)) for z in xs]
gs = [pi*mpf(i)/2000 for i in range(1, 2001)]; w = closer(sin, Ts, fs, gs); assert all(k == (z < mpf('1.398')) for k, z in zip(w, gs) if abs(z - mpf('1.398')) > .003)
fc = L2(cos, -pi/2, pi/2, 2, 0); w = closer(cos, Tc, fc, [z/2 for z in gs]); i0 = w.index(False); assert any(w[i0:])
print("c_taylor OK")
