---
type: Starter Kit
title: Start Feature-Driven Development
description: Model one area, list its features, plan them and take the first set through both inspections.
x-pb-id: feature-driven-development
x-pb-process: feature-driven-development
x-pb-reviewed: 2026-12-27
---
This kit starts [Feature-Driven Development](../processes/feature-driven-development.md) on one area of a system, using the five processes as Jeff De Luca republished them. The sources for what it states are listed on the process page.

## Before you start

- Domain experts who can walk the team through the scope. De Luca calls their part in the first process crucial and mandatory.
- A Chief Architect to guide the model and one or more Chief Programmers to lead feature teams.
- A project large enough to plan. **Our reading:** a stream of small support requests is a poor fit.
- **Our reading:** people who accept that each class has an owner.

## Smallest version

**Our reading:** keep these, even with one feature team.

- An object model built with domain experts.
- A list of features, each named as action, result and object, none above two weeks.
- A plan that names a Chief Programmer for each business activity and an owner for each class.
- A design inspection before building and a code inspection before a class joins the build.

## First day

**Our reading:** on one small area a first pass fits in a day. A large system takes far longer.

1. Name the Chief Architect, the domain experts and the Chief Programmers.
2. An expert walks through one area. Groups of no more than three model it, then the team picks or merges a model.
3. List the area's features in [the features list](feature-driven-development/features.csv), such as "calculate the total of a sale". Split any that would take more than two weeks.
4. Give each business activity a completion month and a Chief Programmer, and give the classes owners in [the plan](feature-driven-development/plan.md).
5. Pick the first small set of features.

## First two weeks

1. The Chief Programmer forms a feature team from the owners of the classes involved.
2. The team designs: sequence diagrams, a refined model, and class and method prologues. Then it holds the [design inspection](feature-driven-development/inspections.md).
3. Developers build and unit test their own classes, then the code is inspected.
4. Only classes that pass join the build.
5. **Our reading:** hold a weekly release meeting from the first set on, and report finished features against the current total.
6. **Our reading:** add newly found features to the list and show the total beside the percentage.

## Templates

- [Features list](feature-driven-development/features.csv)
- [Plan and class owners](feature-driven-development/plan.md)
- [Design and code inspection](feature-driven-development/inspections.md)

## Signs it is working, signs it is not

Unless a line names a source, these signs are our reading.

Working:

- Most features finish within a week, as De Luca says they do in his account.
- The design inspection produces to-do items and they get done.
- Anyone can read progress from the list without asking.

Not working:

- Two weeks becomes a fixed cycle. De Luca says it is the upper limit for one feature.
- Time goes into weighting features. De Luca reports this cost Chief Programmers much time.
- Chief Programmers wait for the same class owner.
- Inspections turn into sign-offs.

## What to add next

Our reading of when to add each of these:

- A way to gather requirements. A 2002 review says FDD does not explicitly address it.
- System testing and deployment, such as [Continuous Delivery](continuous-delivery.md). **Our reading:** the process sheets give little on either.
- More feature teams once the first one finishes sets without help.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. Domain modeling with experts stays with people. The agent drafts from what the code already says.

```text
This repository holds features.csv, plan.md and inspections.md, a starter kit for
Feature-Driven Development. Fit them to this repository. Do not ask questions; write down assumptions.

1. Create docs/fdd/ and move the three templates there. Remove the example rows from features.csv. If you cannot move a file, write the copy, leave the original and tell me.
2. Read the code and documentation. Write docs/fdd/model.md: a Mermaid class diagram of the main
   domain classes that exist, marked "draft, to review with domain experts".
3. In features.csv, list up to fifteen features the code or documents show or ask for, each named
   "<action> the <result> of/for/to a <object>", with status "existing" or "proposed" and its source
   file.
4. Leave class owners, Chief Programmers, months and estimates as TODO.
5. In inspections.md, write the real test command in the code inspection checklist, or "no tests yet".
Do not change code or CI.
```
