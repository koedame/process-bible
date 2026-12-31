# Start a dark launch

Call new back-end code from real requests behind a flag, keep its result hidden, stop it from writing and compare what it returns.

This page as Markdown: https://process-bible.koeda.me/start/dark-launching.md

This kit runs one [dark launch](../processes/dark-launching.md): a new or rewritten back-end path called by existing users' requests. The process page cites the sources.

## Before you start

- An action users already take that the new code can hang behind. A product without users has no such traffic.
- **Our reading:** spare capacity for the extra work, since every mirrored request costs twice.
- A flag that switches the hidden call off in production.
- **Our reading:** a new path that can run without writing, charging or sending anything.

If the question is whether users will choose the feature, a dark launch cannot answer it. Martin Fowler points to a canary release for that.

## Smallest version

The new code is called as it would be when live, its result is not shown, the call can be switched off, and someone looks at the load and the answers.

## First day

**Our reading:** this order keeps the hidden call from hurting anyone.

1. Write the question the launch should answer, and the numbers that end it, in the [dark launch plan](dark-launching.md#file-planmd).
2. List every side effect of the new path. Disable each, or do not launch.
3. Put the call behind a flag that is off by default, as in [feature toggles](../processes/feature-toggles.md).
4. Give the call a time limit and catch its errors, so the old answer is returned in every case.
5. Record its latency, errors and, for a rewrite, whether the answers match.
6. Turn it on for a small share of requests.

## First two weeks

Watching the load, comparing the two paths and adding the entry point once performance is acceptable come from Martin Fowler. Step 4 draws on Google's SRE Workbook. The stepped increase, the log and the cleanup are our reading.

1. Watch the old path's latency and errors with the flag on and off.
2. Raise the share in steps until it matches the load you expect at launch.
3. Sort the mismatches and note the cause of each in [the comparison log](dark-launching/comparison-log.csv).
4. Check that the two paths do not share a cache that flatters the new one. The Google SRE Workbook raises this for traffic copied to a test system.
5. When performance is acceptable, add the entry point. Then delete the hidden call and the flag.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Dark launch plan](dark-launching.md#file-planmd): question, side effects, limits and end.
- [Comparison log](dark-launching/comparison-log.csv): mismatches and their causes.

## Signs it is working, signs it is not

**Our reading:** look daily while the flag is on.

| Working | Not working |
|---|---|
| Users notice nothing | The page is slower with the flag on |
| Mismatches have causes and get fixed | Results are dropped and nobody compares them |
| The launch has an end condition | The hidden call is still there months later |
| The team says who sees the feature | "Dark launch" is used when some users already see it |

## What to add next

- **The feature depends on a user's choice:** a [canary release](../processes/canary-release.md).

## Hand it to your agent

Save the two templates into `docs/dark-launch/`, then paste this to your coding agent, naming the code to shadow if you have chosen it. If other people can read the repository, keep the filled plan and comparison log in a private place, because they can hold production data and name side effects that are not yet disabled.

```text
Prepare a dark launch for this repository. Templates may be in docs/dark-launch/:
plan.md and comparison-log.csv. If one is missing, create it. The plan has: the
question, the triggering request, side effects and how each is disabled, the time
limit, the measurements, the stop conditions and the end. The log is CSV with the
header date,request_id,old_result,new_result,cause,action.

1. Read the README, the application code and its configuration.
2. If I named a new code path and the existing one, fill in the plan and list every
   write, payment, message and external call the new path makes, with file and line.
3. Only if the new path has no side effects, add the hidden call behind a flag that
   is off by default, with a time limit, error catching and logging of latency and
   mismatches. Return the old result in every case. Add tests for flag off, flag on,
   and the new path failing. Do not log personal data.
4. If I named no path, or there is no application code, write only the documents
   with TODO and change no code.
5. Do not ask me questions. End with a list of what a person has to decide or check.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: plan.md

```markdown
# Dark launch plan

What we want to learn:
Existing request that will call the new code:
Flag name (off by default):
Owner:

## Side effects of the new path

| Effect (write, charge, message, external call) | Where | How it is disabled |
|---|---|---|
| | | |

## Limits

- Time limit for the hidden call:
- Share of requests at each step:
- Switch the flag off if the old path's latency or error rate passes:

## Measurements

- Latency and errors of the hidden call
- Latency and errors of the request with the flag on and off
- Share of matching answers (for a rewrite)

## End

Add the entry point when:
Give up when:
Delete the hidden call and the flag by:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
