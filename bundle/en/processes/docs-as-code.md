---
type: Process
title: Docs as Code
description: Writing documentation with the same tools and workflow as code, including version control, review and tests.
x-pb-id: docs-as-code
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-aliases: [Documentation as Code]
x-pb-origin:
  by: [No single originator (the Write the Docs community is one account)]
  year: 2015
  source: wtd
x-pb-relations:
  - to: pull-request-review
    type: used-with
    note: Documentation changes are reviewed in the same way as code changes, for instance in merge requests.
x-pb-solves:
  - problem: docs-out-of-date
    how: Merging a feature can be blocked until its documentation is included, which pushes developers to write while the work is fresh.
    evidence: origin
    source: wtd
  - problem: knowledge-silos
    how: Writers and developers come to share ownership of the documentation.
    evidence: reading
    source: wtd
x-pb-does-not-solve:
  - problem: stakeholder-feedback-late
    how: Readers who do not use version control still need a published form, and the workflow alone does not bring their comments in.
    evidence: reading
x-pb-fit:
  - when: { who-writes-code: people-with-ai-assistants }
    effect: fits
    why: Documents kept as text in the repository can be read by the agents that work there.
    evidence: reading
    source: michelin
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Operations teams that do not write code may find changing habits harder than the technology, as one did.
    evidence: reading
    source: michelin
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 account from Michelin gives AI agents as a main reason for moving infrastructure documentation to text in a repository.
  source: michelin
x-pb-sources:
  - key: wtd
    title: Docs as Code
    author: [Eric Holscher, the Write the Docs community]
    year: n.d.
    url: https://www.writethedocs.org/guide/docs-as-code/
    kind: primary
    accessed: 2026-12-27
  - key: swe
    title: "Software Engineering at Google, chapter 10: Documentation"
    author: [Tom Manshreck]
    year: n.d.
    url: https://abseil.io/resources/swe-book/html/ch10.html
    kind: primary
    accessed: 2026-12-27
  - key: michelin
    title: Documentation as Code - Can Infrastructure teams adopt and why should they?
    author: Scott Hughes
    year: 2026
    url: https://blogit.michelin.io/documentation-as-code-can-infrastructure-teams-adopt-and-why-should-they/
    kind: field
    accessed: 2026-12-27
x-pb-kit: docs-as-code
x-pb-reviewed: 2026-12-27
---
Docs as Code is the idea that documentation is produced in the toolset used for code: issue trackers, version control, plain text markup, code review and automated tests.[^wtd] Writers also work the way development teams work and belong to the product team.[^wtd]

## At a glance

![A branch carries code and documentation for one change, passes a gate of review and tests, merges into the main line and is published](docs-as-code.svg)

The figure is schematic. It shows one change that brings its documentation with it. A team can block a merge that has no documentation.[^wtd]

## Words used here

| Word | What it means here |
|---|---|
| Plain text markup | Formats such as Markdown or reStructuredText.[^wtd] **Our reading:** the source file is readable text with light marks for structure. |
| Version control | A tool such as Git.[^wtd] **Our reading:** it keeps the history of changes to each file. It is not a version number or an approval stamp on a document. |
| Merge | **Our reading:** bringing a branch with its changes into the main line. A team can block the merge of a new feature that lacks documentation.[^wtd] |
| Publish | **Our reading:** turn the source files into the pages that readers see, usually by an automated step. |

## Where it comes from

The sources here name no single originator of the idea. The guide kept by the Write the Docs community describes it as a philosophy and lists talks about it, the earliest from 2015.[^wtd] This page takes 2015, the year of that earliest talk, as the year. A book by Google engineers says that documentation worked best there when treated like code.[^swe]

## What it solves

- **Writing left until the end.** Developers can write a first draft, and a merge can be blocked without documentation.[^wtd]
- **Writers outside the team.** Writers work more closely with development teams.[^wtd]
- **Documents with no owner.** Google's book says moving key documents under source control gave them owners, fixed places and ways to report errors, and they improved.[^swe]
- **History that is lost.** One team reports that version history shows who changed a document, when and why.[^michelin]

## What it does not solve

- **Our reading:** **Writing well.** Version control does not improve a sentence, so review has to check what a reader will understand as well as the format.
- **Keeping documents true by itself.** Google's book says engineers updating code and documentation in one change was a practice they were still trying to spread.[^swe]
- **Our reading:** **A wiki for everything.** Some notes are quicker in a shared editor. Move them to the repository when they become a stable record.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Documentation that describes code | fits | Placing it next to the code helps make it the canonical source.[^swe] |
| AI tools that read the repository | fits | Michelin's author wants infrastructure documentation that agents can consume.[^michelin] |
| Teams new to Git | strains | Michelin's author chose to begin by teaching basic Git commands.[^michelin] |
| Topics that cross many codebases | strains | **Our reading:** there is no obvious place beside the code. Google keeps guides that fit no one code location in separate documentation depots, often run by technical writers.[^swe] |

## Strengths and weaknesses

- Google's book reports that moving documents into source control was controversial at first, and that the documents became better.[^swe]
- Michelin's author reports that the larger challenge was changing habits, and that templates reduced resistance.[^michelin]
- **Our reading:** both are accounts from the organizations that adopted it, without measured comparisons.
- **Our reading:** the workflow can shut out people who will not learn it, so give them an easy way to comment.

## How it goes wrong

- **Separate work after the fact.** Michelin's author names this as one of the biggest risks: documentation must be a deliverable of the process.[^michelin]
- **Too much Git.** New users needed only a small set of commands, and focusing on daily tasks helped keep them from being overwhelmed.[^michelin]
- **Converting everything first.** The Michelin team wrote new documents this way and improved old ones gradually.[^michelin]
- **Our reading:** the pipeline is built and nothing gets written. The sign is commits to the site setup but none to the pages.

## How to adopt it

1. Put one set of documents, such as decision records, in the repository as plain text.[^michelin]
2. Start from a template so people fill in a known structure.[^michelin]
3. Review document changes the same way as code changes.[^wtd]
4. Publish automatically so readers without the tools can see the result.[^michelin]
5. Decide whether a change without documentation can merge.[^wtd]

## How it relates

Documentation review can use the same [pull request review](pull-request-review.md) as code. [Architecture decision records](architecture-decision-records.md) can be a first content, as they were for the Michelin team.[^michelin]

## What changes with AI

- Michelin's author writes that docs as code turns documentation into reliable input for AI, making agents safer and more accurate in infrastructure environments. This is the author's opinion, not a measured result.[^michelin]
- **Our reading:** agents now read the repository, so wrong documents cost more. Review them as carefully as code.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wtd]: Eric Holscher, the Write the Docs community (n.d.). [Docs as Code](https://www.writethedocs.org/guide/docs-as-code/). Primary source, accessed 2026-12-27.

[^swe]: Tom Manshreck (n.d.). [Software Engineering at Google, chapter 10: Documentation](https://abseil.io/resources/swe-book/html/ch10.html). Primary source, accessed 2026-12-27.

[^michelin]: Scott Hughes (2026). [Documentation as Code - Can Infrastructure teams adopt and why should they?](https://blogit.michelin.io/documentation-as-code-can-infrastructure-teams-adopt-and-why-should-they/). Field study or report, accessed 2026-12-27.
