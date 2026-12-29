---
type: Combination
title: Scrum with dual-track agile
description: Scrum sets when work is selected and inspected, and dual-track agile tests ideas continuously before and while the team builds.
x-pb-id: scrum-with-dual-track-agile
x-pb-items: [scrum, dual-track-agile]
x-pb-verdict: works-together
x-pb-sources:
  - key: scrum-guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: masood-2020
    title: "Real World Scrum: A Grounded Theory of Variations in Practice"
    author: [Zainab Masood, Rashina Hoda, Kelly Blincoe]
    year: 2020
    url: https://arxiv.org/abs/2103.15268
    kind: field
    accessed: 2026-12-26
  - key: patton-2017
    title: Dual Track Development is not Duel Track
    author: Jeff Patton
    year: 2017
    url: https://jpattonassociates.com/dual-track-development/
    kind: primary
    accessed: 2026-12-27
  - key: cagan-2012
    title: Dual-Track Agile
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/dual-track-agile/
    kind: primary
    accessed: 2026-12-27
  - key: timebox-2012
    title: Time-Boxing Product Discovery
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/time-boxing-product-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: continuous-2012
    title: Continuous Discovery
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/continuous-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: salah-2014
    title: "A Systematic Literature Review on Agile Development Processes and User Centred Design Integration (EASE 2014, author copy)"
    author: [Dina Salah, Richard Paige, Paul Cairns]
    year: 2014
    url: https://www-users.york.ac.uk/paul.cairns/pubs/Salah_EASE2014.pdf
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-26
---
[Scrum](../processes/scrum.md) has one team turn a list of wanted changes into usable increments, one Sprint of one month or less at a time.[^scrum-guide] [Dual-track agile](../processes/dual-track-agile.md) runs discovery, which aims at fast learning and validation, beside development, which aims at predictability and quality.[^patton-2017] **Our reading:** they work together, because discovery supplies what Scrum leaves open, whether an item is worth building, and no Scrum rule forbids testing ideas during a Sprint. The cost is a second rhythm in one team, and findings that wait for a planning date.

## At a glance

![Above, discovery loops of uneven length over four weeks, some ending in a dropped idea. Below, two two-week Sprints. An idea validated on day 8 starts on day 14 and one validated on day 19 starts on day 28](scrum-with-dual-track-agile.svg)

**Our reading:** the days are invented. Discovery loops above have no fixed length and end in a dropped or tested idea, because each test ends in a decision to build, kill or keep learning.[^patton-2017] Below, Scrum's arcs run from Sprint Planning to the Sprint Review. An idea validated on day 8 waits for the Sprint Planning on day 14, and one validated on day 19 waits for day 28. The figure shows the team keeping its Sprint scope. The guide allows the scope to be renegotiated with the Product Owner while the Sprint Goal is not endangered.[^scrum-guide]

## Who covers what

| Question | Scrum | Dual-track agile |
|---|---|---|
| What makes an idea worth building? | The Product Owner orders the Product Backlog.[^scrum-guide] **Our reading:** the guide gives no way to test an idea first. | Each discovery test ends in a decision to build, kill or keep learning.[^patton-2017] |
| What sets the rhythm? | A Sprint of one month or less.[^scrum-guide] | Discovery loops made as short as possible.[^patton-2017] |
| Who does it? | A Product Owner, a Scrum Master and Developers.[^scrum-guide] | A product manager, a designer and a senior engineer lead discovery, with others joining its tasks.[^patton-2017] |
| Who sees the result? | Stakeholders, at the Sprint Review.[^scrum-guide] | **Our reading:** users and others who try what a discovery test puts in front of them. |
| When does the team change how it works? | At the Retrospective that ends every Sprint.[^scrum-guide] | **Our reading:** the pattern names no event for this. |

## Where they overlap

- **Making items ready.** Scrum refines the Product Backlog as an ongoing activity,[^scrum-guide] and Cagan describes discovery as producing validated backlog items.[^cagan-2012] **Our reading:** keep one backlog. Discovery decides whether an item belongs in it, and refinement splits and sizes what does.
- **Deciding what comes next.** Scrum gives the order of the backlog to the Product Owner,[^scrum-guide] while a product manager leads discovery.[^patton-2017] **Our reading:** make them the same person. Two people would produce two orders.
- **Our reading:** for showing the work, keep both the discovery test and the Sprint Review. The test asks whether an idea is worth building, and the Review looks at what was built.

## Where they pull apart

- **Findings arrive mid-Sprint.** Discovery happens continuously,[^patton-2017] and Scrum selects work when each Sprint is planned.[^scrum-guide] **Our reading:** accept the wait for most findings. Renegotiate scope only when a finding shows that part of the Sprint should not be built, and protect the Sprint Goal.
- **A second team by accident.** In a 2012 article, Cagan speaks of a discovery team of product owner, lead designer and lead engineer, and a delivery team that builds the backlog.[^timebox-2012] Patton's 2017 article says two tracks, not two teams.[^patton-2017] Scrum counts one team.[^scrum-guide] **Our reading:** follow Patton, and put discovery work on the same board and in the same Sprint Planning.
- **Our reading:** discovery spends the Sprint's time, because the Developers who test ideas are not building. Leave room for it when choosing items, and say so to the Product Owner.
- **Someone else sets the load.** One study reports Product Owners or managers deciding how much a team delivers in a Sprint.[^masood-2020] **Our reading:** under that load discovery is the first thing cut, because a missing test does not show at the Sprint Review.
- **Sprints may not be the best fit for discovery.** Cagan wrote in 2012 that many teams were finding Kanban fits continuous discovery and delivery better than Scrum.[^continuous-2012] **Our reading:** if findings keep waiting and urgent ones arrive weekly, compare with [the Kanban Method](../processes/kanban-method.md) before adding more process.

Outside this pair, a review of 71 papers on combining Agile development with user-centered design lists difficulty scheduling usability tests inside short iterations.[^salah-2014] **Our reading:** the studies cited here do not measure Scrum with dual tracks against Scrum alone.

## How to start

1. Keep one team and let a product manager, a designer and a senior engineer lead discovery.[^patton-2017]
2. This week, take one item from the backlog and write the problem you believe you are solving, for whom, and the measure of success.[^patton-2017]
3. Test the assumption that worries you most in a few hours to a few days, then build, kill or keep learning.[^patton-2017]
4. Show discovery work and its results where the whole team sees them.[^patton-2017]
5. Bring what you learned to Sprint Planning, and only there change the order of the next Sprint.
6. At each Retrospective, ask how long validated ideas waited and whether any item was built that nobody tested.

Steps 1 to 4 follow Patton's article. Steps 5 and 6 are our reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^scrum-guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^patton-2017]: Jeff Patton (2017). [Dual Track Development is not Duel Track](https://jpattonassociates.com/dual-track-development/). Primary source, accessed 2026-12-27.

[^cagan-2012]: Marty Cagan (2012). [Dual-Track Agile](https://www.svpg.com/dual-track-agile/). Primary source, accessed 2026-12-27.

[^timebox-2012]: Marty Cagan (2012). [Time-Boxing Product Discovery](https://www.svpg.com/time-boxing-product-discovery/). Primary source, accessed 2026-12-27.

[^continuous-2012]: Marty Cagan (2012). [Continuous Discovery](https://www.svpg.com/continuous-discovery/). Primary source, accessed 2026-12-27.

[^salah-2014]: Dina Salah, Richard Paige, Paul Cairns (2014). [A Systematic Literature Review on Agile Development Processes and User Centred Design Integration (EASE 2014, author copy)](https://www-users.york.ac.uk/paul.cairns/pubs/Salah_EASE2014.pdf). Field study or report, accessed 2026-12-27.
