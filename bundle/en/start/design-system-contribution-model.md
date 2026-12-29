---
type: Starter Kit
title: Start a design system contribution model
description: One place to propose, two short lists of criteria, a named contact and a dated answer to every proposal.
x-pb-id: design-system-contribution-model
x-pb-process: design-system-contribution-model
x-pb-reviewed: 2026-12-27
---
The [design system contribution model page](../processes/design-system-contribution-model.md) has the reasons and the sources. This kit adds a contribution path to a design system that already exists.

## Before you start

- A design system with a repository or library, and at least one person who maintains it.
- At least one product team outside the maintainers that uses it. **Our reading:** with one team, a formal path adds steps and no new knowledge.
- Maintainers who have time to help contributors. GOV.UK says its team needs an active role, helping with research, content design and accessible code.

## Smallest version

One place to see existing ideas and add to them, a written bar for a proposal and for a finished change, and a reviewer who answers. **Our reading:** without a date for the answer, proposals pile up and authors stop asking.

## First day

**Our reading:** the order of these steps, and of the first two weeks, is ours. Where a step names a source, the point is theirs.

1. Add [the criteria](design-system-contribution-model/CONTRIBUTING.md) to the system's repository. They follow the GOV.UK split: a proposal shows that it is useful and unique, and a finished change is usable, consistent and versatile.
2. Add [the proposal form](design-system-contribution-model/proposal.md) as an issue template, or as the form your tracker offers.
3. Name the reviewers, a day to read new proposals, and how soon each gets an answer.
4. Enter the requests you already know about, so that the list does not start empty.
5. Tell the product teams where it is.

## First two weeks

Step 1 draws on Brad Frost's process, and steps 2 to 4 on the GOV.UK Design System's published path. Asking a product team, in step 5, is our reading of what to do with GOV.UK's finding.

1. Decide for each open request: a one-off for one product, or part of the system. Brad Frost's process has the product team own one-off work.
2. For the first contribution taken on, agree scope, timing and a contact on the system team.
3. Meet the contributor weekly while the work is in progress, as GOV.UK does.
4. Review with [the checklist](design-system-contribution-model/review.md). Answer with "publish" or "address these first".
5. Ask one product team what would stop them contributing. GOV.UK learned that people need time, confidence, motivation and permission.

## Templates

- [Contribution guide](design-system-contribution-model/CONTRIBUTING.md): who may propose, the two criteria lists and the steps.
- [Proposal](design-system-contribution-model/proposal.md): what the proposer fills in.
- [Review checklist](design-system-contribution-model/review.md): what the reviewers record.

## Signs it is working, signs it is not

**Our reading:** check these after the first two decisions.

| Working | Not working |
|---|---|
| Every proposal has a dated answer | Proposals sit with no reply |
| Teams add evidence to existing proposals | The same component is proposed twice |
| Some changes come from outside the system team | Only maintainers contribute |
| One-offs are recorded as one-offs | Teams override styles and tell nobody |

## What to add next

- GOV.UK reported that waiting for proposals did not always match what the community needed, and said it would trial announcing the next priority and asking people to join.
- Check each contribution's code as any other change, with [pull request review](../processes/pull-request-review.md).

## Hand it to your agent

Paste this into a coding agent in the design system's repository.

```text
Set up a contribution path for this design system. Work only on files; do not push and do not change repository settings.

1. Read the README, the component folder and any contribution file. Note the framework and how components are documented and tested.
2. Create or extend CONTRIBUTING.md with: who may propose (anyone who uses the system); where to search first; a proposal must show it is useful (evidence of need from at least one product) and unique (not already covered); a finished change must be usable (tested with users and for accessibility), consistent (uses existing tokens, styles and patterns) and versatile (works in more than one place); steps: propose, decide one-off or system, agree scope, timing and contact, build with a weekly catch-up, review, publish. Name the real test and build commands.
3. Create .github/ISSUE_TEMPLATE/component-proposal.md (or the equivalent for the host this repository uses) asking for: the problem, who needs it, evidence, what was searched, and whether the proposer can help build it.
4. Create docs/contribution-review.md: a checklist for the three finished criteria and an outcome of publish, or address these first.
5. Do not invent reviewer names or response times; write TODO. Do not ask me questions. End by listing what I must decide.
```
