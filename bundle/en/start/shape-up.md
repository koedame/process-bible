---
type: Starter Kit
title: Starting Shape Up
description: One six-week experiment with a shaped project, a small team left alone and a hard stop at the end.
x-pb-id: shape-up
x-pb-process: shape-up
x-pb-reviewed: 2026-12-27
---
This kit runs the single six-week experiment that the book *Shape Up* offers to teams that are not ready for a big change. The [Shape Up page](../processes/shape-up.md) cites the book and the accounts from companies.

## Before you start

- A project that fits comfortably within six weeks.
- One designer and two programmers who can give it the whole time, with no interruptions.

**Our reading:** you also need these.

- A person or pair who can weigh design, technology and business, and will shape the project before the team starts.
- Someone outside the team who takes urgent bugs and support for the six weeks.
- Agreement from whoever can interrupt the team that they will not.

A team of two or three is a special case: the book says it can drop cycles, cool-downs, formal pitches and the betting table.

## Smallest version

The book's experiment has five parts.

- One significant project, shaped before it starts.
- One designer and two programmers, not interrupted.
- No betting table this once: the shaped work is handed over at a kick-off.
- A shared room or chat, where the team finds and tracks its own tasks.
- Interface and code wired together early, to finish one piece.

**Our reading:** add the hard stop as a sixth. Say before the start that unfinished work gets no automatic extension, as the book's circuit breaker does.

## First day

**Our reading:** this day starts the shaping. Kick off only when the pitch passes its own checklist, even if that takes longer.

1. Pick the project and name the shapers and the team.
2. Set the appetite: the most time the idea is worth. Here it is six weeks or less.
3. Draft the [pitch](shape-up/pitch.md). Cut scope until the solution fits the appetite.
4. List the unknowns that could swallow the time, and resolve them or cut them out.
5. Put the kick-off and the last day of the cycle in the calendar, and name the person who takes interruptions.

## First two weeks

These are the first two weeks of the six. **Our reading:** follow this order.

1. Hold the kick-off with the pitch. The team asks questions and then owns the tasks.
2. The team reads the code and lists tasks as it finds them.
3. Choose one meaningful slice and build it from end to end, so that it can be tried.
4. Name the parts of the project in the [scope sheet](shape-up/scopes.md), and say for each whether it is still being figured out or being carried out.
5. Take the most unknown part next.

At the end of week six, fill in the [cycle review](shape-up/cycle-review.md).

## Templates

- [Pitch](shape-up/pitch.md): the shaped project, on a page or two. Its first five headings are the five parts of a pitch in Shape Up.
- [Scope sheet](shape-up/scopes.md): a text form of the book's hill chart.
- [Cycle review](shape-up/cycle-review.md): what shipped, what happens to the rest and what to try next.

## Signs it is working, signs it is not

**Our reading:** check the first two in week two and the rest at the end.

| Working | Not working |
|---|---|
| One slice runs end to end early | Interface and code meet in week five |
| The team cuts scope on its own | Every cut goes up to a manager |
| Scopes move from unknown to known | A scope stays uphill for weeks |
| The team was not pulled away | Urgent work ate the cycle |
| The date held | The project got another week without a new bet |

The former CTO of Customaite, which stopped using the method after two years, reports that a three-week appetite was sometimes read as the planned length, and work expanded to fill it. Trustpair reports overloaded cycles.

## What to add next

The book names two other starting points: shape first and feed the result into the existing schedule, or work in six-week cycles. **Our reading:** if the experiment went well, add these one at a time.

- A two-week cool-down after each cycle.
- A betting table in the cool-down, where decision makers pick the next projects from pitches.
- A second shaping track that runs while the team builds.

## Hand it to your agent

Copy the three templates into `shape-up/` in your repository. Write the raw idea and your appetite in the last two lines, then paste this to your coding agent.

```text
Help me shape one project before a team bets six weeks or less on it. The
templates are in shape-up/: pitch.md, scopes.md and cycle-review.md. If one is
missing, say so and stop.

1. Read the README and the parts of the code that the idea below touches. Change
   no code.
2. Write shape-up/pitch-draft.md from pitch.md. Keep the solution rough: the main
   elements and how they connect, without screen layouts or a task list.
3. Under rabbit holes, list unknowns you found in the code, each with its file.
4. Under no-gos, propose what to leave out so that the work fits the appetite,
   marked "proposed".
5. Do not fill in people or dates, and leave scopes.md and cycle-review.md empty.
   Do not ask me questions. End with the questions a shaper has to answer before
   this is ready to bet on.

The idea:
The appetite:
```
