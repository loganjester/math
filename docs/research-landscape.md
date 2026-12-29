# Research landscape

Design research for Calculus Discovery Lab (28 December 2026).

**How far to trust this.** Almost every site was blocked from the research environment. Only one external document was opened and read: PhET's Calculus Grapher model notes, marked **[read]**. Every other linked claim rests on a **search summary only**: abstracts, excerpts and listings. Nobody here has operated the applets described. "Our view" marks judgement.

## 1. What others do

### Desmos / Amplify Classroom

- **Does well.** Its published guide asks for [informal ideas before formal ones, a felt need for each new skill, and one problem stated early](https://blog.desmos.com/articles/the-desmos-guide-to-building-great-digital-math/). It also warns that immediate feedback can prompt guess-and-check. Version 2.0 says computers should [interpret student thinking rather than evaluate it](https://blog.desmos.com/articles/desmos-guide-to-building-great-digital-math-2021/) where possible.
- **Borrow.** Show the consequence of an answer: draw the curve a student's numbers imply, and let the student see the mismatch.
- **Unexplored.** The BC activities we found are mostly matching or practice (section 3). Our view: few let a student invent the method.

### PhET

- **Does well.** Implicit scaffolding uses [affordances, constraints, cueing and feedback](https://arxiv.org/abs/1306.6544) to steer exploration without instructions, and was studied through think-aloud interviews.
- **Borrow.** Start with few controls and add more by screen. Calculus Grapher does this across [four screens, with a tangent scrubber, a reference line shared by all graphs, undo, and an optional Predict mode](https://raw.githubusercontent.com/phetsims/calculus-grapher/main/doc/model.md) **[read]**.
- **Unexplored.** Those notes describe functions, derivatives and integrals only. They mention no slope fields, parametric curves or Taylor polynomials.

### GeoGebra

- **Does well.** It has a very large library of linked algebra and graph applets. A 20-year meta-analysis reports [g = 0.65 for achievement](https://www.tandfonline.com/doi/abs/10.1080/15391523.2023.2250886); another reports [0.96, with larger effects in treatments of four weeks or less](https://pmc.ncbi.nlm.nih.gov/articles/PMC8113830/). Neither isolates calculus or discovery teaching, and short studies may flatter novelty.
- **Borrow.** Draggable initial points, and typed functions for open exploration.
- **Unexplored.** Our view: most applets show a finished idea. They seldom ask for a commitment first or respond to a student's reasoning.

### Mathigon / Polypad

- **Does well.** Its founder argues that students should [explore and be creative rather than just watch videos](https://static.mathigon.org/whitepaper.pdf). Polypad is described as a [mathematical playground of virtual manipulatives](https://mathigon.org/press).
- **Borrow.** Treat mathematical objects as things to pick up and combine.
- **Unexplored.** We found no Mathigon calculus course.

### 3Blue1Brown and explorable explanations

- **Does well.** 3Blue1Brown's [Taylor series chapter](https://www.youtube.com/watch?v=3d6DsjIBzJ4) is a widely used visual account. Its author says there is [no substitute for practice](https://www.3blue1brown.com/blog/recommendations/) if you want lasting understanding. Bret Victor's reactive documents let readers [test an author's assumptions and see the consequences](https://worrydream.com/ExplorableExplanations/). Nicky Case's patterns include [readers generating their own data and gating content on prerequisites](https://blog.ncase.me/explorable-explanations/), then [a sandbox](https://blog.ncase.me/explorable-explanations-4-more-design-patterns/).
- **Borrow.** Have students generate the evidence, then open a sandbox once the idea is secure.
- **Unexplored.** Our view: a video explains before the viewer has struggled, and explorables rarely check what a reader concluded. Neither is evidence of learning.

## 2. What the research says

### Discovery, guidance and failure

| Source | Finding | Caution |
|---|---|---|
| [Alfieri et al. 2011](https://eric.ed.gov/?id=EJ933606) | Unassisted discovery did worse than explicit instruction (d = −0.38). Enhanced discovery did better than other instruction (d = 0.30). | Mixed ages and subjects |
| [Kirschner, Sweller & Clark 2006](https://www.tandfonline.com/doi/abs/10.1207/s15326985ep4102_1) | Minimal guidance is less effective and less efficient until learners have enough prior knowledge to guide themselves. | A review and argument, not a meta-analysis. It groups many methods together. |
| [Lazonder & Harmsen 2016](http://wiki.learningdesignalliance.org/claims/guidance-boosts-inquiry-half-sd/) | Guidance improved inquiry outcomes by about half a standard deviation (72 studies). | Taken from a secondary page |
| [Sinha & Kapur 2021](https://eric.ed.gov/?id=EJ1308129) | Problem solving *followed by* instruction beat the reverse order (g = 0.36; 0.37–0.58 with high fidelity). | Effects favoured instruction first for grades 2–5 and for domain-general skills |
| [Freeman et al. 2014](https://pubmed.ncbi.nlm.nih.gov/24821756/) | Active learning raised exam performance by 0.47 SD over lecturing. | Undergraduates; "active" covers many methods, not discovery specifically |
| [de Jong et al. 2023](https://escholarship.org/uc/item/6f0364t4) | Argues for combining inquiry with direct instruction. | One side of a live debate |

Neither body of evidence supports leaving students alone with a graph. Strong students may need less support, but a parametric second derivative is new to them too.

**Predict, observe, explain.** In physics lectures, students who only watched demonstrations [understood no better than those who saw none; those who predicted first did better](https://mazur.harvard.edu/publications/classroom-demonstrations-learning-tools-or-entertainment). This is good support for prediction, but not from mathematics or solo browser work.

**Inquiry-oriented differential equations (IODE).** Across four institutions, inquiry students [matched comparison students on routine skills and beat them on conceptual understanding](https://link.springer.com/article/10.1007/BF03036787). The project team ran the study, and its classes relied on discussion that a web page does not supply. A caution on equity: across 20 classes studied, [gender gaps favouring men appeared more often than not](https://danielreinholz.com/wp-content/uploads/2022/11/2022-JRME-Inequitable-Active-Learning-Pre-Print.pdf), linked to who participates.

### Known student difficulties

- **Euler and slope fields.** Interviewed students believed Euler's method [uses the exact solution's slope at each step, and that approximations always look like the exact solution](https://files.eric.ed.gov/fulltext/ED420508.pdf). A 2016 paper says [very little research exists on understanding of Euler's method](http://sigmaa.maa.org/rume/crume2016/Papers/RUME_19_paper_50.pdf).
- **Taylor.** Graphical understanding may be [the clearest difference between novices and experts](https://shareok.org/items/54b9a901-6b30-4cff-a7c2-89b68423ac81), and students can [fixate on surface features](https://link.springer.com/article/10.1007/s10649-012-9425-7). In one Mathematica lab course, [the added graphics did not necessarily deepen understanding](https://www.tandfonline.com/doi/abs/10.1080/10511970701668209).
- **Parametric.** Of 15 Calculus II students, a majority [struggled to picture two quantities varying together](https://www.sciencedirect.com/science/article/abs/pii/S0732312315000498) and sketch one against the other. We found **no** peer-reviewed study of parametric dy/dx or d²y/dx². Exam-prep pages report [forgetting the final division by dx/dt](https://www.varsitytutors.com/learner/subjects/ap-calculus-bc/lessons/second-derivatives-of-parametric-equations) and [dividing the two second derivatives](https://marlbridge.com/advanced-course-resources/calculus-bc/9-2-second-derivatives-parametric-equations-study-guide/). Treat those as teacher lore.

### AP Calculus BC

- **Topics.** The [course description](https://apcentral.collegeboard.org/media/pdf/ap-calculus-ab-and-bc-course-and-exam-description.pdf) marks Euler's method (7.5) as BC only. It also covers second derivatives of parametric equations (9.2) and approximating values with Taylor polynomials. Confirm unit weights there; secondary sites disagreed.
- **Euler.** The 2005 report recommends [Euler practice without a calculator, and using concavity to judge an over- or underestimate](https://secure-media.collegeboard.org/apc/_ap_qa05_calculus_rev_47355.pdf). The 2024 report asks for [clearly labelled steps](https://apcentral.collegeboard.org/media/pdf/ap24-cr-report-calculus.pdf). A third-party digest of the 2025 report lists [the wrong step size or wrong x-value, and centring a Taylor polynomial at 0 instead of the stated centre](https://www.edushaale.com/post/ap-calculus-common-mistakes).
- **Parametric.** The 2023 report's parametric question covered [acceleration, speed, tangent slope and distance travelled](https://apcentral.collegeboard.org/media/pdf/ap23-cr-report-calculus.pdf). We could not see its error commentary.

## 3. Our first three topics: what already exists

### Slope fields and Euler's method: crowded

- Amplify has an activity that [matches fields to equations, then practises Euler's method](https://teacher.desmos.com/activitybuilder/custom/5f15c021844e59355431f4d3).
- GeoGebra has applets that [overlay Euler and exact curves with a table](https://www.geogebra.org/m/dQM1cKDe), [test a candidate function against the field](https://www.geogebra.org/m/yrvqthte), and [ask for a pen-sketched solution](https://www.geogebra.org/m/qcegque6).
- MIT Mathlets has a worksheet in which students [plot error against step size](https://mathlets.org/wp-content/uploads/Eulers-Method.pdf). Bluffton's tool adds [Heun and Runge–Kutta](https://homepages.bluffton.edu/~nesterd/apps/slopefields.html).

**Gap.** We found none in which the student steers through a field using only local slope, turns that into a procedure, and then confronts the "exact slope at each step" belief. Showing that each step launches from a *different* solution curve would target it directly.

### Taylor polynomials: crowded for display, thin for construction

- Many tools offer a degree slider and movable centre, including [Math Insight](https://mathinsight.org/applet/taylor_polynomial), [a Desmos graph](https://www.desmos.com/calculator/8ty6nuvnxd) and [GeoGebra](https://www.geogebra.org/m/ntbtfxGJ). Others compare [actual error with the Lagrange bound](https://livephysics.com/tools/taylor-error-explorer/).
- Closest to our idea: Texas Instruments calculator activities [find a quadratic's coefficients by matching derivatives](https://education.ti.com/-/media/42FDDD1F1B8F4357BE7F78D875E880B1). A 2023 paper describes a [Desmos sequence introducing Taylor series visually](https://www.researchgate.net/publication/369466807_Engaging_Students_in_a_Visual_and_Conceptual_Approach_to_Taylor_Series_using_a_Dynamic_Graphing_Utility). Amplify has an [introductory activity](https://classroom.amplify.com/activity/5c8d577df74c280c59909289) whose screens we could not see.

**Gap.** Derivative matching itself is not new. We found nothing where students first set coefficients by eye, argue about what "best fit near a point" means, and then find that matching derivatives forces the factorials. Check the three items above first; they may do some of this.

### Parametric derivatives: vectors covered, slope and concavity thin

- GeoGebra has several plotters with [velocity and acceleration vectors](https://www.geogebra.org/m/W7yHR8Er), and Melbourne has [another](https://melbapplets.ms.unimelb.edu.au/2021/07/09/parametric-curves/).
- Desmos has [a tangents activity](https://teacher.desmos.com/activitybuilder/custom/5812d3c3ee39adfc28a32659) and Amplify has one [linking x(t), y(t) and the path](https://classroom.amplify.com/activity/6468f2e9853c54f5bccdde39).
- This repository's own `vector-explorer/` already shows velocity, acceleration, speed and dy/dx.

**Gap.** We found nothing that has students control the two rates separately and find that slope is their ratio, so changing speed leaves the path's slope alone. Nor did we find anything that exposes why y″(t)/x″(t) is not concavity.

"We found nothing" reflects limited searches, not proof of absence.

## 4. Design implications

Strength describes how well the evidence supports the specific choice for *our* setting.

1. **Never offer an unguided sandbox as the lesson.** Give each exploration a goal, feedback and prompts to explain. *Strong in general*: [Alfieri](https://eric.ed.gov/?id=EJ933606), [Kirschner et al.](https://www.tandfonline.com/doi/abs/10.1207/s15326985ep4102_1).
2. **End every discovery with explicit consolidation.** State the rule, justify it, and compare it with what the student tried. The productive-failure result is for problem solving *plus* instruction. *Moderate to strong*: [Sinha & Kapur](https://eric.ed.gov/?id=EJ1308129).
3. **Lock in a prediction, then return to it.** Ask students to explain the difference between guess and result. *Moderate*, from physics lectures: [Crouch et al.](https://mazur.harvard.edu/publications/classroom-demonstrations-learning-tools-or-entertainment).
4. **Guide through the interface first, and words second.** Begin with one or two controls and add others when needed. *Moderate*, mostly interview-based: [PhET](https://arxiv.org/abs/1306.6544).
5. **Show consequences during exploration; mark right or wrong at checkpoints.** *Design expertise, not trial evidence*: [Desmos](https://blog.desmos.com/articles/the-desmos-guide-to-building-great-digital-math/).
6. **Have students build the object before a slider animates it.** Set coefficients, choose rates, place Euler steps. *Suggestive*: [added graphics did not necessarily deepen Taylor understanding](https://www.tandfonline.com/doi/abs/10.1080/10511970701668209). "Generation" on its own [showed no significant benefit](https://eric.ed.gov/?id=EJ933606), so pair it with items 1 and 2.
7. **Aim cases at documented misconceptions.** Include an Euler path that visibly does not resemble the solution. *Interview evidence for the difficulty; our remedy is untested*: [Rasmussen](https://files.eric.ed.gov/fulltext/ED420508.pdf).
8. **Fade support according to what the student does.** Offer hints after an attempt, then a worked solution. Let fluent students skip ahead. *Moderate in principle*: [guidance helps inquiry](http://wiki.learningdesignalliance.org/claims/guidance-boosts-inquiry-half-sd/); the triggers are ours to test.
9. **Plan the talk as well as the screen.** Teacher notes should include pair prompts and ways to widen participation. *Moderate*: IODE's [conceptual gains](https://link.springer.com/article/10.1007/BF03036787) came from discussion-based classes, and [inequity can follow uneven participation](https://danielreinholz.com/wp-content/uploads/2022/11/2022-JRME-Inequitable-Active-Learning-Pre-Print.pdf).

10. **End with structured writing, then feedback, then a few mixed problems** (added 2026-12-29; a consultant agent read these, some only as abstracts or summaries).
    - Writing to learn: small positive effect, g = 0.30 over 56 studies, 38% of them in mathematics ([summary of Graham et al. 2020](https://www.clearinghouse.edu.tum.de/wp-content/uploads/2023/08/CHU-KR-29_ENG_Graham-2020.pdf)). *Moderate.*
    - Explaining helps right away, more with structure. Evidence after a delay is limited ([Rittle-Johnson et al. 2017](https://eric.ed.gov/?id=EJ1149060)). Explaining one's own methods can sometimes hurt ([2017](https://doi.org/10.3758/s13423-016-1079-5)). *Mixed*, and the reason to limit the writing.
    - Comparing with a standard improved self-assessment, in university students ([Froese & Roelle](https://d-nb.info/1380997011/34)). *Promising.*
    - Mixed practice: 61% against 38% on a test a month later, in 54 seventh-grade classes ([Rohrer et al. 2020](https://files.eric.ed.gov/fulltext/ED595322.pdf)). *Strong*, but it tested months of mixed homework, not three problems.
    - No study we found tests this exact ending, or endings in calculus.

None of this shows that *our* investigations work. Only classroom use can.

## 5. Limitations

- **Could not open:** Desmos blog and classroom, arXiv, GeoGebra, ERIC, RUME proceedings, AP Central and Math Insight all failed. After those failures, we did not try the remaining linked sites. Only GitHub worked.
- **Verify first:** the Amplify and Texas Instruments Taylor activities, the Amplify Euler activity, the Desmos parametric tangents activity, and the 2023–2025 Chief Reader Reports. These could change section 3 or add official error data.
- Effect sizes come from abstracts or summaries, and we did not check moderator tables.
