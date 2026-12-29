---
type: Starter Kit
title: Start Goal-Directed Design on one product
description: Observe users at work, write a small set of personas from what you saw, and derive requirements from their scenarios.
x-pb-id: goal-directed-design
x-pb-process: goal-directed-design
x-pb-reviewed: 2026-12-27
---
This kit takes one product or one part of it from research to a first interaction framework with [Goal-Directed Design](../processes/goal-directed-design.md). What it takes from Kim Goodwin and others is cited on that page.

## Before you start

- You can observe and interview users where they work. Without that, the personas lose their basis.
- The business goals are written down. Goodwin warns that a product that serves only the personas' goals will not succeed.
- **Our reading:** design can run ahead of programming for at least the first part.

## Smallest version

Research with real users, at least one persona built from it, scenarios for that persona, the requirements they imply, and a sketched framework. **Our reading:** a persona written without research is not this method.

## First day

**Our reading:** this order gets the first visits booked.

1. Write the business goals and the product's limits on one page.
2. List the kinds of people who use it or will, and how they differ in what they do.
3. Arrange visits to a few of each kind.
4. Prepare the [interview and observation guide](goal-directed-design/interview.md).
5. Decide who is the second person. At Cooper, an interaction designer worked with a design communicator, who described the design and questioned it.

## First two weeks

Goodwin says research for a simple product may need only a few days, and in many cases under a month for a complex enterprise application. **Our reading:** do not cut it to fit two weeks.

1. Visit users at work. Note behavior and goals, in their words where you can.
2. Find patterns across people. Write a small set of [personas](goal-directed-design/persona.md). Do not copy one real person.
3. **Our reading:** choose which persona you design for first.
4. Write [scenarios](goal-directed-design/scenario.md) in which that persona reaches a goal, and list the requirements.
5. Sketch the interaction framework: the main screens and the movement between them.
6. Refine with more detailed scenarios, with developers involved, and stay to answer what the design did not foresee.

## Templates

**Our reading:** the layouts and questions in these templates are ours.

- [Interview and observation guide](goal-directed-design/interview.md)
- [Persona](goal-directed-design/persona.md)
- [Scenario and requirements](goal-directed-design/scenario.md)

## Signs it is working, signs it is not

**Our reading:** check at the next planning meeting.

| Working | Not working |
|---|---|
| Each persona traces to people the team met | Nobody can say where a trait came from |
| A backlog item names a persona and a goal | The old feature list goes on unchanged |
| A feature was dropped because it helped no goal | Every request is added |
| Developers ask the designer questions | The design arrives as a document and is never discussed |

## What to add next

- **The design has problems you cannot see on paper:** test it with users, for example with the [RITE Method](../processes/rite-method.md).
- **You do not know whether anyone will pay:** test demand separately, since the accounts of this method that the page cites give no such test.
- **The work itself should change:** read about [Contextual Design](../processes/contextual-design.md), which models the work and redesigns it.

## Hand it to your agent

Save the three templates into `docs/goal-directed-design/`, add your visit notes to `docs/goal-directed-design/notes/`, then paste this. Keep the filled interview and visit notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are applying Goal-Directed Design. The templates are in docs/goal-directed-design/:
interview.md, persona.md and scenario.md. Visit notes are in
docs/goal-directed-design/notes/.

1. Read the README, the product's code or docs, and the notes.
2. If there are no notes, do not write any persona or scenario. Instead adapt
   interview.md to this product, and write visit-plan.md listing the kinds of users
   to visit, each marked "assumed", with the file that suggested it.
3. If there are notes, group behaviors and goals across people. Write persona drafts
   from persona.md. After each trait, cite the note file. Remove any trait with no
   note. Do not base a persona on a single person.
4. Never invent a user, a quote or an observation.
5. Do not ask me questions. End with what a person has to do or decide next.
```
