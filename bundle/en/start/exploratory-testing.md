---
type: Starter Kit
title: Start exploratory testing
description: One area, one question, an hour without meetings and notes that someone else can follow.
x-pb-id: exploratory-testing
x-pb-process: exploratory-testing
x-pb-reviewed: 2026-12-27
---
This kit starts [exploratory testing](../processes/exploratory-testing.md) for one person. To manage many such sessions across a team, use the [Session-Based Test Management kit](session-based-test-management.md). The reasons and the sources are on the process page.

## Before you start

The last two conditions are our reading.

- A build you can use, with data you are allowed to damage.
- Someone to ask whether a surprising behavior is a defect.
- A place to report bugs.

## Smallest version

**Our reading:** a question about one area, a block of time, tests chosen from what the last ones showed, and notes.

## First day

**Our reading:** one session of about an hour, then half an hour of follow-up.

1. Pick one area and write one sentence on what you want to learn about it, on [the session notes](exploratory-testing/session-notes.md).
2. Block an hour without meetings.
3. Test. Let each result suggest the next try, and follow a sign of a problem until you know how far it goes.
4. Note what you tried, what surprised you and what you did not reach.
5. Talk the notes through with a colleague, report the bugs, and write the next question.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Run a few sessions on different areas, each starting from a question the last one raised.
2. Vary the angle. Kaner says testers should also investigate usability, security, performance and other qualities that stakeholders value.
3. Turn the checks you want on every change into automated tests.
4. Let a developer or a product person run one session, with a tester beside them.

## Templates

- [Session notes](exploratory-testing/session-notes.md): the question, what was tried, surprises, gaps and bugs.
- [Question starters](exploratory-testing/questions.md): prompts for when you do not know what to try next.

## Signs it is working, signs it is not

**Our reading:** check these after five sessions.

| Working | Not working |
|---|---|
| The tester can say what they were looking for | The session was clicking around |
| Notes let someone else reproduce a failure | Nothing is kept |
| A session changes what is tested next | Every session repeats the same path |
| Questions about intended behavior reach the product owner | Surprises are dismissed by the tester alone |

## What to add next

Add one when you see the need.

- **Nobody can say what was covered:** [Session-Based Test Management](session-based-test-management.md).
- **The same failures come back:** automated tests, written first with [Test-Driven Development](test-driven-development.md).

## Hand it to your agent

Save the two templates into `docs/exploratory/`, then paste this. The agent prepares the session; a person tests.

```text
Prepare exploratory testing for this repository. Work only on files. The templates are in
docs/exploratory/: session-notes.md and questions.md. If one is missing, create it: notes with
Question, Build, Tried, Surprises, Not reached, Bugs and Next question; a short list of
prompts about inputs, order of actions, interruption, permissions and scale.

1. Read the README, the code layout, the tests and recent history, if any.
2. Create docs/exploratory/areas.md: up to five areas, each with a one-sentence question and
   the files that made you choose it. Weigh recent changes and weak tests. Mark them
   "proposed". If there is no code, say so in the file and propose no area.
3. Add to questions.md at most five prompts specific to this product, naming the file behind
   each.
4. Do not fill in session notes and do not claim to have tested anything. Do not ask me
   questions. End with what I have to decide, such as the area to start with.
```
