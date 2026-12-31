# Building a lab

Each lab is a folder with `index.html` (the same for every lab except its `<title>`), `lab.js` (steps, graph, text) and `math.js` (pure functions). `fog-walk/` is the reference. The item types and the shape of a step are documented above `createLab` in `lab/shared/lab.js`; the graph is `lab/shared/plane.js`. `lab/shared/area.js` has shaded regions, named sliders and typed one-variable formulas.

- **One graph, one step at a time.** `scene(stage, lab)` builds the graph and a controls row, and returns `{ enter(step), refresh(step) }`. Steps carry a `scene` name that `enter` switches on.
- **Items reveal in order.** An item stays hidden until every earlier item in its step is done, so put the prediction before the thing that answers it. In projector and preview modes a “Show next part” button opens the next item without an answer.
- **State** goes in `lab.data('key', initial)`. Call `lab.changed()` after any change a step depends on, `lab.save()` otherwise. Everything must survive a reload.
- **No default that gives something away.** A choice the student is meant to make starts unset.
- **Predictions are never graded.** Come back to them later with `lab.recall(id)`.
- **Wrong answers get feedback about the thinking**, not just "wrong". After two misses "Show me" appears, so every checked item needs `sol` or feedback on its right option.
- **Dragging** uses `plane.handle`, which also gives keyboard control. Anything done by clicking the canvas needs a keyboard route too.
- **Text:** plain, short sentences, at most two short paragraphs before the student does something. Never name or state the rule before students have written theirs. "Name it" steps separate what was *observed*, *derived* and a *theorem* with its hypotheses. Items with `idea: true` are copied to My work.
- **Say what to do.** Name the button to press and where it is. Ask one question at a time, and make clear what an answer looks like. Avoid idioms and undefined words (“throttle” gets a definition).
- **Hints** are always `[itemId, html]`. Each appears under that item until the student finishes it. `tests/guidance.mjs` fails on a hint with no question.
- **The “To do” line** writes itself. A custom item should add `need: 'what is missing'`, and an `id` if a hint refers to it.
- **Number boxes** may set `x: true` to accept an expression in x that simplifies to a constant.
- **Colors by role:** `region` teal for the true or main object, `focus` blue for what the student controls, `slice` amber for references and comparisons, `hot` red for errors.
- **Test:** a file in `tests/` that plays the whole lab, including the common wrong answers, then checks every step at 390 px in light and dark. Set `KATEX_DIR` to a local `katex@0.16.9/dist` where the CDN is blocked, and `SHOTS` to a folder for screenshots. Look at the screenshots.

## Ending

Spread `...closing({ scene, about, earlier, ideas, problems, hints })` from `lab/shared/closing.js` as the last entry in `steps`. It makes the last two steps.

- `about` names the topic without giving the rule. `earlier` quotes what the student wrote or predicted (`wrote`, `guessed`).
- `ideas`: 3 or 4 single sentences, each true as stated and already reached in the lab. They appear only after the student has written.
- `problems`: 1, worked on paper (2–3 minutes); 2, `mistake(...)`, a classmate’s error to explain; 3, quick. Each targets a misconception from `teacher/notes.js`. Mix the methods, keep them original, and check every number in `verification/h_practice.py`. Add the answers to `end` in the teacher notes.
- Pay for the 12 minutes: remove or make optional some earlier writing.

Removed 2026-12-29: every Look back step, and `habit` (hidden-wall, lost-solution), `words` (fog-walk), `compare` (one-point), `last` (how-far). Made optional: `val`, `h2` (endless-region), `h1` (hidden-wall), `sym`, `feature` (twelve-flags), `whytruth` (fog-walk), `method` (lost-solution), `only` (one-point), `shift` (how-far), `climb` (two-throttles).

## Order and summary sheet

Every lab keeps this order: predict and explore, the student's own written claim, test it, **name it** (quote the student's claim first, then the formal rule, then one problem by hand), use it, then the ending.

Pass `sheet: { rules, how, choose, ordered?, example, watch, also? }` to `createLab`. It appears at the top of My work once the student has compared a summary with the main ideas, and alone at `?sheet=1`. State every condition. Use a new example, check it in `verification/i_sheets.py`, keep it to one printed page, and write `\lt` before a letter in TeX, because `<R` is read as an HTML tag. When the sheet is open, idea boxes from required steps are left out of My work, since the sheet repeats them. `tests/sheet.mjs` checks all of this.
