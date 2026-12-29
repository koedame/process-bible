---
type: Starter Kit
title: Start with #NoEstimates
description: Count finished items each week and use the rate, instead of item estimates, to decide what fits by a date.
x-pb-id: noestimates
x-pb-process: noestimates
x-pb-reviewed: 2026-12-27
---
This kit replaces sizing each item with a weekly count of finished ones, on one team and one list, while you check that the forecast is good enough for your decisions. The [#NoEstimates page](../processes/noestimates.md) gives the sources and the arguments against.

## Before you start

**Our reading** of what has to be true before you start:

- You have one list of work for one team, and someone who may drop or defer items from it.
- "Finished" means the same thing from week to week.
- No contract requires a price for a fixed scope before the work. If one does, you still need that estimate.
- The team can cut work into small slices. Uneven items give a noisy forecast.

## Smallest version

**Our reading:** three things. A written meaning of finished, a count of finished items per week, and a regular talk with the people who own the dates about what will not fit. Without the talk you are only keeping statistics.

## First day

**Our reading:** do these in order. Where a step names a person, what that person says or does is theirs.

1. List the decisions your estimates feed today in [decisions.md](noestimates/decisions.md). For each, write what you would look at instead, or keep the estimate.
2. Write your meaning of finished at the top of [throughput.csv](noestimates/throughput.csv), and fill in past weeks from your tracker if it recorded when items were finished.
3. Take the next few items and slice them small. The page reports that Ron Jeffries likes slices that take ideally less than a day.
4. Tell the people who ask for dates what you are trying, and for how long.

## First two weeks

These steps are our reading too, apart from what a step says a named person does.

1. Slice each item when the team picks it up, not the whole list in advance.
2. At the same time each week, add one row to the count. Record zero weeks too.
3. After a few rows, write a [forecast](noestimates/forecast.md) with a low and a high figure, not one date.
4. Show it to the people who own the date and decide what to drop or defer. Vasco Duarte describes comparing delivered items with the items in the backlog to track progress.
5. Keep estimating where a decision depends on a figure that counting cannot give.

## Templates

- [decisions.md](noestimates/decisions.md): what each estimate is used for today.
- [throughput.csv](noestimates/throughput.csv): one row per week.
- [forecast.md](noestimates/forecast.md): the arithmetic and a worked example. **Our reading:** the low and high method is ours.

## Signs it is working, signs it is not

**Our reading:** these are the signs to watch.

| Working | Not working |
|---|---|
| Stakeholders change the list after seeing the forecast | The forecast is sent and nothing on the list changes |
| Most items finish within a few days | One large item stops the count for two weeks |
| Zero weeks are written down and discussed | The meaning of finished shifts to raise the count |
| Questions about dates get a range and its assumptions | Questions about dates are refused |

## What to add next

**Our reading:** a limit on work in progress, from the [Kanban Method](../processes/kanban-method.md), so that items finish before new ones start. If you plan releases, steer them with the same rate: see [Release Planning](../processes/release-planning.md).

## Hand it to your agent

Copy the three templates into `docs/noestimates/` in your repository, then paste this. The stakeholder talk and the choice of what to drop stay with people.

```text
We are trying a count-based forecast instead of item estimates. Work only in docs/noestimates/.

1. Read decisions.md, throughput.csv and forecast.md.
2. Look for evidence of finished work in this repository: merged pull requests, tags, a changelog,
   or an exported issue list. If you find some, add one row per week to throughput.csv under the
   meaning of finished written there, and say in the note column where each count came from.
   If you find none, add no rows. Never invent a count.
3. If there are at least four weekly rows and a list of remaining items, write
   forecast-current.md using the arithmetic in forecast.md, with a low and a high figure.
   Otherwise write forecast-current.md saying what is missing.
4. Do not estimate the size or duration of any item. Do not change anything outside docs/noestimates/.
5. End with a list of the things only a person can do next.
```
