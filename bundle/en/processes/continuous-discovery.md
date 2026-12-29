---
type: Process
title: Continuous Discovery (Opportunity Solution Tree)
description: The team building a product talks with customers every week and keeps a tree that links one outcome to customer needs, candidate solutions and tests.
x-pb-id: continuous-discovery
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-aliases: [Opportunity solution tree]
x-pb-origin:
  by: [Teresa Torres]
  year: 2016
  source: ost
x-pb-relations:
  - to: product-discovery
    type: implements
    note: It is one named way of deciding what to build before and while building it.
  - to: dual-track-agile
    type: confused-with
    note: "Our reading: the two are easy to mix up, since both describe discovery work that goes on while software is being delivered."
  - to: user-story-mapping
    type: used-with
    note: Torres suggests story mapping to align a team on specific solutions.
x-pb-solves:
  - problem: discovery-stops-at-delivery
    how: It defines discovery as weekly contact with customers by the team that builds the product, and treats it as never finished.
    evidence: origin
    source: mindsets
  - problem: building-unwanted-things
    how: Solutions are compared by testing their riskiest assumptions, which reduces the risk of what goes into the delivery backlog.
    evidence: origin
    source: ost
  - problem: goals-disconnected-from-features
    how: The tree starts from a desired outcome and hangs customer needs, solutions and tests below it.
    evidence: origin
    source: ost
  - problem: user-needs-unknown
    how: Opportunities come from customers' stories about what they actually did, collected in interviews.
    evidence: origin
    source: ost
x-pb-does-not-solve:
  - problem: strategy-blind
    how: A tree starts from an outcome already chosen and does not say which markets, parts or technologies matter.
    evidence: reading
  - problem: scope-priority-fights
    how: It gives no rule for trading scope against cost and date.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Customer needs are mapped from interviews before the team commits to a solution.
    evidence: origin
    source: ost
  - when: { customer-access: milestones-only }
    effect: strains
    why: The definition asks for contact with customers every week.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A tree is for choosing solutions, and a fixed contract has already chosen them.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: A goal shared by several teams has to be split into one outcome for each team.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: In 2024 Torres warned against using generative AI to replace customer interviews or to do a team's thinking for it.
  source: genai
x-pb-sources:
  - key: ost
    title: "Opportunity Solution Trees: Visualize Your Discovery to Stay Aligned and Drive Outcomes"
    author: [Teresa Torres]
    year: 2023
    url: https://www.producttalk.org/opportunity-solution-trees/
    kind: primary
    accessed: 2026-12-27
  - key: mindsets
    title: The Best Continuous Discovery Teams Cultivate These Mindsets (talk script)
    author: [Teresa Torres]
    year: 2018
    url: https://www.producttalk.org/continuous-discovery-mindsets/
    kind: primary
    accessed: 2026-12-27
  - key: genai
    title: Don't Use Generative AI to Replace Discovery with Real Humans
    author: [Teresa Torres]
    year: 2024
    url: https://www.producttalk.org/generative-ai-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: vistaly
    title: Vistaly's AI is built by the creator of the opportunity solution tree (partnership page)
    author: [Product Talk, Vistaly]
    year: n.d.
    url: https://www.producttalk.org/vistaly/
    kind: primary
    accessed: 2026-12-27
  - key: cortesi
    title: "The importance of discovering solutions beyond opportunities: our learnings with the Opportunity Solution tree"
    author: [Francesca Cortesi]
    year: n.d.
    url: https://www.francescacortesi.com/blog/the-importance-of-discovering-solutions-beyond-opportunities-our-learnings-with-the-opportunity-solution-tree
    kind: field
    accessed: 2026-12-27
x-pb-kit: continuous-discovery
x-pb-reviewed: 2026-12-27
---
Teresa Torres defines continuous discovery as "weekly touch points with customers, by the team building the product, where they conduct small research activities, in pursuit of a desired product outcome."[^mindsets] One of its tools is the opportunity solution tree, a drawing of the paths a team might take to reach that outcome.[^ost]

## At a glance

![One outcome fans out into five opportunities, one is chosen and fans into three solutions, tests drop two, a dashed arc returns to choose another opportunity, and a row of interviews runs along the whole time axis](continuous-discovery.svg)

Time runs from left to right, and height shows the range of options open. One outcome opens into many opportunities, which are customer needs, pain points and desires. The team picks one as its target, explores three solutions for it, and tests the riskiest assumptions of each. Some ideas are thrown away, and one may be refined for delivery. If the team decides it cannot deliver on the opportunity, it picks another.[^ost] Customer interviews go on week over week underneath all of it.[^ost] The picture shows one first pass; the tree is revised as the team learns.[^ost]

## Words used here

| Word | What it means here |
|---|---|
| Outcome | The result the team pursues, at the root of the tree. A product outcome typically measures a customer behavior in the product or a sentiment about it.[^ost] **Our reading:** shipping a feature does not count as one. |
| Opportunity | A customer need, pain point or desire.[^ost] **Our reading:** a reader from sales may take it to mean a possible deal, which it does not here. |
| Product trio | The people the tree is meant for,[^ost] usually one lead each from product, engineering and design.[^mindsets] |
| Assumption test | A test of something a solution assumes, starting with the riskiest assumptions. It sits on the lowest level of the tree.[^ost] |

## Where it comes from

In a 2018 talk, Torres described product teams that had been handed fixed roadmaps and judged on shipping features, and were now being asked to deliver outcomes. She presented a collaborative, a continuous and an experimental mindset as what such teams need.[^mindsets]

Her 2023 article dates the opportunity solution tree to 2016.[^ost] A Product Talk page names Torres as the creator of the tree.[^vistaly] The tree has four levels: the outcome at the root, then opportunities, then solutions, then assumption tests. It is meant for a product trio,[^ost] which in the 2018 talk usually means a product manager, a tech lead and a design lead.[^mindsets]

The two texts describe the outcome differently. The 2018 talk's definition speaks of a product outcome, but its walk through the tree calls the outcome at the top a quantitative business outcome, such as a key result.[^mindsets] The 2023 article calls the root a business need, and says that as a general rule she likes to see a product outcome there. A product outcome typically measures a customer behavior in the product or a sentiment about it, which is directly within a team's control.[^ost]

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

## How it goes wrong

- **Opportunities made up at the desk.** Torres says she sees far too many teams do this, and that it misses the point of the tree.[^ost]
- **A very large tree that pulls the team sideways.** Cortesi writes that their trees grew gigantic, and that staying with one opportunity after a first solution worked was "a bit painful".[^cortesi]
- **Short goals may cut discovery of solutions short.** She observes that quarterly goals might harm teams whose opportunities require changes in behavior, which take longer, by pushing them toward quick wins. Her working hypothesis is to set a six-month goal instead.[^cortesi]
- **Our reading:** the tree is drawn once in a workshop and not opened again. Torres suggests revisiting the opportunity space every three to four interviews.[^ost]

## How to adopt it

1. Agree one outcome with your leaders, preferably a product outcome.[^mindsets][^ost]
2. Interview three or four customers about specific past events, such as "Tell me about the last time you" did the task.[^ost]
3. Draw a rough opportunity space from those stories and pick one small target opportunity.[^ost]
4. Come up with solutions for the target only, and keep three.[^ost]
5. List what each one assumes and test the riskiest assumptions first.[^ost]
6. Keep interviewing every week, and revise the opportunity space every three to four interviews.[^ost]

## How it relates

**Our reading:** it is one way of doing [product discovery](product-discovery.md). [Dual-track agile](dual-track-agile.md) is easy to confuse with it, since both describe discovery that continues beside delivery. Torres's definition sets weekly contact with customers,[^mindsets] and her tree gives the work a shape.[^ost]

In her 2018 talk Torres proposes the tree for agreeing on a path to the outcome and [User Story Mapping](user-story-mapping.md) for agreeing on specific solutions.[^mindsets]

## What changes with AI

- In 2024 Torres advised against replacing interviews with synthetic customers, because a team learns nothing about real people from them. She also advised against tools that generate a tree at the click of a button, including for a first draft. She added that the field moves quickly and her advice might not stand the test of time.[^genai]
- The same article supports using AI to help analyze large data sets, with its work checked, and as one more voice after team members have formed their own views.[^genai]
- A Product Talk partnership page, undated and read in December 2026, says Torres designs AI services for Vistaly, a commercial tool, that draft interview snapshots and the tree from real interviews, for the team to review and correct.[^vistaly] This differs from her 2024 advice on first drafts. She has an interest in the product, since the page says Product Talk builds its AI.[^vistaly]
- **Our reading:** if a tool drafts the tree, have each person read the interviews and write their own opportunities before opening the draft.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^ost]: Teresa Torres (2023). [Opportunity Solution Trees: Visualize Your Discovery to Stay Aligned and Drive Outcomes](https://www.producttalk.org/opportunity-solution-trees/). Primary source, accessed 2026-12-27.

[^mindsets]: Teresa Torres (2018). [The Best Continuous Discovery Teams Cultivate These Mindsets (talk script)](https://www.producttalk.org/continuous-discovery-mindsets/). Primary source, accessed 2026-12-27.

[^genai]: Teresa Torres (2024). [Don't Use Generative AI to Replace Discovery with Real Humans](https://www.producttalk.org/generative-ai-discovery/). Primary source, accessed 2026-12-27.

[^vistaly]: Product Talk, Vistaly (n.d.). [Vistaly's AI is built by the creator of the opportunity solution tree (partnership page)](https://www.producttalk.org/vistaly/). Primary source, accessed 2026-12-27.

[^cortesi]: Francesca Cortesi (n.d.). [The importance of discovering solutions beyond opportunities: our learnings with the Opportunity Solution tree](https://www.francescacortesi.com/blog/the-importance-of-discovering-solutions-beyond-opportunities-our-learnings-with-the-opportunity-solution-tree). Field study or report, accessed 2026-12-27.
