# Set-based concurrent engineering

`set-based-concurrent-engineering` · practice · Steering and improving · also called SBCE, set-based design

A way of developing a product that keeps several designs open and removes the ones shown not to work, instead of picking one early.

* This page as Markdown: https://process-bible.koeda.me/processes/set-based-concurrent-engineering.md
* Origin: Allen Ward, Jeffrey Liker, Durward Sobek, John Cristiano, 1994
* Starter kit: [Start set-based concurrent engineering](../kits/set-based-concurrent-engineering.md)
* With AI (re-evaluated): A 2026 preprint argues that cheap code generation makes the approach affordable for software, and does not test it.[^weber-2026]

## Words used here

| Word | What it means here |
|---|---|
| Sets | The alternative designs still open for a part or a question.[^raudberget-2010] |
| Integration events | Decision points where solutions are traded off and removed using the data available. Unlike gate reviews, they are not for reporting status.[^raudberget-2010] |
| Feasible | **Our reading:** able to work within the limits known so far. |
| Trade-off curves | **Our reading:** charts showing how one property of a design worsens as another improves. |
| Design freeze | **Our reading:** the point after which the chosen concept is no longer meant to change. |

## What it solves

- **Committing to a design while little is known.** The sets narrow gradually as detail grows, and an option stays until there is enough information to exclude it.[^raudberget-2010]
- **Ranking designs on guesses.** Designs are removed on facts about what is not possible, which the paper says can be done confidently from incomplete information.[^raudberget-2010]
- **Late surprises between parts.** Subsystems are integrated by looking for the region where their feasible designs overlap.[^raudberget-2010]

## What it does not solve

- **Schedule pressure.** In the pilots, participants reported slightly longer lead time, and slightly higher development cost from the extra work on parallel solutions.[^raudberget-2010]
- **Keeping knowledge.** No firm in the study introduced new routines for capturing what was learned, so the hoped-for gain in engineers' knowledge was not shown.[^raudberget-2010]
- **Management support.** Six companies started and two were unsuccessful. The author's opinion is that the main reason was lack of management commitment.[^raudberget-2010]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product with unproven technology | fits | Participants saw extra value there.[^raudberget-2010] |
| Requirements are unstable or unclear | fits | Participants also named unstable market requirements and unclear customer specifications.[^raudberget-2010] |
| Very small projects with an obvious solution and a tight schedule | strains | Designers named this as an exception to its usefulness.[^raudberget-2010] |
| Frequent small releases of software | strains | **Our reading:** releasing small changes and measuring them is another way to compare options. |

## Strengths and weaknesses

- **Strength:** across six pilot cases in four Swedish firms, participants reported lower product cost in all but one project, better performance in all but one, and more innovation in every company.[^raudberget-2010]
- **Weakness:** these are participants' claims, scored against their usual development, and some are estimates because products were not yet on the market.[^raudberget-2010]
- **Our reading:** there was no control group.
- **Weakness:** the study did not see the fourfold productivity gain that some authors claim.[^raudberget-2010]

## How to adopt it

For pilot projects, the study recommends these, among others.[^raudberget-2010]

1. Train a core team of managers and engineers who are willing to try it, and avoid an early design freeze.
2. Set broad targets for the most important specifications, and leave the rest unconstrained.
3. Keep a low-risk design in each set.
4. Narrow the sets step by step as tests, simulations and trade-off curves arrive.
5. Remove designs for tangible reasons, and keep the rest.
6. Wait before writing a new formal process.

## How it goes wrong

- **It is added on top of the standard process.** At one company, adding checklists and tasks to the existing process failed. A later attempt used only the methods that suited the project.[^raudberget-2010]
- **The team does not control the specifications.** The study found this to be a hard barrier.[^raudberget-2010]
- **Unfinished designs are not shared.** Designers in the study were not used to communicating designs that were not yet complete.[^raudberget-2010]
- **Our reading:** every option gets built in full. Stop work on an option once there is enough to remove it.

## Problems it addresses

* `design-flaws-found-in-code`: Several designs are examined side by side, and one is dropped only when facts show it should be. (a study or report)[^raudberget-2010]
* `big-risks-ignored`: At one pilot company, running safer alternatives beside a riskier, cheaper architecture let the team try it. (a study or report)[^raudberget-2010]

## Problems it is named as not solving

* `dates-slip`: Participants in the pilots reported a slightly longer lead time than with their usual way. (a study or report)[^raudberget-2010]
* `decisions-forgotten`: No firm in the study set up new routines for capturing what its projects learned. (a study or report)[^raudberget-2010]

## The rows the chooser weighs

* Fits `work-type=new-product`: The study's participants saw extra value where technology was new or unproven. (a study or report)[^raudberget-2010]
* Fits `requirements=evolving`: The study's participants saw extra value where market requirements were unstable or customer specifications unclear. (a study or report)[^raudberget-2010]
* Strains `release-cadence=continuous`: **Our reading:** The work was studied in physical product development, and frequent small releases offer other ways to test alternatives.

## Relations

* this part-of [Lean](lean.md): Raudberget reports that much of the literature treats it as part of a lean product development system.
* this used-with [Stage-Gate®](stage-gate.md): The six pilot cases Raudberget studied had all used phase-gate models.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^raudberget-2010]: Dag Raudberget (2010). [Practical Applications of Set-Based Concurrent Engineering in Industry](https://www.sv-jme.eu/article/practical-applications-of-set-based-concurrent-engineering-in-industry/). Field study or report, accessed 2026-12-27.

[^weber-2026]: Barbara Weber, Olaf Zimmermann, Marco Franceschetti (2026). [When Code Gets Cheap, Evaluation Gets Scarce: An Experience Report on AI-Assisted Agile Software Engineering (preprint)](https://arxiv.org/abs/2610.30916). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
