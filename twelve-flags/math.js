import { compile, sameRule } from '../lab/shared/math.js';
export const f = (x, y) => x + y;                                    // hidden from students until they find it
export const path = y0 => x => -x - 1 + (y0 + 1) * Math.exp(x);      // exact solution with y(0) = y0
export const STARTS = [-.9, -1, -1.1], FLAGS = 12;
export const level = (x, y) => y * (2 - y) / 2;                      // second field: levels at 0 and 2
export const FIELDS = [['A', 'y', (x, y) => y], ['B', '-x/y', (x, y) => y === 0 ? (x === 0 ? NaN : Infinity) : -x / y], ['C', 'x', (x) => x], ['D', 'xy', (x, y) => x * y]];
const ENV = [[0, 1], [2, -.5], [-1.5, 3], [.7, .4], [-2, -2]].map(([x, y]) => ({ x, y }));
export const rule = t => compile(t, ['x', 'y']);
export const isRule = t => { try { return sameRule(rule(t), e => e.x + e.y, ENV); } catch { return false; } };
/** What a typed line y = L(x) does: is it straight, its slope, and the range of field slopes along it. */
export function lineFacts(t) { const L = compile(t, ['x']), X = [-3, -2, -1, 0, 1, 2, 3], s = X.map(x => f(x, L({ x }))), d = X.slice(1).map((x, i) => L({ x }) - L({ x: X[i] })); return { L: x => L({ x }), straight: d.every(v => Math.abs(v - d[0]) < 1e-9), slope: d[0], lo: Math.min(...s), hi: Math.max(...s) }; }
