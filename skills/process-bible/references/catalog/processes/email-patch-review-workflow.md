# Email patch review workflow

`email-patch-review-workflow` · workflow · How code flows · also called Patch workflow

Contributors mail changes as patches to a list, reviewers answer in the thread, and a maintainer applies the accepted version.

* This page as Markdown: https://process-bible.koeda.me/processes/email-patch-review-workflow.md
* Origin: Linux kernel developers, 1991
* Starter kit: [Start reviewing patches by email](../kits/email-patch-review-workflow.md)
* With AI (changed): The Git project says it will reject patches that look AI generated or that senders cannot explain.[^git-submitting]

## Words used here

| Word | What it means here |
|---|---|
| Patch | A commit written out as a mail message, with its author and date.[^format-patch] |
| Series | A set of patches sent together, which the author revises and sends again as a new version.[^git-submitting] |
| Maintainer | A person who applies accepted patches to their own tree with `git am`.[^gitworkflows] In the kernel, subsystem maintainers pass changes up a chain of trust.[^kernel-process] |
| Tree | **Our reading:** a maintainer's own copy of the repository with its history, where accepted patches land. |
| Merge window | The period of about two weeks, at the start of a kernel release cycle, when maintainers' collected changes go into the mainline.[^kernel-process] |
| `Signed-off-by` | A line added to a commit to certify the right to submit the change, and to record who handled it.[^git-submitting][^kernel-submitting] In the kernel, AI agents must not add it.[^kernel-assistants] |

## What it solves

- **Contributing from outside.** In the Git project you need no authorization in advance to work on a change. You send the patches to the list and copy the people who may need to know.[^git-submitting]
- **Commenting on the code itself.** Both Git and the Linux kernel ask for patches inline as plain text, so that reviewers can quote and comment on parts of the code.[^git-submitting][^kernel-submitting]
- **Keeping the reasons.** Git asks that the commit message record how design or viability concerns raised in review were resolved.[^git-submitting]
- **Keeping authorship.** `git format-patch` writes each commit as a mail that records the author and the author date.[^format-patch] Pro Git says that applying such a mail preserves the commit information.[^progit-contributing] A diff pasted into a commit message can break this.[^format-patch]

## What it does not solve

- **Waiting.** The kernel tells senders to expect comments within a few weeks, typically two or three. It asks them to wait at least one week before resubmitting or pinging reviewers, possibly longer during busy times such as merge windows.[^kernel-submitting]
- **Merges.** `git format-patch` leaves merge commits out, because a plain patch cannot reproduce them.[^format-patch]
- **Our reading:** the patch mails alone do not show the state of each change in one place. In the Git project, the maintainer's "What's cooking" report, sent a few times a week, covers the topics the maintainer has picked up.[^git-submitting]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Very large project split into subsystems | fits | The kernel routes patches to subsystem maintainers, who pass them up a chain of trust.[^kernel-process] |
| Outside contributors who can use Git and mail | fits | The Git project asks for no authorization in advance to work on a change that you then send to its list.[^git-submitting] |
| One team sharing a repository | strains | **Our reading:** turning commits into mail and back adds work and gains little. |
| Agents write most of the patches | strains | **Our reading:** review becomes the limit. The kernel notes that tools can increase volume while reviewer and maintainer time is scarce.[^kernel-generated] |

The kernel shows the size of project that uses the method. Its documentation says that of over 9,500 patches in release 2.6.38, Linus Torvalds directly chose only 112. It says the project handles this growth through a chain of trusted subsystem maintainers, who also pull patches from one another.[^kernel-process]

## Strengths and weaknesses

- **Strength:** reviewers can quote the code itself in an ordinary reply.[^git-submitting]
- **Our reading:** taking part needs only Git and a mail account, with no account on a hosting service.
- **Weakness:** mail programs can corrupt patches. Kernel documentation says such patches will not apply and often will not be examined in any detail.[^kernel-posting]
- **Our reading:** do not count on a patch being accepted. The abstract of a study of eight years of kernel patch reviews reports that 33% of patches made it into a release, most after 3 to 6 months.[^jiang-2013] It does not show that review by mail causes this.

A 2019 study timed a different stretch. For patches from the Linux kernel mailing list that did reach the repository, half were committed within one week of their latest revision, 80% within 40 days and 99.5% within one year.[^ramsauer-2019] One study ends at a release and the other at a commit in the repository, so their times cannot be compared.

## How to adopt it

Step 1 is our reading of what a project needs before the first patch arrives.

1. Publish the list address and a guide that says what a patch must contain.
2. Ask for one logical change per patch.[^kernel-submitting]
3. Generate patches with `git format-patch` and send them with `git send-email`.[^gitworkflows] If in doubt that your mail setup keeps them intact, mail one to yourself first.[^kernel-posting]
4. Mark revisions `[PATCH v2]` and say what changed since the last round.[^git-submitting]
5. Name the maintainers who apply patches, and have them use `git am`.[^gitworkflows]
6. If you need a record of who handled a change, require a `Signed-off-by` line, as Git and the kernel do.[^git-submitting][^kernel-submitting]

## How it goes wrong

- **Review comments are ignored.** The kernel calls this a fatal mistake: a repost that has not answered earlier comments is likely to go nowhere.[^kernel-followthrough]
- **Versions come too fast.** Git's rough default is no more than one new version of a series per day, weighed against the size of the series and the depth of review. Waiting gives reviewers time to comment.[^git-submitting]
- **A topic goes quiet.** The Git maintainer may discard a topic with unaddressed review comments after four weeks of inactivity.[^git-submitting]
- **Queued is read as accepted.** Git's maintainer may put patches on the `seen` branch so that people can try them, and that does not mean they were accepted.[^git-submitting]

## Problems it addresses

* `outside-contributions`: In the Git project, a contributor needs no authorization in advance to work on a change, and sends the patches to a public list for review. (a study or report)[^git-submitting]
* `decisions-forgotten`: The Git project asks that a patch's log message record how design concerns raised in review were resolved. (a study or report)[^git-submitting]

## Problems it is named as not solving

* `review-queues`: The Linux kernel tells senders to expect comments within a few weeks. (the proposer's own material)[^kernel-submitting]

## The rows the chooser weighs

* Fits `team-count=many`: The Linux kernel splits its code into subsystems whose maintainers form a chain of trust. (the proposer's own material)[^kernel-process]
* Strains `team-count=one`: **Our reading:** A team that shares a repository gains little from turning commits into mail and back.
* Strains `who-writes-code=mostly-agents`: **Our reading:** The Linux kernel notes that tools can increase contribution volume while reviewer and maintainer time is scarce.[^kernel-generated]

## Relations

* this used-with [Code review (modern code review)](code-review.md): Each patch is sent inline so that reviewers can quote it and comment on specific parts of the code.
* [Forking workflow](forking-workflow.md) alternative-to this: The Git project has subsystem maintainers publish branches to be merged, while everyone else sends patches by mail.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^progit-contributing]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Contributing to a Project](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project). Commentary, accessed 2026-12-26.

[^gitworkflows]: Git project (2026). [gitworkflows](https://git-scm.com/docs/gitworkflows). Primary source, accessed 2026-12-26.

[^git-submitting]: Git project (2026). [SubmittingPatches](https://git-scm.com/docs/SubmittingPatches). Field study or report, accessed 2026-12-26.

[^format-patch]: Git project (2026). [git-format-patch](https://git-scm.com/docs/git-format-patch). Primary source, accessed 2026-12-26.

[^kernel-submitting]: Linux kernel developers (n.d.). [Submitting patches: the essential guide to getting your code into the kernel](https://docs.kernel.org/process/submitting-patches.html). Primary source, accessed 2026-12-26.

[^kernel-process]: Linux kernel developers (n.d.). [How the development process works](https://docs.kernel.org/process/2.Process.html). Primary source, accessed 2026-12-26.

[^kernel-posting]: Linux kernel developers (n.d.). [Posting patches](https://docs.kernel.org/process/5.Posting.html). Primary source, accessed 2026-12-26.

[^kernel-followthrough]: Linux kernel developers (n.d.). [Followthrough](https://docs.kernel.org/process/6.Followthrough.html). Primary source, accessed 2026-12-26.

[^kernel-generated]: Linux kernel developers (n.d.). [Kernel Guidelines for Tool-Generated Content](https://docs.kernel.org/process/generated-content.html). Primary source, accessed 2026-12-26.

[^kernel-assistants]: Linux kernel developers (n.d.). [AI Coding Assistants](https://docs.kernel.org/process/coding-assistants.html). Primary source, accessed 2026-12-26.

[^jiang-2013]: Yujuan Jiang, Bram Adams, Daniel M. German (2013). [Will My Patch Make It? And How Fast? Case Study on the Linux Kernel (abstract, as posted by German)](https://turingmachine.org/bl/2013-05-19-will-my-patch-make-it-linux-msr-2013.html). Field study or report, accessed 2026-12-26.

[^ramsauer-2019]: Ralf Ramsauer, Daniel Lohmann, Wolfgang Mauerer (2019). [The List is the Process: Reliable Pre-Integration Tracking of Commits on Mailing Lists](https://arxiv.org/abs/1902.03147). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
