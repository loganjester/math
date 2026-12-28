# Agent roles and handoffs

Role definitions are in `.claude/agents/`. The main session is the orchestrator: it settles disagreements, records them in `decisions.md`, and is the only one that commits.

| Role | Agent file | Owns |
|---|---|---|
| Curriculum architect | `curriculum-architect` | `docs/curriculum-map.md`, `docs/curriculum.json` |
| Mathematics researcher | `mathematics-researcher` | `docs/mathematical-design.md`, `docs/verification/` |
| Discovery designer | `discovery-designer` | `docs/discovery-design.md`, `*/definition.js` |
| Visualization engineer | `visualization-engineer` | `lab/shared/view/`, `*/scene.js`, `*/math.js` |
| UX designer | `ux-designer` | `lab/shared/lab.css`, `lab/shared/ui/shell.js` |
| Platform engineer | `platform-engineer` | `docs/architecture.md`, `lab/shared/math/`, the rest of `lab/shared/ui/`, `lab/index.html` |
| Student critic | `student-critic` | Findings in `docs/quality-report.md` |
| QA engineer | `qa-engineer` | `tests/`, results in `docs/quality-report.md` |
| Orchestrator | main session | `docs/product-vision.md`, `roadmap.md`, `decisions.md`, `progress.md`, this file, `README.md` |

## Order of work for one investigation

```mermaid
graph LR
  C[Curriculum target] --> M[Math verified] --> D[Two or more designs] --> V[Feasibility] --> X1[Critique the design]
  X1 --> B[Build scene and definition] --> X2[Critique the build]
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
