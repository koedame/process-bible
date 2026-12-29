---
type: Combination
title: Scrum with the Kanban Method
description: Scrum keeps the goal, the roles and the events, and a Kanban limit decides when each item may start inside the Sprint.
x-pb-id: scrum-with-kanban-method
x-pb-items: [scrum, kanban-method]
x-pb-verdict: works-together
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
  - key: ladas-essay
    title: Scrumban (excerpt from the 2008 book, reprinted by Agile Alliance)
    author: [Corey Ladas]
    year: 2008
    url: https://agilealliance.org/scrumban/
    kind: primary
    accessed: 2026-12-26
  - key: ladas-remarks
    title: Remarks on the Original Scrumban Essay
    author: [Corey Ladas]
    year: 2021
    url: https://agilealliance.org/remarks-on-the-original-scrumban-essay/
    kind: primary
    accessed: 2026-12-26
  - key: posit
    title: "The Posit Science Story: An Experience Report"
    author: [David J. Anderson]
    year: 2021
    url: https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf
    kind: field
    accessed: 2026-12-26
  - key: ikonen-2011
    title: "Lean Thinking in Software Development: Impacts of Kanban on Projects (doctoral thesis, University of Helsinki)"
    author: Marko Ikonen
    year: 2011
    url: https://helda.helsinki.fi/server/api/core/bitstreams/b7173711-3c53-4044-bf2a-8dba58f719b5/content
    kind: field
    accessed: 2026-12-26
  - key: nikitina-2014
    title: 'Doctoral dissertation including "From Scrum to Scrumban: A Case Study of a Process Transition"'
    author: [Natalja Nikitina]
    year: 2014
    url: https://kth.diva-portal.org/smash/get/diva2:696087/FULLTEXT02.pdf
    kind: field
    accessed: 2026-12-26
x-pb-reviewed: 2026-12-26
---
[Scrum](../processes/scrum.md) has one team choose work toward a goal, one Sprint of a month or less at a time.[^scrum-guide] The [Kanban Method](../processes/kanban-method.md) is added to the way a team already works, and limits how many items are allowed at one time.[^kanban-guide] **Our reading:** they work together, because the limit can be added without removing anything Scrum asks for. Scrum keeps the say on what the team is aiming at and when the result is judged, and the limit takes the say on when the next item may start. If you are still choosing one of the two, read [the comparison](../compare/scrum-vs-kanban-method.md).

## At a glance

![Two ten-day Sprints with their Planning and Review above three places under a limit: an urgent request takes the first free place, item 7 is left without one, and item 6 runs past the Sprint end with a lead time of 13 or 6 days depending on where counting starts](scrum-with-kanban-method.svg)

**Our reading:** this is how the two can meet. Both halves share one axis of twenty working days, with invented items. Above, each Sprint runs from Sprint Planning to the Sprint Review. Below, three items at most are open, and a new one starts only when a place is free. The urgent request of day 3 takes the place that item 1 leaves, so item 7, chosen at Planning, is not started in the first Sprint. Item 6 is still open at the first Review. Its lead time is 13 days if the team counts from Planning, and 6 if it counts from the day the item was pulled.

## Words used here

| Word or thing | Scrum | Kanban Method |
|---|---|---|
| Commitment | What an artifact is measured against, such as the Sprint Goal for the Sprint Backlog.[^scrum-guide] | The point where someone decides to start delivering an item. Lead time runs from there.[^kanban-guide] |
| Backlog | The Product Backlog is an ordered list of what the product needs, and the Sprint Backlog is the plan for one Sprint.[^scrum-guide] | **Our reading:** the items before the commitment point. The guide calls them options.[^kanban-guide] |

## Who covers what

| Question | Scrum | Kanban Method |
|---|---|---|
| What is the team aiming at? | One Sprint Goal, written at Sprint Planning.[^scrum-guide] | **Our reading:** the method sets no goal of its own for a period. |
| Who orders the work? | One Product Owner orders the Product Backlog.[^scrum-guide] | It prescribes no roles.[^kanban-guide] |
| When may an item start? | **Our reading:** the guide sets no rule for the order inside the Sprint. | When there is room under the limit.[^kanban-guide] |
| What is measured? | The guide names burn-downs, burn-ups and cumulative flows, and says they do not replace empiricism.[^scrum-guide] | Lead time, from the point of commitment to completion, with delivery rate and work in progress.[^kanban-guide] |
| When is the way of working changed? | At the Retrospective that ends each Sprint.[^scrum-guide] | In small steps, as experiments that the measures judge.[^kanban-guide] |

## Where they overlap

- **The board and the Sprint Backlog.** Scrum's Sprint Backlog holds the goal, the chosen items and the plan.[^scrum-guide] A Kanban board shows the work and its flow.[^kanban-guide] **Our reading:** keep one board. Show the Sprint Goal on it, and draw the limit on its columns.
- **Looking at the day's work.** Scrum has the [Daily Scrum](../processes/daily-scrum.md), where Developers inspect progress toward the Sprint Goal.[^scrum-guide] **Our reading:** hold no second stand-up. Start at the oldest open item and ask what stops it from finishing.
- **Our reading:** both change how the team works. Use the Sprint Retrospective to judge the limit. Bring lead time and delivery rate to it, and change one rule at a time.

## Where they pull apart

- **The limit and what was chosen.** [Sprint Planning](../processes/sprint-planning.md) picks what the Sprint will hold,[^scrum-guide] and the limit decides how much of it can be open. **Our reading:** a limit says nothing about how much to choose. Forecast from how many items the team finished in past Sprints, and treat the last few chosen items as ones that may not start. The guide does say that past performance makes Developers more confident in a forecast.[^scrum-guide]
- **Work that arrives during a Sprint.** No change may endanger the Sprint Goal, and scope may be renegotiated with the Product Owner.[^scrum-guide] A pull rule alone would let an urgent item in as soon as a place opens. **Our reading:** write down both conditions. The request needs a free place, and the Product Owner and Developers agree what it displaces.
- **Urgent work that cannot wait for a place.** At Posit Science, after a move to on-demand flow with classes of service, one expedite item at a time could exceed the normal limit.[^posit] **Our reading:** such a lane works inside Sprints too, if it holds one item and each use is reviewed at the Retrospective.
- **Our reading:** an item can cross the Sprint end. Scrum returns unfinished work to the backlog for a new choice, while the item is still open on the board. Keep it in its place, let the Product Owner decide whether it stays, and keep counting its age. Fix one commitment point for lead time, or the two numbers in the figure get mixed.
- **Estimates.** Ladas writes that with a fixed backlog size only the average size of items needs estimating.[^ladas-essay] The guide leaves the sizing to the Developers.[^scrum-guide] **Our reading:** keep estimating while it helps the conversation at Planning. Drop it only after counted items forecast as well for your team.
- **Dropping the Sprint.** Ladas describes a path, [Scrumban](../processes/scrumban.md), that starts from Scrum and adds limits step by step, later separating planning and release from the Sprint.[^ladas-essay] He says that once delivery is reliably continuous, the team has left it for Lean production.[^ladas-remarks] **Our reading:** a team that drops the Sprint is no longer running this pair, because Scrum without its events is not Scrum.[^scrum-guide]

**Our reading:** none of the studies cited here compares a Scrum team with and without a limit. A thesis summarizes a move from Scrum to Scrumban at one company's office where the researchers took part. It credits the positive results not so much to Kanban principles as to a forum for reviewing and improving the process.[^nikitina-2014]

## How to start

1. Keep every Scrum event. Put each Sprint item on one board, with a column for each state it passes.
2. Count what is in each column now, before setting any limit.
3. Set one limit for the column where items pile up, and agree on what people do when it is full.
4. Write the commitment point next to the board, and record lead time from it.
5. Agree with the Product Owner how an urgent request gets in, and what leaves the Sprint when it does.
6. At the Retrospective, keep the limit or move it by one.

Nobody has to change role or job title to add the method.[^anderson-principles] Drawing the workflow as it is, limiting work and changing it by experiment follow the Kanban guide.[^kanban-guide] In one doctoral study, large limits led to task switching and partly done work.[^ikonen-2011] The order of these steps and the rules for the Sprint are our reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^scrum-guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^kanban-guide]: Kanban University (2026). [The Official Guide to the Kanban Method (web edition, version 2.1)](https://kanban.university/kanban-guide/). Primary source, accessed 2026-12-26.

[^anderson-principles]: David J. Anderson (2021). [Revisiting the Principles and General Practices of the Kanban Method](https://djaa.com/revisiting-the-principles-and-general-practices-of-the-kanban-method/). Primary source, accessed 2026-12-26.

[^ladas-essay]: Corey Ladas (2008). [Scrumban (excerpt from the 2008 book, reprinted by Agile Alliance)](https://agilealliance.org/scrumban/). Primary source, accessed 2026-12-26.

[^ladas-remarks]: Corey Ladas (2021). [Remarks on the Original Scrumban Essay](https://agilealliance.org/remarks-on-the-original-scrumban-essay/). Primary source, accessed 2026-12-26.

[^posit]: David J. Anderson (2021). [The Posit Science Story: An Experience Report](https://kanban.university/wp-content/uploads/2022/01/Posit-Science_Layout_A4.pdf). Field study or report, accessed 2026-12-26.

[^ikonen-2011]: Marko Ikonen (2011). [Lean Thinking in Software Development: Impacts of Kanban on Projects (doctoral thesis, University of Helsinki)](https://helda.helsinki.fi/server/api/core/bitstreams/b7173711-3c53-4044-bf2a-8dba58f719b5/content). Field study or report, accessed 2026-12-26.

[^nikitina-2014]: Natalja Nikitina (2014). [Doctoral dissertation including "From Scrum to Scrumban: A Case Study of a Process Transition"](https://kth.diva-portal.org/smash/get/diva2:696087/FULLTEXT02.pdf). Field study or report, accessed 2026-12-26.
