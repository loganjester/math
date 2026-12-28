import { compile } from '../lab/shared/math.js';
// Polynomials are coefficient lists [c0, c1, ...] in powers of x.
export const evalP = (c, x) => c.reduceRight((s, a) => s * x + a, 0);
export const diff = c => c.slice(1).map((a, k) => a * (k + 1));
/** n-th derivative at 0, found by really differentiating n times. */
export const derivAt0 = (c, n) => { for (; n > 0; n--) c = diff(c); return c[0] ?? 0; };
export const meters = (c, top = 4) => Array.from({ length: top + 1 }, (_, n) => derivAt0(c, n));
export const factorial = n => n < 2 ? 1 : n * factorial(n - 1);
export const fromCard = d => d.map((v, n) => v / factorial(n));

export function solveLinear(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]];
    for (let j = i + 1; j < n; j++) { const m = M[j][i] / M[i][i]; for (let k = i; k <= n; k++) M[j][k] -= m * M[i][k]; } }
  const x = Array(n); for (let i = n - 1; i >= 0; i--) { x[i] = M[i][n]; for (let k = i + 1; k < n; k++) x[i] -= M[i][k] * x[k]; x[i] /= M[i][i]; } return x;
}
/** The polynomial through the given points, one degree less than the number of points. */
export const through = pts => solveLinear(pts.map(([x]) => pts.map((_, k) => x ** k)), pts.map(p => p[1]));

export const GRIPS = [-2.5, -1, 1, 2.5];                 // where the four dots of the first copy sit
export const RIVAL = [0, 1, 0, -1 / 6];
export const miss = (f, c, x) => Math.abs(f(x) - evalP(c, x));
export const worst = (f, c, a, b, n = 2000) => { let m = 0; for (let i = 0; i <= n; i++) m = Math.max(m, miss(f, c, a + (b - a) * i / n)); return m; };

export const sealed = x => Math.exp(2 * x);
export const CARD = [1, 2, 4, 8, 16], COPY = fromCard(CARD);
export const CARD_A = [1, 1, 1, 1, 1], CARD_B = [1, -2, 6, -24, 120];
/** The stretch around 0 on which the copy stays within tol, to 0.001. */
export function holds(f, c, tol, far = 5) { const go = s => { let x = 0; while (Math.abs(x) < far && miss(f, c, x + s * .001) <= tol) x += s * .001; return x; }; return [go(-1), go(1)]; }

/** f and its first `top` derivatives at 0, for a formula. Interpolates on [-r, r]; null if f is not smooth there. */
export function derivativesOf(f, top = 4, r = .2, N = 13) {
  const t = Array.from({ length: N }, (_, i) => Math.cos(Math.PI * (i + .5) / N)), y = t.map(s => f(r * s)); if (!y.every(Number.isFinite)) return null;
  const c = through(t.map((s, i) => [s, y[i]])), size = Math.max(1, ...y.map(Math.abs));
  for (const s of [.93, .4, .11, .03, -.05, -.3, -.7]) if (!(Math.abs(evalP(c, s) - f(r * s)) < 1e-7 * size)) return null;
  return Array.from({ length: top + 1 }, (_, n) => { const v = c[n] * factorial(n) / r ** n; return Math.abs(v - Math.round(v)) < 1e-4 ? Math.round(v) : v; });
}
export const readFunction = src => { const g = compile(src, ['x']); return x => g({ x }); };
export const fits = (d, card) => !!d && card.every((v, n) => Math.abs(d[n] - v) < 1e-3);
export const sameFunction = (f, g) => [-.5, .3, .5, .9, 1.4].every(x => { const a = f(x), b = g(x); return !Number.isFinite(a) || !Number.isFinite(b) || Math.abs(a - b) < 1e-7 * (1 + Math.abs(a)); });
