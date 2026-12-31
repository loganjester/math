/** Area under 1/x^p from 1 to b. */
export const tail = (p, b) => Math.abs(p - 1) < 1e-9 ? Math.log(b) : (Math.pow(b, 1 - p) - 1) / (1 - p);
export const STOPS = [10, 100, 1000, 1e6], FAR = [10, 1e6, 1e12, 1e30];
/** Too hard to integrate by hand, but close to 2/x² for large x. */
export const hard = x => (2 * x + 1) / (x ** 3 + 5), RATIO = [10, 100, 1000, 1e4];
export const wave = x => x / (1 + x * x);
/** Net area of x/(1 + x²) from a to b. */
export const net = (a, b) => .5 * Math.log((1 + b * b) / (1 + a * a));
