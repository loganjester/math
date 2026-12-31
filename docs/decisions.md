# Decisions

## Answered by the teacher, 2026-12-28

| Question | Answer |
|---|---|
| Stack | Plain web pages with shared browser modules, no build step |
| Order | Slope fields and Euler first, then Taylor, then parametric |
| Teacher notes | A separate page |
| Layout | Whatever makes sense; consult the design and pedagogy roles as needed |
| Schedule | Supplied. Each lab matches that day's topic, so the two-part designs became one lab per class meeting |

**Open:** where convergence tests, interval of convergence and error bounds are taught. The class uses Stewart, 9th edition; problems may be used or adapted from it.

## Made

| Date | Decision | Reason |
|---|---|---|
| 2026-12-28 | Continue without the PDF; dates and meeting lengths stay `null` | It was not attached, and it is not in the repository or found by a Drive search. Guessing would be worse |
| 2026-12-28 | Nothing is built before approval | The brief asks for approval first |
| 2026-12-28 | Driving is turn-based, not real time | Rewards reasoning, works by keyboard |
| 2026-12-28 | Fog Walk runs the student's own rule, even when it is wrong | A visible consequence teaches more than a red X |
| 2026-12-28 | Step errors are studied at x = 2, not x = 1 | At x = 1 the first ratio is 3.12, which hides the pattern |
| 2026-12-28 | First data card is e^(2x), not e^x | All of e^x's derivatives are 1, so students cannot tell which data matter |
| 2026-12-28 | Concavity trap uses an ellipse, not the loop (t², t³ − 3t) | On the loop the wrong formula always has the right sign |
| 2026-12-28 | Open writing is not auto-graded | The page could not do it honestly |
| 2026-12-28 | Fewer, larger shared files than first planned (`lab.js`, `plane.js`, `math.js`, `lab.css`) | Less to learn; nothing was split until something needed it |
| 2026-12-28 | Projector and preview modes reveal one part at a time | Showing a whole step at once gave away the reveals |
| 2026-12-28 | Sample answers open on request, after the student saves | Showing them at once turned writing into a toll gate |
| 2026-12-28 | Lagrange error bound is an optional step in Lesson 22 | It is not in the topic list |
| 2026-12-28 | Keep y′ = x + y in Twelve flags although Stewart 9.2 opens with it | The line y = −x − 1 makes the lab work; the teacher notes say to assign the reading after class |
| 2026-12-29 | The lost solution avoids y′ = x/y | It is Exercise 21 in Stewart 9.3, which may be assigned homework |
| 2026-12-29 | The lost solution assumes students can already separate variables (replaces the opposite assumption) | The teacher said so. Step 2, why separating works, is now optional |
| 2026-12-29 | Work is turned in by copying and pasting into a Canvas Text Entry submission | The teacher wants to see it was done, with no download. Submitting by itself would need a server or a Canvas (LTI) app |
| 2026-12-29 | How far: steps 3 and 4 are optional | Lesson 22 is about centers other than 0, and the lab spent four steps at 0 |
| 2026-12-29 | Students move work between devices with a file, not an account | Keeps “nothing is sent anywhere” true; the file is checked and cleaned before it opens |
| 2026-12-29 | Hints are tied to a question | Simulated students kept getting hints for finished questions or ones not yet shown |
| 2026-12-29 | A “To do” line says why Next is gray | Students could not see an unfinished question below the fold |
| 2026-12-29 | Optional now: Lost solution steps 6 and 10, How far step 10, One point card B | Slower simulated students needed 70 to 108 minutes |
| 2026-12-29 | Improper integrals split into two labs: infinite intervals, then vertical asymptotes | The teacher asked. The nine-station lesson was too much for one 75-minute class, and mixed the two types inside the p-integral station |
| 2026-12-29 | `improper-integrals/` stays at its address, for review and going further | Canvas links point there, and the labs leave out comparison, n!, Gabriel’s horn and the ten mixed problems |
| 2026-12-29 | The hidden wall says “wall” for a vertical asymptote until the naming step | The word asks students to look for something in the way; the real name is given beside it |
| 2026-12-30 | Order kept: explore, own claim, test it, name it, use it, recall and compare, practice, then the sheet. No steps moved | Report from the new `pedagogy-expert` agent. Trying before the formal rule has moderate support for understanding and none for procedures. The order of recall and practice inside 12 minutes probably matters little |
| 2026-12-30 | A provided summary sheet per lab, opened only after students compare their own summary; allowed during practice; left out of Copy my work | The teacher asked for key learnings and tests in one place. It cannot give a rule away early, and it helps students who finish at home |
| 2026-12-30 | Replaced the same day: comparison is named on the improper integrals sheets but not taught | The teacher first said it comes with sequences and series |
| 2026-12-30 | Limit comparison is optional step 8 of The region that never ends, and is on both Lesson 8 sheets | The teacher corrected the message: limit comparison is covered for improper integrals. Optional, because the lab already fills the period |
| 2026-12-30 | Lesson 9 is two short labs, with arc length first and average value finished at home | Two topics in 75 minutes. Arc length is harder and links to the parametric length in Lesson 2 |
| 2026-12-30 | Level the sand uses y = x²/4 on [0, 6], not x² on [0, 3] | On x² the average rate of change is also 3, so the main mistake gave the right answer. Both reviewers found it |
| 2026-12-30 | Straight rods never says “more rods is always longer” | False: 3 equal rods here total less than 2. Doubling never shortens the total |
| 2026-12-30 | What does an equation know? shows no slope marks and never says “equilibrium” | Students find both two days later, in Twelve flags |
| 2026-12-30 | Part 1 of Lesson 8 gets the period; Part 2 is finished at home, stopping in class after step 3 if there is time | The teacher worked through Part 1 and said so |
| 2026-12-29 | Every lab ends with a written summary, the main ideas, one correction and three practice problems (`lab/shared/closing.js`) | The teacher asked for takeaways, practice and probably writing. A consultant agent checked research: writing helps modestly, more when it is structured, and feedback on a summary should come after the student writes it |
| 2026-12-29 | The ending replaces the old Look back steps and some other writing | The labs already had 3 to 10 writing boxes and filled the period. Removed or made optional: see “Ending” in `building-a-lab.md` |
| 2026-12-29 | “Go to the ending” is on every step | The ending matters most and is the first thing lost when time runs out |
| 2026-12-28 | Say “direction field” and “Taylor’s Inequality” once each, beside the AP names | They are the book's names |
