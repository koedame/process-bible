# Start Architecture Decision Records

A folder of numbered records, a one-page template and the first two records, written in the project repository.

This page as Markdown: https://process-bible.koeda.me/start/architecture-decision-records.md

This kit starts [Architecture Decision Records](../processes/architecture-decision-records.md) in one repository. What it takes from Michael Nygard's 2011 post and from later studies is cited on that page.

## Before you start

**Our reading:** you need only two things.

- A repository that the people who make and follow the decisions can read.
- At least one decision, recent or coming, that someone is likely to question later.

## Smallest version

Nygard's format is a short file for each significant decision, numbered in order, with a title, context, decision, status and consequences. **Our reading:** a tool, a site and a review board can all wait.

## First day

**Our reading:** this order fits in a few hours.

1. Create `docs/adr/` and copy the [template](architecture-decision-records.md#file-templatemd) into it.
2. Add [the record that starts the log](architecture-decision-records.md#file-0001-record-architecture-decisionsmd) and adjust it to what your team agrees.
3. Pick one decision that people have asked about. Write it as record 0002, with the date you write it and the date it was made, if you know it.
4. Send both as one pull request to the people affected. Keep the status "proposed" until they agree, then change it to "accepted".
5. Link the folder from the README, so that a newcomer finds it.

## First two weeks

Steps 2 and 4 are our reading.

1. Before a change to structure, non-functional qualities, dependencies, interfaces or construction techniques, ask whether it needs a record. Nygard names these as the significant ones.
2. Open the record in the same pull request as the change, or before it.
3. When a decision is reversed, write a new record and mark the old one superseded. Keep the old file and do not reuse its number.
4. When someone asks why something is so, answer with a link to a record. If none exists, write it then.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Record template](architecture-decision-records.md#file-templatemd): the five parts, with what goes in each.
- [First record](architecture-decision-records.md#file-0001-record-architecture-decisionsmd): the decision to keep records.

## Signs it is working, signs it is not

**Our reading:** look after two weeks, and again after three months.

| Working | Not working |
|---|---|
| A newcomer reads a record and stops asking why | Nobody knows where the folder is |
| Records list costs as well as gains | Every record reads as if there was no other choice |
| An old record has been superseded by a new one | Old records are edited to match today |
| Records arrive with the change | Records are written in a batch before an audit |

## What to add next

**Our reading:** consider these next.

- A short overview of how the system fits together, which single records do not give.
- A [design document](../processes/design-docs.md) for a change too large for one page, with its lasting decisions copied into records.
- An automated check for a decision that code keeps breaking, such as an import rule in the linter.

## Hand it to your agent

Copy the two templates into `docs/adr/` in your repository, then paste this to your coding agent.

```text
Start architecture decision records in this repository. docs/adr/ should hold template.md and
0001-record-architecture-decisions.md. If one is missing, create it. A record has a title,
Status, Context, Decision and Consequences, and the files are numbered 0001, 0002 and so on.

1. Read the README, the build files, the dependency list and the source layout.
2. Write up to three records, from number 0002, for significant decisions that you can see in
   the repository: structure, dependencies, interfaces or construction techniques.
3. Set each status to "Proposed". In Context, name the files that show the decision. The
   repository rarely says why. Where it does not, write "TODO: reason" and do not invent one.
4. In 0001, fill in today's date.
5. Add a short link to docs/adr/ in the README. Create a README if there is none.
6. Change no code. Do not ask me questions. End with the reasons a person has to fill in.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: 0001-record-architecture-decisions.md

```markdown
# 0001. Record architecture decisions

Date: YYYY-MM-DD

## Status

Proposed

## Context

Later members of the team need to know why a decision was made before they keep it or change it.
Large documents tend not to be kept up to date. Short ones have a better chance.

## Decision

We will write one record in `docs/adr/` for each decision that affects structure, non-functional
qualities, dependencies, interfaces or construction techniques. Files are numbered in order.
Numbers are not reused. A replaced record stays and is marked superseded.

## Consequences

The reasons for a decision can be read beside the code.
Writing a record adds work at the moment of deciding.
Readers who cannot open the repository need a link or a copy.
```

### File: template.md

```markdown
# NNNN. <short noun phrase naming the decision>

Date: YYYY-MM-DD

## Status

Proposed

<!-- Proposed, Accepted, Deprecated, or "Superseded by NNNN" with a link. -->

## Context

The forces at work, stated as facts: technical, social and specific to this project.
Say which of them pull against each other.

## Decision

We will <what we are going to do>.

## Consequences

What is true after this decision. List the positive, the negative and the neutral.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
