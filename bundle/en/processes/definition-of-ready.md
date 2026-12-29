---
type: Process
title: Definition of Ready
description: A team's explicit criteria that an item must meet before the team accepts it into an iteration.
x-pb-id: definition-of-ready
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [DoR]
x-pb-origin:
  by: [Scrum practitioners]
  year: 2008
  source: aa-dor
x-pb-relations:
  - to: definition-of-done
    type: derived-from
    note: The Agile Alliance glossary describes it as an addition to the slightly older Definition of Done.
  - to: scrum
    type: used-with
    note: Some Scrum teams add it; the Scrum Guide does not define it.
  - to: product-backlog-refinement
    type: used-with
    note: The Scrum Guide says items usually become ready for selection through refinement.
  - to: sprint-planning
    type: used-with
    note: The criteria are applied to items before they are selected for the Sprint.
x-pb-solves:
  - problem: work-starts-unready
    how: It gives the team an explicit agreement for pushing back on an ill-defined item before it enters an iteration.
    evidence: reading
    source: aa-dor
x-pb-does-not-solve:
  - problem: requirements-unstatable
    how: Some questions can only be answered by building something and showing it, so no checklist settles them in advance.
    evidence: reading
  - problem: estimates-unreliable
    how: An item that passes every criterion can still hold surprises that appear only in the work.
    evidence: reading
x-pb-fit:
  - when: { customer-access: milestones-only }
    effect: fits
    why: Questions have to be collected and asked early when the person who can answer them is rarely there.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Work meant to find out what is needed cannot meet criteria that assume it is already known.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: A gate in front of every item adds waiting where small items could be clarified while they are built.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The glossary entry for the term says nothing about AI agents.
x-pb-sources:
  - key: aa-dor
    title: "Agile Glossary: Definition of Ready"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/definition-of-ready/
    kind: commentary
    accessed: 2026-12-26
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: power-2014
    title: "Definition of Ready: An Experience Report from Teams at Cisco (bibliographic record)"
    author: [Ken Power]
    year: 2014
    url: https://api.crossref.org/works/10.1007/978-3-319-06862-6_25
    kind: field
    accessed: 2026-12-26
  - key: poth-2019
    title: Scaling agile on large enterprise level – systematic bundling and application of state of the art approaches for lasting agile transitions
    author: [Alexander Poth, Mario Kottke, Andreas Riel]
    year: 2019
    url: https://arxiv.org/abs/1909.01624
    kind: field
    accessed: 2026-12-26
  - key: meer-2024
    title: Definition of ready in practice (master's thesis, Utrecht University)
    author: [Mark van der Meer]
    year: 2024
    url: https://studenttheses.uu.nl/handle/20.500.12932/46489
    kind: field
    accessed: 2026-12-26
  - key: umer-2025
    title: A Practical Implementation of Customized Scrum-Based Agile Framework in Aerospace Software Development Under DO-178C Constraints (preprint)
    author: [Malik Muhammad Umer]
    year: 2025
    url: https://arxiv.org/abs/2511.14215
    kind: field
    accessed: 2026-12-26
  - key: govuk
    title: Contracting for Agile guidance note
    author: [UK Government]
    year: 2023
    url: https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook/contracting-for-agile-guidance-note-html
    kind: commentary
    accessed: 2026-12-26
  - key: edwards-2026
    title: "Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents"
    author: [Nicholas Edwards, Sebastian Schuster]
    year: 2026
    url: https://arxiv.org/abs/2603.26233
    kind: field
    accessed: 2026-12-26
x-pb-kit: definition-of-ready
x-pb-reviewed: 2026-12-26
---
A Definition of Ready is a team's written entry test for user stories: a story that does not meet it is not taken into the next iteration.[^aa-dor] The criteria are generally based on the INVEST matrix for stories.[^aa-dor]

## At a glance

![In one possible case, without a readiness check an item stops inside the Sprint to wait for an answer and finishes late; with one the wait can happen before the Sprint starts, and an item with no answer stays out](definition-of-ready.svg)

Time runs from left to right. In the upper lane an open question is found inside the Sprint, and the item waits there and finishes after the Sprint ends. In the lower lane the question is found and answered before a "ready?" gate. An item still without an answer stays out of the Sprint. The drawing is one possible case. Records of use read for this page are thin: a toolkit that lists it, a study of one avionics company and the abstract of a thesis on one team.[^poth-2019][^umer-2025][^meer-2024] None of them isolates the effect of the definition.

## Words used here

| Word | What it means here |
|---|---|
| User stories | **Our reading:** short descriptions of something a customer needs, with details left to later talk. The glossary writes its criteria for these.[^aa-dor] |
| Iteration | A fixed stretch of work that a story is accepted into.[^aa-dor] **Our reading:** Scrum calls its iteration a Sprint. |
| Ready | Fit to be taken into the next stretch of work. The Scrum Guide deems items ready for selection when the team can finish them within one Sprint.[^guide] |
| Refinement | Breaking items down and defining them further, which is how they usually become ready.[^guide] |

## Where it comes from

No single proposer is named. The Agile Alliance glossary says the first allusions to teams using a "definition of ready" date to the beginning of 2008, and the first formal description seems to be from October of that year. It was added to official Scrum training material shortly afterwards. The glossary points to the 1985 ETVX framework, with its entry criteria, as an earlier form of the idea.[^aa-dor]

The 2020 Scrum Guide does not define it. It says that items the team can finish within one Sprint are deemed ready for selection, and that they usually get there through refinement.[^guide]

Records of use exist beyond descriptions of the practice. An experience report on teams at Cisco appeared in 2014; only its bibliographic record was read for this page.[^power-2014] A Volkswagen Group IT coaching unit lists it in its transition kit.[^poth-2019] A study of an avionics company's adapted Scrum describes setting one up.[^umer-2025]

## What it solves

- **Starting on an item with no way to tell when it is complete.** The glossary expects it to prevent that, and the back-and-forth or rework that usually follows.[^aa-dor]
- **No ground for saying no.** It gives the team an explicit agreement that lets it push back on ill-defined features.[^aa-dor]
- **Unclear quality terms between buyer and supplier.** UK government guidance on agile contracts says a contract should state when a user story is ready to enter sprint planning through a Definition of Ready.[^govuk]

## What it does not solve

- **Our reading:** it does not answer the questions. It only shows which items still have them, and someone has to get the answers.
- **Our reading:** whether the finished work is good enough to release is a separate question.
- **Our reading:** some answers appear only after people have used a first version, and this list cannot help there.

## When it fits, when it strains

- **Our reading:** it fits when answers come slowly, from a regulator, a customer or another team, because asking early costs less than stopping midway.
- **Our reading:** it strains for exploratory work. Give it a time limit and a question to answer instead.
- **Our reading:** it strains in a continuous flow of small items, where the person who can answer sits with the team.

## Strengths and weaknesses

- The abstract of a master's thesis about one Scrum team reports that interviews showed it can mitigate some departures from Scrum. The abstract describes no comparison, so it does not show that a team with the definition does better than one without.[^meer-2024]
- The same abstract reports that teams are inclined to use it to improve how they refine requirements, by applying it to a template for them.[^meer-2024]
- **Our reading:** it is cheap to write and easy to drop. The cost comes when people treat it as a contract and stop talking about the item.

## How it goes wrong

- **Updated only after trouble.** The thesis abstract reports that a definition was usually maintained only when something went wrong during a Sprint.[^meer-2024]
- **Our reading:** it turns into a handover. A Product Owner is sent away to complete a form alone, and the team stops discussing items.
- **Our reading:** nothing qualifies, so the team starts items anyway and the list is ignored.
- **Our reading:** every item must pass every line, although a one-line text fix needs none of the analysis a new feature needs.

## How to adopt it

**Our reading:** build the list from your own stalled items, and keep it small enough to drop.

1. Look at the last few items that stalled and write down what was missing from each.
2. Turn those gaps into three to five questions, such as who needs this, and how we will know it works.
3. Ask them during refinement, a few days before the items could be selected.
4. Let the team decide to start an item that fails a question, and note the risk on it.
5. After a month, remove the questions that never caught anything.

## How it relates

The glossary presents it as added to the older [Definition of Done](definition-of-done.md).[^aa-dor] **Our reading:** a team checks this definition before it starts an item, and the Definition of Done after the work.

**Our reading:** it is applied in [Sprint Planning](sprint-planning.md) and met through refinement, inside or outside [Scrum](scrum.md).

## What changes with AI

The glossary entry does not mention AI.[^aa-dor]

- A 2026 study used software issues from which details had been removed. A multi-agent setup that checked for missing information and asked for it resolved 69.40% of tasks, significantly more than a single agent told to do the same checking. A simulated user answered the questions. The study does not test a Definition of Ready.[^edwards-2026]
- **Our reading:** an agent may fill a gap with a guess instead of stopping to ask. Before handing over an item, state the expected behavior, the limits of the change and the check that will prove it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^aa-dor]: Agile Alliance (n.d.). [Agile Glossary: Definition of Ready](https://agilealliance.org/glossary/definition-of-ready/). Commentary, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^power-2014]: Ken Power (2014). [Definition of Ready: An Experience Report from Teams at Cisco (bibliographic record)](https://api.crossref.org/works/10.1007/978-3-319-06862-6_25). Field study or report, accessed 2026-12-26.

[^poth-2019]: Alexander Poth, Mario Kottke, Andreas Riel (2019). [Scaling agile on large enterprise level – systematic bundling and application of state of the art approaches for lasting agile transitions](https://arxiv.org/abs/1909.01624). Field study or report, accessed 2026-12-26.

[^meer-2024]: Mark van der Meer (2024). [Definition of ready in practice (master's thesis, Utrecht University)](https://studenttheses.uu.nl/handle/20.500.12932/46489). Field study or report, accessed 2026-12-26.

[^umer-2025]: Malik Muhammad Umer (2025). [A Practical Implementation of Customized Scrum-Based Agile Framework in Aerospace Software Development Under DO-178C Constraints (preprint)](https://arxiv.org/abs/2511.14215). Field study or report, accessed 2026-12-26.

[^govuk]: UK Government (2023). [Contracting for Agile guidance note](https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook/contracting-for-agile-guidance-note-html). Commentary, accessed 2026-12-26.

[^edwards-2026]: Nicholas Edwards, Sebastian Schuster (2026). [Ask or Assume? Uncertainty-Aware Clarification-Seeking in Coding Agents](https://arxiv.org/abs/2603.26233). Field study or report, accessed 2026-12-26.
