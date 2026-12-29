---
type: Process
title: Set-based concurrent engineering
description: A way of developing a product that keeps several designs open and removes the ones shown not to work, instead of picking one early.
x-pb-id: set-based-concurrent-engineering
x-pb-kind: practice
x-pb-layer: steering-improving
x-pb-aliases: [SBCE, set-based design]
x-pb-origin:
  by: [Allen Ward, Jeffrey Liker, Durward Sobek, John Cristiano]
  year: 1994
  source: ward-1994
x-pb-relations:
  - to: lean
    type: part-of
    note: Raudberget reports that much of the literature treats it as part of a lean product development system.
  - to: stage-gate
    type: used-with
    note: The six pilot cases Raudberget studied had all used phase-gate models.
x-pb-solves:
  - problem: design-flaws-found-in-code
    how: Several designs are examined side by side, and one is dropped only when facts show it should be.
    evidence: field
    source: raudberget-2010
  - problem: big-risks-ignored
    how: At one pilot company, running safer alternatives beside a riskier, cheaper architecture let the team try it.
    evidence: field
    source: raudberget-2010
x-pb-does-not-solve:
  - problem: dates-slip
    how: Participants in the pilots reported a slightly longer lead time than with their usual way.
    evidence: field
    source: raudberget-2010
  - problem: decisions-forgotten
    how: No firm in the study set up new routines for capturing what its projects learned.
    evidence: field
    source: raudberget-2010
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: The study's participants saw extra value where technology was new or unproven.
    evidence: field
    source: raudberget-2010
  - when: { requirements: evolving }
    effect: fits
    why: The study's participants saw extra value where market requirements were unstable or customer specifications unclear.
    evidence: field
    source: raudberget-2010
  - when: { release-cadence: continuous }
    effect: strains
    why: The work was studied in physical product development, and frequent small releases offer other ways to test alternatives.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 preprint argues that cheap code generation makes the approach affordable for software, and does not test it.
  source: weber-2026
x-pb-sources:
  - key: ward-1994
    title: Set-Based Concurrent Engineering and Toyota (abstract)
    author: [Allen Ward, Jeffrey K. Liker, Durward K. Sobek, John J. Cristiano]
    year: 1994
    url: https://doi.org/10.1115/detc1994-0009
    kind: primary
    accessed: 2026-12-27
  - key: raudberget-2010
    title: Practical Applications of Set-Based Concurrent Engineering in Industry
    author: [Dag Raudberget]
    year: 2010
    url: https://www.sv-jme.eu/article/practical-applications-of-set-based-concurrent-engineering-in-industry/
    kind: field
    accessed: 2026-12-27
  - key: weber-2026
    title: "When Code Gets Cheap, Evaluation Gets Scarce: An Experience Report on AI-Assisted Agile Software Engineering (preprint)"
    author: [Barbara Weber, Olaf Zimmermann, Marco Franceschetti]
    year: 2026
    url: https://arxiv.org/abs/2610.30916
    kind: field
    accessed: 2026-12-27
x-pb-kit: set-based-concurrent-engineering
x-pb-reviewed: 2026-12-27
---
Set-based concurrent engineering develops several alternative designs side by side and narrows them down by removing the weakest.[^raudberget-2010] A 1994 paper presented it as a paradigm for concurrent design and used it to explain apparent paradoxes in Toyota's development strategies.[^ward-1994]

## At a glance

![Set-based concurrent engineering: one design chosen early goes back to start over when it fails, while five open designs are removed one by one at integration events until one remains](set-based-concurrent-engineering.svg)

Time runs from left to right, and height shows how many designs are still open. The upper line picks one design at once, so a problem found late sends the work back. That loop is our reading of the risk. The lower lines keep five designs and remove them at integration events as evidence arrives. The numbers are invented.

## Words used here

| Word | What it means here |
|---|---|
| Sets | The alternative designs still open for a part or a question.[^raudberget-2010] |
| Integration events | Decision points where solutions are traded off and removed using the data available. Unlike gate reviews, they are not for reporting status.[^raudberget-2010] |
| Feasible | **Our reading:** able to work within the limits known so far. |
| Trade-off curves | **Our reading:** charts showing how one property of a design worsens as another improves. |
| Design freeze | **Our reading:** the point after which the chosen concept is no longer meant to change. |

## Where it comes from

Allen Ward, Jeffrey Liker, Durward Sobek and John Cristiano wrote that their evidence came from interviews at US and Japanese automakers and suppliers, including two in-depth case studies.[^ward-1994] A later researcher credits Ward with the first theoretical description of set-based design and says the term set-based concurrent engineering was established through studies of Toyota.[^raudberget-2010] The year and names given as origin belong to the earliest paper read for this page, not to the first use of the practice.

That researcher gives three principles: map the design space, integrate by finding where feasible sets overlap, and establish feasibility before committing.[^raudberget-2010]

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

## How it goes wrong

- **It is added on top of the standard process.** At one company, adding checklists and tasks to the existing process failed. A later attempt used only the methods that suited the project.[^raudberget-2010]
- **The team does not control the specifications.** The study found this to be a hard barrier.[^raudberget-2010]
- **Unfinished designs are not shared.** Designers in the study were not used to communicating designs that were not yet complete.[^raudberget-2010]
- **Our reading:** every option gets built in full. Stop work on an option once there is enough to remove it.

## How to adopt it

For pilot projects, the study recommends these, among others.[^raudberget-2010]

1. Train a core team of managers and engineers who are willing to try it, and avoid an early design freeze.
2. Set broad targets for the most important specifications, and leave the rest unconstrained.
3. Keep a low-risk design in each set.
4. Narrow the sets step by step as tests, simulations and trade-off curves arrive.
5. Remove designs for tangible reasons, and keep the rest.
6. Wait before writing a new formal process.

## How it relates

Raudberget reports that much of the literature treats it as part of a [Lean](lean.md) product development system. Integration events work like gate reviews, but their purpose is to trade off and remove designs, not to report status.[^raudberget-2010] The six pilot projects had all used phase-gate models with an early concept freeze.[^raudberget-2010]

## What changes with AI

- A 2026 preprint reports a single developer building with an AI coding assistant and writing no code by hand. In its discussion it argues that cheap building admits set-based concurrent engineering, which had been too costly for software. It says evaluation then becomes the binding limit.[^weber-2026]
- **Our reading:** the preprint argues this and does not test it. If many variants are cheap to produce, the hard part is the evidence that lets a team remove them.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^ward-1994]: Allen Ward, Jeffrey K. Liker, Durward K. Sobek, John J. Cristiano (1994). [Set-Based Concurrent Engineering and Toyota (abstract)](https://doi.org/10.1115/detc1994-0009). Primary source, accessed 2026-12-27.

[^raudberget-2010]: Dag Raudberget (2010). [Practical Applications of Set-Based Concurrent Engineering in Industry](https://www.sv-jme.eu/article/practical-applications-of-set-based-concurrent-engineering-in-industry/). Field study or report, accessed 2026-12-27.

[^weber-2026]: Barbara Weber, Olaf Zimmermann, Marco Franceschetti (2026). [When Code Gets Cheap, Evaluation Gets Scarce: An Experience Report on AI-Assisted Agile Software Engineering (preprint)](https://arxiv.org/abs/2610.30916). Field study or report, accessed 2026-12-27.
