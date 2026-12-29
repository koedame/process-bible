---
type: Starter Kit
title: Start code review
description: One reviewer for each change, a short written checklist, small changes and a first answer within a business day.
x-pb-id: code-review
x-pb-process: code-review
x-pb-reviewed: 2026-12-27
---
This kit starts [code review](../processes/code-review.md) as a team habit, on any review tool. The settings of one platform are in the [pull request review kit](pull-request-review.md). The reasons and the sources are on the process page.

## Before you start

Google's definition of review needs a second reader. Apart from that and from what a line credits to Google, these conditions are our reading.

- A second person can read each change. A team of one needs someone outside it, or a different check.
- Changes wait somewhere a reviewer can see them before they are committed to the shared branch.
- The build and the tests can run without the reviewer. Google's guide mostly expects developers to test a change before it reaches review.

## Smallest version

**Our reading:** one person other than the author approves each change before it is committed, and reads the code that changed.

## First day

**Our reading:** this order gets the first change reviewed the same day. Where a line names Google, the content of that line is from its guide.

1. Copy [the team agreement](code-review/team-agreement.md) and fill in the blanks together.
2. Cut [the reviewer checklist](code-review/reviewer-checklist.md) to what your team will really check. Google's list starts with design, functionality, complexity and tests.
3. Turn on a formatter and a static analysis tool, so that people can read for design and behavior.
4. Take the next change that is ready, keep it small, and have its author describe what changed and why.
5. Review it with the checklist. Mark optional remarks with "Nit:", as Google does.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Review every change, including those from senior people.
2. Answer a request within one business day, which is Google's limit for a first response. Google also says not to interrupt focused work, and to answer at a natural break.
3. When a change is too large to read, ask for it to be split. Google calls 100 lines usually reasonable and 1,000 usually too large.
4. Approve once the change clearly improves the health of the code, as Google advises, even if it is not perfect.
5. After ten changes, read the comments together. Move anything a tool could have said into the tool.

## Templates

- [Team agreement](code-review/team-agreement.md): who reviews, how fast, how to mark comments and what to do in a disagreement.
- [Reviewer checklist](code-review/reviewer-checklist.md): what to look at, in the order to look.

## Signs it is working, signs it is not

**Our reading:** look at the last twenty changes after two weeks.

| Working | Not working |
|---|---|
| First answers come within a business day | Authors chase reviewers |
| Comments are about design, behavior and tests | Comments are mostly about formatting |
| Changes are small enough to read in one sitting | A long diff is approved with no comment |
| A second person can maintain the code | Only the author can explain it |

## What to add next

Add one when you see the need.

- **Defects come from misread requirements:** agree examples before coding, for example with [Example Mapping](../processes/example-mapping.md).
- **Design objections arrive after the work is done:** talk about the approach first, with [design docs](../processes/design-docs.md).
- **Reviews queue:** try [pair programming](../processes/pair-programming.md) for some work. Google counts code written with a qualified partner as reviewed.

## Hand it to your agent

Save the two templates into `docs/code-review/`, then paste this to your coding agent. Who must approve is a rule you set yourself on your hosting service.

```text
Set up code review files for this repository. Work only on files; do not push and do not change
settings on a hosting service. The templates are in docs/code-review/: team-agreement.md and
reviewer-checklist.md. If one is missing, create it: an agreement with who reviews, a first
answer within one business day, "Nit:" for optional remarks and how to settle a disagreement;
a checklist with design, functionality, complexity and tests.

1. Read the README, the build and CI configuration, the linter and formatter settings and the
   test setup.
2. In reviewer-checklist.md, add at most five checks specific to this repository, each naming
   the file that made you add it. Remove lines that a formatter or linter here already enforces,
   and list what you removed.
3. In team-agreement.md, fill in only what the repository shows. Leave TODO for names, times
   and anything the team has to choose.
4. Do not ask me questions. End with what a person has to decide or set up, such as requiring
   an approval.
```
