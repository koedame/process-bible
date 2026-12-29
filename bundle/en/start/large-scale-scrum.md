---
type: Starter Kit
title: Start Large-Scale Scrum
description: One Product Owner, one Product Backlog and one Sprint for the teams of one product, with four files to agree them in.
x-pb-id: large-scale-scrum
x-pb-process: large-scale-scrum
x-pb-reviewed: 2026-12-27
---
This kit starts [Large-Scale Scrum](../processes/large-scale-scrum.md) (LeSS) for one product group of two to about eight teams. It assumes each team already knows [Scrum](../processes/scrum.md). The LeSS page gives the sources.

## Before you start

Unless a line names a source, these conditions are our reading.

- Two to about eight teams work on one product. The LeSS Rules of April 2018 give LeSS Huge for eight or more, and this kit does not cover it.
- One person can be Product Owner for the whole product, and has the authority to order its backlog.
- A manager who can change team boundaries and remove roles backs the change. Without that person, start by asking for one.
- The teams have some automated tests and can build more. They will share one code line.

## Smallest version

The authors ask for the complete structure to be in place for the product group at the start. **Our reading:** treat these as the line below which it is no longer LeSS.

- One Product Owner and one Product Backlog for the product.
- Feature teams that are long-lived and cross-functional, and take work from that backlog.
- One Sprint, one Definition of Done and one integrated product at the end of each Sprint.
- Common planning, a common Sprint Review and an Overall Retrospective.

## First day

**Our reading:** this order takes one day with the teams and the Product Owner together.

1. Write down the product in [product-group.md](large-scale-scrum/product-group.md): what it includes, who uses it and who the Product Owner is. Define it broadly.
2. Form teams that can each finish a customer feature. List who is in each, and which skills a team still lacks.
3. Merge the team backlogs into one [Product Backlog](large-scale-scrum/product-backlog.md). The Product Owner orders it.
4. Agree one [Definition of Done](large-scale-scrum/definition-of-done.md) that every team can meet now.
5. Put one Sprint and its common events in the calendar, using [sprint.md](large-scale-scrum/sprint.md).

## First two weeks

1. Hold the common planning. Each team takes items from the one backlog.
2. **Our reading:** every developer pushes small changes to the shared code line at least daily. The authors' story has one developer doing so about every ten minutes.
3. When two teams touch the same thing, they talk directly. The rules prefer decentralized and informal coordination.
4. Hold one Sprint Review of the integrated product, then each team's retrospective and the Overall Retrospective.
5. **Our reading:** at the Overall Retrospective, choose one change to the organization or the build, and name who does it.

## Templates

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [Product group](large-scale-scrum/product-group.md): the product, the Product Owner and the teams.
- [Product Backlog](large-scale-scrum/product-backlog.md): one ordered list for all teams.
- [Definition of Done](large-scale-scrum/definition-of-done.md): the shared list and what is not yet on it.
- [Sprint](large-scale-scrum/sprint.md): the common events and the Overall Retrospective questions.

## Signs it is working, signs it is not

**Our reading:** look at these after the second Sprint.

| Working | Not working |
|---|---|
| A team takes a customer feature and finishes it | A feature waits while it passes between teams |
| Broken integration is noticed the same day | Teams merge in the last days of the Sprint |
| Developers of different teams talk without asking a manager | A coordinator collects status and passes it on |
| The Product Owner can say what is next for the whole product | Each team has its own Product Owner and backlog again |

The authors name the signs that the product group has outgrown one Product Owner: that person cannot keep an overview, cannot balance outside and inside work, or finds the backlog too large.

## What to add next

Unless a line names a source, these are our reading.

- More checks in the Definition of Done, one at a time, as the build can run them.
- An open space, when teams need to coordinate on a shared subject. The rules list it among the ways to coordinate.
- LeSS Huge only when one Product Owner really cannot keep up.

## Hand it to your agent

Save the four templates into `docs/less/` in your repository, then paste this. Team membership, the Product Owner and the calendar are decisions for people.

```text
Set up working files for Large-Scale Scrum in docs/less/. The templates are product-group.md,
product-backlog.md, definition-of-done.md and sprint.md. If one is missing, create it: the product,
its one Product Owner and its teams; one ordered backlog with a team column; a shared checklist
with a "Not yet" list; the common events and Overall Retrospective questions.

1. Read the README, the build and CI configuration, the test setup, code owner files and any TODO
   or issue files.
2. In definition-of-done.md, write the real commands for the automated checks. Move a check the
   repository cannot run under "Not yet".
3. In product-backlog.md, add up to ten candidate items found in the repository, each with its
   source file, marked "proposed". Leave order and team empty.
4. In product-group.md, describe the product from the README. Write TODO for the Product Owner and
   the teams. Do not guess people from commit history.
5. Change no file outside docs/less/. Do not ask questions. End with a list of what people must
   decide.
```
