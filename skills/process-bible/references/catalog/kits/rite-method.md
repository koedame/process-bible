# Start a RITE test

Test with one participant at a time, fix what is clear before the next one, and keep testing until the fixes hold.

This page as Markdown: https://process-bible.koeda.me/start/rite-method.md

This kit runs one test with the [RITE Method](../processes/rite-method.md), following the 2002 paper by Medlock and co-authors, which is cited on that page.

## Before you start

- You have tasks that every user must be able to do without exception, and the team agrees on them.
- A decision maker will attend and act on what is seen. The authors say attending and reviewing is not enough.
- The design can change quickly. The authors' examples are less than 2 hours, or before the next day of testing.
- The person running the test knows the domain. The authors say a more traditional test is more appropriate for a usability engineer who is new to it.

## Smallest version

Agreed tasks, one participant at a time, a sort of each issue after each session, fixes before the next person, and more participants after the last change. If all sessions finish before any change, it is an ordinary usability test.

## First day

**Our reading:** this order gets a test plan agreed in a day.

1. Write the tasks and who the participants are in the [test plan](rite-method.md#file-test-planmd).
2. Name the decision maker and keep developer time free for fixes.
3. Recruit more people than you expect to need, since every change needs new people to check it.
4. Schedule sessions with gaps long enough to make a fix.

## First two weeks

1. Run a session with the [session sheet](rite-method.md#file-sessionmd).
2. Straight afterwards, sort each issue: clear cause and quick fix; clear fix that takes longer; no obvious cause; or possibly caused by the test itself.
3. Fix the first kind before the next person.
4. Start the second kind, and use it when it is ready.
5. Collect more data on the other two.
6. Record each change in the [change log](rite-method.md#file-change-logmd), with how many later participants passed that point. **Our reading:** one line per change is enough.
7. After the last change, keep testing with new participants until you are confident the fixes hold.

The paper sets no fixed number and points to binomial probability tables. **Our reading:** if a problem hits 30% of users, six participants in a row would show it at least once with about 88% probability; for 10% of users the figure is about 47%.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts and wording in these templates are ours.

- [Test plan](rite-method.md#file-test-planmd)
- [Session sheet](rite-method.md#file-sessionmd)
- [Change log](rite-method.md#file-change-logmd)

## Signs it is working, signs it is not

**Our reading:** check after the fourth or fifth session.

| Working | Not working |
|---|---|
| Later participants get further than earlier ones | New problems come from earlier changes |
| Each change has been tried by someone | Changes pile up for a round |
| You can say which change had which effect | Many things changed at once |
| The decision maker settles fixes on the day | Fixes wait for a meeting |

Small samples between changes can let less frequent but important problems slip through. Where missing one rare error is unacceptable, use a larger test.

## What to add next

- **The prototype does not exist yet:** build it in a [Design Sprint](../processes/design-sprint.md) and test it this way.
- **You do not know what users need to do:** research first; the tasks of a RITE test are chosen before it begins.

## Hand it to your agent

Save the three templates into `docs/rite/`, then paste this. Real people take the test; do not count a simulated user as the participant who confirms a fix. Keep the filled session notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are running a RITE usability test. The templates are in docs/rite/: test-plan.md,
session.md and change-log.md. If one is missing, create it with these parts: plan
(tasks with a success criterion, participants, decision maker, developer time);
session sheet (what the participant did, issues, sort into four kinds); change log
(seen, changed, later participants who passed).

1. Read the README, the user interface code and docs.
2. In test-plan.md, propose up to five tasks a user must be able to do, each with an
   observable success criterion and the file that shows the feature. Mark them
   "proposed". Leave participants, the decision maker and dates as TODO.
3. Do not simulate a participant or record any result.
4. If there are filled session sheets, sort each issue into the four kinds and say
   why. Propose a change for the first kind only. Do not edit the product code.
5. Do not ask me questions. End with what a person has to agree before session one.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: change-log.md

```markdown
# Change log

| No. | Seen (participant, task) | Change | First tried by | Later participants who passed / reached it | Still seen? |
|---|---|---|---|---|---|
| 1 | | | | | |
```

### File: session.md

```markdown
# Session sheet

**Participant:** P__ **Date:** ______________ **Design version:** ______________

"We are testing the product, not you. Please say what you are thinking as you go."

| Task | Done without help? | What they did or said |
|---|---|---|
| T1 | | |

## Issues, sorted straight after the session

| Issue | Kind: A clear cause, quick fix / B clear fix, takes longer / C no obvious cause / D maybe caused by the test | Action |
|---|---|---|
| | | |
```

### File: test-plan.md

```markdown
# RITE test plan

**Product and version:** ______________
**Decision maker (attends each session):** ______________
**Developer time kept free:** ______________
**Who the participants are:** ______________
**Who they are not:** ______________

## Tasks every user must be able to do

| Id | Task as read to the participant | Success is when |
|---|---|---|
| T1 | | |

## Schedule

| Participant | Date and time | Gap before the next one |
|---|---|---|
| P1 | | |

## Stopping

We stop when ______ participants in a row after the last change showed none of the fixed problems.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
