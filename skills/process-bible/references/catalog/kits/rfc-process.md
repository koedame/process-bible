# Start an RFC process

A written rule for which changes need a proposal, a template with named approvers, and a comment window with a clear outcome.

This page as Markdown: https://process-bible.koeda.me/start/rfc-process.md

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

1. Create `docs/rfcs/` with the [process page](rfc-process.md#file-readmemd). Edit its list of changes that need a proposal.
2. Add the [proposal template](rfc-process.md#file-0000-templatemd).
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

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Process page](rfc-process.md#file-readmemd): when to write one and how it closes.
- [Proposal template](rfc-process.md#file-0000-templatemd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: 0000-template.md

```markdown
# NNNN. <title>

Author:
Approvers:
Status: draft / open for comments / accepted / declined / postponed
Comments close: YYYY-MM-DD
Review wanted: early direction / details / final check

## Summary

Three sentences: what changes, for whom.

## Problem

What happens today, with an example. Why now.

## Proposal

The design, in enough detail that someone affected can find a fault in it.

## Alternatives

What else was considered, including doing nothing, and why each was not chosen.

## Dependencies

Teams, systems and users that have to act. What each has to do.

## Operational work

Rollout, migration, monitoring, support and how to undo it.

## Open questions

## Outcome

Decision, date, who decided and the main reason.
```

### File: README.md

```markdown
# Requests for comments

## Write a proposal when a change

- alters a public interface, a stored data format or a protocol
- needs work or migration from another team or from users
- adds a service or a dependency that is costly to remove
- changes how everyone works in this repository

Bug fixes, documentation and refactoring that keeps behaviour go straight to a pull request.

## How it runs

1. Copy `0000-template.md` to `NNNN-short-name.md`, using the next free number.
2. Open a pull request. Mark it draft while you want early opinions.
3. Set the date when comments close: at least five working days ahead.
4. Comment on the pull request. Summarize talks held elsewhere there.
5. Each approver answers "yes" or "not yet, because ...".
6. Record the outcome at the top and merge: accepted, declined or postponed.

Accepted means the design may be built. It does not say when, or by whom.

## Approvers

TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
