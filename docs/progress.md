# Progress

**Start here in a new session.** Then read `building-a-lab.md` and `decisions.md`.

**Now:** five labs and the teacher page are built, tested and live on `main` (2026-12-29). No student has used them.

**Next**
1. The teacher plays each lab, first Twelve flags (Jan 13) and Walk in the fog (Jan 15).
2. Fix what that turns up, and what the first class shows.
3. Build the next labs in calendar order; see `roadmap.md`.

| Done | Where |
|---|---|
| Labs | `twelve-flags/`, `fog-walk/`, `one-point/`, `how-far/`, `two-throttles/`, shared code in `lab/shared/` |
| Teacher page: calendar, plans, notes | `teacher/` |
| Tests and critiques | `tests/`, `quality-report.md` |
| How to write a lab | `building-a-lab.md` |
| Curriculum map with real dates | `curriculum-map.md`, `curriculum.json` |
| Verified mathematics | `mathematical-design.md`, `verification/run_all.py` (needs `pip install sympy mpmath`) |
| Original designs, research, vision | `discovery-design.md`, `research-landscape.md`, `product-vision.md` |

**Textbook.** The teacher has Stewart, *Calculus: Early Transcendentals*, 9th edition, on their computer. Read it from there and never add it to this repo, which is public. Use it to match notation, order and difficulty, and write original problems. The first brief said 7th edition, and `curriculum-map.md` and `curriculum.json` still list 7e sections. Ask which edition the class uses, then correct them. Chapters 9, 10 and 11 matter most.

**Waiting on the teacher:** which edition the class uses, and where convergence tests, interval of convergence and error bounds are taught.

**Running tests.** `node tests/fog-walk.mjs`. Where cdn.jsdelivr.net is blocked, run `npm install katex@0.16.9` outside the repo and set `KATEX_DIR` to its `dist` folder. Set `SHOTS` to an existing folder to save screenshots.
