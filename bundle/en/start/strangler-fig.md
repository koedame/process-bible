---
type: Starter Kit
title: Start a strangler fig replacement
description: Route calls to the old system through one point, move one small part to new code and delete the old part.
x-pb-id: strangler-fig
x-pb-process: strangler-fig
x-pb-reviewed: 2026-12-27
---
This kit helps you move one part of an old system to new code, with a migration plan and a card for each part. The [strangler fig page](../processes/strangler-fig.md) has the reasons and the sources.

## Before you start

- A system in use must be replaced, and its users cannot wait for one big switch.
- There is a place to intercept calls, such as a web server in front that can route by URL. Without seams, finding them is the first project.
- You can run and watch two systems at once.
- **Our reading:** somebody can say what outcome the modernizing is for. If groups want different things, settle that first.

## Smallest version

All calls to the old system pass through one router, one small part is served by new code in production, the way back still works and the old code for that part is then deleted.

## First day

Step 1 follows Martin Fowler's advice to agree the outcome, and step 2 his advice to find seams. Steps 3 and 4 are our reading.

1. Write down the outcome you want in [the migration plan](strangler-fig/migration-plan.md).
2. Find where calls can be intercepted.
3. List the parts that could move, and pick a small one with few shared data.
4. Fill in [the slice card](strangler-fig/slice-card.md) for it: URLs, cookies, data and the way back.

## First two weeks

1. Route everything to the old system through the router, changing nothing else.
2. Write tests for the behavior of the chosen part that you want to keep.
3. Build it in the new system.
4. Route its calls to the new code. Keep the way back until you trust it.
5. Delete the old code for that part before you start the next one.
6. Set a date to decide what happens to whatever is left.

**Our reading:** on a large system the first part takes more than two weeks. Keep the order.

## Templates

- [Migration plan](strangler-fig/migration-plan.md)
- [Slice card](strangler-fig/slice-card.md), one per part

## Signs it is working, signs it is not

Working:

- Parts reach production one at a time.
- **Our reading:** the old codebase gets smaller.

**Our reading:** not working:

- A feature needs a change in the router, which is collecting business rules.
- New features still go into the old system.
- Both systems write the same data and nobody knows which one is right.

## What to add next

Where old and new share a language and process, use [branch by abstraction](../processes/branch-by-abstraction.md) inside them. Stopping part way can be a fair decision, if someone makes it on purpose.

## Hand it to your agent

Paste this into a coding agent in the repository of the old system, or in a new one that has its description.

```text
Plan the first step of a strangler fig replacement. Do not change production code, do not push and do not change any server.

1. Create docs/migration-plan.md with: the outcome we want; where calls can be intercepted; a table of parts (name, entry points, data it reads and writes, depends on, status); the date to decide about what is left.
2. Fill it from the code you find. Cite the file for each entry point. Where the repository does not tell you, write "unknown" and do not guess. If there is no code, create the plan with empty tables and list the questions you need answered.
3. Propose one first part with few shared data, and create docs/slices/<name>.md: URLs to route, cookies and session, data and which system owns each item, behavior to keep (as test cases), how to route back, what old code to delete afterwards.
4. Finish with what you could not find out.
```
