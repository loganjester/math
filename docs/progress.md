# Progress

**Start here in a new session.** Then read `building-a-lab.md` and `decisions.md`.

**Now:** five labs and the teacher page are built, tested and live on `main` (2026-12-29). No student has used them.

**Next**
1. The teacher plays each lab, first Twelve flags (Jan 13) and Walk in the fog (Jan 15).
2. Fix what that turns up, and what the first class shows.
3. Build The Lost Solution (Lesson 16, Jan 27) once approved, then the rest of `roadmap.md`.

| Done | Where |
|---|---|
| Labs | `twelve-flags/`, `fog-walk/`, `one-point/`, `how-far/`, `two-throttles/`, shared code in `lab/shared/` |
| Teacher page: calendar, plans, notes | `teacher/` |
| Tests and critiques | `tests/`, `quality-report.md` |
| How to write a lab | `building-a-lab.md` |
| Curriculum map with real dates | `curriculum-map.md`, `curriculum.json` |
| Verified mathematics | `mathematical-design.md`, `verification/run_all.py` (needs `pip install sympy mpmath`) |
| Original designs, research, vision | `discovery-design.md`, `research-landscape.md`, `product-vision.md` |

**Textbook.** The class uses Stewart, *Calculus: Early Transcendentals*, 9th edition. The PDF is on the teacher's computer. Never add it to this repo, which is public. Use it to match notation, order and difficulty, and write original problems. Checked 2026-12-28: the course map lists 9th edition sections, and `teacher/notes.js` says how each lab lines up with the book. One catch: Section 9.2 opens with y′ = x + y, the equation students must discover in Twelve flags.

**Waiting on the teacher:** approval of the Lesson 16 design (end of `discovery-design.md`), what “PART 2” means for that lesson, and where convergence tests, interval of convergence and error bounds are taught (Stewart 11.3–11.8, 11.10–11.11).

**Running tests.** `node tests/fog-walk.mjs`. Where cdn.jsdelivr.net is blocked, run `npm install katex@0.16.9` outside the repo and set `KATEX_DIR` to its `dist` folder. Set `SHOTS` to an existing folder to save screenshots.
