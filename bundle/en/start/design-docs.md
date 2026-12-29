---
type: Starter Kit
title: Start writing design docs
description: A template built around goals, non-goals and alternatives, and a short review before the code is written.
x-pb-id: design-docs
x-pb-process: design-docs
x-pb-reviewed: 2026-12-27
---
This kit starts [design docs](../processes/design-docs.md) with one change that is about to be built. It follows Malte Ubl's account of the practice at Google, cited on that page.

## Before you start

- A change whose solution is unclear or contested. Ubl says a document with no trade-offs may be better replaced by writing the program.
- **Our reading:** at least one person who knows the problem and has time to read this week.

## Smallest version

Ubl's account has context and scope, goals and non-goals, the design and the alternatives considered. A mini design doc of one to three pages suits incremental work. **Our reading:** one reviewer and a shared file are enough.

## First day

**Our reading:** aim to send a rough draft before the day ends.

1. Copy the [template](design-docs/design-doc.md) into `docs/design/`, named after the change.
2. Write context, goals and non-goals first. Ask one colleague to read only these.
3. Sketch two designs that could work, and say what each gives up.
4. Send the draft to the person who knows the problem best.
5. Where an argument turns on whether something works, try it and put the result in the document.

## First two weeks

1. Widen the review, and answer each comment in the document.
2. **Our reading:** set a date for comments to close and name who approves. The [review questions](design-docs/review-questions.md) help a reviewer who has not done this.
3. Start building. When the design changes before launch, change the document.
4. Before launch, read the goals again and record which are met.
5. After launch, add later amendments as separate notes and link them from the original.

## Templates

- [Design doc](design-docs/design-doc.md)
- [Review questions](design-docs/review-questions.md)

## Signs it is working, signs it is not

**Our reading:** check after the first document ships.

| Working | Not working |
|---|---|
| A review comment changed the design | Comments are only about wording |
| The alternatives show what was given up | The document tells how to build one thing |
| A larger project fits in 10 to 20 pages, as Ubl suggests | Pages of copied schemas and interfaces |
| Someone opens it months later | It describes a system that was never built that way |

## What to add next

- [Architecture Decision Records](../processes/architecture-decision-records.md) for single decisions that outlive the document.
- **Our reading:** a list of documents in one index, once there are more than a few.
- An [RFC process](../processes/rfc-process.md), if people outside the team need a set way to comment.

## Hand it to your agent

Copy the two templates into `docs/design/` in your repository, replace the text in angle brackets below, then paste it to your coding agent.

```text
Draft a design doc for this change: <describe the change in two or three sentences>.
Use docs/design/design-doc.md as the template and docs/design/review-questions.md to check it.
If they are missing, use these sections: Context and scope, Goals, Non-goals, Design,
Alternatives considered, Cross-cutting concerns, Open questions.

1. Read the parts of the repository the change touches. Do not write or change code.
2. Save the draft as docs/design/<short-name>.md with status "draft".
3. Give at least two designs that could work, with what each one gives up.
4. State as fact only what the repository or my description shows. Put guesses, numbers you
   do not have and choices that are mine under Open questions.
5. Leave author, reviewers and approver as TODO. Do not ask me questions.
   End with the open questions, the most consequential first.
```
