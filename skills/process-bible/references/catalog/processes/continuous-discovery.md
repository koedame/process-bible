# Continuous Discovery (Opportunity Solution Tree)

`continuous-discovery` · framework · Deciding what to build · also called Opportunity solution tree

The team building a product talks with customers every week and keeps a tree that links one outcome to customer needs, candidate solutions and tests.

* This page as Markdown: https://process-bible.koeda.me/processes/continuous-discovery.md
* Origin: Teresa Torres, 2016
* Starter kit: [Continuous Discovery starter kit](../kits/continuous-discovery.md)
* With AI (re-evaluated): In 2024 Torres warned against using generative AI to replace customer interviews or to do a team's thinking for it.[^genai]

## Words used here

| Word | What it means here |
|---|---|
| Outcome | The result the team pursues, at the root of the tree. A product outcome typically measures a customer behavior in the product or a sentiment about it.[^ost] **Our reading:** shipping a feature does not count as one. |
| Opportunity | A customer need, pain point or desire.[^ost] **Our reading:** a reader from sales may take it to mean a possible deal, which it does not here. |
| Product trio | The people the tree is meant for,[^ost] usually one lead each from product, engineering and design.[^mindsets] |
| Assumption test | A test of something a solution assumes, starting with the riskiest assumptions. It sits on the lowest level of the tree.[^ost] |

## What it solves

- **Research that ends when building starts.** In Torres's account, discovery and delivery are never done. She recommends engaging customers every week, so that as many decisions as possible draw on their input.[^mindsets]
- **A yes-or-no vote on one idea.** Comparing several solutions for the same opportunity turns "Is this idea good or not?" into "Which of these ideas looks most promising?", which she says guards against confirmation bias.[^mindsets]
- **Reacting to the last thing heard.** Mapping the opportunity space lets a team compare needs against each other before it chooses one.[^ost]
- **Solutions that pose as needs.** Her check is to ask whether there is more than one way to address the statement. If there is only one, it is a solution.[^ost]
- **Explaining choices to stakeholders.** The tree can be shared whole with those close to the work, and those who want only highlights can see the top-level opportunities and some detail on the target.[^ost]

## What it does not solve

- **Good inputs.** Torres says trees are nearly impossible to create without them. She asks for a theory of the target customer and value proposition, a clear outcome, and three to four story-based interviews first.[^ost]
- **One tree for the whole company.** She does not recommend it, and says she has seen many companies try it without it ever turning out well.[^ost]
- **Knowing when to build.** The article gives no fixed threshold. It depends on the risk of the solution, the risk the organization can bear and the time available.[^ost]
- **Our reading:** it does not deliver the software. A team still needs its own way of building, releasing and measuring what leaves the tree.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The customer need is unclear | fits | The tree maps needs from interviews before the team chooses a solution.[^ost] |
| Customers reachable only at milestones | strains | **Our reading:** the weekly contact in the definition cannot happen. |
| Scope fixed by contract | strains | **Our reading:** the solutions on the tree are already chosen. |
| Several teams on one goal | strains | **Our reading:** the goal has to be split first, since Torres recommends one outcome per team.[^ost] |

## Strengths and weaknesses

- **Our reading:** the drawing shows why each solution is being considered, tracing from a test up to the outcome.
- **Strength:** at Hemnet, Francesca Cortesi reports that the tree made clear how each team's work connected to a customer opportunity and a business metric, and pushed teams to talk with their target groups much more proactively.[^cortesi]
- **Weakness:** in the same account, Cortesi believed the teams had not yet worked out which opportunity to pick and how long to stay on it.[^cortesi]
- **Our reading:** weekly interviews need a steady supply of willing customers. A product with few users has to plan for that before the first tree.

## How to adopt it

1. Agree one outcome with your leaders, preferably a product outcome.[^mindsets][^ost]
2. Interview three or four customers about specific past events, such as "Tell me about the last time you" did the task.[^ost]
3. Draw a rough opportunity space from those stories and pick one small target opportunity.[^ost]
4. Come up with solutions for the target only, and keep three.[^ost]
5. List what each one assumes and test the riskiest assumptions first.[^ost]
6. Keep interviewing every week, and revise the opportunity space every three to four interviews.[^ost]

## How it goes wrong

- **Opportunities made up at the desk.** Torres says she sees far too many teams do this, and that it misses the point of the tree.[^ost]
- **A very large tree that pulls the team sideways.** Cortesi writes that their trees grew gigantic, and that staying with one opportunity after a first solution worked was "a bit painful".[^cortesi]
- **Short goals may cut discovery of solutions short.** She observes that quarterly goals might harm teams whose opportunities require changes in behavior, which take longer, by pushing them toward quick wins. Her working hypothesis is to set a six-month goal instead.[^cortesi]
- **Our reading:** the tree is drawn once in a workshop and not opened again. Torres suggests revisiting the opportunity space every three to four interviews.[^ost]

## Problems it addresses

* `discovery-stops-at-delivery`: It defines discovery as weekly contact with customers by the team that builds the product, and treats it as never finished. (the proposer's own material)[^mindsets]
* `building-unwanted-things`: Solutions are compared by testing their riskiest assumptions, which reduces the risk of what goes into the delivery backlog. (the proposer's own material)[^ost]
* `goals-disconnected-from-features`: The tree starts from a desired outcome and hangs customer needs, solutions and tests below it. (the proposer's own material)[^ost]
* `user-needs-unknown`: Opportunities come from customers' stories about what they actually did, collected in interviews. (the proposer's own material)[^ost]

## Problems it is named as not solving

* `strategy-blind`: **Our reading:** A tree starts from an outcome already chosen and does not say which markets, parts or technologies matter.
* `scope-priority-fights`: **Our reading:** It gives no rule for trading scope against cost and date.

## The rows the chooser weighs

* Fits `requirements=unknown`: Customer needs are mapped from interviews before the team commits to a solution. (the proposer's own material)[^ost]
* Strains `customer-access=milestones-only`: **Our reading:** The definition asks for contact with customers every week.
* Strains `work-type=fixed-scope-contract`: **Our reading:** A tree is for choosing solutions, and a fixed contract has already chosen them.
* Strains `team-count=many`: **Our reading:** A goal shared by several teams has to be split into one outcome for each team.

## Relations

* this implements [Product Discovery](product-discovery.md): It is one named way of deciding what to build before and while building it.
* this confused-with [Dual-track agile](dual-track-agile.md): Our reading: the two are easy to mix up, since both describe discovery work that goes on while software is being delivered.
* this used-with [User Story Mapping](user-story-mapping.md): Torres suggests story mapping to align a team on specific solutions.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^ost]: Teresa Torres (2023). [Opportunity Solution Trees: Visualize Your Discovery to Stay Aligned and Drive Outcomes](https://www.producttalk.org/opportunity-solution-trees/). Primary source, accessed 2026-12-27.

[^mindsets]: Teresa Torres (2018). [The Best Continuous Discovery Teams Cultivate These Mindsets (talk script)](https://www.producttalk.org/continuous-discovery-mindsets/). Primary source, accessed 2026-12-27.

[^genai]: Teresa Torres (2024). [Don't Use Generative AI to Replace Discovery with Real Humans](https://www.producttalk.org/generative-ai-discovery/). Primary source, accessed 2026-12-27.

[^cortesi]: Francesca Cortesi (n.d.). [The importance of discovering solutions beyond opportunities: our learnings with the Opportunity Solution tree](https://www.francescacortesi.com/blog/the-importance-of-discovering-solutions-beyond-opportunities-our-learnings-with-the-opportunity-solution-tree). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
