// Pure functions for Two Throttles. No DOM, so Node can test them.
const { sin, cos, abs, hypot, atan2, PI } = Math;
/* ---- the road: a figure eight ---- */
export const road = t => [3 * sin(t), 2 * sin(2 * t)];
export const roadRate = t => [3 * cos(t), 4 * cos(2 * t)];
export const GATE = PI / 3, START = .25;
export const ROAD = Array.from({ length: 721 }, (_, i) => road(i * PI / 360));
export const HALF = .25;                 // half the width of the road
export const HOP = .6, RUN = 1;          // distance of a burst on the open road, and on a strip
export const NEAR = .4;                  // reaching the gate on the open drive
export const TOL = 3;                    // degrees allowed on a strip
export const STRIP = RUN * sin(TOL * PI / 180);   // half-width of a strip: leaving it and missing by 3° are the same thing
export const offRoad = (x, y) => { let m = 1e9; for (let i = 1; i < ROAD.length; i++) { const [a, b] = ROAD[i - 1], u = ROAD[i][0] - a, v = ROAD[i][1] - b, k = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); m = Math.min(m, hypot(x - a - k * u, y - b - k * v)); } return m; };

/** One burst: straight, fixed distance d, taking d / speed. */
export function burst(x, y, h, v, d) { const s = hypot(h, v); return s < 1e-9 ? null : { end: [x + d * h / s, y + d * v / s], time: d / s, dir: atan2(v, h) }; }
/** Open drive: does the whole burst stay on the road, and does it reach the gate? */
export function hop(x, y, h, v) { const b = burst(x, y, h, v, HOP); if (!b) return null; const [gx, gy] = road(GATE); let on = true, arrived = false;
  for (let i = 1; i <= 24; i++) { const k = i / 24, px = x + (b.end[0] - x) * k, py = y + (b.end[1] - y) * k; if (offRoad(px, py) > HALF) on = false; if (on && hypot(px - gx, py - gy) < NEAR) arrived = true; } return { ...b, on, arrived: on && arrived }; }
/** Angle in degrees (0 to 90) between a setting and a line of the given slope. Direction along the line does not matter. */
export function missBy(h, v, slope) { const a = abs(atan2(v, h) - Math.atan(slope)) * 180 / PI % 180; return Math.min(a, 180 - a); }
/** Judge a setting against the strips' slopes: the nearest strip, the miss, and whether it stays on. */
export function judge(h, v, slopes) { const m = slopes.map(s => missBy(h, v, s)), k = m.indexOf(Math.min(...m)); return { k, off: m[k], on: m[k] <= TOL + 1e-9 }; }
export const GATE_SLOPE = -4 / 3, CROSS = [4 / 3, -4 / 3];

/* ---- the jammed throttle: every value here makes "change both by the same amount" miss by more than 3° ---- */
export const JAMS = { a: [.9, .6, .3, 3, 2.7], b: [-1.5, -.6, -3, -.9, -2.7] };
/** What a wrong vertical setting suggests about the thinking (known good setting: 1.5, -2). */
export function diagnose(j, v) {
  const J = abs(j), V = abs(v), is = (a, b) => abs(a - b) < .026;
  if (is(v, 0)) return 'zero'; if (is(v, 4 * J / 3 * Math.sign(j))) return 'sign'; if (v * j > 0) return 'wrongway';
  if (J !== 1.5 && is(V, 2 - (1.5 - J)) || is(v, j - 3.5)) return 'subtract'; if (is(V, 2)) return 'copy'; if (is(V, J)) return 'equal'; if (is(V, .75 * J)) return 'inverted';
  return V > 4 * J / 3 ? 'steep' : 'flat'; }

/* ---- cars that stop at t = 0 ---- */
export const CARS = { A: { p: t => [t ** 3, t ** 3], r: t => [3 * t * t, 3 * t * t] }, B: { p: t => [t ** 3, t ** 6], r: t => [3 * t * t, 6 * t ** 5] }, C: { p: t => [t * t, t ** 3], r: t => [2 * t, 3 * t * t] } };
/* ---- a pebble in a tire of radius 1 ---- */
export const pebble = t => [t - sin(t), 1 - cos(t)], pebbleRate = t => [1 - cos(t), sin(t)];
/* ---- the ellipse x = 3cos t, y = 2sin t ---- */
export const oval = t => [3 * cos(t), 2 * sin(t)], bend = t => -2 / (9 * sin(t) ** 3), friend = t => (-2 * sin(t)) / (-3 * cos(t));
/* ---- by hand: x = t^3 - 4t + 2, y = t^2 + 2t at t = 2 ---- */
export const hand = { p: t => [t ** 3 - 4 * t + 2, t * t + 2 * t], r: t => [3 * t * t - 4, 2 * t + 2], t: 2 };
