---
type: Comparison
title: Scrum and the Kanban Method
description: Scrum bounds a team's work with a fixed period, and the Kanban Method bounds it with a limit on how much is open at once.
x-pb-id: scrum-vs-kanban-method
x-pb-items: [scrum, kanban-method]
x-pb-sources:
  - key: scrum-guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: kanban-guide
    title: The Official Guide to the Kanban Method (web edition, version 2.1)
    author: Kanban University
    year: 2026
    url: https://kanban.university/kanban-guide/
    kind: primary
    accessed: 2026-12-26
  - key: anderson-principles
    title: Revisiting the Principles and General Practices of the Kanban Method
    author: David J. Anderson
    year: 2021
    url: https://djaa.com/revisiting-the-principles-and-general-practices-of-the-kanban-method/
    kind: primary
    accessed: 2026-12-26
  - key: masood-2020
    title: "Real World Scrum: A Grounded Theory of Variations in Practice"
    author: [Zainab Masood, Rashina Hoda, Kelly Blincoe]
    year: 2020
    url: https://arxiv.org/abs/2103.15268
    kind: field
    accessed: 2026-12-26
  - key: anttila-2014
    title: "The Hidden Pitfalls of Kanban in Software Development (master's thesis, Aalto University)"
    author: Satu Anttila
    year: 2014
    url: https://aaltodoc.aalto.fi/bitstreams/801d025d-b0f6-4c85-b49d-bd1d76772f61/download
    kind: field
    accessed: 2026-12-26
  - key: ikonen-2011
    title: "Lean Thinking in Software Development: Impacts of Kanban on Projects (doctoral thesis, University of Helsinki)"
    author: Marko Ikonen
    year: 2011
    url: https://helda.helsinki.fi/server/api/core/bitstreams/b7173711-3c53-4044-bf2a-8dba58f719b5/content
    kind: field
    accessed: 2026-12-26
  - key: verwijs-2022
    title: A Theory of Scrum Team Effectiveness
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2022
    url: https://arxiv.org/abs/2105.12439
    kind: field
    accessed: 2026-12-26
  - key: posit
    title: "The Posit Science Story: An Experience Report"
    author: [David J. Anderson]
    year: 2021
    url: https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf
    kind: field
    accessed: 2026-12-26
x-pb-reviewed: 2026-12-26
---
[Scrum](../processes/scrum.md) has a team choose work for a Sprint of one month or less.[^scrum-guide] The [Kanban Method](../processes/kanban-method.md) lets new work in only when there is room under a limit.[^kanban-guide] **Our reading:** the question that separates them is how often a request arrives that cannot wait for the next plan. If that is most weeks, start with Kanban. If you can hold a goal for two weeks, start with Scrum.

## At a glance

![One team's eight items over twenty days, drawn twice: under Scrum an urgent request waits seven days for the next Sprint, under Kanban it waits two days for a free place, and item 4 finishes five days later in return](scrum-vs-kanban-method.svg)

**Our reading:** both rows show the same twenty days, the same team and the same eight items, with invented day numbers. On day 3 an urgent request arrives. In the upper row it waits for the next Sprint and is done on day 15, while item 4 is done on day 10 as chosen. In the lower row it takes the next free place and is done on day 10, and item 4 moves to day 15. Neither row finishes more work. The upper row assumes the team keeps the Sprint's scope. The guide does let the team renegotiate it with the Product Owner, as long as the Sprint Goal is not endangered.[^scrum-guide]

## Words used here

| Word or thing | Scrum | Kanban Method |
|---|---|---|
| Commitment | What an artifact is measured against, such as the Sprint Goal for the Sprint Backlog.[^scrum-guide] | The point where someone decides to start delivering an item. Lead time runs from there.[^kanban-guide] |
| Work nobody has started | An item in the Product Backlog, which is an ordered list.[^scrum-guide] | An option, which can still be reordered or discarded.[^kanban-guide] |

## Side by side

| Question | Scrum | Kanban Method |
|---|---|---|
| What changes on the first day? | The team takes on three accountabilities and a set of events. Using only parts is possible, but the guide says the result is not Scrum.[^scrum-guide] | The workflow is drawn as it is today.[^kanban-guide] Nobody has to change role or job title to begin.[^anderson-principles] |
| What bounds the work? | The length of the Sprint, and what the Developers select at its start.[^scrum-guide] | A limit on how many items are allowed at one time.[^kanban-guide] |
| What happens to a request that arrives today? | It can enter the Sprint if the goal is not endangered.[^scrum-guide] **Our reading:** otherwise it waits for the next one. | Work not yet committed can be reordered or discarded.[^kanban-guide] **Our reading:** the request can go to the front and take the next free place. |
| Who decides the order? | One Product Owner orders the Product Backlog.[^scrum-guide] | **Our reading:** whoever decides it today, because the method prescribes no roles.[^kanban-guide] |
| What do you look at? | The result of the Sprint, with stakeholders, at the Sprint Review.[^scrum-guide] | Lead time, from the point of commitment to completion.[^kanban-guide] |
| How does it go hollow? | Someone other than the Developers decides how much the team delivers in a Sprint.[^masood-2020] | One interviewed expert describes teams that visualize and limit work, but value explicit policies and improving together less.[^anttila-2014] |

## Which one to pick

- **Our reading:** pick Scrum when you can name one goal for the next two weeks and the people who will use the result will come to see it. Without them the Sprint Review has nothing to decide.
- **Our reading:** pick Scrum when nobody owns the order of the work. It makes one person answer for it. A Kanban board with no such person moves the wrong items smoothly.
- **Our reading:** pick Kanban for support, operations and other work that arrives as requests. There is no batch to plan, and a Sprint would only delay the answer.
- **Our reading:** pick Kanban when the organization will not accept new roles now. Anderson gives the unchanged roles as a way to remove early fears.[^anderson-principles]
- **Our reading:** do not pick Kanban because Sprints keep overflowing. If too much is chosen, a limit set too high repeats the problem. In one doctoral study, large limits led to task switching and partly done work.[^ikonen-2011]

## How they relate

You do not have to choose for good. The Kanban Method is added to a workflow that already exists,[^kanban-guide] and Anderson describes applying it to teams that already use Scrum. He sees two common cases: improvement has stalled, or two-week Sprints have come to cause stress.[^posit] That route has its own page, [Scrumban](../processes/scrumban.md). For a team that keeps its Sprints and adds a limit, see [Scrum with the Kanban Method](../combine/scrum-with-kanban-method.md).

At Posit Science, a software maker, urgent work disrupted three-week Sprints. The team first rejected the move to Kanban. After it moved to on-demand flow, one urgent item at a time could exceed the normal limit.[^posit]

**Our reading:** a Scrum team can try the limit first and keep everything else. Dropping the Sprint before a limit works leaves nothing to bound the work.

## What the choice leaves open

- **How the code is built.** The Scrum Guide leaves room for various techniques,[^scrum-guide] and the doctoral study concludes that a Kanban board helps find problems early while other practices are needed to solve them.[^ikonen-2011] One answer is [Scrum with Extreme Programming](../combine/scrum-with-extreme-programming.md).
- **Our reading:** neither tells you what is worth building. Both start from a list that someone else has to fill well.
- **Our reading:** no study cited here compares the two. The survey behind one of them covered only Scrum teams,[^verwijs-2022] and the Kanban projects in the doctoral study were few and run by students.[^ikonen-2011] Treat a claim that one is faster as unproven.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^scrum-guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^kanban-guide]: Kanban University (2026). [The Official Guide to the Kanban Method (web edition, version 2.1)](https://kanban.university/kanban-guide/). Primary source, accessed 2026-12-26.

[^anderson-principles]: David J. Anderson (2021). [Revisiting the Principles and General Practices of the Kanban Method](https://djaa.com/revisiting-the-principles-and-general-practices-of-the-kanban-method/). Primary source, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^anttila-2014]: Satu Anttila (2014). [The Hidden Pitfalls of Kanban in Software Development (master's thesis, Aalto University)](https://aaltodoc.aalto.fi/bitstreams/801d025d-b0f6-4c85-b49d-bd1d76772f61/download). Field study or report, accessed 2026-12-26.

[^ikonen-2011]: Marko Ikonen (2011). [Lean Thinking in Software Development: Impacts of Kanban on Projects (doctoral thesis, University of Helsinki)](https://helda.helsinki.fi/server/api/core/bitstreams/b7173711-3c53-4044-bf2a-8dba58f719b5/content). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^posit]: David J. Anderson (2021). [The Posit Science Story: An Experience Report](https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf). Field study or report, accessed 2026-12-26.
