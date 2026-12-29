---
type: Starter Kit
title: Start Mob Programming
description: One two-hour session on one item, with one keyboard, a timer and a short look back.
x-pb-id: mob-programming
x-pb-process: mob-programming
x-pb-reviewed: 2026-12-27
---
This kit starts [Mob Programming](../processes/mob-programming.md) as a trial of a few sessions, before anyone decides to work that way all day. The sources for what it states are listed on the process page.

## Before you start

The last two conditions are our reading.

- A team that has been asked, where each person stays free to work alone.
- One dedicated computer, a large screen everyone can see and room to sit.
- One item that is complex, risky or unfamiliar. A study team chose such code for mobbing and left simple UI changes out.
- Someone who can answer urgent requests while the others work.

## Smallest version

Woody Zuill describes the whole team sharing one task, one time, one room and one computer. **Our reading:** for a trial, keep these.

- One item in progress.
- One computer. An idea reaches it only through someone else's hands.
- A timer that moves the keyboard to the next person.
- Everyone who joins gets a turn at the keyboard.

## First day

**Our reading:** this order and the preparation in it are ours. What comes from a report is named.

1. Set up the computer and screen, and check that the project builds on it.
2. Read [the working agreement](mob-programming/agreement.md) together and change what you like.
3. Pick the item and write it on the [session sheet](mob-programming/session.md).
4. Set the timer. Zuill's team used 15 minutes and he suggests much shorter turns for beginners. **Our reading:** start at five.
5. Work for two hours at most, which Buchan and Pearl found a good maximum. **Our reading:** take a break halfway.
6. Spend the last fifteen minutes on what to change.

## First two weeks

1. **Our reading:** hold two or three sessions a week, on items of the kind you chose.
2. Hold regular retrospectives and change one or two things at a time.
3. If people drift away, try a smaller group. In one team, members of a mob above four often left because they felt they contributed little.
4. Let pairs or single people take work where complexity is low and knowledge is already shared.
5. At the end, decide which work goes to the mob. **Our reading:** write the rule in the agreement.

## Templates

- [Working agreement](mob-programming/agreement.md)
- [Session sheet](mob-programming/session.md): the item, the turn order and the look back.

## Signs it is working, signs it is not

**Our reading** of what working looks like:

- The person least familiar with the code types and the work goes on.
- The item is finished before the next one starts.
- People ask to bring a hard problem to the group.

Not working:

- The expert drives for long stretches and the others turn passive.
- Some members leave the room for side work, and the mob has satellites.
- Two people who used to avoid each other no longer can, and friction grows.
- People finish the session exhausted.

## What to add next

**Our reading:** this is when we would add each of these.

- A rotating supporting pair for support and urgent requests, as one studied team did.
- A written note of decisions and reviewers, if an auditor will ask.
- [Pair Programming](pair-programming.md) for the work that does not need everyone.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below. It prepares the shared computer's checklist. Joining stays each person's choice.

```text
This repository holds agreement.md and session.md, a starter kit for Mob Programming.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Create docs/mob/ and move the two templates there. If you cannot move a file, write the
   copy, leave the original and tell me.
2. Read the README, CI files and build configuration.
3. Write docs/mob/setup.md: the steps to build and test this project on one shared computer, with
   the real commands, and anything that needs an account or a secret. Write no secret values.
4. In agreement.md, leave turn length, session times and support cover as written or as TODO.
5. In session.md, under "Candidate items", list up to five tasks you found in the repository that
   look complex or unfamiliar, each with the file it came from.
Do not change code or CI.
```
