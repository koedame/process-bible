---
type: Starter Kit
title: Start an RFC process
description: A written rule for which changes need a proposal, a template with named approvers, and a comment window with a clear outcome.
x-pb-id: rfc-process
x-pb-process: rfc-process
x-pb-reviewed: 2026-12-27
---
This kit starts an [RFC process](../processes/rfc-process.md) in one repository. It borrows from the Rust project and from Squarespace's 2019 account, both cited on that page.

## Before you start

**Our reading:** use it when these hold.

- Some changes affect people who are not in the same conversation, such as other teams or outside contributors.
- Someone has the authority to say yes to such a change.
- Those people can read and comment in one shared place.

## Smallest version

**Our reading:** a rule for what needs a proposal, one document per proposal, named approvers, a date when comments close and a recorded outcome. Stages, a review group and a numbering bot can wait.

## First day

**Our reading:** this order gets the rule agreed and one proposal open.

1. Create `docs/rfcs/` with the [process page](rfc-process/README.md). Edit its list of changes that need a proposal.
2. Add the [proposal template](rfc-process/0000-template.md).
3. Name who approves. Squarespace's template names approvers, so authors know who decides.
4. Take one change that is about to start and write it up. State that it is a draft and what kind of review you want.
5. Open it as a pull request, and send the link to the people affected.

## First two weeks

The five-day window in step 2 and the merging of declined proposals in step 4 are our reading.

1. Collect comments on the pull request. After a meeting or a chat about it, write a summary there, as Rust asks.
2. Give five working days for comments, and write the closing date at the top.
3. Each approver answers "yes" or "not yet", the two answers Squarespace uses, and says what would change a "not yet".
4. End with one outcome: accepted, declined or postponed. Merge accepted proposals. Merge declined ones too, marked as such, so the reason stays.
5. After two or three proposals, change the list of what needs one.

## Templates

- [Process page](rfc-process/README.md): when to write one and how it closes.
- [Proposal template](rfc-process/0000-template.md)

## Signs it is working, signs it is not

**Our reading:** judge it after the third proposal.

| Working | Not working |
|---|---|
| A comment changed a design before it was built | Proposals are written after the code |
| Authors open rough drafts early | Authors polish for weeks and then resist change |
| Everyone can name who decides | Anyone can block, or nobody will say yes |
| Every proposal has an outcome | Threads go quiet and stay open |

## What to add next

- **Our reading:** a small group that watches for proposals that overlap, once several teams write them. Squarespace added such a group.
- A final comment period, as Rust has, if people keep arriving after the decision.
- [Architecture Decision Records](../processes/architecture-decision-records.md) for the decisions that must stay findable.

## Hand it to your agent

Copy the two templates into `docs/rfcs/` in your repository, then paste this to your coding agent.

```text
Set up an RFC process in this repository. docs/rfcs/ should hold README.md (which changes need
a proposal, how comments close) and 0000-template.md. If one is missing, create it.

1. Read the README, any contributing guide, CODEOWNERS and the source layout.
2. In docs/rfcs/README.md, replace the general list of changes that need a proposal with
   examples from this repository, such as its public interfaces and stored data formats.
3. Do not invent approvers, teams or dates. Where CODEOWNERS or the docs do not name them,
   leave "TODO".
4. Add a link to docs/rfcs/README.md from the contributing guide, or from the README.
5. Change no code and write no proposal. Do not ask me questions. End with what a person has
   to decide or set up, such as approvers and who may merge a proposal.
```
