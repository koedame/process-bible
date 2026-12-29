---
type: Process
title: User Stories
description: Requirements kept as short cards, filled in through conversation and confirmed by acceptance tests.
x-pb-id: user-stories
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [Stories]
x-pb-origin:
  by: [Extreme Programming]
  year: 1998
  source: glossary
x-pb-relations:
  - to: extreme-programming
    type: part-of
    note: The practice comes from Extreme Programming.
  - to: acceptance-test-driven-development
    type: used-with
    note: A story is confirmed by acceptance tests agreed before it is built.
x-pb-solves:
  - problem: requirements-misread
    how: The card stands for a conversation, and the customer states the tests that will show the story is done.
    evidence: origin
    source: jeffries-2001
  - problem: plan-cannot-change
    how: The customer may change the details or priority of any story not yet implemented.
    evidence: reading
x-pb-does-not-solve:
  - problem: flat-backlog-loses-big-picture
    how: A pile of small cards does not show how they fit into a user's task from start to finish.
    evidence: reading
  - problem: regressions
    how: Delivering in small increments makes retesting grow quickly unless tests are automated.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Details are settled when a story is scheduled, not months ahead.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: A card without someone to talk to is only a title.
    evidence: reading
  - when: { audit: traceability-required }
    effect: strains
    why: The agreement lives mostly in talk, so evidence for an auditor has to be recorded separately.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: An early report uses agents built on language models to improve user stories.
  source: zhang-2024
x-pb-sources:
  - key: glossary
    title: "Agile Alliance Glossary: User Stories"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/user-stories/
    kind: commentary
    accessed: 2026-12-26
  - key: jeffries-2001
    title: "Essential XP: Card, Conversation, Confirmation"
    author: [Ron Jeffries]
    year: 2001
    url: https://ronjeffries.com/xprog/articles/expcardconversationconfirmation/
    kind: primary
    accessed: 2026-12-26
  - key: wells-stories
    title: User Stories (Extreme Programming website)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/userstories.html
    kind: primary
    accessed: 2026-12-26
  - key: diebold-2015
    title: What Do Practitioners Vary in Using Scrum?
    author: [Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler]
    year: 2015
    url: https://arxiv.org/abs/1703.10361
    kind: field
    accessed: 2026-12-26
  - key: zhang-2024
    title: "LLM-based agents for automating the enhancement of user story quality: An early report"
    author: [Zheying Zhang, Maruf Rayhan, Tomas Herda, Manuel Goisauf, Pekka Abrahamsson]
    year: 2024
    url: https://arxiv.org/abs/2403.09442
    kind: field
    accessed: 2026-12-26
  - key: sakib-2026
    title: "From Reviews to Requirements: Can LLMs Generate Human-Like User Stories?"
    author: [Shadman Sakib, Oishy Fatema Akhand, Tasnia Tasneem, Shohel Ahmed]
    year: 2026
    url: https://arxiv.org/abs/2603.28163
    kind: field
    accessed: 2026-12-26
x-pb-kit: user-stories
x-pb-reviewed: 2026-12-26
---
A user story is a short description of something the customer needs the system to do, with the details left to a later conversation.[^wells-stories] Ron Jeffries named three aspects of it in 2001: card, conversation and confirmation.[^jeffries-2001]

## At a glance

![One card passes through two main conversations, at release planning and at iteration planning, and ends in acceptance tests that are run at the end of the iteration](user-stories.svg)

Time runs from left to right. The card holds just enough text to identify the requirement. The requirement itself passes in conversation over time, particularly when the story is estimated, usually in release planning, and again at iteration planning. The customer states how the story will be confirmed, and the tests run at the end of the iteration.[^jeffries-2001]

## Words used here

| Word | What it means here |
|---|---|
| Card | A token that stands for the requirement, with priority and cost noted on it.[^jeffries-2001] **Our reading:** it may be a ticket in a tool, and it is not the full requirement. |
| Conversation | The exchange over time in which the requirement passes from customer to programmers.[^jeffries-2001] |
| Confirmation | The acceptance tests that show the story has been done.[^jeffries-2001] |
| Customer | The one who writes the stories and defines their acceptance tests.[^wells-stories][^jeffries-2001] **Our reading:** it can be someone speaking for users, and need not be a buyer. |
| Ideal time | The time a story would take to implement with no distractions or other assignments.[^wells-stories] |

## Where it comes from

User stories come from Extreme Programming.[^glossary] An Agile Alliance glossary says the first written description, from 1998, only states that customers define project scope with user stories, which are like use cases.[^glossary] Don Wells's 1999 page on XP says customers write them as things the system needs to do for them, in about three sentences in their own words.[^wells-stories]

In 2001, Jeffries described the card as a token that represents the requirement. Priority and cost are noted on it, and the requirement itself passes from customer to programmers in conversation. Documents can supplement it, and the best supplements are examples.[^jeffries-2001]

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

## How it goes wrong

- **A document cut into cards.** The glossary calls it a classic mistake to derive stories from the structure of a narrative requirements document, such as one per section. It describes teams where Agile stops at development or follows a non-Agile requirements phase.[^glossary]
- **A screen taken for a story.** It says screens, dialog boxes and buttons are not user stories, although talk of "the search dialog story" can sometimes be a useful shortcut.[^glossary]
- **A card treated as a specification.** Jeffries reports that teams new to these ideas often want to try use cases or multi-page documents. These may help in rare cases, he says, but he has almost never found them ideal.[^jeffries-2001]
- **Our reading:** the card is filled with every detail in advance, and the conversation stops because it seems unnecessary.

## How to adopt it

1. Ask the customer to write each need on a card in their own words.[^wells-stories][^jeffries-2001]
2. Estimate each story with the people who will build it, and split those that are too large.[^wells-stories]
3. **Our reading:** keep the order visible and discuss only the stories near the top in detail.
4. At the start of an iteration, have the customer define the acceptance tests for each chosen story.[^jeffries-2001]
5. At the end of the iteration, show the customer the tests running to confirm that each story is done.[^jeffries-2001]

## How it relates

It is part of [Extreme Programming](extreme-programming.md),[^glossary] feeds [Release Planning](release-planning.md)[^wells-stories] and can be sized with [Planning Poker](planning-poker.md).[^diebold-2015] Its acceptance tests connect it to [Acceptance Test-Driven Development](acceptance-test-driven-development.md).

A study of ten German companies using Scrum reports that user stories were the common way to specify requirements. One company did not use them consistently: only for better understanding, not for all requirements, because it was small and had no Product Owner.[^diebold-2015]

## What changes with AI

Wells's XP page and the glossary entry read for this page do not mention AI.[^wells-stories][^glossary] Early studies ask whether language models can help with stories.[^zhang-2024][^sakib-2026]

- The abstract of an early report on language-model agents at Austrian Post Group IT finds potential to improve user story quality. Eleven participants in six agile teams assessed the stories and the agents.[^zhang-2024]
- According to the abstract of a study that used health-app reviews, models can match or outperform people in writing fluent, well-formatted stories, especially with a few examples in the prompt, but still struggle to make stories independent and unique.[^sakib-2026]
- **Our reading:** a generated card still needs a conversation and acceptance tests, so check it with the customer before building from it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^glossary]: Agile Alliance (n.d.). [Agile Alliance Glossary: User Stories](https://agilealliance.org/glossary/user-stories/). Commentary, accessed 2026-12-26.

[^jeffries-2001]: Ron Jeffries (2001). [Essential XP: Card, Conversation, Confirmation](https://ronjeffries.com/xprog/articles/expcardconversationconfirmation/). Primary source, accessed 2026-12-26.

[^wells-stories]: Don Wells (1999). [User Stories (Extreme Programming website)](http://www.extremeprogramming.org/rules/userstories.html). Primary source, accessed 2026-12-26.

[^diebold-2015]: Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler (2015). [What Do Practitioners Vary in Using Scrum?](https://arxiv.org/abs/1703.10361). Field study or report, accessed 2026-12-26.

[^zhang-2024]: Zheying Zhang, Maruf Rayhan, Tomas Herda, Manuel Goisauf, Pekka Abrahamsson (2024). [LLM-based agents for automating the enhancement of user story quality: An early report](https://arxiv.org/abs/2403.09442). Field study or report, accessed 2026-12-26.

[^sakib-2026]: Shadman Sakib, Oishy Fatema Akhand, Tasnia Tasneem, Shohel Ahmed (2026). [From Reviews to Requirements: Can LLMs Generate Human-Like User Stories?](https://arxiv.org/abs/2603.28163). Field study or report, accessed 2026-12-26.
