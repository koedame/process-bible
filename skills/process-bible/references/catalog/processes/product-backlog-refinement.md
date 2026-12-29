# Product Backlog Refinement

`product-backlog-refinement` · practice · How a team runs · also called Backlog refinement, Backlog grooming

The ongoing work of splitting and detailing Product Backlog items until they are small and clear enough to take into a Sprint.

* This page as Markdown: https://process-bible.koeda.me/processes/product-backlog-refinement.md
* Origin: Scrum practitioners, 2005
* Starter kit: [Start Product Backlog refinement](../kits/product-backlog-refinement.md)
* With AI (re-evaluated): In a 2026 preprint, most interviewed teams preferred to use AI backlog suggestions during refinement.[^airaldi-2026]

## Words used here

| Word | What it means here |
|---|---|
| Product Backlog | What the product still needs, listed in order.[^guide] **Our reading:** it is wider than a list of bugs or tickets. |
| Done | Meeting the Definition of Done, the description of the quality required.[^guide] |
| Ready | Deemed fit for selection because the team can get the item Done within one Sprint.[^guide] |
| Size | A detail the Developers who will do the work are responsible for adding to an item.[^guide] The guide names no unit.[^guide] |

## What it solves

- **Items too big to take on.** Items that can be Done within one Sprint are deemed ready for selection, and they usually reach that state after refining.[^guide]
- **Items nobody has sized.** Refining adds details such as description, order and size, and the Developers who will do the work are responsible for the sizing.[^guide]
- **A list that no longer matches the product.** The glossary lists removing stories that look irrelevant, adding new ones and reassessing priority among its activities.[^aa-refine]

## What it does not solve

- **Our reading:** it does not tell the team whether an item is worth building. A precisely written item can still answer a need nobody has checked.
- **Our reading:** it works item by item, so a long, well-split list can hide which pieces a user needs together.
- **Our reading:** some questions only show up once someone starts the work.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | **Our reading:** detail is added as items get closer, so less of it is wasted. |
| Scope specified and agreed at the start | strains | **Our reading:** there is little left to reorder or rewrite. |
| Mostly support and operations | strains | **Our reading:** requests that must be handled on arrival cannot be prepared ahead. |

## Strengths and weaknesses

- **Strength:** observations of Scrum teams showed Sprint Planning tending to go faster for those that refined during the Sprint.[^verwijs-2022]
- A model tested on survey data from 1,978 Scrum teams treats refinement, together with release frequency, as part of a team's responsiveness. All of the teams used Scrum, so it is not a comparison with other ways of working.[^verwijs-2022]
- **Weakness:** the guide leaves open when to do it, who attends and how much time it gets.[^guide] **Our reading:** it is then easy to drop in a busy Sprint.

## How to adopt it

The Scrum Guide leaves open when refinement happens, who attends and how long it takes.[^guide] **Our reading:** the six steps below are one routine a team could try.

1. Set aside one or two short sessions in each Sprint, or agree another way, and keep an eye on the time they take.
2. Start at the top of the Product Backlog and stop when the next Sprint or two are covered.
3. Split each large item into pieces that can be Done within a Sprint.
4. Write down what is still unknown and who will find out.
5. Let the Developers size the items.
6. Remove items that nobody expects to build.

## How it goes wrong

- **Teams do less of it than they want.** Most observed teams refined, yet felt they should do more. Most teams also often raised refinement, or the lack of it, in retrospectives.[^verwijs-2022]
- **Some do not see the point.** Some teams saw Sprints as artificial boxes, where unfinished work could be carried into the next one, and struggled to see why to refine.[^verwijs-2022]
- **Our reading:** when only two people refine, watch for Developers meeting an item for the first time at Sprint Planning. One study reports that the whole team typically took part, and that sometimes only the Product Owner and the team lead did, to handle a scope change or because not everyone was needed. It reports no harm from this.[^masood-2020]
- **Our reading:** refining too far ahead is a waste. Hours spent detailing items months away are lost when priorities move.

## Problems it addresses

* `work-starts-unready`: Items usually become ready for selection after being broken down and further defined. (the proposer's own material)[^guide]
* `plan-cannot-change`: **Our reading:** Order, size and description keep being added to items, so later work can reflect what is known now.

## Problems it is named as not solving

* `flat-backlog-loses-big-picture`: **Our reading:** Splitting items makes the list longer and does not by itself show how the pieces fit into what a user does.
* `user-needs-unknown`: **Our reading:** It makes an item clearer to the team and does not check the item with users.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** Detail is added as items get closer, so little is spent on items that may be dropped.
* Strains `requirements=fixed-upfront`: **Our reading:** When scope is already specified and agreed, reordering and rewriting items has little room to act.
* Strains `work-type=maintenance-operations`: **Our reading:** Requests that must be handled on arrival cannot be prepared ahead.

## Relations

* this part-of [Scrum](scrum.md): The Scrum Guide describes it as an ongoing activity and does not list it among the events.
* this part-of [Sprint](sprint.md): The Product Backlog is refined as needed during the Sprint.
* [Definition of Ready](definition-of-ready.md) used-with this: The Scrum Guide says items usually become ready for selection through refinement.
* [Example Mapping](example-mapping.md) used-with this: Wynne notes that some teams hold this conversation during backlog refinement.
* [Sprint Planning](sprint-planning.md) used-with this: Items are broken down and made clearer before and during planning.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^aa-refine]: Agile Alliance (n.d.). [Agile Alliance Glossary: Backlog Refinement](https://agilealliance.org/glossary/backlog-refinement/). Commentary, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^airaldi-2026]: Andrea Lezcano Airaldi, Lourdes Romera, Walid Maalej (2026). [How Well Can AI Generate Backlogs from App Mockups?](https://arxiv.org/abs/2607.22902). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
