/** The sand: y = x²/4 on [0, 6]. Area 18, level 3, mean of the ends 4.5, average rate of change 1.5: every likely mistake gives a different number. */
export const sand = x => x * x / 4;
/** Empty space below the line y = h, and sand above it, 0 <= h <= 9. */
export const under = h => 4 / 3 * h ** 1.5, over = h => 18 - 6 * h + under(h);
export const jump = x => x < 1 ? 1 : 5;
