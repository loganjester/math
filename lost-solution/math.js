import { compile, fmt } from '../lab/shared/math.js';
export const f = (x, y) => 2 * x * y * y;                               // the lab's main equation
export const path = y0 => x => y0 / (1 - y0 * x * x);                   // its solution with y(0) = y0, for |x| < end(y0)
export const end = y0 => y0 > 0 ? 1 / Math.sqrt(y0) : Infinity;
export const f2 = (x, y) => y === 0 ? NaN : 3 * x * x / (2 * y);        // from y^2 = x^3 + C
export const f3 = (x, y) => y === 0 ? NaN : -4 * x / y;                 // from 4x^2 + y^2 = C
export const f4 = (x, y) => (y - 3) * Math.cos(x);
/** Every equation a student solves for y: the field, the start, places to test, and one correct answer. */
export const PROBLEMS = {
  main: { f, at: [0, 1], xs: [-.8, -.45, .3, .6, .85], answer: '1/(1-x^2)' },
  neg: { f, at: [0, -1], xs: [-2.5, -.7, .4, 1.3, 3], answer: '-1/(1+x^2)' },
  zero: { f, at: [0, 0], xs: [-2.5, -.7, .4, 1.3, 3], answer: '0' },
  hand: { f: f3, at: [0, -6], xs: [-2.6, -1.1, .5, 1.7, 2.8], answer: '-sqrt(36-4x^2)' },
  again: { f: f4, at: [0, 1], xs: [-4, -1.2, .5, 2, 5], answer: '3-2e^(sin(x))' },
  flat: { f: f4, at: null, xs: [-4, -1.2, .5, 2, 5], answer: '3' }
};
/** Four equations to sort. zeros: where the slope is 0, as polylines. */
const line = (a, b) => [a, b], hyper = s => Array.from({ length: 60 }, (_, i) => { const x = s * (.2 + i * .1); return [x, -1 / x]; });
export const SORT = [
  { t: 'y′ = 2xy²', f, sep: true, zeros: [line([0, -9], [0, 9]), line([-9, 0], [9, 0])], why: 'Look at \\(2xy^2\\) again. What happens if you divide both sides by \\(y^2\\)?' },
  { t: 'y′ = x + y', f: (x, y) => x + y, sep: false, zeros: [line([-9, 9], [9, -9])], why: 'For \\(x + y\\): divide by y and an x/y appears. Subtract y and \\(y\' - y\\) is not something times \\(y\'\\). Can any move leave each side with one letter?' },
  { t: 'y′ = xy + 2x', f: (x, y) => x * y + 2 * x, sep: true, zeros: [line([0, -9], [0, 9]), line([-9, -2], [9, -2])], why: 'For \\(xy + 2x\\): both terms have something in common.' },
  { t: 'y′ = xy + 1', f: (x, y) => x * y + 1, sep: false, zeros: [hyper(1), hyper(-1)], why: 'For \\(xy + 1\\): dividing by y gives \\(x + 1/y\\) on the right. Is there anything to factor out?' }
];
const only = (t, v, c = 'Replace C with its value.') => { try { return compile(t, [v]); } catch (e) { throw new Error(new RegExp(`can't read “[${v === 'x' ? 'y' : 'x'}]`).test(e.message) ? `This side should use only ${v}.` : /can't read “c”/.test(e.message) ? c : e.message); } };
const slope = (g, a) => (g(a + 1e-4) - g(a - 1e-4)) / 2e-4, same = (a, b) => Math.abs(a - b) < 1e-4 * (1 + Math.abs(b)), n = v => fmt(v, 2);
/** The part after "y =" or "y(x) =". Any other left side, such as x = 3, is refused. */
export const bare = t => { const m = /^([^=]*)=(.*)$/.exec(String(t)); if (!m) return String(t).trim(); if (!/^\s*y\s*(\(\s*x\s*\)\s*)?$/i.test(m[1])) throw new Error('Type a formula for y, starting with y = or just the right side.'); return m[2].trim(); };
export const formula = t => { const g = only(bare(t).replace(/√/g, 'sqrt'), 'x'); return x => g({ x }); };
/** Is y = t the solution? Returns { ok, starts, follows, bad: x where the slope is wrong, msg }. */
export function check(t, { f, at, xs }) {
  const g = formula(t), paren = /\/[^()]*[+-]/.test(t) ? ' If the whole denominator belongs together, put parentheses around it.' : '', y0 = at && g(at[0]), starts = !at || (Number.isFinite(y0) && Math.abs(y0 - at[1]) < 1e-6 * (1 + Math.abs(at[1])));
  const bad = xs.find(x => { const y = g(x), m = slope(g, x); return !Number.isFinite(y) || !Number.isFinite(m) || !same(m, f(x, y)); }), follows = bad == null, r = { ok: starts && follows, starts, follows, bad };
  if (r.ok) return r;
  if (at && !Number.isFinite(y0)) r.msg = `At x = ${n(at[0])} this formula has no value, so it can’t start at (${n(at[0])}, ${n(at[1])}).` + paren;
  else if (!starts && follows && at[1] && Math.abs(y0 - at[1]) < .01) r.msg = 'Right idea, but rounded. Use an exact value, such as ln(2) or 2/3.';
  else if (!starts) r.msg = `At x = ${n(at[0])} it gives ${fmt(y0, 4)}, but the start is ${n(at[1])}.` + (follows && at[1] ? ' It does follow the field, so it is a solution, just not this one.' : '');
  else { const y = g(bad), m = slope(g, bad); r.msg = Number.isFinite(y) && Number.isFinite(m) ? `${at ? 'It starts in the right place, but' : 'Not a solution:'} at x = ${n(bad)} your curve has slope ${n(m)}, and the field there says ${n(f(bad, y))}.${paren}` : `At x = ${n(bad)} this formula has no value, but the path is there.`; }
  return r;
}
const SPOTS = [[1, 1], [.5, 2], [1.5, .5], [-1, 1.5], [2, -1], [-.5, -2]];
/** Do the curves G(y) = H(x) + C have slope f everywhere? */
export function undo(gt, ht, f) {
  const strip = t => String(t).replace(/√/g, 'sqrt').replace(/[+-]\s*c(_?\d)?\s*$/i, '').replace(/^\s*c(_?\d)?\s*(?=[+-])/i, ''), C = 'The + C is already written for you. Leave it out here.', G0 = only(strip(gt), 'y', C), H0 = only(strip(ht), 'x', C), G = y => G0({ y }), H = x => H0({ x });
  if (SPOTS.every(([, y]) => Math.abs(slope(G, y)) < 1e-9)) return { ok: false, msg: 'The left side has to change when y changes.' };
  for (const [x, y] of SPOTS) { const g = slope(G, y), h = slope(H, x), m = f(x, y); if (!Number.isFinite(g) || !Number.isFinite(h) || !same(h, g * m)) return { ok: false, G, H, msg: Number.isFinite(h / g) ? `Differentiate yours. At (${n(x)}, ${n(y)}) those curves have slope ${n(h / g)}, but the equation says ${n(m)}.` : `At (${n(x)}, ${n(y)}) your two sides don’t give a slope. The equation says ${n(m)} there.` }; }
  return { ok: true, G, H };
}
/** Line segments of F(x, y) = c for each level, by marching squares. A null lifts the pen. */
export function contours(F, levels, { x0, x1, y0, y1 }, d = .08) {
  const out = levels.map(() => []), I = Math.floor(x0 / d), J = Math.floor(y0 / d), nx = Math.ceil((x1 - x0) / d) + 2, ny = Math.ceil((y1 - y0) / d) + 2;
  const V = Array.from({ length: nx + 1 }, (_, i) => Array.from({ length: ny + 1 }, (_, j) => F((I + i) * d, (J + j) * d)));
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], v = q.map(([a, b]) => V[a][b]); if (!v.every(Number.isFinite)) continue;
    levels.forEach((c, k) => { const hit = []; for (let s = 0; s < 4; s++) { const a = v[s] - c, b = v[(s + 1) % 4] - c; if ((a < 0) !== (b < 0)) { const t = a / (a - b), p = q[s], r = q[(s + 1) % 4]; hit.push([(I + p[0] + t * (r[0] - p[0])) * d, (J + p[1] + t * (r[1] - p[1])) * d]); } } for (let s = 0; s + 1 < hit.length; s += 2) out[k].push(hit[s], hit[s + 1], null); }); }
  return out;
}
/** Points of y = g(x) with the pen lifted across a jump, such as a vertical asymptote. */
export function trace(g, a, b, jump, m = 700) { const out = []; let last = null; for (let i = 0; i <= m; i++) { const x = a + (b - a) * i / m, y = g(x); if (last != null && Math.abs(y - last) > jump) out.push(null); out.push([x, y]); last = y; } return out; }
