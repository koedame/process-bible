# User Stories

`user-stories` · practice · How a team runs · also called Stories

Requirements kept as short cards, filled in through conversation and confirmed by acceptance tests.

* This page as Markdown: https://process-bible.koeda.me/processes/user-stories.md
* Origin: Extreme Programming, 1998
* Starter kit: [Start with user stories](../kits/user-stories.md)
* With AI (re-evaluated): An early report uses agents built on language models to improve user stories.[^zhang-2024]

## Words used here

| Word | What it means here |
|---|---|
| Card | A token that stands for the requirement, with priority and cost noted on it.[^jeffries-2001] **Our reading:** it may be a ticket in a tool, and it is not the full requirement. |
| Conversation | The exchange over time in which the requirement passes from customer to programmers.[^jeffries-2001] |
| Confirmation | The acceptance tests that show the story has been done.[^jeffries-2001] |
| Customer | The one who writes the stories and defines their acceptance tests.[^wells-stories][^jeffries-2001] **Our reading:** it can be someone speaking for users, and need not be a buyer. |
| Ideal time | The time a story would take to implement with no distractions or other assignments.[^wells-stories] |

## What it solves

- **Documents that stand in for talk.** The card does not hold the whole requirement, which passes from customer to programmers through conversation.[^jeffries-2001]
- **Disagreement over what done means.** The customer defines acceptance tests at the start of the iteration, and the programmers show them passing at its end.[^jeffries-2001]
- **Estimates for release planning.** Wells says stories serve to estimate time for release planning. Each gets one, two or three weeks of ideal time; longer ones are split, and ones under a week are combined.[^wells-stories]

## What it does not solve

- **Our reading:** it does not show the shape of the whole product. A list of cards in priority order says little about the path a user takes.
- **Testing effort.** The glossary warns that working in small increments all but requires significant test automation, because retesting earlier features grows with the square of their number.[^glossary]
- **Our reading:** who may speak for the users is left open. A team with several stakeholders still has to decide whose conversation counts.

## When it fits, when it strains

- **Our reading:** it fits when requirements keep changing, because a story that has not started costs little to rewrite or drop.
- **Our reading:** it strains when the customer can be reached only at milestones, because the conversation the card promises cannot happen.
- **Our reading:** it strains where an auditor needs a written record of what was agreed, unless that record is made separately.

## Strengths and weaknesses

- **Strength:** the glossary lists among the expected benefits a clear split between what the customer decides (the what) and what the technical team decides (the how).[^glossary]
- **Our reading:** teams used to use cases have to relearn how to slice work, since the glossary says the two do not map one to one.[^glossary]
- **Our reading:** the knowledge sits in people's heads, so it is lost when they leave unless the tests capture it.

## How to adopt it

1. Ask the customer to write each need on a card in their own words.[^wells-stories][^jeffries-2001]
2. Estimate each story with the people who will build it, and split those that are too large.[^wells-stories]
3. **Our reading:** keep the order visible and discuss only the stories near the top in detail.
4. At the start of an iteration, have the customer define the acceptance tests for each chosen story.[^jeffries-2001]
5. At the end of the iteration, show the customer the tests running to confirm that each story is done.[^jeffries-2001]

## How it goes wrong

- **A document cut into cards.** The glossary calls it a classic mistake to derive stories from the structure of a narrative requirements document, such as one per section. It describes teams where Agile stops at development or follows a non-Agile requirements phase.[^glossary]
- **A screen taken for a story.** It says screens, dialog boxes and buttons are not user stories, although talk of "the search dialog story" can sometimes be a useful shortcut.[^glossary]
- **A card treated as a specification.** Jeffries reports that teams new to these ideas often want to try use cases or multi-page documents. These may help in rare cases, he says, but he has almost never found them ideal.[^jeffries-2001]
- **Our reading:** the card is filled with every detail in advance, and the conversation stops because it seems unnecessary.

## Problems it addresses

* `requirements-misread`: The card stands for a conversation, and the customer states the tests that will show the story is done. (the proposer's own material)[^jeffries-2001]
* `plan-cannot-change`: **Our reading:** The customer may change the details or priority of any story not yet implemented.

## Problems it is named as not solving

* `flat-backlog-loses-big-picture`: **Our reading:** A pile of small cards does not show how they fit into a user's task from start to finish.
* `regressions`: **Our reading:** Delivering in small increments makes retesting grow quickly unless tests are automated.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** Details are settled when a story is scheduled, not months ahead.
* Strains `customer-access=milestones-only`: **Our reading:** A card without someone to talk to is only a title.
* Strains `audit=traceability-required`: **Our reading:** The agreement lives mostly in talk, so evidence for an auditor has to be recorded separately.

## Relations

* this part-of [Extreme Programming](extreme-programming.md): The practice comes from Extreme Programming.
* this used-with [Acceptance Test-Driven Development](acceptance-test-driven-development.md): A story is confirmed by acceptance tests agreed before it is built.
* [EventStorming](eventstorming.md) used-with this: The official description calls extracting user stories a common Big Picture step at a software project kick-off.
* [Example Mapping](example-mapping.md) used-with this: Each session starts from one story and may slice new ones out of it.
* [Impact Mapping](impact-mapping.md) used-with this: An impact map can connect user stories, as deliverables, to business goals.
* [Jobs to Be Done](jobs-to-be-done.md) alternative-to this: Job stories, a requirements format drawn from Jobs to Be Done, started as an alternative to user stories.
* [Planning Game](planning-game.md) used-with this: Stories are the items the customer chooses between in the game.
* [Planning Poker](planning-poker.md) used-with this: The team estimates one story at a time.
* [Release Planning](release-planning.md) used-with this: Stories are estimated and arranged into releases.
* [User Story Mapping](user-story-mapping.md) used-with this: The cards on the map are user stories and the larger tasks they belong to.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^glossary]: Agile Alliance (n.d.). [Agile Alliance Glossary: User Stories](https://agilealliance.org/glossary/user-stories/). Commentary, accessed 2026-12-26.

[^jeffries-2001]: Ron Jeffries (2001). [Essential XP: Card, Conversation, Confirmation](https://ronjeffries.com/xprog/articles/expcardconversationconfirmation/). Primary source, accessed 2026-12-26.

[^wells-stories]: Don Wells (1999). [User Stories (Extreme Programming website)](http://www.extremeprogramming.org/rules/userstories.html). Primary source, accessed 2026-12-26.

[^zhang-2024]: Zheying Zhang, Maruf Rayhan, Tomas Herda, Manuel Goisauf, Pekka Abrahamsson (2024). [LLM-based agents for automating the enhancement of user story quality: An early report](https://arxiv.org/abs/2403.09442). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
