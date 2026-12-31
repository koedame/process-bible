# Start with the Toyota Production System

Start on one flow of repeating work with a stop rule and a small stock limit between two steps.

This page as Markdown: https://process-bible.koeda.me/start/toyota-production-system.md

This kit starts the two pillars of the [Toyota Production System](../processes/toyota-production-system.md), jidoka and Just-in-Time, on one flow of work. It does not install the whole system. What the kit takes from Toyota is cited on that page.

## Before you start

**Our reading:** all of these conditions are ours.

- Work that repeats, with at least two steps where one takes what the other made.
- Someone can respond to a stop within minutes during working hours.
- A manager who accepts that output may fall while causes are being fixed.
- You know what the next step needs, when and how much.

## Smallest version

Toyota describes work that stops when something is abnormal, and a preceding process that replenishes what the next one picked up, from a minimum stock.

**Our reading:** keep one written standard for one step, one rule for stopping, one visible signal and one stock limit. Cards and boards without the stop are not the system.

## First day

**Our reading:** this order is ours.

1. Pick two adjacent steps, for example review and release.
2. Do the upstream step by hand and write it down in the [standard work sheet](toyota-production-system.md#file-standard-workmd). Toyota says work must first be done well by hand and improved, and only then built into machines.
3. Agree what counts as abnormal, who stops and who answers, in the [stop rule](toyota-production-system.md#file-stop-rulemd).
4. Set a small limit on finished items waiting between the two steps. The upstream step starts a new one only when the downstream step takes one.

## First two weeks

**Our reading:** the steps in this section are ours.

1. Stop every time the rule says so, and record the stop in the [stop log](toyota-production-system.md#file-stop-logmd).
2. Fix the item, then look for the cause and change the standard so it does not recur.
3. Each day, read the new log entries with the people who do the work.
4. When waiting is rare for a week, lower the limit by one. When the downstream step is often idle, find why before raising it.
5. Only then automate a check that has stayed stable by hand.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Standard work sheet](toyota-production-system.md#file-standard-workmd): the steps, the check and the stock limit.
- [Stop rule](toyota-production-system.md#file-stop-rulemd): what is abnormal and who answers.
- [Stop log](toyota-production-system.md#file-stop-logmd): each stop, its cause and the change.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| Work stops and someone comes | Nothing has stopped in two weeks |
| The standard changed because of a stop | The same cause appears again and again |
| The stock limit holds | Items pile up "just this once" |
| People pull the signal without asking permission | Stopping is treated as a failure of the person |

## What to add next

**Our reading:** add one at a time.

- **Daily small changes:** [Kaizen](../processes/kaizen.md).
- **A cause that takes more than a day:** [A3 problem solving](../processes/a3-problem-solving.md).

## Hand it to your agent

Save the three templates into `docs/tps/` in your repository, then paste this to your coding agent.

```text
Set up a stop rule for the delivery flow of this repository. Work in docs/tps/
with standard-work.md (step, input, actions, check, stock limit), stop-rule.md
(abnormality, who or what stops, signal, who answers, how work restarts) and
stop-log.md (date, what was abnormal, fix, cause, change to the standard). Keep
existing files and headings.

1. Read the README, the CI and release configuration and the test setup.
2. In standard-work.md, describe one step as the repository does it now, with the
   real commands.
3. In stop-rule.md, list the checks that already stop the flow and those that
   only warn, each with its file. Propose abnormalities that pass today.
4. Do not change CI, branch settings or code. Leave stop-log.md with its header.
   Leave people and the stock limit as TODO.
5. Do not ask me questions. End with the settings and decisions a person has to
   make, such as requiring a check before merging.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: standard-work.md

```markdown
# Standard work: TODO (name of the step)

**Input it takes, and from where:** TODO
**Output, and who picks it up:** TODO
**Finished items allowed to wait:** TODO (start a new one only when one is taken)
**Pace the next step needs:** TODO

| No. | Action | Check that it is right |
|---|---|---|
| 1 | TODO | TODO |
| 2 | TODO | TODO |

**Last changed, and because of which stop:** TODO
```

### File: stop-log.md

```markdown
# Stop log

| Date | What was abnormal | Fix for this item | Cause | Change to the standard |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO |
```

### File: stop-rule.md

```markdown
# Stop rule

Stopping is part of the job. Nobody is blamed for it.

| Abnormality | Who or what stops | Signal | Who answers | Restart when |
|---|---|---|---|---|
| A check fails | TODO | TODO | TODO | The check passes and the cause is noted |
| The standard cannot be followed | The person doing the step | TODO | TODO | TODO |
| The waiting limit is reached | The upstream step | TODO | TODO | The next step takes an item |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
