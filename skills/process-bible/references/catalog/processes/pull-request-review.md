# Pull request review

`pull-request-review` · workflow · How code flows

A proposed change is opened as a pull request, where people comment on it and approve it or request changes before it is merged.

* This page as Markdown: https://process-bible.koeda.me/processes/pull-request-review.md
* Origin: GitHub, 2008
* Starter kit: [Start pull request review](../kits/pull-request-review.md)
* With AI (changed): GitHub lets administrators allow Copilot's approving review to count toward required approvals, which is off by default.[^github-copilot]

## Words used here

| Word | What it means here |
|---|---|
| Pull request | A proposal to merge changes from a branch or fork, which people can discuss and review before the merge.[^github-pr] **Our reading:** some hosts call it a merge request. |
| Approve | A review verdict that can count toward the number a repository requires.[^github-protected] It is separate from commenting and from requesting changes.[^github-reviews] |
| Protected branch | A branch with rules on what may be merged into it, such as a required number of approvals.[^github-protected] |
| Stale approval | An approval given before new commits arrived. A repository can choose to dismiss it.[^github-protected] |

## What it solves

- **Changes merged with no second look.** Administrators can require a number of approving reviews before someone merges into a protected branch.[^github-protected]
- **A decision nobody can find later.** Review comments and decisions appear in the pull request timeline.[^github-reviews]
- **Contributions from people without write access.** Where the upstream owner allows forks, a contributor with read access can fork the repository and push to that fork without further permission.[^github-pr]
- **Knowledge held by one person.** A study of tool-based review at Microsoft names knowledge transfer, team awareness and alternative solutions as benefits. For the first two it has what people said, which the authors do not count as hard evidence.[^bacchelli-2013]

## What it does not solve

- **Finding the serious defects.** The same study classified 570 review comments. 78 (14%) concerned defects, mostly small logical issues, and it warns that relying on review this way for quality assurance may be fraught.[^bacchelli-2013] The reviews used Microsoft's CodeFlow, not GitHub pull requests.
- **A main branch that breaks on merge.** If branches need not be up to date before merging, checks may fail after the merge because of incompatible changes.[^github-protected]
- **Our reading:** it does not settle a design early. Unless the author opens a draft or asks first, the reviewer sees the approach after someone has built it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Auditors ask that someone other than the author approve changes | fits | DORA advises peer review captured in the development platform to meet this requirement.[^dora-approval] |
| Contributors you do not know | fits | Where forks are allowed, those with read access can propose changes from one.[^github-pr] |
| One maintainer and a required approval | strains | Authors cannot approve their own pull requests.[^github-approve] **Our reading:** a second reviewer has to exist, or someone has to bypass the rule. |
| Reviewers unfamiliar with the changed code | strains | Programmers surveyed at Microsoft said comments from reviewers who own the files are substantially deeper.[^bacchelli-2013] |

## Strengths and weaknesses

- **Strength:** DORA's research found that approval by people outside the team, such as a change advisory board, hurt delivery performance, and it advises peer review instead. The page does not single out pull requests.[^dora-approval]
- **Weakness:** understanding the change was the main challenge for reviewers in the Microsoft study. Of 873 surveyed programmers, 798 (91%) said unfamiliar files take longer to review.[^bacchelli-2013]
- **Our reading:** a required approval makes every change wait until another person has time, a typo fix included.

## How to adopt it

GitHub lets administrators require approving reviews on protected branches.[^github-protected] **Our reading:** these six steps are a sensible order for setting up review around that.

1. Protect the main branch and require one approving review.
2. Require the status checks you trust, and decide whether branches must be up to date before merging.
3. Choose whether new commits dismiss an approval.
4. Keep each pull request small enough to read in one sitting, and describe what changed and why.
5. Agree how soon a request for review gets a first answer.
6. After a month, look at how long pull requests waited and at what the comments were about.

## How it goes wrong

- **Comments stay on the surface.** Some interviewees at Microsoft said reviewers look for easy errors such as formatting and miss the real ones.[^bacchelli-2013]
- **The approval no longer covers the code.** Dismissing stale approvals after new commits is an option a repository has to choose.[^github-protected]
- **Administrators are exempt.** By default, branch protection does not restrict people with admin permissions.[^github-protected]
- **Our reading:** large pull requests get quick approvals. The sign is a long diff approved with no comment.

## Problems it addresses

* `outside-contributions`: Where the upstream owner allows forks, a contributor with read access can fork, push to that fork without further permission, and propose the change with a pull request. (the proposer's own material)[^github-pr]
* `knowledge-silos`: A Microsoft study of tool-based code review reports knowledge transfer and team awareness as benefits, and says it has no hard evidence for them. (a study or report)[^bacchelli-2013]
* `compliance-evidence`: DORA advises peer review, with approvals captured in the development platform, to meet segregation of duties. (a study or report)[^dora-approval]

## Problems it is named as not solving

* `main-branch-breaks`: When a protected branch does not require branches to be up to date, status checks may fail after a merge because of incompatible changes. (the proposer's own material)[^github-protected]
* `defects-found-late`: In a Microsoft study of tool-based review, comments about defects were about one in seven and mostly concerned low-level issues. (a study or report)[^bacchelli-2013]
* `review-queues`: **Our reading:** A required approval makes every change wait for a second person.

## The rows the chooser weighs

* Fits `audit=traceability-required`: Reviews and approvals captured in the development platform can meet a segregation of duties requirement. (a study or report)[^dora-approval]
* Strains `who-writes-code=mostly-agents`: **Our reading:** Agents can open changes faster than the people who are accountable for them can read them.

## Relations

* this implements [Code review (modern code review)](code-review.md): Pull request reviews carry out code review on the proposed changes of a branch or fork.
* [Design System Contribution Model](design-system-contribution-model.md) used-with this: GOV.UK asks for contributed code to be ready to merge into GOV.UK Frontend, its code library.
* [Docs as Code](docs-as-code.md) used-with this: Documentation changes are reviewed in the same way as code changes, for instance in merge requests.
* [Fagan inspection](fagan-inspection.md) alternative-to this: A pull request is reviewed in a tool when a reviewer gets to it. An inspection as NASA's standard sets it out is a planned event with fixed roles and records.
* [Feature branch workflow](feature-branch-workflow.md) used-with this: A pull request lets the branch be reviewed before it is merged.
* [Forking workflow](forking-workflow.md) used-with this: The pull request from the fork is where the change is reviewed.
* [GitHub Flow](github-flow.md) used-with this: Chacon's rules merge a branch after someone else has reviewed it in a pull request.
* [InnerSource](innersource.md) used-with this: In the InnerSource Commons outline, the guest team's change reaches the host team as a pull request.
* [Pair Programming](pair-programming.md) alternative-to this: Böckeler and Siessegger describe teams that pair by default and use pull requests for the exceptions.
* [Ship / Show / Ask](ship-show-ask.md) reaction-to this: Wilsenach keeps pull requests and drops approval as a condition for merging them.
* [Stacked changes](stacked-changes.md) used-with this: On GitHub each layer of a stack is a pull request that reviewers approve on its own.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^github-reviews]: GitHub Docs (n.d.). [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews). Primary source, accessed 2026-12-27.

[^github-pr]: GitHub Docs (n.d.). [Pull requests (reference)](https://docs.github.com/en/pull-requests/reference/pull-requests). Primary source, accessed 2026-12-27.

[^github-protected]: GitHub Docs (n.d.). [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches). Primary source, accessed 2026-12-27.

[^github-approve]: GitHub Docs (n.d.). [Approving a pull request with required reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews). Primary source, accessed 2026-12-27.

[^github-copilot]: GitHub Docs (n.d.). [Using GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review). Primary source, accessed 2026-12-27.

[^bacchelli-2013]: Alberto Bacchelli, Christian Bird (2013). [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf). Field study or report, accessed 2026-12-27.

[^dora-approval]: DORA (2025). [DORA capabilities: Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
