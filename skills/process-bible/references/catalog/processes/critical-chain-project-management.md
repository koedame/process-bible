# Critical Chain Project Management

`critical-chain-project-management` · framework · Steering and improving · also called CCPM, Critical Chain

A way to schedule projects that puts safety time into shared buffers and counts the limits of people and equipment.

* This page as Markdown: https://process-bible.koeda.me/processes/critical-chain-project-management.md
* Origin: Eliyahu M. Goldratt, 1997
* Starter kit: [Start Critical Chain on one project](../kits/critical-chain-project-management.md)
* With AI (re-evaluated): A 2025 review lists studies that use machine learning to size or predict buffers, mostly in models and simulations.[^martins]

## Words used here

| Word | What it means here |
|---|---|
| Resource | **Our reading:** a person or a machine that a task needs, and that cannot serve two tasks at once on the chain. |
| Safety time | The margin added to a task estimate so that the person can be fairly sure to finish within it.[^alcaraz] |
| Project buffer | Time placed at the end of the critical chain to protect the due date.[^alcaraz] |
| Feeding buffer | Time placed at the end of a non-critical chain, so that its delays do not hold up the critical chain.[^alcaraz] |
| Resource buffer | An advance warning to a critical resource that a critical task will need it soon.[^alcaraz] **Our reading:** despite the name, it is not slack for doing the work. |
| Even-odds estimates | **Our reading:** estimates that a task has about an equal chance of beating or missing. A missed one is expected about half the time. |

## What it solves

- **Safety that is used up anyway.** A master's thesis explains that time added to each task is lost when work starts late, or is not handed on when it ends early.[^alcaraz]
- **A date with no visible margin.** The difference between cautious and even-odds estimates becomes a project buffer at the end of the critical chain.[^alcaraz]
- **Side work that delays the main line.** A feeding buffer sits at the end of each non-critical chain.[^alcaraz]
- **Waiting for a shared person.** The chain follows both task order and resource limits.[^alcaraz]

## What it does not solve

- **Everything about scheduling.** A 2003 review of the method's ideas concludes that it is not a complete solution. It says organizations should be very careful about dropping conventional techniques.[^raz]
- **Our reading:** it does not decide which work matters, and it does not repair a task list that is wrong.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Fixed scope with one end date | fits | **Our reading:** the buffers have something definite to protect. |
| Several projects share the same people | fits | A 2025 review of multi-project use reports one company delivering in a total time 17.1% less than planned.[^martins] |
| Requirements keep changing | strains | **Our reading:** the chain must be rebuilt each time. |
| People are pulled into parallel tasks | strains | The method expects a resource on the critical chain to do one task at a time.[^alcaraz] |

## Strengths and weaknesses

A 2025 review of CCPM in multi-project environments examined 62 studies from 2014 to 2025.[^martins] It found most to be modeling or simulation, and a significant lack of empirical work.[^martins] It reports a Spanish manufacturer where task durations fell by up to 20 percent, with peaks of 50 percent, without more staff.[^martins] About 45 percent of the studies do not name an application context.[^martins]

- **Our reading:** buffer consumption gives one early signal for the whole project.
- **Our reading:** shorter estimates only work if people trust that missing one is normal.

## How to adopt it

1. List the tasks, their order and who must do them.[^alcaraz]
2. Find the critical chain with resource limits included.[^alcaraz]
3. Shorten estimates to even odds, and place the project buffer and feeding buffers.[^alcaraz]
4. Warn each critical resource shortly before its task with a resource buffer.[^alcaraz]
5. Watch how much of the project buffer and each feeding buffer is used, and act when the use is out of proportion, for example by thirds of the buffer.[^alcaraz]

## How it goes wrong

- **Our reading:** estimates are cut but not trusted when people add the safety back once a half-odds estimate is treated as a promise.
- **Our reading:** a buffer that nobody watches is only a later deadline.
- **Task switching.** The method assumes one task at a time on the critical chain.[^alcaraz] **Our reading:** an organization that keeps interrupting it loses the gain.
- **Sizing by rule of thumb.** A thesis cites a 1999 rule that sizes the project buffer at half the chain's duration.[^alcaraz] **Our reading:** treat the number as a starting point.

## Problems it addresses

* `dates-slip`: **Our reading:** Safety time leaves the individual tasks and becomes a buffer that protects the end date.
* `cross-team-dependencies`: **Our reading:** The chain includes waits for a shared person or machine as well as the order of tasks.

## Problems it is named as not solving

* `estimates-unreliable`: **Our reading:** A review concludes that the method has valuable ideas but is not a complete answer, and warns against dropping conventional techniques.[^raz]

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: **Our reading:** A known set of tasks with one end date gives the buffers something to protect.
* Strains `requirements=evolving`: **Our reading:** The chain and the buffers are computed from a task network that changing requirements keep redrawing.

## Relations

* this derived-from [Theory of Constraints (Five Focusing Steps)](theory-of-constraints.md): The method was proposed on the foundations of the Theory of Constraints.
* this alternative-to [Critical Path Method](critical-path-method.md): The chain also counts resource limits, which the usual critical path adds only afterwards.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^martins]: Adriano de Oliveira Martins, Vanderlei Giovani Benetti, Fernando Elemar Vicente dos Anjos, Débora Oliveira da Silva, Charles Jefferson Rodrigues Alves (2025). [Systematic Review on the Use of CCPM in Project Management: Empirical Applications and Trends](https://www.mdpi.com/2076-3417/15/15/8147). Field study or report, accessed 2026-12-27.

[^raz]: Tzvi Raz, Robert Barnes, Dov Dvir (2003). [A Critical Look at Critical Chain Project Management (abstract)](https://api.crossref.org/works/10.1177/875697280303400404). Field study or report, accessed 2026-12-27.

[^alcaraz]: Neus Alcaraz Boscà (2012). [Lean Project Management: Assessment of project risk management processes (master's thesis, KTH)](https://www.diva-portal.org/smash/get/diva2:534029/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
