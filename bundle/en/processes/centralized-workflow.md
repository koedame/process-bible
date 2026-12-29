---
type: Process
title: Centralized workflow
description: Everyone works against one shared repository and must take in others' changes before adding their own.
x-pb-id: centralized-workflow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [Subversion-style workflow, shared repository]
x-pb-origin:
  by: [Dick Grune]
  year: 1986
  source: grune-report-list
x-pb-relations:
  - to: forking-workflow
    type: alternative-to
    note: Instead of everyone pushing to one repository, each developer publishes their own and another person pulls from it.
x-pb-solves:
  - problem: late-integration
    how: A change cannot be added to the shared repository until it includes what others added first.
    evidence: reading
x-pb-does-not-solve:
  - problem: main-branch-breaks
    how: Changes to different lines merge without a warning even when they do not fit together.
    evidence: origin
    source: grune-cvs
  - problem: outside-contributions
    how: People can add changes only if they have write access to the one repository.
    evidence: reading
x-pb-fit:
  - when: { team-count: one }
    effect: fits
    why: Pro Git describes this way of working for a closed project of two or three people who can all push.
    evidence: origin
    source: pro-git-contributing
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: Many writers adding to one line at once are refused more often and have to merge and try again.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The descriptions of the workflow cited here do not mention AI agents.
  source: pro-git-distributed
x-pb-sources:
  - key: grune-cvs
    title: Concurrent Versions System, A Method for Independent Cooperation
    author: Dick Grune
    year: 1986
    url: https://dickgrune.com/Books/Publications/Concurrent_Versions_System,_a_method_for_independent_cooperation.pdf
    kind: primary
    accessed: 2026-12-26
  - key: grune-report-list
    title: Some computer science papers and reports by Dick Grune
    author: Dick Grune
    year: n.d.
    url: https://dickgrune.com/Books/Publications/
    kind: commentary
    accessed: 2026-12-26
  - key: pro-git-distributed
    title: "Pro Git, Distributed Git: Distributed Workflows"
    author: [Scott Chacon, Ben Straub]
    year: 2014
    url: https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows
    kind: primary
    accessed: 2026-12-26
  - key: pro-git-contributing
    title: "Pro Git, Distributed Git: Contributing to a Project"
    author: [Scott Chacon, Ben Straub]
    year: 2014
    url: https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project
    kind: primary
    accessed: 2026-12-26
  - key: svn-book
    title: "Version Control with Subversion, Version Control Basics"
    author: [Ben Collins-Sussman, Brian W. Fitzpatrick, C. Michael Pilato]
    year: n.d.
    url: https://svnbook.red-bean.com/en/1.7/svn.basic.version-control-basics.html
    kind: commentary
    accessed: 2026-12-26
  - key: svn-work-cycle
    title: "Version Control with Subversion, Basic Work Cycle"
    author: [Ben Collins-Sussman, Brian W. Fitzpatrick, C. Michael Pilato]
    year: n.d.
    url: https://svnbook.red-bean.com/en/1.7/svn.tour.cycle.html
    kind: commentary
    accessed: 2026-12-26
  - key: muslu-2014
    title: "Transition from Centralized to Decentralized Version Control Systems: A Case Study on Reasons, Barriers, and Outcomes"
    author: [Kıvanç Muşlu, Christian Bird, Nachiappan Nagappan, Jacek Czerwonka]
    year: 2014
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/MusluBNC2014icse.pdf
    kind: field
    accessed: 2026-12-26
  - key: brindescu-2014
    title: How Do Centralized and Distributed Version Control Systems Impact Software Changes?
    author: [Caius Brindescu, Mihai Codoban, Sergii Shmarkatiuk, Danny Dig]
    year: 2014
    url: http://dig.cs.illinois.edu/papers/ICSE14_Caius.pdf
    kind: field
    accessed: 2026-12-26
  - key: tbd-short-lived
    title: "Trunk Based Development: Short-Lived Feature Branches"
    author: [Paul Hammant]
    year: n.d.
    url: https://trunkbaseddevelopment.com/short-lived-feature-branches/
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: centralized-workflow
x-pb-reviewed: 2026-12-26
---
In the centralized workflow, a team shares a single repository, and each developer brings their copy into line with it. If two people change it from the same starting point, the second has to merge the first one's work before adding their own.[^pro-git-distributed]

## At a glance

![Two developers work from one shared repository, and the second one's push is refused until the first one's change has been merged in](centralized-workflow.svg)

Time runs from left to right. The middle line is the shared repository, with one developer above and one below. The first pushes a change. The second then tries to push, is refused, takes in the first change, merges and pushes again.[^pro-git-distributed]

This catalog found no study of the workflow itself. The research cited here compares centralized and distributed tools, which is a different question.

## Words used here

| Word | What it means here |
|---|---|
| Push | To send your commits to the shared repository. It is refused if someone else pushed first, until you have merged their work.[^pro-git-distributed] |
| Shared line | **Our reading:** the one line of history in the shared repository that everyone pushes to. Other teams may call it `main` or the trunk. |
| Lock | A reservation on a file, so that only one person edits it at a time. The workflow on this page does without it.[^svn-book][^grune-cvs] |
| Conflict | Changes that overlap, which the tool flags for a person to resolve.[^svn-book] Two changes can also clash in meaning and merge without any flag.[^grune-cvs] |

## Where it comes from

We found no one who proposed it under this name. It is how centralized version control works, and it carries over to Git.[^pro-git-distributed] The oldest description opened for this page is Dick Grune's report on the Concurrent Versions System, which his publication list dates to 1986.[^grune-report-list] It puts the files in one repository, gives each person a copy, and offers one command to take in others' changes and one to send your own.[^grune-cvs]

The model it describes lets people edit at the same time without locking files. A commit goes through only when the copy derives from the newest version.[^grune-cvs] The Subversion book calls this copy, modify and merge, and sets it against locking a file so that one person edits it at a time.[^svn-book]

## What it solves

- **Working at the same time.** Nobody waits for a lock. Changes that do not overlap merge, and overlapping ones are flagged for a person to resolve.[^svn-book]
- **No silent overwriting.** The repository refuses changes made from an out-of-date copy, so nobody replaces another's work by accident.[^pro-git-distributed][^grune-cvs]
- **Meeting in one place.** Each push includes what others pushed before it.[^pro-git-distributed]

## What it does not solve

- **Changes that clash in meaning.** One person can add a call to a function while another changes its parameters, and the merge goes through without a warning.[^grune-cvs] Grune adds that compiling should show the mismatch, and that he had yet to see such a conflict in practice.[^grune-cvs] The Subversion book says no system can detect such conflicts.[^svn-book]
- **Our reading:** it does not test anything. A change can be pushed that breaks the shared line for everyone. Grune describes an overnight job that updates a copy, builds it and may run simple tests.[^grune-cvs]
- **Our reading:** people without write access have no route in.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A small private team | fits | Pro Git describes it for a closed project of two or three people who can all push.[^pro-git-contributing] |
| A team used to Subversion | fits | A team that already works this way can keep doing so in Git.[^pro-git-distributed] |
| Files that cannot be merged, as is often so for artwork or sound | strains | The Subversion book says taking strict turns is necessary for them.[^svn-book] |
| Many people or agents pushing at once | strains | **Our reading:** each refusal costs another merge and another try. |

It is not only for small teams. Pro Git says that with branches, hundreds of developers can work on one project this way through dozens of branches at once.[^pro-git-distributed]

## Strengths and weaknesses

- **Strength:** many people are already comfortable with it.[^pro-git-distributed]
- **Strength:** there is little to set up: one repository and push access for the team.[^pro-git-distributed]
- **Our reading:** the longer someone goes without updating, the more differences they meet at once.
- **Our reading:** everyone who can push can affect everyone else at once.

Grune reports that conflicts were rare in his experience, and that a student who did not update for six months met three conflicts in 92 files.[^grune-cvs] That is the author's account of his own system.

Two studies compare tools, not this workflow. At Microsoft, most of 70 surveyed developers, invited from mailing lists about distributed tools, said the central tools they used kept them from working efficiently. They had to be online (56% agreed, 34% disagreed) and could not switch tasks easily (76% agreed).[^muslu-2014] A study of 132 repositories found commits with fewer changed lines under distributed tools, though projects that moved from Subversion to Git showed no drop.[^brindescu-2014]

## How it goes wrong

- **A lock is forgotten.** In teams that lock files, one person's forgotten lock leaves anyone else who needs that file waiting.[^svn-book]
- **Our reading:** people save up work to avoid merging, so each push is large and each conflict is hard.
- **Our reading:** someone forces their history over the shared line and others' commits disappear.
- **Our reading:** the shared line stays broken because everyone assumes another person will fix it.

## How to adopt it

1. Make one repository and give the team push access.[^pro-git-distributed]
2. Update your copy before pushing, and merge what others added.[^svn-work-cycle]
3. **Our reading:** push small changes often, so that each merge stays small.
4. Run the tests after merging and before pushing, since a clean merge can still be wrong.[^grune-cvs]
5. **Our reading:** tag the versions you release.

## How it relates

The [forking workflow](forking-workflow.md) gives each person a repository of their own to publish, and someone else brings the changes into the official one.[^pro-git-distributed] **Our reading:** the [feature branch workflow](feature-branch-workflow.md) can be run on the same central repository, with work kept on branches until it is done.

[Trunk-based development](trunk-based-development.md) also uses one shared line. A site about it says a short-lived branch should last only a couple of days before it is merged and deleted.[^tbd-short-lived]

**Our reading:** having one repository does not by itself make a team trunk-based.

## What changes with AI

The descriptions of the workflow cited here do not mention AI agents.[^pro-git-distributed][^grune-cvs]

A site about trunk-based development, a related practice, discusses AI-native startups and scale-ups. It says that a handful of people, each with several agents, can hit the race to push on a young codebase that agents work well in. That can happen in a team too small to have thought about branching models before. Without enterprise governance, it says, there is often no reason for a pull request beyond review. It then favors committing to the trunk through a commit queue with AI-led review, as long as the tests and the build keep up.[^tbd-short-lived] **Our reading:** the same race applies to any shared line that everyone pushes to directly.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^grune-cvs]: Dick Grune (1986). [Concurrent Versions System, A Method for Independent Cooperation](https://dickgrune.com/Books/Publications/Concurrent_Versions_System,_a_method_for_independent_cooperation.pdf). Primary source, accessed 2026-12-26.

[^grune-report-list]: Dick Grune (n.d.). [Some computer science papers and reports by Dick Grune](https://dickgrune.com/Books/Publications/). Commentary, accessed 2026-12-26.

[^pro-git-distributed]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows). Primary source, accessed 2026-12-26.

[^pro-git-contributing]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Contributing to a Project](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project). Primary source, accessed 2026-12-26.

[^svn-book]: Ben Collins-Sussman, Brian W. Fitzpatrick, C. Michael Pilato (n.d.). [Version Control with Subversion, Version Control Basics](https://svnbook.red-bean.com/en/1.7/svn.basic.version-control-basics.html). Commentary, accessed 2026-12-26.

[^svn-work-cycle]: Ben Collins-Sussman, Brian W. Fitzpatrick, C. Michael Pilato (n.d.). [Version Control with Subversion, Basic Work Cycle](https://svnbook.red-bean.com/en/1.7/svn.tour.cycle.html). Commentary, accessed 2026-12-26.

[^muslu-2014]: Kıvanç Muşlu, Christian Bird, Nachiappan Nagappan, Jacek Czerwonka (2014). [Transition from Centralized to Decentralized Version Control Systems: A Case Study on Reasons, Barriers, and Outcomes](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/MusluBNC2014icse.pdf). Field study or report, accessed 2026-12-26.

[^brindescu-2014]: Caius Brindescu, Mihai Codoban, Sergii Shmarkatiuk, Danny Dig (2014). [How Do Centralized and Distributed Version Control Systems Impact Software Changes?](http://dig.cs.illinois.edu/papers/ICSE14_Caius.pdf). Field study or report, accessed 2026-12-26.

[^tbd-short-lived]: Paul Hammant (n.d.). [Trunk Based Development: Short-Lived Feature Branches](https://trunkbaseddevelopment.com/short-lived-feature-branches/). Commentary, accessed 2026-12-26.
