---
type: Starter Kit
title: Starting platform engineering
description: One capability that several teams need often, documented and then self-service, built with a few of those teams.
x-pb-id: platform-engineering
x-pb-process: platform-engineering
x-pb-reviewed: 2026-12-27
---
This kit starts [platform engineering](../processes/platform-engineering.md) with one capability and two or three teams. What it takes from the CNCF white paper, the maturity model and DORA is cited on that page.

## Before you start

- Several product teams that need some of the same things. The white paper says benefits accrue in part because a few platform teams serve many product teams.
- Money and people for the platform that last past the first version. The white paper warns that leaders may see it as an infrastructure expense and limit its funding, which leads to poor implementation.

**Our reading:** you also need these two.

- One person who acts as the platform's product manager, even part-time.
- A team that volunteers to try it. With a single product team, skip this kit and fix that team's own delivery.

## Smallest version

The white paper notes that the thinnest viable platform can be a wiki page that links to procedures. **Our reading:** keep these four.

- One capability that several teams need often.
- A documented path for it that a developer can follow without asking.
- Freedom for a team to do it another way.
- A count of who uses it and what they say.

## First day

**Our reading:** one day is enough to choose what to build, and no code is written.

1. Name the product manager.
2. Talk to one developer in each of two or three teams with the [interview sheet](platform-engineering/developer-interview.md).
3. List the tasks they named. Pick one that is needed often and does not set the teams' products apart, as the white paper advises. A build pipeline or a database is an example.
4. Start the [platform page](platform-engineering/platform-page.md) with that task and with today's way of doing it.
5. Ask the volunteering teams to try the path within two weeks.

## First two weeks

**Our reading:** work in this order.

1. Record today's numbers in the [measures sheet](platform-engineering/measures.md), such as how long a request for this task takes.
2. Write the [golden path](platform-engineering/golden-path.md): a template with documentation for the task.
3. Watch a developer from a volunteering team follow it. Do not help. Note every place they stop.
4. Fix those places. Automate the step that made them wait for a person.
5. Show what changed to the teams and ask what to do next, or whether to stop.

## Templates

- [Developer interview sheet](platform-engineering/developer-interview.md): questions about the last time, not about wishes.
- [Platform page](platform-engineering/platform-page.md): the thinnest platform, one page that lists what exists and how to get it.
- [Golden path](platform-engineering/golden-path.md): one common task from start to checked result.
- [Measures sheet](platform-engineering/measures.md): adoption, retention, satisfaction, waiting time and delivery.

## Signs it is working, signs it is not

**Our reading:** check these after the second team has used the path.

| Working | Not working |
|---|---|
| A developer finishes the task without opening a ticket | The platform team does the task for them on request |
| A team that was not told to use it asks for it | Use is required by order, and teams work around it |
| Developers report problems to the platform team | They copy the template and never come back |
| The next capability comes from a user's request | It comes from the platform team's wish list |

DORA says platform work often follows a J-curve: organizations may see early gains, then a dip as complexity grows, before recovery. Its summary of the 2024 report also says a platform can lead to lower change stability and throughput, so keep measuring delivery.

## What to add next

**Our reading:** add a second capability only after the first is used without help.

- **Teams cannot tell what happened to a request:** show the status and the result of each task. In DORA's 2025 data this capability correlated most with a good user experience.
- **Copied templates drift apart:** decide how a central change reaches the copies.
- **You need a view of the whole:** rate yourselves on the maturity model's five aspects: investment, adoption, interfaces, operations and measurement.

## Hand it to your agent

Copy the four templates into `platform/` in a repository that the platform team owns. Put a repository that already does the chosen task next to it, and fill in the two lines at the end of the text. Keep the filled interview notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
Draft the first golden path for our internal platform. The templates are in
platform/: developer-interview.md, platform-page.md, golden-path.md and
measures.md. If one is missing, say so and stop.

1. Read the example repository named below: README, build and CI configuration,
   deployment files and scripts. Do not change it.
2. Copy golden-path.md to platform/paths/<task>.md and fill it for the task named
   below. Use only commands and files that exist in the example. Cite the file
   for each step. Write TODO where a step needs a person or a screen that the
   repository does not show.
3. In platform-page.md, add one entry for this task and link the path.
4. In measures.md, fill in how each number could be collected. Leave the values
   empty.
5. Do not create cloud resources, change settings or call remote services. Do not
   invent interview answers, users or numbers. Do not ask me questions. End with
   a list of the steps that still need a person, which are the candidates for
   self-service.

The task:
The example repository:
```
