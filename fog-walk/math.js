import { compile, sameRule } from '../lab/shared/math.js';
export const f = (x, y) => x - y;                       // the hidden landscape, start (0,1)
export const exact = x => x - 1 + 2 * Math.exp(-x);
export const square = (x, y) => y * y;                  // the last landscape, start (0,1)
/** The student's robot. rule: text in x,y,m,h. once: read the slope only at the start. */
export function robotWalk(rule, once, h, n, g = f, x = 0, y = 1) {
  const r = typeof rule === 'string' ? compile(rule, ['x', 'y', 'm', 'h']) : rule, m0 = g(x, y), pts = [[x, y]], ms = [];
  for (let i = 0; i < n; i++) { const m = once ? m0 : g(x, y); ms.push(g(x, y)); y = r({ x, y, m, h }); x = (i + 1) * h; pts.push([x, y]); }
  return { pts, ms };
}
const ENV = [[0, 1, 1], [.5, 2, .5], [1.7, -.3, .25], [3, 1.1, .1], [.2, .9, 2]].map(([x, y, h]) => ({ x, y, h, m: x - y }));
/** Does the rule follow the mark? (y+h*(x-y) counts: here m is x-y.) */
export const obeys = (rule, once) => { try { const r = compile(rule, ['x', 'y', 'm', 'h']), usesM = ENV.some(e => Math.abs(r(e) - r({ ...e, m: e.m + 1 })) > 1e-9); return (once === false || !usesM) && sameRule(r, e => e.y + e.h * e.m, ENV); } catch { return false; } };
export const STEPS = [[1, '1'], [.5, '½'], [.25, '¼'], [.125, '⅛'], [.0625, '1/16']];
