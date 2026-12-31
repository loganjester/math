const E = x => Math.exp(-x);
/** Candidates for y' = 3 - y: [key, plain name, y, y', follows the rule?, feedback] */
export const CANDS = [
  ['flat', 'y = 3', () => 3, () => 0, true, 'For y = 3, both sides are 0 at every x. A constant function has slope 0 everywhere, and the rule asks for slope 0 at height 3.'],
  ['line', 'y = 3x', x => 3 * x, () => 3, false, 'For y = 3x, compare the two sides at x = 1. One match, at x = 0, is not enough.'],
  ['below', 'y = 3 − 2e⁻ˣ', x => 3 - 2 * E(x), x => 2 * E(x), true, 'For y = 3 − 2e⁻ˣ, look at your table again. Do the two sides ever differ?'],
  ['one', 'y = 1 + e⁻ˣ', x => 1 + E(x), x => -E(x), false, 'For y = 1 + e⁻ˣ, look at your table again. Do the two sides ever match?']
];
export const member = C => x => 3 + C * E(x);
