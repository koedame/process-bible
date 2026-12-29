---
type: Starter Kit
title: Start synchronize-and-stabilize
description: Features split into milestones, a build of the whole product every day and a stabilization period at the end of each milestone.
x-pb-id: synchronize-and-stabilize
x-pb-process: synchronize-and-stabilize
x-pb-reviewed: 2026-12-27
---
This kit starts [synchronize-and-stabilize](../processes/synchronize-and-stabilize.md) on one product. The sources for what it says about the method are cited on that page.

## Before you start

**Our reading:** do not start until these hold.

- The product can be built from the repository by one command.
- There are some integration or regression tests, or the team will write the first ones now.
- The features can be split into a few subsets that each give the product something usable.
- Scope can move. A contract that fixes every feature leaves nothing to cut.

## Smallest version

**Our reading:** milestones with their own features, a daily build of the whole product with tests, a broken build fixed first, and a stabilization period that closes each milestone. An early beta is added when customers can take one.

## First day

**Our reading:** this order ends with a first daily build.

1. Write a short functional specification.
2. Split it into milestones in the [milestone plan](synchronize-and-stabilize/milestone-plan.md), most important features first. Give each a stabilization period with dates.
3. Get one command that builds the whole product from a clean checkout and runs the tests.
4. Schedule that command to run every day.
5. Agree the [build rules](synchronize-and-stabilize/build-rules.md), including who is told when the build breaks.
6. Agree which defects may wait, and write that in the [stabilization list](synchronize-and-stabilize/stabilization.md).

## First two weeks

**Our reading:** treat these as the start of the first milestone.

1. Developers merge their work into the shared line at least daily.
2. A broken build is fixed before more code is added.
3. Each new feature brings a test that the daily build runs.
4. Note how long the build takes, so that it keeps finishing within a day.
5. Put a date on the first stabilization period and keep it. During it, fix and cut; add no features.
6. At its end, offer a beta to selected customers if the product can take it, and plan the next milestone with what they report.

A 2003 study of 29 projects found that daily builds did not predict the defect rate, and its authors suggest that integration or regression tests at check-in matter. A build that only compiles is not enough.

## Templates

- [Milestone plan](synchronize-and-stabilize/milestone-plan.md): the features of each milestone and its dates.
- [Build rules](synchronize-and-stabilize/build-rules.md): the command, the schedule and what happens on a failure.
- [Stabilization list](synchronize-and-stabilize/stabilization.md): the defects to fix now and those that may wait.

## Signs it is working, signs it is not

**Our reading:** check these at the end of the first milestone.

| Working | Not working |
|---|---|
| A clash between two people's code shows up within a day | Parts meet for the first time in stabilization |
| A red build is fixed the same day | The build stays red and people work around it |
| Stabilization is about as long as planned | It grows from one milestone to the next |
| Features get cut or moved | Every feature stays and the date moves |

## What to add next

**Our reading:** add one when you see the need.

- **Defects pile up anyway:** run tests on each change before it joins the shared line, as in [Continuous Integration](../processes/continuous-integration.md).
- **The design gets harder to change:** set aside time in each milestone to rework it. The description of this method cited on its page names no such step.
- **Nobody remembers why:** record the larger choices as [architecture decision records](../processes/architecture-decision-records.md).

## Hand it to your agent

Save the three templates into `docs/milestones/` in your repository, then paste this to your coding agent.

```text
Set up synchronize-and-stabilize working files for this repository. The templates
are in docs/milestones/: milestone-plan.md, build-rules.md and stabilization.md.
If one is missing, create it: a table of milestones with features, build end and
stabilization dates; the build command, its schedule and the rule for a broken
build; a list of defects marked "fix now" or "may wait".

1. Read the README, the build and CI configuration, the tests and any TODO or
   issue files.
2. In build-rules.md write the real command that builds and tests the whole
   product. If there is none, write TODO and say what is missing.
3. If there is such a command, add a daily scheduled job that runs it, in the CI
   system the repository already uses. If it has no CI and is on GitHub, add
   .github/workflows/daily-build.yml with a schedule, a manual trigger,
   actions/checkout@v7 and only the permission contents: read. Do not change
   existing jobs.
4. In milestone-plan.md list candidate features found in the files, marked
   "proposed", with the source file. Leave dates and owners as TODO.
5. In stabilization.md list known defects found in the files. Leave the choice
   between "fix now" and "may wait" as TODO.
6. Do not ask me questions and do not invent dates or people. End with a list of
   what a person has to decide or set up outside the repository.
```
