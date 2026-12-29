---
type: Starter Kit
title: Product Discovery starter kit
description: Test the most doubtful risk of one idea with the cheapest prototype, before engineers build it.
x-pb-id: product-discovery
x-pb-process: product-discovery
x-pb-reviewed: 2026-12-27
---
This kit takes one idea through discovery. The [Product Discovery page](../processes/product-discovery.md) says what discovery does not give you, such as a date.

The sources for what the kit takes from Marty Cagan and a study are on the [Product Discovery page](../processes/product-discovery.md).

## Before you start

**Our reading** applies to these conditions except where one names Cagan.

- There is an open question about one of Cagan's four risks: whether users want the thing, can use it, or whether it can and should be built.
- The people who can answer are reachable this week.
- The team will change course on what it learns. Cagan says talking and testing do not help otherwise.

## Smallest version

**Our reading:** One idea, the risk most in doubt, one prototype that can answer it, people who can answer, and a recorded decision.

## First day

**Our reading** applies to whatever in these steps does not come from Cagan.

1. Write the idea, the user and the problem in a few lines.
2. In the [test record](product-discovery/test-record.md), name which of Cagan's four risks is most in doubt: value, usability, feasibility or business viability.
3. Write what you would have to see to drop the idea.
4. Sketch the cheapest prototype that can answer that one doubt. Cagan says a feasibility prototype may need no user interface.

## First two weeks

**Our reading** covers the order of these steps and whatever in them does not come from Cagan.

1. Make the prototype. Keep it as rough as the question allows.
2. Put it in front of users, engineers or the affected part of the business.
3. Record what you saw, then build, drop or try again.
4. Keep the product manager, designer and lead engineer in each round.
5. Aim for several rounds in the two weeks. If one round takes too long, Cagan suggests a time box of one day to one week, longer only for hardware.

## Templates

- [Discovery test record](product-discovery/test-record.md)
- [Session notes](product-discovery/session-notes.md)

## Signs it is working, signs it is not

**Our reading:** signs that it is working.

- Ideas are dropped or visibly changed before engineering starts on them.
- Engineers raise feasibility problems during the rounds.

Not working, from Cagan's warnings and one study:

- Discovery gets a fixed number of weeks and engineers start when they are up, whatever was learned.
- A requirements document replaces prototyping and testing.
- The prototype is made to hand a design over and is not tested.
- Insight stays with sales or leaders and does not reach developers. One startup in a study had rework from this.

## What to add next

**Our reading:** the first two of these are our suggestions.

- The [Dual-track agile kit](dual-track-agile.md) to run this beside delivery continuously.
- The [Continuous Discovery kit](continuous-discovery.md) to choose which opportunity deserves the next test.
- Cagan recommends a one-week [design sprint](../processes/design-sprint.md) for a big, difficult problem, or when the team is struggling to learn discovery.

## Hand it to your agent

Copy the two template files into `docs/discovery/` in your repository. Then paste this to your coding agent. Keep the filled session notes and test records where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are running product discovery on one idea in this repository.

Read docs/discovery/test-record.md and docs/discovery/session-notes.md, then the README, issues or TODO files, and the code.

The idea: <write it here, or leave this line and choose the clearest unbuilt idea you find>.

Do this without stopping to ask me questions:
1. Create docs/discovery/001-<short-name>.md from the test record. Write one short paragraph for each of the four risks: what the repository tells us and what is unknown. Name the one you think is most in doubt and mark it "proposal".
2. Propose the cheapest prototype for that doubt, and what result would make us drop the idea.
3. If feasibility is the doubt, say which files the idea would touch. Put any trial code only under prototypes/, never in the product code.
4. Leave "What we saw" and "Decision" empty. Do not describe users' reactions that nobody observed.

End with who has to see the prototype and what a person must confirm first.
```

**Our reading:** a convincing prototype made in an hour can pass for a tested idea. Ask who used it before counting it as evidence.
