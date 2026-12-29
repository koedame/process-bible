---
type: Starter Kit
title: Jobs to Be Done starter kit
description: Interviews with people who switched, to learn what job they wanted done and what one product decision that changes.
x-pb-id: jobs-to-be-done
x-pb-process: jobs-to-be-done
x-pb-reviewed: 2026-12-27
---
The name covers more than one method. This kit starts with switch interviews, which follow Bob Moesta's account. The survey of outcomes that Tony Ulwick describes comes later. See the [Jobs to Be Done page](../processes/jobs-to-be-done.md) for both and for the sources.

## Before you start

The first two conditions are our reading.

- You can reach people who switched to your product, away from it, or into the category.
- One decision is waiting on the answer, such as what to build next or whom to sell to. Write it down first.
- Habitual buyers are a poor source. Moesta says he cannot uncover the causes from them, and talks to people who switched.

## Smallest version

Interviews about switches that happened, recorded as what people did and felt. **Our reading:** a job statement written at a desk, traceable to no person, is below the line.

## First day

**Our reading:** take these in order.

1. Choose the question: why people switch to or from you.
2. List ten people who switched and ask for five.
3. Read the [interview guide](jobs-to-be-done/interview-guide.md) and practice once with a colleague about something they bought.

## First two weeks

Steps 1 to 3 follow Moesta's account. Steps 4 to 6 are our reading.

1. Interview them. As Moesta describes, ask what they did, what pushed and pulled them, and what they feared or were used to.
2. Leave your product's name out as long as you can. Moesta finds it easier to start by asking about a competitor's product.
3. When someone says "easy" or "fast", Moesta says to keep asking until the word turns into an action a developer can use.
4. After each interview, fill the [switch record](jobs-to-be-done/switch-record.md) the same day.
5. Group the records by the progress people wanted, and write one job story for each group.
6. Write down one product decision the findings changed. If none did, stop before scaling the study up.

## Templates

- [Interview guide](jobs-to-be-done/interview-guide.md)
- [Switch record and job story](jobs-to-be-done/switch-record.md)

A job story reads "When [situation], I want (to) [motivation], so that (I can) [expected outcome]", a format Alan Klement proposed.

## Signs it is working, signs it is not

Unless a line names a source, these signs are our reading.

Working:

- Every job story points to named interviews.
- The team learns of a competitor or workaround it had not counted.

Not working:

- A job story with no problem in it. A study by Lucassen and co-authors found that of 113 stories collected from public sources, only 36 described a problematic situation.
- A solution written as a job story. The same authors note that the short template does not prevent this.
- Interviews keep returning to opinions about your features.

## What to add next

- To rank which outcomes are poorly served, state the job without naming a solution, map its steps, and collect outcomes. Then survey a statistically valid sample on importance and satisfaction.
- **Our reading:** test what you build for the job with the [Product Discovery kit](product-discovery.md). A correct job can still get a solution that fails in use.

## Hand it to your agent

Copy the two template files into `docs/jobs/` in your repository. Then paste this to your coding agent. Keep the filled switch records where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are preparing switch interviews (Jobs to Be Done) for the product in this repository.

Read docs/jobs/interview-guide.md and docs/jobs/switch-record.md, then the README and other documents about the product.

Do this without stopping to ask me questions:
1. Create docs/jobs/plan.md: the decision the interviews should inform (marked "proposal"), who counts as someone who switched in each direction, and where the repository suggests we might find them.
2. Create docs/jobs/interview-guide-product.md: the guide adapted to this product. Do not add questions that ask what people would like or whether they would use a feature.
3. List the products, tools or habits people may have used before ours. Mark each as "from the repository" with its file path, or "guess".
4. Do not write job stories, and do not invent any interview. Job stories come only from real records.

End with what a person has to decide or find out.
```

A model can draft job statements from nothing. **Our reading:** treat those as guesses until a buyer's account supports them.
