---
type: Process
title: "#NoEstimates"
description: A line of work that looks for ways to make software decisions without estimates of time, effort or cost.
x-pb-id: noestimates
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [NoEstimates]
x-pb-origin:
  by: [Woody Zuill, Neil Killick, Vasco Duarte]
  year: 2012
  source: duarte-2015
x-pb-relations:
  - to: release-planning
    type: used-with
    note: A release can be steered by a budget, a delivery rate and repeated scope decisions.
  - to: kanban-method
    type: used-with
    note: Counting finished items over time needs work that flows and is visibly finished.
x-pb-solves:
  - problem: estimates-unreliable
    how: Delivered items are counted and the rate of delivery is projected forward.
    evidence: origin
    source: duarte-2015
  - problem: scope-priority-fights
    how: The team fixes a budget and keeps deciding which items to deliver and which to remove.
    evidence: origin
    source: duarte-2015
x-pb-does-not-solve:
  - problem: work-starts-unready
    how: Dropping estimates removes one conversation that exposed open questions, unless another takes its place.
    evidence: reading
  - problem: dates-slip
    how: A forecast from past delivery is only as good as the likeness of the coming work to the past work.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A budget and repeated scope choices do not need the full list in advance.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: fits
    why: A steady stream of similar small requests can be counted.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A price for a fixed scope has to be set before the work, which needs an estimate.
    evidence: reading
  - when: { work-type: new-product }
    effect: strains
    why: There is no delivery history to project from at the start.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: One project report says that after coding agents cut the cost of producing software, a team replaced estimation and sprint planning with pull-based flow. It kept agent-made t-shirt sizes for budget talks.
  source: jansen-2026
x-pb-sources:
  - key: zuill-2013
    title: The NoEstimates Hashtag
    author: [Woody Zuill]
    year: 2013
    url: https://zuill.us/WoodyZuill/category/estimating/
    kind: primary
    accessed: 2026-12-26
  - key: duarte-2015
    title: "Q&A with Vasco Duarte on the #NoEstimates Book"
    author: [Ben Linders, Vasco Duarte]
    year: 2015
    url: https://www.infoq.com/articles/book-review-noestimates/
    kind: primary
    accessed: 2026-12-26
  - key: jeffries-2019
    title: Story Points Revisited
    author: [Ron Jeffries]
    year: 2019
    url: https://ronjeffries.com/articles/019-01ff/story-points/Index.html
    kind: commentary
    accessed: 2026-12-26
  - key: mcconnell-2015
    title: 17 Theses on Software Estimation (Expanded)
    author: [Steve McConnell]
    year: 2015
    url: https://www.construx.com/blog/17-theses-on-software-estimation-expanded/
    kind: commentary
    accessed: 2026-12-26
  - key: jansen-2026
    title: "Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market"
    author: [Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden]
    year: 2026
    url: https://arxiv.org/abs/2612.15607
    kind: field
    accessed: 2026-12-26
x-pb-kit: noestimates
x-pb-reviewed: 2026-12-26
---
#NoEstimates is a name for exploring ways to make software decisions without estimates of time, effort or cost. Woody Zuill defined it that way in 2013.[^zuill-2013] The name began as a Twitter hashtag.[^zuill-2013] No standard or official guide was found for this page.

## At a glance

![Items finish one after another, the count of finished items is drawn as a line, and the line is extended to a date to see how many items are likely to fit](noestimates.svg)

Time runs from left to right, and each step up is one finished item. The height of the line is the number of items done. Projecting the rate forward shows how much of the list is likely to fit by a date, and the rest is what the team has to decide about.[^duarte-2015]

## What people mean by it

Zuill gave his definition as his own and wrote that others probably had their own idea.[^zuill-2013] The accounts differ in how far they go.

| What "we do #NoEstimates" can mean | How to tell | What to expect |
|---|---|---|
| Looking for alternatives to estimates when making decisions | The team can name a decision it now makes another way | Zuill's topic of exploration, with no fixed set of practices in his definition[^zuill-2013] |
| Working toward no estimates at all | Estimates that remain are treated as temporary | Duarte calls eliminating estimates the goal, and accepts some on the way[^duarte-2015] |
| Dropping sizes of items and forecasting from counts | Items go unsized, and a date comes from the past rate of delivery | Duarte describes such forecasting.[^duarte-2015] McConnell calls it a form of estimation.[^mcconnell-2015] |

**Our reading:** ask what the team says when someone asks which items will be ready by a given date, and what that answer is built from.

## Words used here

| Word | What it means here |
|---|---|
| Estimates | What #NoEstimates looks for alternatives to: estimates of time, effort or cost, often used to help make decisions.[^zuill-2013] |
| Story points | **Our reading:** a unit some teams use to size a story relative to others, in place of hours or days. |
| Slices | Small pieces cut from a large story, ideally less than a day of work each in Jeffries's preference.[^jeffries-2019] |
| Forecast | A projection of the past rate of delivery into the future to see how many items are likely to fit.[^duarte-2015] McConnell argues that this is a form of estimation.[^mcconnell-2015] |
| T-shirt sizes | **Our reading:** rough size labels such as small, medium and large, without numbers. |

## Where it comes from

Zuill wrote that they might have been the first to use the hashtag for software development, then added that Aslak Hellesøy had used it on 10 February 2010.[^zuill-2013] Vasco Duarte recalled in 2015 that around 2011 to 2012, while they prepared a talk called "Story Points considered harmful", Neil Killick and Zuill started to post about similar topics.[^duarte-2015] Duarte credits Zuill with the earliest recorded #NoEstimates tweet, and says the conversation took off after it.[^duarte-2015]

The evidence of use read for this page comes mostly from advocates' own accounts. There is no independent comparison of teams with and without estimates among those sources.

## What it solves

- **Numbers that do not hold.** Duarte argues that the evidence does not support the assumption that estimates can be made reliable across the industry, and that they promote dysfunctions.[^duarte-2015]
- **The belief that planning needs sizes.** Many teams Duarte works with take stories into a Sprint based on its goal without sizing them.[^duarte-2015]
- **A plan that fixes scope.** Duarte says many of their clients set goals and a budget and keep managing scope, instead of committing to a set of features or stories.[^duarte-2015]

## What it does not solve

- **Business decisions that need a figure.** Steve McConnell lists uses of estimates such as budgeting, deciding which projects get funded and committing to release dates, and asks how a business would operate without estimates for them.[^mcconnell-2015]
- **Forecasting is still estimating.** McConnell argues that projecting from story counts or velocity is a form of estimation, one that their 2006 book already described.[^mcconnell-2015]
- **Our reading:** it does not make items small. Slicing is a skill the team needs first, and counting uneven items gives a noisy forecast.

## When it fits, when it strains

- **Our reading:** it fits when requirements keep changing, because a full up-front estimate would be redone anyway.
- **Our reading:** it fits steady streams of small requests, where counting finished items says enough.
- **Our reading:** it strains for fixed-scope contracts, where a price has to be named before the work.
- **Our reading:** it strains at the start of a new product, where there is no history to project.

## Strengths and weaknesses

- Duarte tracks progress by comparing the items delivered with the items in the backlog.[^duarte-2015]
- **Our reading:** the count comes from finished work, which is harder to argue with than a size guessed beforehand.
- **Our reading:** a counted forecast assumes that coming items resemble past ones, so it will miss when the kind of work changes.
- **Weakness:** McConnell writes that until someone shows the vast majority of projects need no estimates, deciding not to estimate and not to develop estimation skill is premature.[^mcconnell-2015]

## How it goes wrong

- **Our reading:** estimates are banned overnight, although Duarte says a team may still take them as a "stepping-stone" and sometimes must accept them while working to remove the need.[^duarte-2015]
- **Our reading:** items are called small without checking, and one large item upsets the count.
- **Our reading:** the hashtag is used to refuse questions about dates, which leaves stakeholders to invent their own.

## How to adopt it

1. **Our reading:** write down which decisions your estimates feed today.
2. Cut items into small slices. Jeffries likes slicing large stories into small ones that take ideally less than a day. A trick they learned from Neil Killick is to slice until a story needs only one acceptance test.[^jeffries-2019]
3. **Our reading:** count finished items each week for several weeks, keeping the definition of finished fixed.
4. Project that rate to the date that matters and decide with stakeholders what to drop.[^duarte-2015]
5. **Our reading:** keep estimating where a decision depends on a figure that counting cannot give.

## How it relates

**Our reading:** it reacts to estimating each item, which is what [Planning Poker](planning-poker.md) does. It can also steer [Release Planning](release-planning.md) and sits well with the [Kanban Method](kanban-method.md), where finished work is visible.

Ron Jeffries, who says they may have invented story points and is sorry if they did, writes that story points are frequently misused, that we can avoid many pitfalls by not using story estimates at all, and that a team that has to estimate should go ahead.[^jeffries-2019]

## What changes with AI

- One team reports on building an insurance placement platform at Marsh. Domain experts and product staff built disposable prototypes that agents turned into backlog items, and the team replaced estimation and sprint planning with continuous pull-based flow. Agents still attached t-shirt sizes to items for upper-management budget talks. It is a single, uncontrolled case reported by its participants.[^jansen-2026]
- **Our reading:** if agents build an item faster than a team can size it, sizing costs more than it saves. The team may then do better to forecast review time.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^zuill-2013]: Woody Zuill (2013). [The NoEstimates Hashtag](https://zuill.us/WoodyZuill/category/estimating/). Primary source, accessed 2026-12-26.

[^duarte-2015]: Ben Linders, Vasco Duarte (2015). [Q&A with Vasco Duarte on the #NoEstimates Book](https://www.infoq.com/articles/book-review-noestimates/). Primary source, accessed 2026-12-26.

[^jeffries-2019]: Ron Jeffries (2019). [Story Points Revisited](https://ronjeffries.com/articles/019-01ff/story-points/Index.html). Commentary, accessed 2026-12-26.

[^mcconnell-2015]: Steve McConnell (2015). [17 Theses on Software Estimation (Expanded)](https://www.construx.com/blog/17-theses-on-software-estimation-expanded/). Commentary, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.
