---
type: Starter Kit
title: Start a Definition of Ready
description: Three to five questions drawn from items that stalled, asked days before work is picked up.
x-pb-id: definition-of-ready
x-pb-process: definition-of-ready
x-pb-reviewed: 2026-12-27
---
This kit sets up a [Definition of Ready](../processes/definition-of-ready.md), a written entry test for items: one that fails is not taken into the next iteration. The Scrum Guide does not define it. The sources for what it states are listed on that page.

## Before you start

**Our reading:** use it only when these hold.

- Items really stall because something was missing. If they do not, you do not need this.
- Answers come slowly, from a customer, a regulator or another team.
- A regular time before planning when items are discussed.

## Smallest version

**Our reading:** three to five yes-or-no questions, asked days before an item could be picked up, with room to start anyway and note the risk.

## First day

1. **Our reading:** look at the last five items that stalled and write what was missing from each.
2. Turn the repeated gaps into three to five questions. [The example](definition-of-ready/definition-of-ready.md) is a starting point.
3. The Agile Alliance glossary says the criteria are generally based on INVEST for stories. **Our reading:** use it to look for gaps, and keep only the questions your stalled items call for.
4. Add [the questions to your item template](definition-of-ready/ready-item.md).

## First two weeks

1. Ask the questions while items are being refined.
2. For each "no", name who will get the answer and by when.
3. **Our reading:** when the team starts an item that failed, write the risk on it.
4. After a month, remove questions that never caught anything.

## Templates

- [Definition of Ready](definition-of-ready/definition-of-ready.md)
- [Item with the questions](definition-of-ready/ready-item.md)

## Signs it is working, signs it is not

Our reading of the signs:

Working:

- Fewer items wait for an answer in the middle of an iteration.
- Questions reach the person who can answer them days earlier.

Not working:

- One person fills in forms alone and the team stops discussing items.
- Nothing passes, so the list is ignored.
- A one-line fix needs the same analysis as a new feature.

## What to add next

- A [Definition of Done](../processes/definition-of-done.md), for the other end of the work.
- **Our reading:** a time limit and a question to answer, for exploratory items that cannot meet the list.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below.

```text
This repository holds definition-of-ready.md and ready-item.md, a starter kit for a Definition of
Ready. Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Move both files into docs/ready/. If you cannot move a file, write the copy, leave the original and tell me.
2. Look for evidence of work that stalled or was redone: reverts, fix-up commits, TODO notes that
   say something is unknown. Write what you find, with the commit or file, in docs/ready/evidence.md.
3. Change the questions only where the evidence calls for it, and keep three to five. With no
   evidence, keep the template's questions and say that they are untested.
4. If the repository has an issue template folder, add ready-item.md there in the host's format.
5. Do not change any file outside docs/ready/ and the issue template folder.
```
