# Start Pair Programming

One pair, one defined task, a short agreement and a two-sprint trial.

This page as Markdown: https://process-bible.koeda.me/start/pair-programming.md

This kit starts [Pair Programming](../processes/pair-programming.md) with two willing people and grows from there. It does not require the rest of [Extreme Programming](extreme-programming.md). The sources for what it states are listed on the process page.

## Before you start

The last two conditions are our reading.

- Two people who want to try it. The Agile Alliance glossary says pairing cannot be fruitfully forced.
- One reasonably well-defined task.
- A setup where both can see the code and either can type: one screen and keyboard, or a shared editor with voice.
- A lead who accepts that two people will be on one task.

## Smallest version

**Our reading:** below this it is one person working and another watching.

- Two people on the same task at the same time.
- One drives. The other thinks ahead, reviews and says what they see.
- The keyboard and the roles change hands often.

## First day

**Our reading:** the timings are ours, and so are the timer in step 3 and what step 5 says about the first day. The goal and the switching follow the advice of Böckeler and Siessegger.

1. Agree how you work, using [the pairing agreement](pair-programming.md#file-agreementmd) for hours, breaks, how to swap and how to stop.
2. Write one small goal, such as a failing test, at the top of a [session note](pair-programming.md#file-sessionmd).
3. Work toward it, switching keyboard and roles regularly. A timer helps until swapping is a habit.
4. When the goal is met, pick the next one.
5. Stop after three or four hours on the first day, and each say one thing to change. Böckeler and Siessegger advise six hours a day at most.

## First two weeks

1. Agree core pairing hours, and take breaks inside them.
2. Make pairing the default for the trial, which follows Böckeler and Siessegger's example of two sprints.
3. Rotate pairs, but give a new partner enough time to understand the work.
4. **Our reading:** when work is done alone, send it through a pull request.
5. After two sprints, ask what went well and what was hard. Decide which kinds of task you will pair on.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Pairing agreement](pair-programming.md#file-agreementmd)
- [Session note](pair-programming.md#file-sessionmd)

## Signs it is working, signs it is not

**Our reading:** working:

- Either partner can explain the change to a third person.
- The quieter or newer person types as much as the other.
- Changes wait less for review.

Not working:

- One partner goes silent. The glossary says no benefit can be expected unless both are actively engaged.
- One person never hands over the keyboard, or dictates keystrokes.
- One partner digs into the task or into side topics, and the other cannot follow.
- People are worn out by the afternoon.

## What to add next

**Our reading:** when to add each of these is our judgment.

- A note in each commit or pull request naming both people, if you must show who reviewed what.
- [Continuous Integration](continuous-integration.md), which Böckeler and Siessegger say goes hand in hand with pairing.
- [Mob Programming](mob-programming.md) for the odd problem that needs the whole team.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below. Pairing itself is between people, so the agent only sets up the files and the commit habit.

```text
This repository holds agreement.md and session.md, a starter kit for Pair Programming by two people.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Create docs/pairing/ and move the two templates there. If you cannot move a file, write
   the copy, leave the original and tell me.
2. Read the README, CI files and test setup. In session.md, under "Checks before we commit",
   write the real commands that run the tests and the linter. If there are none, write
   "none yet" and say so in your report.
3. Create .gitmessage in the repository root: a subject line, a blank line, and a commented example
   of a "Co-authored-by: Name <email>" line for the partner. Leave names as placeholders.
4. In agreement.md, leave hours, breaks and names as TODO for the pair.
5. Report the command a person can run to use the message template:
   git config commit.template .gitmessage
   Do not run it yourself.
Do not change code or CI.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: agreement.md

```markdown
# Pairing agreement

Trial: two sprints, from ____ to ____. We look at it again on the last day.

- Core pairing hours:
- Longest day of pairing: 6 hours
- Breaks:
- Swap keyboard and roles: at each passing test, or every ___ minutes
- Setup (one machine, or which shared editor and call):
- Change partners: every ___ days
- Work we will not pair on:
- Either partner may say "I am lost" or "I need a break" at any time, and we stop.
- Solo changes are reviewed by:
```

### File: session.md

```markdown
# Session ____-__-__

Pair:
Goal of this session (small enough to finish today):

Next three steps:
1.
2.
3.

Checks before we commit:

## Before we part

- What we finished:
- What the next person needs to know:
- Something one of us learned:
- One thing to do differently:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
