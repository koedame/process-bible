---
type: Process
title: Pull request review
description: A proposed change is opened as a pull request, where people comment on it and approve it or request changes before it is merged.
x-pb-id: pull-request-review
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-origin:
  by: [GitHub]
  year: 2008
  source: github-2008
x-pb-relations:
  - to: code-review
    type: implements
    note: Pull request reviews carry out code review on the proposed changes of a branch or fork.
x-pb-solves:
  - problem: outside-contributions
    how: Where the upstream owner allows forks, a contributor with read access can fork, push to that fork without further permission, and propose the change with a pull request.
    evidence: origin
    source: github-pr
  - problem: knowledge-silos
    how: A Microsoft study of tool-based code review reports knowledge transfer and team awareness as benefits, and says it has no hard evidence for them.
    evidence: field
    source: bacchelli-2013
  - problem: compliance-evidence
    how: DORA advises peer review, with approvals captured in the development platform, to meet segregation of duties.
    evidence: field
    source: dora-approval
x-pb-does-not-solve:
  - problem: main-branch-breaks
    how: When a protected branch does not require branches to be up to date, status checks may fail after a merge because of incompatible changes.
    evidence: origin
    source: github-protected
  - problem: defects-found-late
    how: In a Microsoft study of tool-based review, comments about defects were about one in seven and mostly concerned low-level issues.
    evidence: field
    source: bacchelli-2013
  - problem: review-queues
    how: A required approval makes every change wait for a second person.
    evidence: reading
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Reviews and approvals captured in the development platform can meet a segregation of duties requirement.
    evidence: field
    source: dora-approval
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: Agents can open changes faster than the people who are accountable for them can read them.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: GitHub lets administrators allow Copilot's approving review to count toward required approvals, which is off by default.
  source: github-copilot
x-pb-sources:
  - key: github-2008
    title: "Oh yeah, there's pull requests now"
    author: Chris Wanstrath
    year: 2008
    url: https://github.blog/news-insights/the-library/oh-yeah-there-s-pull-requests-now/
    kind: primary
    accessed: 2026-12-27
  - key: github-2010
    title: Pull Requests 2.0
    author: Ryan Tomayko
    year: 2010
    url: https://github.blog/2010-08-31-pull-requests-2-0/
    kind: primary
    accessed: 2026-12-27
  - key: github-2016
    title: "A whole new GitHub Universe: announcing new tools, forums, and features"
    author: Chris Wanstrath
    year: 2016
    url: https://github.blog/2016-09-14-a-whole-new-github-universe-announcing-new-tools-forums-and-features/
    kind: primary
    accessed: 2026-12-27
  - key: github-reviews
    title: Pull request reviews
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/pull-requests/reference/pull-request-reviews
    kind: primary
    accessed: 2026-12-27
  - key: github-pr
    title: Pull requests (reference)
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/pull-requests/reference/pull-requests
    kind: primary
    accessed: 2026-12-27
  - key: github-protected
    title: About protected branches
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
    kind: primary
    accessed: 2026-12-27
  - key: github-approve
    title: Approving a pull request with required reviews
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews
    kind: primary
    accessed: 2026-12-27
  - key: github-copilot
    title: Using GitHub Copilot code review
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review
    kind: primary
    accessed: 2026-12-27
  - key: bacchelli-2013
    title: Expectations, Outcomes, and Challenges of Modern Code Review
    author: [Alberto Bacchelli, Christian Bird]
    year: 2013
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf
    kind: field
    accessed: 2026-12-27
  - key: dora-approval
    title: "DORA capabilities: Streamlining change approval"
    author: DORA
    year: 2025
    url: https://dora.dev/capabilities/streamlining-change-approval/
    kind: field
    accessed: 2026-12-27
  - key: agarwal-2026
    title: "3100 Opinions on Code Review in an AI World: Building Causal Theory from Practitioner Discourse"
    author: [Shyam Agarwal, Courtney Miller, Christian Kästner, Bogdan Vasilescu]
    year: 2026
    url: https://arxiv.org/abs/2607.07980
    kind: field
    accessed: 2026-12-27
x-pb-kit: pull-request-review
x-pb-reviewed: 2026-12-27
---
Pull request review is the step in which people read a proposed change before it merges. On GitHub they can comment, suggest improvements, approve it or request changes.[^github-reviews]

## At a glance

![A branch leaves main and a pull request passes to a reviewer lane; after a wait the reviewer requests changes, the author reworks, the reviewer approves after a second wait, and the change passes a gate and merges](pull-request-review.svg)

Time runs from left to right. The author works on a branch and opens a pull request, which hands the change to a reviewer. Each hand-off can be followed by a wait. Here the reviewer asks for changes once, then approves. The approval gate stands before the merge only where the repository requires it.[^github-protected] Other people's changes reach main in the meantime.

## Words used here

| Word | What it means here |
|---|---|
| Pull request | A proposal to merge changes from a branch or fork, which people can discuss and review before the merge.[^github-pr] **Our reading:** some hosts call it a merge request. |
| Approve | A review verdict that can count toward the number a repository requires.[^github-protected] It is separate from commenting and from requesting changes.[^github-reviews] |
| Protected branch | A branch with rules on what may be merged into it, such as a required number of approvals.[^github-protected] |
| Stale approval | An approval given before new commits arrived. A repository can choose to dismiss it.[^github-protected] |

## Where it comes from

GitHub announced pull requests on 23 February 2008, as a way to tell people who had forked your repository to pull, and for them to ask you to pull.[^github-2008] In August 2010 it rebuilt them as discussions about code to be merged and called them its take on code review.[^github-2010] In September 2016 it added Reviews with "approve" and "request changes", and let administrators require them on protected branches.[^github-2016]

Code review is older than the pull request. Bacchelli and Bird trace the formal, meeting-based inspection to Fagan in 1976, and describe the lighter, tool-based review that many organizations adopted later.[^bacchelli-2013]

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

## How it goes wrong

- **Comments stay on the surface.** Some interviewees at Microsoft said reviewers look for easy errors such as formatting and miss the real ones.[^bacchelli-2013]
- **The approval no longer covers the code.** Dismissing stale approvals after new commits is an option a repository has to choose.[^github-protected]
- **Administrators are exempt.** By default, branch protection does not restrict people with admin permissions.[^github-protected]
- **Our reading:** large pull requests get quick approvals. The sign is a long diff approved with no comment.

## How to adopt it

GitHub lets administrators require approving reviews on protected branches.[^github-protected] **Our reading:** these six steps are a sensible order for setting up review around that.

1. Protect the main branch and require one approving review.
2. Require the status checks you trust, and decide whether branches must be up to date before merging.
3. Choose whether new commits dismiss an approval.
4. Keep each pull request small enough to read in one sitting, and describe what changed and why.
5. Agree how soon a request for review gets a first answer.
6. After a month, look at how long pull requests waited and at what the comments were about.

## How it relates

It is one way to do [code review](code-review.md), bound to a branch and a merge. [GitHub Flow](github-flow.md) places it between a branch and its merge, and the [forking workflow](forking-workflow.md) uses it to accept work from outside. [Ship / Show / Ask](ship-show-ask.md) sends some changes straight to the mainline, keeps pull requests for the rest and drops approval as a condition for merging them.

## What changes with AI

GitHub's documentation says Copilot leaves a "Comment" review by default, which does not count toward required approvals. Administrators can turn on Copilot approvals, and such an approval then satisfies the rule as a teammate's would.[^github-copilot] GitHub's page on approving pull requests still says that Copilot reviews do not count.[^github-approve]

A 2026 preprint studied public GitHub repositories that had agent pull requests, and averaged each share across repositories. The only human in the thread was the pull request's author for 40.1% of merged agent pull requests and 21.5% of human ones. For an agent pull request, that is the developer who invoked the agent. The authors call another reading of their data equally defensible: counting only reviewed pull requests, roughly half of project-months had no agent pull request reviewed by its author alone.[^agarwal-2026]

**Our reading:** decide whether an approval by a tool counts before the volume forces the question. When a person asks an agent for a change and then approves it, nobody independent has read it. GitHub blocks one such case: if you assigned Copilot to an issue, you cannot approve the pull request it raises for it.[^github-approve]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^github-2008]: Chris Wanstrath (2008). [Oh yeah, there's pull requests now](https://github.blog/news-insights/the-library/oh-yeah-there-s-pull-requests-now/). Primary source, accessed 2026-12-27.

[^github-2010]: Ryan Tomayko (2010). [Pull Requests 2.0](https://github.blog/2010-08-31-pull-requests-2-0/). Primary source, accessed 2026-12-27.

[^github-2016]: Chris Wanstrath (2016). [A whole new GitHub Universe: announcing new tools, forums, and features](https://github.blog/2016-09-14-a-whole-new-github-universe-announcing-new-tools-forums-and-features/). Primary source, accessed 2026-12-27.

[^github-reviews]: GitHub Docs (n.d.). [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews). Primary source, accessed 2026-12-27.

[^github-pr]: GitHub Docs (n.d.). [Pull requests (reference)](https://docs.github.com/en/pull-requests/reference/pull-requests). Primary source, accessed 2026-12-27.

[^github-protected]: GitHub Docs (n.d.). [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches). Primary source, accessed 2026-12-27.

[^github-approve]: GitHub Docs (n.d.). [Approving a pull request with required reviews](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews). Primary source, accessed 2026-12-27.

[^github-copilot]: GitHub Docs (n.d.). [Using GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review). Primary source, accessed 2026-12-27.

[^bacchelli-2013]: Alberto Bacchelli, Christian Bird (2013). [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf). Field study or report, accessed 2026-12-27.

[^dora-approval]: DORA (2025). [DORA capabilities: Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/). Field study or report, accessed 2026-12-27.

[^agarwal-2026]: Shyam Agarwal, Courtney Miller, Christian Kästner, Bogdan Vasilescu (2026). [3100 Opinions on Code Review in an AI World: Building Causal Theory from Practitioner Discourse](https://arxiv.org/abs/2607.07980). Field study or report, accessed 2026-12-27.
