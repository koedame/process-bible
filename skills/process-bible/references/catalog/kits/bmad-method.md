# Try the BMad Method

One small, self-contained build with a spec you read before approving, and a record of what it cost.

This page as Markdown: https://process-bible.koeda.me/start/bmad-method.md

This kit trials the [BMad Method](../processes/bmad-method.md) on one small change before a team adopts it. The process page links the README and the documentation; install from the current instructions there.

## Before you start

**Our reading:** you need all three.

- A coding tool that the current BMad documentation says it supports.
- A repository under version control, with a way to tell whether a change works.
- A comparison: a change of similar size that you did your usual way.

## Smallest version

The documentation's four activities are Clarify, Plan, Build and verify, and Learn and adjust, and a small change can go straight to build. **Our reading:** keep a written spec that a person reads before code, and a check of the result.

## First day

**Our reading:** this order follows the getting-started guide and adds a record.

1. Choose one small, self-contained change, as the guide does.
2. Write the request with [request.md](bmad-method.md#file-requestmd).
3. Install BMad on a branch, and look at which files it added before you commit them.
4. Give the developer agent the request and answer its questions.
5. Read the spec with [spec-review.md](bmad-method.md#file-spec-reviewmd) before you approve it.
6. Verify the result yourself, then note time and outcome in [trial-log.md](bmad-method.md#file-trial-logmd).

## First two weeks

**Our reading:** work upward in size.

1. Do two or three more small changes and log each.
2. Then take one change with high risk, unclear requirements, a shared technical contract or several stakeholders. The documentation says these are where planning comes in.
3. Mark stories done yourself. The guide leaves this to you, or to a script or agent session that you direct explicitly.
4. At the end of an epic, hold the retrospective the documentation describes.
5. Compare the log with your usual way, and decide to continue, narrow or stop.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [request.md](bmad-method.md#file-requestmd): the short request given to the developer agent.
- [spec-review.md](bmad-method.md#file-spec-reviewmd): what to check before approving a spec.
- [trial-log.md](bmad-method.md#file-trial-logmd): time and outcome per change.

## Signs it is working, signs it is not

**Our reading:** check the log after two weeks.

| Working | Not working |
|---|---|
| You corrected a wrong assumption in a spec | You approve specs without reading them |
| A new session picked up work from the written record | Documents and code disagree |
| Small changes stay small | A small change grows several planning files |
| Time to working code is acceptable to the team | Days pass with documents and no code |

One user reported that last case on a very small app and said they were switching tools.

## What to add next

**Our reading:** add planning workflows only for work that needs them. If all you want is a written spec that code is built from, compare with [spec-driven development](../processes/spec-driven-development.md).

## Hand it to your agent

This prepares the trial. It does not install BMad. Paste it with your change described in the last line.

```text
Prepare a trial of an agent workflow in this repository. Do not install anything and
do not write product code.

1. Create docs/trial/request.md with the headings Change, Why, Out of scope and How we
   will check it. Fill in what my description and the repository support, and write
   TODO for the rest.
2. Create docs/trial/spec-review.md: a checklist asking whether the spec matches the
   request, lists its assumptions, stays in scope and says how to verify the result.
3. Create docs/trial/trial-log.md with a table: Date, Change, Way of working, Hours,
   Worked?, What we corrected.
4. Do not ask me questions. End with the TODOs a person must fill.

The change I want to try first:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: request.md

```markdown
# Change request

**Change:** (one or two sentences, for example "Export the order list as CSV.")

**Why:** (who needs it and for what)

**Out of scope:** (what must not change)

**How we will check it:** (the command, or the steps a person takes)
```

### File: spec-review.md

```markdown
# Spec review, before approval

- [ ] It solves the problem in the request, not a neighboring one.
- [ ] Every assumption it makes is written down, and I agree with each.
- [ ] Nothing in it goes beyond the request.
- [ ] It says how the result will be checked.
- [ ] I can explain it to a teammate without opening the code.

If a box stays empty, answer in the session and ask for a revised spec.
```

### File: trial-log.md

```markdown
# Trial log

| Date | Change | Way of working (usual / BMad) | Hours to working code | Worked on first check? | What we had to correct |
|---|---|---|---|---|---|
|  |  |  |  |  |  |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
