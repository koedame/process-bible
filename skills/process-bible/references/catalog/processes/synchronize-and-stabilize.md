# Synchronize-and-stabilize

`synchronize-and-stabilize` · lifecycle-model · The whole effort · also called Synch-and-stabilize

A way of building a product in several milestones, with frequent builds that bring developers' work together and debugging at the end of each milestone.

* This page as Markdown: https://process-bible.koeda.me/processes/synchronize-and-stabilize.md
* Origin: Michael A. Cusumano, Richard W. Selby, 1996
* Starter kit: [Start synchronize-and-stabilize](../kits/synchronize-and-stabilize.md)
* With AI (no-change-reported): The articles cited here, from 2001 to 2003, do not mention AI coding assistants.[^cusumano-2003]

## Words used here

| Word | What it means here |
|---|---|
| Build | Putting the developers' work together into the product, often daily or weekly, with tests.[^cusumano-2003] |
| Milestone | A subcycle that delivers a subset of the final functionality.[^cusumano-2003] **Our reading:** elsewhere the word often means only a date. |
| Stabilization | **Our reading:** the period at the end of a milestone in which the team debugs the code.[^cusumano-2003] |

## What it solves

- **Parts that do not fit, found late.** Daily or weekly builds, with tests, aim to find and correct problems between components at the earliest opportunity.[^cusumano-2003]
- **Our reading:** it keeps defects from all waiting for the end of the project, because the team debugs the code at the end of each milestone.[^cusumano-2003]
- **Feedback that waits for the final release.** The team might release an early beta version at the end of a milestone.[^cusumano-2003]

## What it does not solve

- **Our reading:** it does not by itself keep the design in good shape. The description cited here names builds, tests and debugging, and no step for reworking the design.[^cusumano-2003]
- **Our reading:** it leaves little record of why the code was built as it was, if detailed designs are skipped as the 2003 survey article recalls of Microsoft.[^cusumano-2003]
- **Fewer defects from compiling alone.** In a 2003 study of 29 projects, daily builds did not predict the defect rate. The authors say this suggests that the rate depends on integration or regression tests at code check-in, not on daily compiling.[^maccormack-2003]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements are still changing | fits | A 2003 survey article names the model among newer, iterative styles, which it says emphasize adapting to potentially uncertain and evolving requirements.[^cusumano-2003] |
| Several people write components that must work together | fits | **Our reading:** frequent builds are aimed at the problems between their components.[^cusumano-2003] |
| The product must be releasable every day | strains | **Our reading:** the team debugs the code at the end of each milestone, so the product may not be kept releasable every day.[^cusumano-2003] |
| Scope is fixed by a contract | strains | **Our reading:** a 2003 survey article recalls Microsoft programmers expecting that teams might later delete features, which a fixed scope does not allow for.[^cusumano-2003] |

## Strengths and weaknesses

The first two points below are about single practices. The study of 29 projects at Hewlett-Packard and Agilent did not test the model as a whole.[^maccormack-2003]

- **Subcycles.** Dividing work into subcycles, taken alone, had a weak relationship with a lower defect rate (p = 0.060) and no significant one with productivity. In a multivariate model with other practices, it no longer predicted the defect rate.[^maccormack-2003]
- **Daily builds.** About a third of the projects built daily throughout development. Taken alone, this predicted neither defect rate nor productivity. In a multivariate model with other practices, it was associated with higher productivity.[^maccormack-2003]
- **Flexible processes in general.** A 2001 study of 29 Internet-software projects found that constructs supporting a more flexible process were associated with better-performing projects. They are more investment in architectural design, earlier market feedback and teams with experience of more project generations. The study does not name this model.[^maccormack-2001]

## How to adopt it

**Our reading:** a small version has five steps.

1. Write a functional specification, and split the features into a few subsets, one for each milestone.
2. Set up a build of the whole product that runs every day, with integration and regression tests.
3. Fix a broken build before adding more code to it.
4. Plan a stabilization period at the end of each milestone, and agree beforehand which defects may wait.
5. Give an early beta to selected customers, and plan the next milestone with what they report.

## How it goes wrong

- **Builds without tests.** A build that only compiles gives no feedback on what the design does. The 2003 study argues that the tests, not the mere submission of code, generate that feedback.[^maccormack-2003]
- **Taking single practices.** The same authors warn that, to the degree a flexible process relies on a coherent system of practices, adopting it piecemeal is likely to lead to disappointment.[^maccormack-2003]
- **Our reading:** watch for daily builds that start only near the end. In a survey of 104 projects, 22% used daily builds at the start and 36% at the end. The article reports no harm from this.[^cusumano-2003]
- **Our reading:** watch the stabilization period. If it grows from one milestone to the next, defects are piling up faster than the builds catch them.

## Problems it addresses

* `late-integration`: Developers synchronize their work with techniques such as daily or weekly builds and tests, to find and correct problems between components at the earliest opportunity. (the proposer's own material)[^cusumano-2003]
* `defects-found-late`: **Our reading:** The team debugs the code at the end of each milestone, without leaving it all to the end of the project.[^cusumano-2003]
* `stakeholder-feedback-late`: At the end of a milestone the team might release an early beta version for feedback from selected customers. (the proposer's own material)[^cusumano-2003]

## Problems it is named as not solving

* `code-health-declines`: **Our reading:** The description cited here names builds, tests and debugging, and no step for reworking the design.[^cusumano-2003]
* `decisions-forgotten`: **Our reading:** A 2003 article recalls that Microsoft programmers generally did not write detailed designs.[^cusumano-2003]

## The rows the chooser weighs

* Fits `requirements=evolving`: A 2003 survey article names the model among newer, iterative styles, which it says emphasize adapting to potentially uncertain and evolving requirements. (the proposer's own material)[^cusumano-2003]
* Fits `team-count=several`: **Our reading:** Frequent builds are aimed at problems between components that different people wrote.[^cusumano-2003]
* Strains `release-cadence=continuous`: **Our reading:** The team debugs the code at the end of each milestone, so the product may not be kept releasable every day.[^cusumano-2003]
* Strains `work-type=fixed-scope-contract`: **Our reading:** A 2003 article recalls Microsoft programmers expecting that teams might later delete features, which a fixed scope does not allow for.[^cusumano-2003]

## Relations

* this implements [Iterative and incremental development](iterative-and-incremental-development.md): A 2003 survey article names it as an example of the newer development styles based on iterative methods.
* this alternative-to [Waterfall model](waterfall-model.md): The same article contrasts it with conventional waterfall-style development models.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^cusumano-2003]: Michael Cusumano, Alan MacCormack, Chris F. Kemerer and William Crandall (2003). [Software Development Worldwide: The State of the Practice](https://sites.pitt.edu/~ckemerer/CK%20research%20papers/SwDevelopmentWorldwide_CusumanoMacCormackKemerer03.pdf). Primary source, accessed 2026-12-27.

[^maccormack-2003]: Alan MacCormack, Chris F. Kemerer, Michael Cusumano and Bill Crandall (2003). [Trade-offs between Productivity and Quality in Selecting Software Development Practices](https://sites.pitt.edu/~ckemerer/CK%20research%20papers/TradeoffProductivityQuality_MacCormackKemererCusumanoCrandall03.pdf). Field study or report, accessed 2026-12-27.

[^maccormack-2001]: Alan MacCormack, Roberto Verganti and Marco Iansiti (2001). [Developing Products on “Internet Time”: The Anatomy of a Flexible Development Process](https://www.verganti.com/wp-content/uploads/2017/01/ManagementScienceshort.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
