# Centralized workflow

`centralized-workflow` · workflow · How code flows · also called Subversion-style workflow, shared repository

Everyone works against one shared repository and must take in others' changes before adding their own.

* This page as Markdown: https://process-bible.koeda.me/processes/centralized-workflow.md
* Origin: Dick Grune, 1986
* Starter kit: [Start the centralized workflow](../kits/centralized-workflow.md)
* With AI (no-change-reported): The descriptions of the workflow cited here do not mention AI agents.[^pro-git-distributed]

## Words used here

| Word | What it means here |
|---|---|
| Push | To send your commits to the shared repository. It is refused if someone else pushed first, until you have merged their work.[^pro-git-distributed] |
| Shared line | **Our reading:** the one line of history in the shared repository that everyone pushes to. Other teams may call it `main` or the trunk. |
| Lock | A reservation on a file, so that only one person edits it at a time. The workflow on this page does without it.[^svn-book][^grune-cvs] |
| Conflict | Changes that overlap, which the tool flags for a person to resolve.[^svn-book] Two changes can also clash in meaning and merge without any flag.[^grune-cvs] |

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

## How to adopt it

1. Make one repository and give the team push access.[^pro-git-distributed]
2. Update your copy before pushing, and merge what others added.[^svn-work-cycle]
3. **Our reading:** push small changes often, so that each merge stays small.
4. Run the tests after merging and before pushing, since a clean merge can still be wrong.[^grune-cvs]
5. **Our reading:** tag the versions you release.

## How it goes wrong

- **A lock is forgotten.** In teams that lock files, one person's forgotten lock leaves anyone else who needs that file waiting.[^svn-book]
- **Our reading:** people save up work to avoid merging, so each push is large and each conflict is hard.
- **Our reading:** someone forces their history over the shared line and others' commits disappear.
- **Our reading:** the shared line stays broken because everyone assumes another person will fix it.

## Problems it addresses

* `late-integration`: **Our reading:** A change cannot be added to the shared repository until it includes what others added first.

## Problems it is named as not solving

* `main-branch-breaks`: Changes to different lines merge without a warning even when they do not fit together. (the proposer's own material)[^grune-cvs]
* `outside-contributions`: **Our reading:** People can add changes only if they have write access to the one repository.

## The rows the chooser weighs

* Fits `team-count=one`: Pro Git describes this way of working for a closed project of two or three people who can all push. (the proposer's own material)[^pro-git-contributing]
* Strains `who-writes-code=mostly-agents`: **Our reading:** Many writers adding to one line at once are refused more often and have to merge and try again.

## Relations

* this alternative-to [Forking workflow](forking-workflow.md): Instead of everyone pushing to one repository, each developer publishes their own and another person pulls from it.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^grune-cvs]: Dick Grune (1986). [Concurrent Versions System, A Method for Independent Cooperation](https://dickgrune.com/Books/Publications/Concurrent_Versions_System,_a_method_for_independent_cooperation.pdf). Primary source, accessed 2026-12-26.

[^pro-git-distributed]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows). Primary source, accessed 2026-12-26.

[^pro-git-contributing]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Contributing to a Project](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project). Primary source, accessed 2026-12-26.

[^svn-book]: Ben Collins-Sussman, Brian W. Fitzpatrick, C. Michael Pilato (n.d.). [Version Control with Subversion, Version Control Basics](https://svnbook.red-bean.com/en/1.7/svn.basic.version-control-basics.html). Commentary, accessed 2026-12-26.

[^svn-work-cycle]: Ben Collins-Sussman, Brian W. Fitzpatrick, C. Michael Pilato (n.d.). [Version Control with Subversion, Basic Work Cycle](https://svnbook.red-bean.com/en/1.7/svn.tour.cycle.html). Commentary, accessed 2026-12-26.

[^muslu-2014]: Kıvanç Muşlu, Christian Bird, Nachiappan Nagappan, Jacek Czerwonka (2014). [Transition from Centralized to Decentralized Version Control Systems: A Case Study on Reasons, Barriers, and Outcomes](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/MusluBNC2014icse.pdf). Field study or report, accessed 2026-12-26.

[^brindescu-2014]: Caius Brindescu, Mihai Codoban, Sergii Shmarkatiuk, Danny Dig (2014). [How Do Centralized and Distributed Version Control Systems Impact Software Changes?](http://dig.cs.illinois.edu/papers/ICSE14_Caius.pdf). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
