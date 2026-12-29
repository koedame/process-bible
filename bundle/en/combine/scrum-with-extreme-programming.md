---
type: Combination
title: Scrum with Extreme Programming
description: Scrum sets when a team plans, shows and reflects, and Extreme Programming supplies the engineering practices Scrum leaves to the team.
x-pb-id: scrum-with-extreme-programming
x-pb-items: [scrum, extreme-programming]
x-pb-verdict: works-together
x-pb-sources:
  - key: jeffries-xp
    title: What is Extreme Programming?
    author: [Ron Jeffries]
    year: 2011
    url: https://ronjeffries.com/xprog/what-is-extreme-programming/
    kind: primary
    accessed: 2026-12-27
  - key: wells-integrate
    title: Integrate Often (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/integrateoften.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-unit
    title: Unit Tests (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/unittests.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-pair
    title: Pair Programming
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/pair.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-collective
    title: Collective Ownership (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/collective.html
    kind: primary
    accessed: 2026-12-27
  - key: abrahamsson-2002
    title: "Agile Software Development Methods: Review and Analysis"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-26
  - key: scrum-guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: wells-iteration
    title: Iteration Planning (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/iterationplanning.html
    kind: primary
    accessed: 2026-12-26
  - key: fowler-2013
    title: Extreme Programming
    author: [Martin Fowler]
    year: 2013
    url: https://martinfowler.com/bliki/ExtremeProgramming.html
    kind: commentary
    accessed: 2026-12-26
  - key: masood-2020
    title: "Real World Scrum: A Grounded Theory of Variations in Practice"
    author: [Zainab Masood, Rashina Hoda, Kelly Blincoe]
    year: 2020
    url: https://arxiv.org/abs/2103.15268
    kind: field
    accessed: 2026-12-26
  - key: nagappan-2008
    title: "Realizing quality improvement through test driven development: results and experiences of four industrial teams"
    author: [Nachiappan Nagappan, E. Michael Maximilien, Thirumalesh Bhat, Laurie Williams]
    year: 2008
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf
    kind: field
    accessed: 2026-12-27
  - key: arisholm-2007
    title: "Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise (abstract, OpenAlex record)"
    author: [Erik Arisholm, Hans Enger Gallis, Tore Dybå, Dag I. K. Sjøberg]
    year: 2007
    url: https://api.openalex.org/works/doi:10.1109/tse.2007.17
    kind: field
    accessed: 2026-12-27
  - key: kopczynska-2022
    title: On the Benefits And Problems Related to Using Definition of Done -- A Survey Study
    author: [Sylwia Kopczyńska, Miroslaw Ochodek, Jakub Piechowiak, Jerzy Nawrocki]
    year: 2022
    url: https://arxiv.org/abs/2208.04003
    kind: field
    accessed: 2026-12-26
x-pb-reviewed: 2026-12-26
---
[Scrum](../processes/scrum.md) defines events, accountabilities and artifacts, and says that various techniques can be employed within it.[^scrum-guide] [Extreme Programming](../processes/extreme-programming.md) (XP) names techniques: tests written first, pairing, continuous integration.[^jeffries-xp] **Our reading:** they work together, because one leaves open what the other fills. Both also bring a planning cycle, and a team should run only one.

## At a glance

![Arcs from the start of work to each check, on one compressed scale: above the line Scrum checks after a day and at the end of the Sprint, below it XP checks in very short cycles, after hours and at the end of the iteration, where both meet](scrum-with-extreme-programming.svg)

Each arc runs from the start of a piece of work to the moment something checks it, so a wider arc means a longer wait. Above the line, the Daily Scrum checks the plan every day and the Sprint Review judges the result.[^scrum-guide] Below it, a unit test answers in a very short cycle, integration within hours, and the customer's tests at the end of the iteration.[^jeffries-xp][^wells-integrate][^abrahamsson-2002] **Our reading:** on the left XP fills a stretch where Scrum names no technique. On the right the two cycles end at the same point, drawn here at two weeks, and each gives a different person the choice of work.

## Words used here

| Word or thing | Scrum | Extreme Programming |
|---|---|---|
| The cycle | A Sprint, of one month or less.[^scrum-guide] | An iteration, of one to three weeks.[^wells-iteration] |
| The person who says what is wanted | The Product Owner.[^scrum-guide] | The customer.[^abrahamsson-2002] |
| A piece of wanted work | A Product Backlog item.[^scrum-guide] | A story.[^wells-iteration] |
| Release | To put a finished Increment in users' hands, which may happen before the Sprint ends.[^scrum-guide] | In the rule about unit tests, also to put code and its tests into the shared repository.[^wells-unit] |

## Who covers what

| Question | Scrum | Extreme Programming |
|---|---|---|
| How is the code kept working? | The guide leaves the techniques to the team.[^scrum-guide] | Unit tests come before the code, and code must pass them all before it is released.[^wells-unit] |
| How does knowledge of the code spread? | **Our reading:** the guide names no practice for it. | Two people write all production code,[^wells-pair] and any developer may change any of it.[^wells-collective] |
| Who outside the team sees the result, and when? | Stakeholders, at least once a Sprint, at the Sprint Review.[^scrum-guide] | **Our reading:** the customer, whose tests judge each iteration. XP names no event for a wider audience. |
| When does the team change how it works? | At the Retrospective that ends every Sprint.[^scrum-guide] | The team may change the rules at any time, if it agrees on the change and assesses its effects.[^abrahamsson-2002] |

Fowler draws the same line. XP joins technical and management practices, he writes, and Scrum intentionally includes only management ones.[^fowler-2013]

## Where they overlap

- **Planning a cycle.** In XP the customer chooses stories up to the amount finished last time.[^wells-iteration] In Scrum the Developers select the items through discussion with the Product Owner.[^scrum-guide] **Our reading:** hold one meeting, Sprint Planning. Bring XP's number to it, and leave the last word on the amount with the Developers.
- **The person who decides what is wanted.** Scrum has one Product Owner,[^scrum-guide] and XP has an on-site customer, and its customers write the functional tests.[^abrahamsson-2002] **Our reading:** make them one person. XP asks more of that person's day, so agree on the hours before you start.
- **The length of the cycle.** A Sprint lasts one month or less,[^scrum-guide] and an XP iteration one to three weeks.[^wells-iteration] **Our reading:** any length from one to three weeks satisfies both. Call it a Sprint and drop the second name.

## Where they pull apart

- **All at once, or one at a time.** The Scrum Guide says that using only parts of Scrum is possible but the result is not Scrum.[^scrum-guide] A 2002 review quotes Kent Beck advising against taking on all of XP at once.[^abrahamsson-2002] **Our reading:** follow each on its own ground. Start every Scrum event in the first Sprint, and add XP's practices one by one.
- **The practices take time out of the Sprint.** In four industrial teams, managers estimated that test-driven development added 15 to 35% to initial development time.[^nagappan-2008] In a one-day experiment, pairs spent 84% more effort to do the tasks correctly.[^arisholm-2007] **Our reading:** the first Sprints will finish fewer items, and the Product Owner should hear that beforehand.
- **Someone else sets the load.** One study reports Product Owners or managers deciding how much a team delivers in a Sprint.[^masood-2020] **Our reading:** under such a load, tests and pairing are dropped first, because their absence does not show at the Sprint Review.
- **A Definition of Done the team cannot meet.** In a survey of 137 practitioners, every second project struggled with a [Definition of Done](../processes/definition-of-done.md) that was infeasible, incorrect, unavailable or creeping.[^kopczynska-2022] **Our reading:** write an XP practice into it once the team does it for every item, and not as a wish.

**Our reading:** the studies cited here looked at one practice or at Scrum alone. None of them measures the two together, so the case for the pair rests on how they are built.

## How to start

1. Run one Sprint with every Scrum event and a short Definition of Done that the team can meet today.
2. At the Retrospective, name the worst technical problem of the Sprint.
3. Take the one XP practice that answers it: [Continuous Integration](../processes/continuous-integration.md) for late merges, [Test-Driven Development](../processes/test-driven-development.md) for old behavior that breaks, [Pair Programming](../processes/pair-programming.md) for code only one person knows.
4. Choose fewer items in the next Sprint to make room for it.
5. When every item goes through the practice, add it to the Definition of Done. Then pick the next problem.

Starting from the worst problem is Beck's advice for taking up XP, as a 2002 review quotes it.[^abrahamsson-2002] Tying it to the Retrospective and the Definition of Done is our reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^jeffries-xp]: Ron Jeffries (2011). [What is Extreme Programming?](https://ronjeffries.com/xprog/what-is-extreme-programming/). Primary source, accessed 2026-12-27.

[^wells-integrate]: Don Wells (1999). [Integrate Often (extremeprogramming.org)](http://www.extremeprogramming.org/rules/integrateoften.html). Primary source, accessed 2026-12-27.

[^wells-unit]: Don Wells (1999). [Unit Tests (extremeprogramming.org)](http://www.extremeprogramming.org/rules/unittests.html). Primary source, accessed 2026-12-27.

[^wells-pair]: Don Wells (1999). [Pair Programming](http://www.extremeprogramming.org/rules/pair.html). Primary source, accessed 2026-12-27.

[^wells-collective]: Don Wells (1999). [Collective Ownership (extremeprogramming.org)](http://www.extremeprogramming.org/rules/collective.html). Primary source, accessed 2026-12-27.

[^abrahamsson-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^scrum-guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^wells-iteration]: Don Wells (1999). [Iteration Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/iterationplanning.html). Primary source, accessed 2026-12-26.

[^fowler-2013]: Martin Fowler (2013). [Extreme Programming](https://martinfowler.com/bliki/ExtremeProgramming.html). Commentary, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^nagappan-2008]: Nachiappan Nagappan, E. Michael Maximilien, Thirumalesh Bhat, Laurie Williams (2008). [Realizing quality improvement through test driven development: results and experiences of four industrial teams](https://www.microsoft.com/en-us/research/wp-content/uploads/2009/10/Realizing-Quality-Improvement-Through-Test-Driven-Development-Results-and-Experiences-of-Four-Industrial-Teams-nagappan_tdd.pdf). Field study or report, accessed 2026-12-27.

[^arisholm-2007]: Erik Arisholm, Hans Enger Gallis, Tore Dybå, Dag I. K. Sjøberg (2007). [Evaluating Pair Programming with Respect to System Complexity and Programmer Expertise (abstract, OpenAlex record)](https://api.openalex.org/works/doi:10.1109/tse.2007.17). Field study or report, accessed 2026-12-27.

[^kopczynska-2022]: Sylwia Kopczyńska, Miroslaw Ochodek, Jakub Piechowiak, Jerzy Nawrocki (2022). [On the Benefits And Problems Related to Using Definition of Done -- A Survey Study](https://arxiv.org/abs/2208.04003). Field study or report, accessed 2026-12-26.
