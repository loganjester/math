// Taylor polynomials summed term by term, each term from the one before, so degree 50 stays accurate.
export const lnT = (n, x, a = 1) => { const u = (x - a) / a; let s = Math.log(a), p = 1; for (let k = 1; k <= n; k++) { p *= -u; s -= p / k; } return s; };
export const sqrtT = (n, x, a) => { const u = (x - a) / a; let t = Math.sqrt(a), s = t; for (let k = 1; k <= n; k++) { t *= (1.5 - k) / k * u; s += t; } return s; };
export const bellT = (n, x) => { let t = 1, s = 1; for (let k = 2; k <= n; k += 2) { t *= -x * x; s += t; } return s; };
export const sinT = (n, x) => { let t = x, s = n ? x : 0; for (let k = 3; k <= n; k += 2) { t *= -x * x / (k * (k - 1)); s += t; } return s; };
export const cosT = (n, x) => { let t = 1, s = 1; for (let k = 2; k <= n; k += 2) { t *= -x * x / (k * (k - 1)); s += t; } return s; };
export const expT = (n, x) => { let t = 1, s = 1; for (let k = 1; k <= n; k++) { t *= x / k; s += t; } return s; };

export const ln1 = { f: x => Math.log(1 + x), T: (n, x) => lnT(n, 1 + x) };
export const bell = { f: x => 1 / (1 + x * x), T: bellT };
export const sine = { f: Math.sin, T: sinT };
export const root = a => ({ f: Math.sqrt, T: (n, x) => sqrtT(n, x, a) });
export const err = (g, n, x) => Math.abs(g.f(x) - g.T(n, x));
/** Lowest degree with error under tol, or null. */
export const firstWithin = (g, x, tol, max = 50) => { for (let n = 0; n <= max; n++) if (err(g, n, x) < tol) return n; return null; };
export const bestDegree = (g, x, max = 50) => { let b = 1; for (let n = 1; n <= max; n++) if (err(g, n, x) < err(g, b, x)) b = n; return b; };
export const FLOOR = 1e-12;                              // smaller errors are lost in rounding, so they are not shown
/** Did going from degree 10 to degree 50 help at x? */
export const helps = (g, x) => { const e = err(g, 50, x); return e < FLOOR || e < err(g, 10, x); };

export const TARGET = 4.2, CENTERS = [1, 2.25, 4, 9];
/** Three ways to get ln 1.5. need: what must be known first. */
export const PLANS = [
  { id: 'one', label: 'ln x, center 1', f: Math.log, T: (n, x) => lnT(n, x, 1), a: 1, x: 1.5 },
  { id: 'two', label: 'ln x, center 2', f: Math.log, T: (n, x) => lnT(n, x, 2), a: 2, x: 1.5 },
  { id: 'flip', label: '−ln x at 2/3, center 1', f: x => -Math.log(x), T: (n, x) => -lnT(n, x, 1), a: 1, x: 2 / 3 }];
/** Error of a Taylor polynomial at distances 1, 1/2, 1/4, ... and how many times smaller each one is than the last. */
export const HALVES = [1, .5, .25, .125, .0625];
export const halving = (g, n) => HALVES.map((x, i) => ({ x, e: err(g, n, x), by: i ? err(g, n, 2 * x) / err(g, n, x) : null }));
export const expo = { f: Math.exp, T: expT }, cosine = { f: Math.cos, T: cosT };
