---
type: Starter Kit
title: Start DesignOps
description: Find the biggest pain in how designers work, give it an owner, fix it with the teams and ask again.
x-pb-id: designops
x-pb-process: designops
x-pb-reviewed: 2026-12-27
---
The [DesignOps page](../processes/designops.md) has the reasons and the sources. This kit starts it as a part of one person's week, without hiring a role.

## Before you start

- Designers in more than one team, or enough of them that work is repeated. **Our reading:** one small team can simply fix what annoys it.
- A lead who will give one person some hours a week. Nielsen Norman Group (NN/g) says a dedicated role is not required to start improving processes.
- **Our reading:** designers who are willing to say what slows them down.

## Smallest version

Ask the designers what hurts, choose one thing, give it an owner, build the answer with the people who will use it, and ask again. **Our reading:** a list of tools and meetings handed down to teams is not this.

## First day

**Our reading:** the order of these steps, and of the first two weeks, is ours. Where a step names a source, the point is theirs.

1. Name an owner and the hours they have.
2. Copy [the listening tour guide](designops/listening-tour.md) and book 30 minutes with three to five designers.
3. Ask one product manager or developer who works with them for a slot as well.
4. Hold the first conversation, and record it in [the pain log](designops/pain-log.md).

## First two weeks

Steps 1 and 2 follow Kate Kaplan's article for NN/g. Steps 3 to 5 are our reading.

1. Finish the conversations. NN/g names listening tours, interviews and surveys as ways to find the biggest pain.
2. Group what you heard, and mark the pains with the largest potential return.
3. Choose one. Write its [charter](designops/charter.md): what will look different when the problem is gone, and who helps.
4. Build a first answer with the designers who raised it.
5. Tell everyone what you chose and what you left for later.

## Templates

- [Listening tour guide](designops/listening-tour.md): the questions.
- [Pain log](designops/pain-log.md): what was heard and how often.
- [Charter](designops/charter.md): one problem, one page.

## Signs it is working, signs it is not

**Our reading:** check these a month after the first change.

| Working | Not working |
|---|---|
| Designers use the new thing without being told | Teams work around it |
| People bring the owner problems | The owner invents problems |
| The charter's "what will look different" can be checked | Success is the number of documents written |
| Something unused has been removed | Everything added is still there |

## What to add next

- If the pain is in research, such as recruiting or consent, start [ResearchOps](../processes/researchops.md).
- If it is in components built several times, a [design system contribution model](../processes/design-system-contribution-model.md).
- If designers do not see each other's work, a [design critique](../processes/design-critique.md).

## Hand it to your agent

Paste this into a coding agent in the repository where your team keeps its working documents. Keep the filled pain log where only the team can read it, not in a repository that others can read: it holds what real people said.

```text
Set up files for starting DesignOps as a part-time responsibility. Work only on files; do not push and do not send anything.

1. Read the repository for anything about how designers work: onboarding notes, design system, research files, tool lists.
2. Create docs/designops/listening-tour.md: a 30-minute conversation guide asking about the last week of work, what was repeated, what was waited for, what was hard to find, and what one thing they would change.
3. Create docs/designops/pain-log.md: a table of date, who (role only), pain in their words, how often, what it costs.
4. Create docs/designops/charter.md: the problem, who has it, evidence, what will look different when it is gone, owner, hours a week, who builds it with us, date to ask again.
5. Create docs/designops/found.md listing what the repository already has that relates to these, with file paths. Do not invent pains, names or numbers; write TODO. Do not ask me questions. End by listing what I must decide.
```
