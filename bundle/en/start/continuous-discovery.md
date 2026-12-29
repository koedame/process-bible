---
type: Starter Kit
title: Continuous Discovery starter kit
description: One outcome, weekly customer interviews and an opportunity solution tree for one product trio.
x-pb-id: continuous-discovery
x-pb-process: continuous-discovery
x-pb-reviewed: 2026-12-27
---
This kit sets up Teresa Torres's weekly habit and her opportunity solution tree for one team. See the [Continuous Discovery page](../processes/continuous-discovery.md) first.

Steps marked **Our reading** are this catalog's advice. The sources for the others are on the [Continuous Discovery page](../processes/continuous-discovery.md).

## Before you start

- A product trio, usually a product manager, a tech lead and a design lead, can give it time each week.
- Customers can be met every week. **Our reading:** a product with few users has to plan the supply before starting.
- A leader will agree one outcome with you, preferably a product outcome: a customer behavior or sentiment the team can directly affect.

## Smallest version

One outcome, a customer contact each week, one target opportunity, three solutions for it, and tests of their assumptions.

## First day

1. Agree the outcome with your leaders. Write it at the top of the [tree](continuous-discovery/tree.md).
2. **Our reading:** set up a way to get one interview every week. Ask support or sales for names, or add an invitation inside the product.
3. Book the first three or four interviews.

## First two weeks

These steps follow Teresa Torres's 2023 article on opportunity solution trees. How far to get in two weeks is our reading.

1. Interview three or four customers about specific past events, such as "Tell me about the last time you" did the task. Use the [interview notes](continuous-discovery/interview-notes.md).
2. Draw a rough opportunity space from those stories and pick one small target opportunity. Before adding one, check that there is more than one way to address it. Otherwise it is a solution.
3. Come up with solutions for the target only, and keep three.
4. List what each one assumes, and test the riskiest first with the [assumption test](continuous-discovery/assumption-test.md).
5. Keep interviewing every week, and revise the opportunity space every three to four interviews.

## Templates

- [Opportunity solution tree](continuous-discovery/tree.md)
- [Interview notes](continuous-discovery/interview-notes.md)
- [Assumption test](continuous-discovery/assumption-test.md)

## Signs it is working, signs it is not

Working:

- **Our reading:** the tree changed since last month, and someone can say which interview changed it.
- The team compares solutions and asks which looks most promising, not whether one idea is good.

Not working:

- Opportunities made up at the desk.
- **Our reading:** the tree was drawn in a workshop and not opened again.
- The tree grows very large and pulls the team sideways, as one practitioner reports.

## What to add next

- The [User Story Mapping kit](user-story-mapping.md) to agree the specifics of the chosen solution.
- **Our reading:** the [Dual-track agile kit](dual-track-agile.md) if findings are not reaching delivery.

## Hand it to your agent

Copy the three template files into `docs/discovery/` in your repository. Then paste this to your coding agent. Keep the filled interview notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are starting continuous discovery for the product in this repository.

Read docs/discovery/tree.md, docs/discovery/interview-notes.md and docs/discovery/assumption-test.md, then the README and other documents about the product.

Do this without stopping to ask me questions:
1. Under "Outcome" in docs/discovery/tree.md, propose up to three product outcomes, each a customer behavior we could measure. Mark them "proposal". A person picks one with the leaders.
2. Do not add opportunities or solutions to the tree. Opportunities come from interviews that have not happened.
3. Create docs/discovery/interview-plan.md: which customers to invite, where the repository suggests we could reach them, and five questions that each ask for a specific past event.
4. Say which events the code already records for each proposed outcome, with file paths.

Delete the invented example from tree.md.

End with what a person has to do before the first interview.
```

Torres advised in 2024 against synthetic customers and against generating a tree at the click of a button. The prompt above keeps the tree empty for that reason.
