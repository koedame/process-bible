# Start Extreme Programming

Begin with tests, frequent integration and one-iteration planning, then add pairing.

This page as Markdown: https://process-bible.koeda.me/start/extreme-programming.md

A 2002 review quotes Kent Beck advising against taking on all of [Extreme Programming](../processes/extreme-programming.md) at once: pick the worst problem, solve it the XP way, then pick the next. This kit starts with tests, integration and short planning, which is our reading of where most teams can begin. The sources for what it states are listed on that page.

## Before you start

The last two conditions are our reading.

- One team that can change its own code and how it works.
- A person who decides what is wanted and can be asked during the week. Beck's XP has an on-site customer.
- Tests that can run on one command, or the will to write the first one this week.
- A slow build or hardware in the loop makes late change costly. Fix that before expecting the rest to work.

## Smallest version

**Our reading:** below this it is no longer recognizably XP:

- Unit tests written before the code, all passing before work is integrated.
- Integration into the main system within hours.
- A short iteration whose stories the customer picks.
- Refactoring as part of each change.

[Pairing](pair-programming.md), collective ownership and a 40-hour week belong to XP too. Add them as soon as the four above hold.

## First day

Writing the test first in step 4 and the one-day limit in step 5 come from Don Wells's pages on Extreme Programming. Starting from the worst problem, and the script and workflow in steps 2 and 3, are our reading.

1. Name the problem that hurts most today, and write it at the top of [the working agreement](extreme-programming.md#file-working-agreementmd).
2. Make one script, `test.sh`, that builds the code and runs every test, and fails when any test fails.
3. Run it on every push with [the CI workflow](extreme-programming/xp-ci.yml). It is written for GitHub Actions and belongs in `.github/workflows/`.
4. Change one small thing test first: write a failing test, make it pass, then tidy the code.
5. Agree that nothing stays unmerged for more than a day, and shorten that toward hours.

## First two weeks

1. **Our reading:** plan a one-week iteration. The customer writes [stories](extreme-programming.md#file-storymd) and picks them; programmers estimate.
2. Merge at least daily, then more often.
3. When the main branch fails, fixing it comes before new work.
4. **Our reading:** pair on the riskiest story each day, and swap partners.
5. At the end of the iteration, show the customer what passes their tests, and use what you finished to size the next one.
6. Pick the next worst problem.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Story card](extreme-programming.md#file-storymd)
- [Working agreement](extreme-programming.md#file-working-agreementmd): Beck's XP has rules the team may change, if it agrees on the change and assesses its effects.
- [CI workflow](extreme-programming/xp-ci.yml): runs `test.sh` on each push and pull request.

## Signs it is working, signs it is not

**Our reading** of what working looks like:

- The main branch passes on most days, and a failure is fixed within hours.
- People change code they did not write, and the tests tell them when they broke it.
- The customer changes the order of stories between iterations without a fight.

Not working, where the first two signs are our reading:

- Tests are skipped or disabled to get a merge through.
- Branches live for a week and merging is an event.
- The team keeps its commitments by working overtime. Don Wells writes that a tired team gets less done, not more.

## What to add next

- Pair programming for all production code, and simple design.
- Small releases into production, from daily to monthly.
- **Our reading:** a [Definition of Done](../processes/definition-of-done.md) if work keeps being called finished before it is.

## Hand it to your agent

Copy the three templates into the root of your repository, then paste the text below. Protecting the main branch and requiring the check are settings you make on your host.

```text
This repository holds story.md, working-agreement.md and xp-ci.yml, a starter kit for Extreme
Programming: test first, integrate often, plan one short iteration.
Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Find how this project builds and tests. Write test.sh in the repository root that does both and
   exits with a non-zero status when anything fails. If there are no tests, pick the project's usual
   test runner and add one real test of existing behavior. If there is no code at all, make test.sh
   fail with a message that says to add the first test.
2. Move xp-ci.yml to .github/workflows/xp-ci.yml. Add any setup step the language needs before
   "sh ./test.sh".
3. Move story.md and working-agreement.md into docs/xp/. If you cannot move a file, write
   the copy, leave the original and tell me.
4. In working-agreement.md, replace the test command and leave "Worst problem today" for the team.
5. Run sh ./test.sh and report the result.
6. Write docs/xp/setup.md: the settings a person has to make (require the check before merging),
   and every assumption.
Do not change existing production code.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: story.md

```markdown
# Story: <short name>

As the customer describes it, in two or three sentences:

> A member can reset a forgotten password from the sign-in page.

## Acceptance tests (the customer says what passes)

- A registered address receives a link that works once.
- An unknown address gets the same message on screen.

## Estimate

Programmers' estimate (ideal days):    Iteration:    Done on:
```

### File: working-agreement.md

```markdown
# Working agreement

Worst problem today:

## Rules

- Write a failing test before the code that makes it pass.
- `sh ./test.sh` passes before anything is merged.
- Merge at least once a day. A branch older than a day is raised with the team.
- A failing main branch is fixed or reverted before new work.
- Refactor as part of the change, with the tests passing.
- Iteration: one week. The customer picks the stories; programmers estimate them.
- No overtime two weeks running.

## Changing a rule

Say what should improve and when we will look. Then try it.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
