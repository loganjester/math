# Agent roles and handoffs

Role definitions are in `.claude/agents/`. The main session is the orchestrator: it settles disagreements, records them in `decisions.md`, and is the only one that commits.

| Role | Agent file | Owns |
|---|---|---|
| Curriculum architect | `curriculum-architect` | `docs/curriculum-map.md`, `docs/curriculum.json` |
| Mathematics researcher | `mathematics-researcher` | `docs/mathematical-design.md`, `docs/verification/` |
| Discovery designer | `discovery-designer` | `docs/discovery-design.md`, the steps in each `lab.js`, `teacher/notes.js` |
| Visualization engineer | `visualization-engineer` | `lab/shared/plane.js`, the scene in each `lab.js`, each `math.js` |
| UX designer | `ux-designer` | `lab/shared/lab.css`, `teacher/index.html` |
| Platform engineer | `platform-engineer` | `docs/architecture.md`, `lab/shared/lab.js`, `lab/shared/math.js` |
| Student critic | `student-critic` | Findings in `docs/quality-report.md` |
| Simulated students | `student-struggling`, `student-typical`, `student-strong`, `student-literal` | Nothing; they play through `tests/playtest/play.mjs` and report |
| QA engineer | `qa-engineer` | `tests/`, results in `docs/quality-report.md` |
| Orchestrator | main session | `docs/product-vision.md`, `roadmap.md`, `decisions.md`, `progress.md`, this file, `README.md` |

## Order of work for one investigation

```mermaid
graph LR
  C[Curriculum target] --> M[Math verified] --> D[Two or more designs] --> V[Feasibility] --> X1[Critique the design]
  X1 --> B[Build lab.js and math.js] --> X2[Critique the build]
  B --> Q[QA]
  X2 --> R[Orchestrator reconciles] --> Q2[Retest] --> S[Commit]
  Q --> R
```

Shared modules come first and are built by one role at a time. After that, investigations live in separate folders and can be built in parallel, each in its own worktree. A change to `lab/shared/` during parallel work goes through the orchestrator.

## Log

| Date | Role | Handoff |
|---|---|---|
| 2026-12-28 | Curriculum, mathematics, landscape research | Ran in parallel and independently |
| 2026-12-28 | Student critic | Reviewed designs v1; 15 findings, all addressed in v2 (`quality-report.md`) |
| 2026-12-28 | Curriculum architect | Calendar supplied; dates, minutes and topics corrected |
| 2026-12-28 | Orchestrator | Built the shared code, Walk in the fog, Twelve flags and the teacher page |
| 2026-12-28 | Lab builders, two in parallel | One point and How far; Two throttles. Told not to edit shared files; reported problems there instead |
| 2026-12-28 | Student critics, three | Played all five labs; findings and fixes in `quality-report.md` |
| 2026-12-28 | Orchestrator | Checked labs and course map against Stewart 9e; proposed The Lost Solution |
| 2026-12-29 | Orchestrator | Built The lost solution, its test, checks and teacher notes |
| 2026-12-29 | Student critic | Played The lost solution; 12 findings, all addressed (`quality-report.md`) |
| 2026-12-29 | Simulated students, eight runs | Four kinds of student played all six labs; times and findings in `quality-report.md` |
| 2026-12-29 | Orchestrator | Reworded all six labs, added saved copies, tied hints and the “To do” line |
| 2026-12-29 | Orchestrator | Split Lesson 8 into The region that never ends and The hidden wall; added `lab/shared/area.js` |
| 2026-12-29 | Simulated students, two | Played both new labs; findings in `quality-report.md` |
| 2026-12-29 | Learning consultant | Researched how labs should end; design and per-lab problems used for `closing.js` |
| 2026-12-29 | Orchestrator | Built the shared ending and added it to all eight labs |
| 2026-12-30 | Pedagogy expert | Reviewed the order of all eight labs and drafted the summary sheets. Read-only |
| 2026-12-30 | Orchestrator | Built the sheets, three naming-step quotes and the Lesson 8 plan |
| 2026-12-30 | Pedagogy expert, mathematics researcher | Reviewed the designs for Lessons 9 and 10, then the researcher checked the finished build |
| 2026-12-30 | Simulated students, four | Played the three new labs; findings in `quality-report.md` |
| 2026-12-30 | Orchestrator | Built Straight rods, Level the sand and What does an equation know?; added limit comparison to Lesson 8 |
