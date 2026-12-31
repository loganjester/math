# Progress

**Start here in a new session.** Then read `building-a-lab.md` and `decisions.md`.

**Now:** eleven labs and the teacher page are built (2026-12-30). All are on `main`. The three newest, **Straight rods** and **Level the sand** (Lesson 9) and **What does an equation know?** (Lesson 10), came with a new optional step on the limit comparison test in The region that never ends. **The region that never ends** and **The hidden wall** split the Lesson 8 improper integrals lesson in two. Every lab now ends with a written summary, main ideas and three practice problems (`lab/shared/closing.js`), and has a one-page summary sheet. `improper-integrals/` stays for review and going further. No student has used the labs. Simulated students have (`quality-report.md`).

**Next**
1. The teacher has worked through The region that never ends (one period). Next: The hidden wall (Jan 6), the Lesson 9 and 10 labs (Jan 8 and 11), then Twelve flags (Jan 13) and Walk in the fog (Jan 15).
2. Fix what that turns up, and what the first class shows.
3. The rest of `roadmap.md`, starting with Lesson 17 or 18.

| Done | Where |
|---|---|
| Labs | `endless-region/`, `hidden-wall/`, `straight-rods/`, `level-sand/`, `what-it-knows/`, `twelve-flags/`, `fog-walk/`, `lost-solution/`, `one-point/`, `how-far/`, `two-throttles/`, shared code in `lab/shared/` |
| Teacher page: calendar, plans, notes | `teacher/` |
| Tests and critiques | `tests/`, `quality-report.md` |
| Simulated-student playtests | `tests/playtest/`, `.claude/agents/student-*.md` |
| How to write a lab | `building-a-lab.md` |
| Curriculum map with real dates | `curriculum-map.md`, `curriculum.json` |
| Verified mathematics | `mathematical-design.md`, `verification/run_all.py` (needs `pip install sympy mpmath`) |
| Original designs, research, vision | `discovery-design.md`, `research-landscape.md`, `product-vision.md` |

**Textbook.** The class uses Stewart, *Calculus: Early Transcendentals*, 9th edition. The PDF is on the teacher's computer. Never add it to this repo, which is public. Use it to match notation, order and difficulty, and write original problems. Checked 2026-12-28: the course map lists 9th edition sections, and `teacher/notes.js` says how each lab lines up with the book. One catch: Section 9.2 opens with y′ = x + y, the equation students must discover in Twelve flags.

**Waiting on the teacher:** a trial of one embedded lab in the real Canvas, whether the prior knowledge assumed in `tests/playtest/README.md` is right, and where convergence tests, interval of convergence and error bounds are taught (Stewart 11.3–11.8, 11.10–11.11).

**From the teacher, 2026-12-30:** the limit comparison test **is** covered for improper integrals (this corrects an earlier message the same day). Direct comparison comes with sequences and series.

**Running tests.** `node tests/fog-walk.mjs`. Where cdn.jsdelivr.net is blocked, run `npm install katex@0.16.9` outside the repo and set `KATEX_DIR` to its `dist` folder. Set `SHOTS` to an existing folder to save screenshots.
