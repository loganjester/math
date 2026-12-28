# Roadmap

**Status: proposed.** Phases follow the project brief. No dates are given beyond Lesson 8 (January 6) and Lesson 9 (that Friday), because the schedule PDF has not been supplied.

## Recommended order inside the vertical slice

The brief lists parametric, Euler, Taylor. Recommended: **Fog Walk, One Point, Two Throttles.** Repo notes put Lesson 8 on January 6, so Lessons 1–2 have already been taught, Lessons 11–12 come right after it, and Lessons 21–22 follow later. Two Throttles would first serve the review days and next year.

## Phases

| Phase | Work | Finished when |
|---|---|---|
| 1. Discovery and planning | This folder | Teacher approves the direction |
| 2. Platform (smallest version) | `plane`, `point`, `field`, `table`; steps, prompts, hints, My work; lab index | Fog Walk needs nothing further from `lab/shared/`. No component is built before an investigation needs it |
| 3. Vertical slice | Fog Walk alone → critique → fix the shared parts → then One Point and Two Throttles in parallel | Each meets the brief's definition of done |
| 4. Critical review | Independent critic and QA on all three; teacher plays each; classroom notes if used | No open P0 or P1 findings |
| 5. Expansion | See backlog | |
| 6. Teacher tools and polish | Teacher view, printable prompts, presentation mode checked on a real projector | |

Presentation mode, teacher notes and reset ship **with** each investigation in phase 3. Phase 6 adds only the views across lessons.

## Backlog after the slice

Ordered by lesson date first, then score, assuming the slice ships during the term.

1. The Lost Solution (16), reuses the Fog Walk field
2. Growth Model Arena (18), reuses it too
3. Infinite Sum Machine (19), prepares for One Point
4. Equal Times, Equal Factors (17)
5. Power Series Laboratory (20)
6. For next year: Motion Vector Studio (3), Radar Sweep (4), Arc Length (2, 9), What does an equation know? (10), Average Value (9), polar area additions (5)

If time is short, items 1–3 matter more this term than Two Throttles does.

## Dependencies

```mermaid
graph LR
  P[Plane, point, table] --> F[Fog Walk]
  U[Steps, prompts, hints, My work] --> F
  F --> O[One Point]
  F --> T[Two Throttles]
  F --> L[Lost Solution] --> G[Growth Arena]
  O --> S[Power Series Lab]
  T --> R[Radar Sweep]
  T --> M[Motion Vector Studio]
```

## Risks

| Risk | Response |
|---|---|
| The platform takes over and no investigation ships | Build only what Fog Walk uses |
| Investigations take longer in class than planned | Each has a marked 40-minute core; first-use times are recorded by the teacher |
| A shared change breaks a lesson the night before class | Tests on every shared change; no shared edits on the day before a lesson that uses them |
| Clever interaction, little learning | Design critique before code, build critique after, and the teacher's own play-through |
