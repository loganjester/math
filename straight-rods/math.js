/** The trail over the hill, from (0, 0) to (4, 0). */
export const trail = x => 4 * x - x * x, LENGTH = 2 * Math.sqrt(17) + Math.asinh(4) / 2;
export const total = pts => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
/** Ends of n rods that each cover the same width. */
export const even = n => Array.from({ length: n + 1 }, (_, i) => [4 * i / n, trail(4 * i / n)]);
/** Across, then up or down, touching the trail at each step's ends. n is even, so one corner sits on the top of the hill. */
export const stairs = n => even(n).flatMap((p, i, a) => i ? [[p[0], a[i - 1][1]], p] : [p]);
/** Largest vertical gap between the stairs and the trail: the first step, where the hill is steepest. */
export const gap = n => trail(4 / n);
