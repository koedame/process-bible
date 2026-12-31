# Start Lean Software Development

Measure how one change spent its time, then accept work only as fast as you release it.

This page as Markdown: https://process-bible.koeda.me/start/lean-software-development.md

This kit starts [Lean Software Development](../processes/lean-software-development.md) with one team and its own request queue. It adds no meetings on the first day. The sources for what it states are listed on the process page.

## Before you start

- A team that can put its own changes into production, or can name who does and how long that takes.
- Dates you can look up: when a change was requested and when it was released.
- Someone who may answer a requester with "no".
- **Our reading:** if features and dates are all contracted in advance, start with the measurements and expect little room to refuse work.

## Smallest version

**Our reading:** the method is a set of principles with no fixed ceremony. This is the least that changes how work flows.

- You know how long a request takes and how little of that time is work.
- You accept no more than you release.
- Every new request gets a date you can keep, or "no".
- Changes reach the main branch often and pass automated tests.

## First day

**Our reading:** the order, the four-week window and counting in working hours are ours.

1. Take one recently released change. Write its request date, release date and hours of work in [the request log](lean-software-development/request-log.csv).
2. Divide the hours of work by the total hours between the two dates. Count both in working hours, and do the same every time.
3. Count how many items reached production in each of the last four weeks.
4. List everything accepted and not released, including work waiting for review or deployment.
5. Agree [the intake rules](lean-software-development.md#file-intake-rulesmd), with the weekly count as the most you accept.

## First two weeks

Steps 4 and 5 are our reading.

1. Keep only a small buffer of accepted work that nobody has started. Answer the rest with a later date or "no".
2. Answer each new request quickly with a promise date or "no".
3. Integrate into the main branch often with automated tests. Fix a broken main branch before anything else.
4. Release what is half done before starting something new.
5. After each release, ask the requester whether it got the result they wanted, and let that answer choose the next item.
6. Work out the times again for what you released in these two weeks.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Request log](lean-software-development/request-log.csv): one row per request, with the dates and hours the measure needs.
- [Intake rules](lean-software-development.md#file-intake-rulesmd)

## Signs it is working, signs it is not

The "Working" list and the last line under "Not working" are our reading.

Working:

- The list of accepted, unreleased work gets shorter.
- Requesters receive dates and they hold.
- Somebody has been told "no" and the list did not grow around it.

Not working:

- The backlog grows every week and is prioritized again and again.
- The team follows a plan and measures variance from it, which Mary Poppendieck says does not allow for learning.
- "Right the first time" turns into a demand for a complete, unchangeable description before work starts.
- Targets are set on merged pull requests while time to release stays the same.

## What to add next

**Our reading:** when to add each of these is our judgment.

- A board with limits from the [Kanban Method](kanban-method.md), to see where work waits.
- [Continuous Delivery](continuous-delivery.md), when waiting for deployment is the largest gap.
- [Lean](../processes/lean.md) for the wider ideas. The kit has no separate steps for them.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste the text below. The agent can measure from history. It cannot know when a person first asked. If other people can read the repository, keep the filled request log in a private place, because it records who asked for what.

```text
This repository holds request-log.csv and intake-rules.md, a starter kit for Lean Software
Development. Fit them to this repository. Do not ask questions; write down assumptions instead.

1. Create docs/lean/ and move the two files there. Remove the example row from the log. If
   you cannot move a file, write the copy, leave the original and tell me.
2. Read the git log and tags. Write docs/lean/baseline.md: how often changes were released over the
   recorded history, and for recent releases the days from first commit to release. Say which tag or
   branch you treated as a release. If there is no sign of releases, say that and give no numbers.
3. State in baseline.md that first commit is later than the request, so real lead time is longer.
4. Leave hours of work, request dates and the weekly limit as TODO.
5. Do not invent numbers. Do not change code or CI.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: intake-rules.md

```markdown
# Intake rules

- Items released per week, average of the last four weeks:
- Most we accept per week (no more than the line above):
- Most accepted items waiting to start:
- Who answers requests, and within how many working days:
- Every answer is "yes, by <date>" or "no". "Added to the backlog" is not an answer.
- A broken main branch is fixed before new work.
- Work waiting for review or release counts as unfinished.
- We check these numbers again on:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
