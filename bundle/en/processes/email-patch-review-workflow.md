---
type: Process
title: Email patch review workflow
description: Contributors mail changes as patches to a list, reviewers answer in the thread, and a maintainer applies the accepted version.
x-pb-id: email-patch-review-workflow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [Patch workflow]
x-pb-origin:
  by: [Linux kernel developers]
  year: 1991
  source: progit-history
x-pb-relations:
  - to: code-review
    type: used-with
    note: Each patch is sent inline so that reviewers can quote it and comment on specific parts of the code.
x-pb-solves:
  - problem: outside-contributions
    how: In the Git project, a contributor needs no authorization in advance to work on a change, and sends the patches to a public list for review.
    evidence: field
    source: git-submitting
  - problem: decisions-forgotten
    how: The Git project asks that a patch's log message record how design concerns raised in review were resolved.
    evidence: field
    source: git-submitting
x-pb-does-not-solve:
  - problem: review-queues
    how: The Linux kernel tells senders to expect comments within a few weeks.
    evidence: origin
    source: kernel-submitting
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: The Linux kernel splits its code into subsystems whose maintainers form a chain of trust.
    evidence: origin
    source: kernel-process
  - when: { team-count: one }
    effect: strains
    why: A team that shares a repository gains little from turning commits into mail and back.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: The Linux kernel notes that tools can increase contribution volume while reviewer and maintainer time is scarce.
    evidence: reading
    source: kernel-generated
x-pb-ai-era:
  status: changed
  summary: The Git project says it will reject patches that look AI generated or that senders cannot explain.
  source: git-submitting
x-pb-sources:
  - key: progit-history
    title: "Pro Git, Getting Started: A Short History of Git"
    author: [Scott Chacon, Ben Straub]
    year: 2014
    url: https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git
    kind: commentary
    accessed: 2026-12-26
  - key: progit-contributing
    title: "Pro Git, Distributed Git: Contributing to a Project"
    author: [Scott Chacon, Ben Straub]
    year: 2014
    url: https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project
    kind: commentary
    accessed: 2026-12-26
  - key: gitworkflows
    title: gitworkflows
    author: Git project
    year: 2026
    url: https://git-scm.com/docs/gitworkflows
    kind: primary
    accessed: 2026-12-26
  - key: git-submitting
    title: SubmittingPatches
    author: Git project
    year: 2026
    url: https://git-scm.com/docs/SubmittingPatches
    kind: field
    accessed: 2026-12-26
  - key: format-patch
    title: git-format-patch
    author: Git project
    year: 2026
    url: https://git-scm.com/docs/git-format-patch
    kind: primary
    accessed: 2026-12-26
  - key: kernel-submitting
    title: "Submitting patches: the essential guide to getting your code into the kernel"
    author: Linux kernel developers
    year: n.d.
    url: https://docs.kernel.org/process/submitting-patches.html
    kind: primary
    accessed: 2026-12-26
  - key: kernel-process
    title: How the development process works
    author: Linux kernel developers
    year: n.d.
    url: https://docs.kernel.org/process/2.Process.html
    kind: primary
    accessed: 2026-12-26
  - key: kernel-posting
    title: Posting patches
    author: Linux kernel developers
    year: n.d.
    url: https://docs.kernel.org/process/5.Posting.html
    kind: primary
    accessed: 2026-12-26
  - key: kernel-followthrough
    title: Followthrough
    author: Linux kernel developers
    year: n.d.
    url: https://docs.kernel.org/process/6.Followthrough.html
    kind: primary
    accessed: 2026-12-26
  - key: kernel-generated
    title: Kernel Guidelines for Tool-Generated Content
    author: Linux kernel developers
    year: n.d.
    url: https://docs.kernel.org/process/generated-content.html
    kind: primary
    accessed: 2026-12-26
  - key: kernel-assistants
    title: AI Coding Assistants
    author: Linux kernel developers
    year: n.d.
    url: https://docs.kernel.org/process/coding-assistants.html
    kind: primary
    accessed: 2026-12-26
  - key: jiang-2013
    title: "Will My Patch Make It? And How Fast? Case Study on the Linux Kernel (abstract, as posted by German)"
    author: [Yujuan Jiang, Bram Adams, Daniel M. German]
    year: 2013
    url: https://turingmachine.org/bl/2013-05-19-will-my-patch-make-it-linux-msr-2013.html
    kind: field
    accessed: 2026-12-26
  - key: ramsauer-2019
    title: "The List is the Process: Reliable Pre-Integration Tracking of Commits on Mailing Lists"
    author: [Ralf Ramsauer, Daniel Lohmann, Wolfgang Mauerer]
    year: 2019
    url: https://arxiv.org/abs/1902.03147
    kind: field
    accessed: 2026-12-26
x-pb-kit: email-patch-review-workflow
x-pb-reviewed: 2026-12-26
---
In this workflow a contributor turns commits into patches and mails them to a project's mailing list. Reviewers reply in the thread and the author sends a revised series.[^git-submitting] A maintainer applies the accepted patches with `git am`.[^gitworkflows]

## At a glance

![A patch series mailed to a list, answered by review replies, rewritten as version two, sent again and applied to the maintainer's tree](email-patch-review-workflow.svg)

Time runs from left to right. The author sends two patches to the list, and review replies come back. The author rewrites them as a second version, which replaces the first, and sends it again.[^git-submitting] When the maintainer accepts it, `git am` turns the mails into commits on the maintainer's tree, with no merge of the author's branch.[^gitworkflows]

## Words used here

| Word | What it means here |
|---|---|
| Patch | A commit written out as a mail message, with its author and date.[^format-patch] |
| Series | A set of patches sent together, which the author revises and sends again as a new version.[^git-submitting] |
| Maintainer | A person who applies accepted patches to their own tree with `git am`.[^gitworkflows] In the kernel, subsystem maintainers pass changes up a chain of trust.[^kernel-process] |
| Tree | **Our reading:** a maintainer's own copy of the repository with its history, where accepted patches land. |
| Merge window | The period of about two weeks, at the start of a kernel release cycle, when maintainers' collected changes go into the mainline.[^kernel-process] |
| `Signed-off-by` | A line added to a commit to certify the right to submit the change, and to record who handled it.[^git-submitting][^kernel-submitting] In the kernel, AI agents must not add it.[^kernel-assistants] |

## Where it comes from

No single proposer is known to us. Pro Git records that from 1991 to 2002, in the early years of Linux kernel maintenance, changes were passed around as patches and archived files.[^progit-history] The year on this page is the start of that period. The passage does not mention mail, and we have not confirmed an earlier use.

Git was created in 2005.[^progit-history] Its documentation describes two main ways to share work: merging branches and sending patches. In the Git project itself, only subsystem maintainers use merging, while everyone else sends patches.[^gitworkflows]

A 2019 paper calls mailing lists a core infrastructure of long-lived open source projects such as QEMU, U-Boot, GRUB and the Linux kernel.[^ramsauer-2019]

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

## How it goes wrong

- **Review comments are ignored.** The kernel calls this a fatal mistake: a repost that has not answered earlier comments is likely to go nowhere.[^kernel-followthrough]
- **Versions come too fast.** Git's rough default is no more than one new version of a series per day, weighed against the size of the series and the depth of review. Waiting gives reviewers time to comment.[^git-submitting]
- **A topic goes quiet.** The Git maintainer may discard a topic with unaddressed review comments after four weeks of inactivity.[^git-submitting]
- **Queued is read as accepted.** Git's maintainer may put patches on the `seen` branch so that people can try them, and that does not mean they were accepted.[^git-submitting]

## How to adopt it

Step 1 is our reading of what a project needs before the first patch arrives.

1. Publish the list address and a guide that says what a patch must contain.
2. Ask for one logical change per patch.[^kernel-submitting]
3. Generate patches with `git format-patch` and send them with `git send-email`.[^gitworkflows] If in doubt that your mail setup keeps them intact, mail one to yourself first.[^kernel-posting]
4. Mark revisions `[PATCH v2]` and say what changed since the last round.[^git-submitting]
5. Name the maintainers who apply patches, and have them use `git am`.[^gitworkflows]
6. If you need a record of who handled a change, require a `Signed-off-by` line, as Git and the kernel do.[^git-submitting][^kernel-submitting]

## How it relates

The thread is a form of [code review](code-review.md). The [forking workflow](forking-workflow.md) does the same job with a public copy of the repository and a request to pull. The kernel uses both: patches by mail to maintainers, and pull requests between them.[^kernel-process]

## What changes with AI

Git's guide says the project will reject anything that "looks AI generated", and also what senders do not understand or cannot explain. It points out that it is not yet clear whether the certificate of origin can legally be satisfied for a significant amount of AI-generated content. It still recommends careful use of AI tools, for example to check a change before sending it.[^git-submitting]

The kernel asks contributors to be transparent about tool-generated content. Each maintainer chooses how to handle it: like any other contribution, with extra testing or scrutiny, at lower priority, or by rejecting it.[^kernel-generated] AI agents must not add `Signed-off-by` lines, because only humans can legally certify the certificate of origin.[^kernel-assistants]

**Our reading:** the method relies on people reading each patch. Decide what a sender must be able to explain before agents raise the number of patches.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^progit-history]: Scott Chacon, Ben Straub (2014). [Pro Git, Getting Started: A Short History of Git](https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git). Commentary, accessed 2026-12-26.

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
