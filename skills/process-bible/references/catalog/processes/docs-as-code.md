# Docs as Code

`docs-as-code` · practice · Building it right · also called Documentation as Code

Writing documentation with the same tools and workflow as code, including version control, review and tests.

* This page as Markdown: https://process-bible.koeda.me/processes/docs-as-code.md
* Origin: No single originator (the Write the Docs community is one account), 2015
* Starter kit: [Start docs as code](../kits/docs-as-code.md)
* With AI (re-evaluated): A 2026 account from Michelin gives AI agents as a main reason for moving infrastructure documentation to text in a repository.[^michelin]

## Words used here

| Word | What it means here |
|---|---|
| Plain text markup | Formats such as Markdown or reStructuredText.[^wtd] **Our reading:** the source file is readable text with light marks for structure. |
| Version control | A tool such as Git.[^wtd] **Our reading:** it keeps the history of changes to each file. It is not a version number or an approval stamp on a document. |
| Merge | **Our reading:** bringing a branch with its changes into the main line. A team can block the merge of a new feature that lacks documentation.[^wtd] |
| Publish | **Our reading:** turn the source files into the pages that readers see, usually by an automated step. |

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

## How to adopt it

1. Put one set of documents, such as decision records, in the repository as plain text.[^michelin]
2. Start from a template so people fill in a known structure.[^michelin]
3. Review document changes the same way as code changes.[^wtd]
4. Publish automatically so readers without the tools can see the result.[^michelin]
5. Decide whether a change without documentation can merge.[^wtd]

## How it goes wrong

- **Separate work after the fact.** Michelin's author names this as one of the biggest risks: documentation must be a deliverable of the process.[^michelin]
- **Too much Git.** New users needed only a small set of commands, and focusing on daily tasks helped keep them from being overwhelmed.[^michelin]
- **Converting everything first.** The Michelin team wrote new documents this way and improved old ones gradually.[^michelin]
- **Our reading:** the pipeline is built and nothing gets written. The sign is commits to the site setup but none to the pages.

## Problems it addresses

* `docs-out-of-date`: Merging a feature can be blocked until its documentation is included, which pushes developers to write while the work is fresh. (the proposer's own material)[^wtd]
* `knowledge-silos`: **Our reading:** Writers and developers come to share ownership of the documentation.[^wtd]

## Problems it is named as not solving

* `stakeholder-feedback-late`: **Our reading:** Readers who do not use version control still need a published form, and the workflow alone does not bring their comments in.

## The rows the chooser weighs

* Fits `who-writes-code=people-with-ai-assistants`: **Our reading:** Documents kept as text in the repository can be read by the agents that work there.[^michelin]
* Strains `work-type=maintenance-operations`: **Our reading:** Operations teams that do not write code may find changing habits harder than the technology, as one did.[^michelin]

## Relations

* this used-with [Pull request review](pull-request-review.md): Documentation changes are reviewed in the same way as code changes, for instance in merge requests.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wtd]: Eric Holscher, the Write the Docs community (n.d.). [Docs as Code](https://www.writethedocs.org/guide/docs-as-code/). Primary source, accessed 2026-12-27.

[^swe]: Tom Manshreck (n.d.). [Software Engineering at Google, chapter 10: Documentation](https://abseil.io/resources/swe-book/html/ch10.html). Primary source, accessed 2026-12-27.

[^michelin]: Scott Hughes (2026). [Documentation as Code - Can Infrastructure teams adopt and why should they?](https://blogit.michelin.io/documentation-as-code-can-infrastructure-teams-adopt-and-why-should-they/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
