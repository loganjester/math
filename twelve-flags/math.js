import { compile, sameRule } from '../lab/shared/math.js';
export const f = (x, y) => x + y;                                    // hidden from students until they find it
export const path = y0 => x => -x - 1 + (y0 + 1) * Math.exp(x);      // exact solution with y(0) = y0
export const STARTS = [-.9, -1, -1.1], FLAGS = 12;
export const level = (x, y) => y * (2 - y) / 2;                      // second field: levels at 0 and 2
export const FIELDS = [['A', 'y', (x, y) => y], ['B', '-x/y', (x, y) => y === 0 ? (x === 0 ? NaN : Infinity) : -x / y], ['C', 'x', (x) => x], ['D', 'xy', (x, y) => x * y]];
const ENV = [[0, 1], [2, -.5], [-1.5, 3], [.7, .4], [-2, -2]].map(([x, y]) => ({ x, y }));
export const rule = t => compile(t, ['x', 'y']);
export const isRule = t => { try { return sameRule(rule(t), e => e.x + e.y, ENV); } catch { return false; } };
/** Reads y = L(x), or an equation such as x + y = 2 that can be solved for y. */
function lineOf(t) {
  const [a, b, more] = String(t).split('='); if (b == null || /^\s*y\s*$/i.test(a) || more != null) return compile(t, ['x']);
  const A = compile(a, ['x', 'y']), B = compile(b, ['x', 'y']), g = (x, y) => A({ x, y }) - B({ x, y }), k = g(0, 1) - g(0, 0);
  if (Math.abs(k) < 1e-9) throw new Error('That line is vertical, so it has no equation y = …. Look for a line you can write that way.');
  if (Math.abs(g(1, 2) - g(1, 0) - 2 * k) > 1e-9) throw new Error('Write that as y = something.'); return ({ x }) => -g(x, 0) / k;
}
/** Where a rule that fits every flag so far is still wrong: the clearest place that has no flag. Null for the true rule. */
export function counter(t, list) {
  if (isRule(t)) return null; const r = rule(t); let best = null, size = .3;
  for (let x = -3; x <= 4; x++) for (let y = -3; y <= 3; y++) { if (list.some(p => p[0] === x && p[1] === y)) continue; const v = r({ x, y }), d = Number.isFinite(v) ? Math.min(3, Math.abs(v - f(x, y))) : .31; if (d > size) { size = d; best = [x, y]; } } return best;
}
/** The curve students sketch: y' = -xy/2 through (0, 2). */
export const bellField = (x, y) => -x * y / 2, bell = x => 2 * Math.exp(-x * x / 4);
/** What a typed line y = L(x) does: is it straight, its slope, and the range of field slopes along it. */
export function lineFacts(t) { const L = lineOf(t), X = [-3, -2, -1, 0, 1, 2, 3], s = X.map(x => f(x, L({ x }))), d = X.slice(1).map((x, i) => L({ x }) - L({ x: X[i] })); return { L: x => L({ x }), straight: d.every(v => Math.abs(v - d[0]) < 1e-9), slope: d[0], lo: Math.min(...s), hi: Math.max(...s) }; }
