# Start writing design docs

A template built around goals, non-goals and alternatives, and a short review before the code is written.

This page as Markdown: https://process-bible.koeda.me/start/design-docs.md

This kit starts [design docs](../processes/design-docs.md) with one change that is about to be built. It follows Malte Ubl's account of the practice at Google, cited on that page.

## Before you start

- A change whose solution is unclear or contested. Ubl says a document with no trade-offs may be better replaced by writing the program.
- **Our reading:** at least one person who knows the problem and has time to read this week.

## Smallest version

Ubl's account has context and scope, goals and non-goals, the design and the alternatives considered. A mini design doc of one to three pages suits incremental work. **Our reading:** one reviewer and a shared file are enough.

## First day

**Our reading:** aim to send a rough draft before the day ends.

1. Copy the [template](design-docs.md#file-design-docmd) into `docs/design/`, named after the change.
2. Write context, goals and non-goals first. Ask one colleague to read only these.
3. Sketch two designs that could work, and say what each gives up.
4. Send the draft to the person who knows the problem best.
5. Where an argument turns on whether something works, try it and put the result in the document.

## First two weeks

1. Widen the review, and answer each comment in the document.
2. **Our reading:** set a date for comments to close and name who approves. The [review questions](design-docs.md#file-review-questionsmd) help a reviewer who has not done this.
3. Start building. When the design changes before launch, change the document.
4. Before launch, read the goals again and record which are met.
5. After launch, add later amendments as separate notes and link them from the original.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Design doc](design-docs.md#file-design-docmd)
- [Review questions](design-docs.md#file-review-questionsmd)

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: design-doc.md

```markdown
# <title>

Author:
Reviewers:
Approver:
Status: draft / in review / approved / built
Last updated: YYYY-MM-DD

## Context and scope

What exists today and what is being built. Facts only, short.

## Goals

-

## Non-goals

Things that could reasonably be goals and are left out on purpose.

-

## Design

Overview first, then the parts where there was a choice. Say which goal each choice serves.

## Alternatives considered

For each: how it would work, what it does better and why it was not chosen.

## Cross-cutting concerns

Security, privacy, storage, observability, internationalization. Say "none" where that is so.

## Open questions

## Amendments

Links to later changes, with dates.
```

### File: review-questions.md

```markdown
# Questions for a reviewer

1. Can you say the problem in one sentence after reading the first section?
2. Is any goal missing, or is a non-goal really a goal?
3. Is there a simpler design that meets the goals?
4. Do the alternatives include the one you would have chosen?
5. What breaks first: under load, with bad input or when a dependency is down?
6. Who outside this team has to do something, and do they know?
7. How is it rolled back?
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
