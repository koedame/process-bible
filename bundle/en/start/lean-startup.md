---
type: Starter Kit
title: Lean Startup starter kit
description: One falsifiable belief, the smallest test of it, and a dated meeting to decide whether to pivot or persevere.
x-pb-id: lean-startup
x-pb-process: lean-startup
x-pb-reviewed: 2026-12-27
---
This kit takes one product or feature idea through one Build-Measure-Learn loop. The [Lean Startup page](../processes/lean-startup.md) says what the method solves and what it does not.

The sources for what the kit takes from Eric Ries, the Lean Startup site and two studies are on the [Lean Startup page](../processes/lean-startup.md).

## Before you start

**Our reading** applies to these conditions except where one names a source.

- Nobody knows yet whether the thing should be built. The Lean Startup site treats a startup as an experiment on that question.
- You can reach prospective customers within the two weeks, not only at a contract milestone.
- An early, small version can reach them safely. Hardware, safety and regulated work need another way to test.
- Someone on the team has the authority to change course. If a contract fixes the scope, do not start here.

## Smallest version

**Our reading:** four things, and without any one of them you are only shipping small releases.

1. One belief about the problem that could turn out false.
2. One minimum viable product (MVP), the smallest thing that collects that learning.
3. One measure, with the result that would change your mind, written before the test.
4. One dated meeting that ends in "pivot" or "persevere".

## First day

**Our reading** applies to whatever in these steps does not come from Ries or the Lean Startup site.

1. Name the problem that needs to be solved, as the Lean Startup site asks.
2. Copy the [experiment card](lean-startup/experiment-card.md). Write your riskiest belief, the measure and the threshold.
3. Choose the cheapest test. It need not be a product: Ries writes that an AdWords smoke test would have exposed one bad feature concept sooner.
4. Put the decision meeting in the calendar now, at most two weeks out, and invite the person who can change course.

## First two weeks

**Our reading** applies here too, to what does not come from Ries or the site.

1. Build only what the card needs.
2. Put it in front of prospective customers and measure what they do, with metrics that can show cause and effect, as the site advises.
3. Talk to some of those who did not do what you expected, and write down what they said next to the number.
4. Hold the meeting with the [agenda](lean-startup/decision-meeting.md). Ries describes meetings at IMVU that reviewed goals, raw results and conclusions.
5. To pivot, change one fundamental hypothesis, as the site describes, and stay grounded in what you learned, as Ries advises.
6. Start the next card. The site asks for each loop to be shorter than the last.

## Templates

- [Experiment card](lean-startup/experiment-card.md): one per belief.
- [Pivot-or-persevere meeting](lean-startup/decision-meeting.md): agenda and decision record.

## Signs it is working, signs it is not

**Our reading:** signs that it is working.

- At least one card has a result that surprised someone, and the plan changed because of it.
- Each loop takes less time than the one before.

Not working:

- The team polishes a prototype toward launch and has set no business hypothesis. A study of two failed software startups saw this.
- MVPs that test no hypothesis, and hypotheses that nothing tests. A study of two other startups found both.
- You keep going without real progress and hope the next feature brings traction. Ries calls such startups the "living dead".
- **Our reading:** the threshold gets rewritten after the result arrives.

## What to add next

**Our reading:** add these when the need shows.

- If the open question is who will pay, add the [Customer Development kit](customer-development.md).
- The loop sets no rules for design, tests or review. Once you keep the code, choose those practices, for example from [Extreme Programming](../processes/extreme-programming.md).

## Hand it to your agent

Copy the two template files into `docs/experiments/` in your repository. Then paste this to your coding agent. Keep the filled experiment cards where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are starting one Lean Startup experiment in this repository.

Read docs/experiments/experiment-card.md and docs/experiments/decision-meeting.md, then read the README and the code to learn what the product is.

Do this, and do not stop to ask me questions:
1. Create docs/experiments/001-<short-name>.md from the experiment card. Fill in what the repository supports. Write "not known yet" for the rest. Do not invent customers, numbers or results.
2. Propose one belief that could turn out false, one measure and one threshold. Mark the three as "proposal" so that a person confirms them before the test starts.
3. Under "Smallest test", list two ways to test the belief, the cheaper first. At least one must need no new product code.
4. Say which events or counts the code already records for the measure, with file paths, and what is missing. Do not change the code.
5. Leave "Result" and "Decision" empty.

End with the questions only a person can answer.
```

A person still has to confirm the belief and the threshold, talk to customers and hold the meeting.
