# #NoEstimates

`noestimates` · practice · How a team runs · also called NoEstimates

A line of work that looks for ways to make software decisions without estimates of time, effort or cost.

* This page as Markdown: https://process-bible.koeda.me/processes/noestimates.md
* Origin: Woody Zuill, Neil Killick, Vasco Duarte, 2012
* Starter kit: [Start with](../kits/noestimates.md)
* With AI (re-evaluated): One project report says that after coding agents cut the cost of producing software, a team replaced estimation and sprint planning with pull-based flow. It kept agent-made t-shirt sizes for budget talks.[^jansen-2026]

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

## How to adopt it

1. **Our reading:** write down which decisions your estimates feed today.
2. Cut items into small slices. Jeffries likes slicing large stories into small ones that take ideally less than a day. A trick they learned from Neil Killick is to slice until a story needs only one acceptance test.[^jeffries-2019]
3. **Our reading:** count finished items each week for several weeks, keeping the definition of finished fixed.
4. Project that rate to the date that matters and decide with stakeholders what to drop.[^duarte-2015]
5. **Our reading:** keep estimating where a decision depends on a figure that counting cannot give.

## How it goes wrong

- **Our reading:** estimates are banned overnight, although Duarte says a team may still take them as a "stepping-stone" and sometimes must accept them while working to remove the need.[^duarte-2015]
- **Our reading:** items are called small without checking, and one large item upsets the count.
- **Our reading:** the hashtag is used to refuse questions about dates, which leaves stakeholders to invent their own.

## Problems it addresses

* `estimates-unreliable`: Delivered items are counted and the rate of delivery is projected forward. (the proposer's own material)[^duarte-2015]
* `scope-priority-fights`: The team fixes a budget and keeps deciding which items to deliver and which to remove. (the proposer's own material)[^duarte-2015]

## Problems it is named as not solving

* `work-starts-unready`: **Our reading:** Dropping estimates removes one conversation that exposed open questions, unless another takes its place.
* `dates-slip`: **Our reading:** A forecast from past delivery is only as good as the likeness of the coming work to the past work.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** A budget and repeated scope choices do not need the full list in advance.
* Fits `work-type=maintenance-operations`: **Our reading:** A steady stream of similar small requests can be counted.
* Strains `work-type=fixed-scope-contract`: **Our reading:** A price for a fixed scope has to be set before the work, which needs an estimate.
* Strains `work-type=new-product`: **Our reading:** There is no delivery history to project from at the start.

## Relations

* this used-with [Release Planning](release-planning.md): A release can be steered by a budget, a delivery rate and repeated scope decisions.
* this used-with [Kanban Method](kanban-method.md): Counting finished items over time needs work that flows and is visibly finished.
* [Planning Poker](planning-poker.md) alternative-to this: #NoEstimates looks for ways to decide without estimating each item.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^zuill-2013]: Woody Zuill (2013). [The NoEstimates Hashtag](https://zuill.us/WoodyZuill/category/estimating/). Primary source, accessed 2026-12-26.

[^duarte-2015]: Ben Linders, Vasco Duarte (2015). [Q&A with Vasco Duarte on the #NoEstimates Book](https://www.infoq.com/articles/book-review-noestimates/). Primary source, accessed 2026-12-26.

[^jeffries-2019]: Ron Jeffries (2019). [Story Points Revisited](https://ronjeffries.com/articles/019-01ff/story-points/Index.html). Commentary, accessed 2026-12-26.

[^mcconnell-2015]: Steve McConnell (2015). [17 Theses on Software Estimation (Expanded)](https://www.construx.com/blog/17-theses-on-software-estimation-expanded/). Commentary, accessed 2026-12-26.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
