/** Area under 1/x^p from t to 1. */
export const near = (p, t) => Math.abs(p - 1) < 1e-9 ? -Math.log(t) : (1 - Math.pow(t, 1 - p)) / (1 - p);
export const STOPS = [.1, .01, .0001, 1e-6], FAR = [.1, 1e-6, 1e-12, 1e-30];
/** Net area of 1/(x - 1) on [0, 2], leaving out gaps l and r on the two sides of x = 1. */
export const gaps = (l, r) => Math.log(l / r);
/** wall: where the function is unbounded on the interval, or null. */
export const SPOT = [
  { t: '∫ from 0 to 2 of 1/(x − 3) dx', tex: '\\int_0^2 \\frac{1}{x-3}\\,dx', f: x => 1 / (x - 3), a: 0, b: 2, wall: null, why: 'The denominator is 0 at x = 3. Is 3 between 0 and 2?' },
  { t: '∫ from 0 to 4 of 1/(x² − 9) dx', tex: '\\int_0^4 \\frac{1}{x^2-9}\\,dx', f: x => 1 / (x * x - 9), a: 0, b: 4, wall: 3, why: 'For which x is \\(x^2 - 9 = 0\\)? Is one of them between 0 and 4?' },
  { t: '∫ from 0 to 1 of ln x dx', tex: '\\int_0^1 \\ln x\\,dx', f: Math.log, a: 0, b: 1, wall: 0, why: 'What does ln x do as x gets close to 0?' },
  { t: '∫ from 0 to 3 of sec x dx', tex: '\\int_0^3 \\sec x\\,dx', f: x => 1 / Math.cos(x), a: 0, b: 3, wall: Math.PI / 2, why: 'sec x is 1/cos x. Where is cos x equal to 0?' },
  { t: '∫ from 0 to 1 of (sin x)/x dx', tex: '\\int_0^1 \\frac{\\sin x}{x}\\,dx', f: x => x ? Math.sin(x) / x : 1, a: 0, b: 1, wall: null, why: 'It is not defined at x = 0. But what does (sin x)/x approach there? Does it grow without limit?' }];
