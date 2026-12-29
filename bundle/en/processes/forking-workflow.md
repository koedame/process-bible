---
type: Process
title: Forking workflow
description: Each contributor pushes to their own copy of a repository and asks a maintainer to pull the changes.
x-pb-id: forking-workflow
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [Fork and pull model, Fork and pull request workflow, Integration-manager workflow]
x-pb-origin:
  by: [GitHub]
  year: 2008
  source: github-2008
x-pb-relations:
  - to: email-patch-review-workflow
    type: alternative-to
    note: The Git project has subsystem maintainers publish branches to be merged, while everyone else sends patches by mail.
  - to: github-flow
    type: used-with
    note: GitHub's guide to contributing follows GitHub flow with a fork, a branch and a pull request.
  - to: pull-request-review
    type: used-with
    note: The pull request from the fork is where the change is reviewed.
x-pb-solves:
  - problem: outside-contributions
    how: Where the owner allows forks, a person who can read a repository can propose changes without permission to push to it.
    evidence: origin
    source: gh-pulls
x-pb-does-not-solve:
  - problem: review-queues
    how: In ten popular GitHub projects, lack of review from maintainers was one probable reason external contributors abandoned pull requests.
    evidence: field
    source: khatoonabadi-2022
  - problem: late-integration
    how: A branch in a fork drifts from the upstream repository until someone brings the two together.
    evidence: reading
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Layers of maintainers can each pull from the repositories below them and share the work of choosing changes.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: GitHub says small teams working on private projects more commonly share one repository.
    evidence: origin
    source: gh-pulls
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: Opening a pull request from a fork gets cheap while each one still needs a maintainer.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: A 2026 preprint on 67 open source projects reports that, in response to generative AI, some have suspended outside pull requests or moved platform.
  source: yang-2026
x-pb-sources:
  - key: github-2008
    title: Oh yeah, there's pull requests now
    author: Chris Wanstrath
    year: 2008
    url: https://github.blog/news-insights/the-library/oh-yeah-there-s-pull-requests-now/
    kind: primary
    accessed: 2026-12-26
  - key: gh-pulls
    title: Pull requests (reference)
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/pull-requests/reference/pull-requests
    kind: primary
    accessed: 2026-12-26
  - key: gh-forks
    title: Forks (reference)
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/pull-requests/reference/forks
    kind: primary
    accessed: 2026-12-26
  - key: gh-contributing
    title: Contributing to a project
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project
    kind: primary
    accessed: 2026-12-26
  - key: gh-approve
    title: Approving workflow runs from forks
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks
    kind: primary
    accessed: 2026-12-26
  - key: gh-allow-edits
    title: Allowing changes to a pull request branch created from a fork
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/pull-requests/how-tos/work-with-forks/allowing-changes-to-a-pull-request-branch-created-from-a-fork
    kind: primary
    accessed: 2026-12-26
  - key: gh-disable
    title: Disabling pull requests
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/disabling-pull-requests
    kind: primary
    accessed: 2026-12-26
  - key: gh-limits
    title: Limiting interactions in your repository
    author: GitHub Docs
    year: n.d.
    url: https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository
    kind: primary
    accessed: 2026-12-26
  - key: progit-distributed
    title: "Pro Git, Distributed Git: Distributed Workflows"
    author: [Scott Chacon, Ben Straub]
    year: 2014
    url: https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows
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
  - key: gousios-2014
    title: An Exploratory Study of the Pull-based Software Development Model
    author: [Georgios Gousios, Martin Pinzger, Arie van Deursen]
    year: 2014
    url: https://repository.tudelft.nl/record/uuid:1acda476-f94d-41be-9a61-b79de2992917
    kind: field
    accessed: 2026-12-26
  - key: khatoonabadi-2022
    title: "On Wasted Contributions: Understanding the Dynamics of Contributor-Abandoned Pull Requests"
    author: [SayedHassan Khatoonabadi, Diego Elias Costa, Rabe Abdalkareem, Emad Shihab]
    year: 2022
    url: https://arxiv.org/abs/2110.15447
    kind: field
    accessed: 2026-12-26
  - key: yang-2026
    title: "To Ban or not to Ban? How Open Source Projects Govern GenAI Contributions (preprint)"
    author: [Wenhao Yang, Runzhi He, Minghui Zhou]
    year: 2026
    url: https://arxiv.org/abs/2603.26487
    kind: field
    accessed: 2026-12-26
x-pb-kit: forking-workflow
x-pb-reviewed: 2026-12-26
---
In the forking workflow, each contributor works in their own copy of a repository and asks its maintainer to take the changes in. GitHub calls this the fork and pull model. In it, you do not need permission from the upstream repository to push to a fork you created.[^gh-pulls]

## At a glance

![A maintainers' upstream line and two branches in a fork: one is reviewed and merged, the other waits with no review and is left behind](forking-workflow.svg)

Time runs from left to right. The top line is the upstream repository, which maintainers write to, and the lower lanes are branches in a contributor's fork.[^progit-distributed] Branch A opens a pull request, takes in newer upstream work while it is under discussion, passes the maintainer's review and is merged. Branch B opens one that nobody reviews.

## Words used here

| Word | What it means here |
|---|---|
| Fork | Your own copy of a repository, which you can push to without permission from the original.[^gh-pulls] **Our reading:** in open source talk, a fork can also mean a project that has split off for good. |
| Upstream | The repository a fork was made from, which maintainers write to.[^gh-pulls][^progit-distributed] |
| Pull request | A request that the maintainer take changes from your branch or fork.[^github-2008][^gh-pulls] **Our reading:** some hosts, such as GitLab, call it a merge request. |
| Maintainer | Someone who can write to the upstream repository, reviews what is offered and merges it.[^progit-distributed] |
| Topic branch | A branch for one piece of work, easy to discard if the work is rejected.[^progit-contributing] |

## Where it comes from

No single proposer is known to us. Git itself lets one developer publish a repository and ask another to pull from it, and it can format such a request to be sent by mail.[^gitworkflows] Pro Git calls this the integration-manager workflow: the contributor pushes to a public copy and asks the maintainer to pull, and the maintainer merges.[^progit-distributed]

GitHub built the request into its site. On 23 February 2008 Chris Wanstrath announced pull requests: "You can use it to tell people who forked from you they need to pull, or they can use it to ask you to pull."[^github-2008] The year on this page is that of the announcement. Pro Git calls the workflow very common with hosts such as GitHub and GitLab.[^progit-distributed]

## What it solves

- **Contributing without write access.** Anyone with read access can fork a repository if its owner allows it, then push to the fork and propose the change.[^gh-pulls]
- **Coordinating before starting.** GitHub says the model is popular with open source projects because it reduces friction for new contributors and lets people work independently without upfront coordination.[^gh-pulls]
- **Waiting on the maintainer.** A contributor can keep working, and the maintainer can pull the changes at any time.[^progit-distributed]

## What it does not solve

- **Review.** A study of external contributors in ten popular GitHub projects read a sample of 354 abandoned pull requests; it judged lack of review from maintainers a probable reason in 22.6% of them.[^khatoonabadi-2022]
- **Our reading:** it does not keep a fork current. Someone has to bring upstream changes into the branch: the contributor, or a maintainer the contributor lets push to it.[^gh-forks] The longer the wait, the more there is to reconcile.
- **Our reading:** maintainership is a separate decision. A project with one busy maintainer still has one queue, however many forks exist.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Contributors the project does not know | fits | They need no push access to the upstream repository.[^gh-pulls] |
| Huge project with layers of maintainers | fits | Pro Git says a variant with lieutenants and a dictator, as in the Linux kernel, is uncommon but can be useful in very big projects.[^progit-distributed] |
| Small team on a private project | strains | GitHub says a shared repository with topic branches is more common there.[^gh-pulls] |
| Agents open most pull requests | strains | **Our reading:** each one still waits for a maintainer. |

## Strengths and weaknesses

- A 2014 study of 291 GitHub projects found that 80% of merged pull requests were merged within four days. The authors say pull requests "may be more efficient than traditional email-based patches".[^gousios-2014] All 291 projects used pull requests. The comparison is with earlier studies of other projects, and the counts include core members' pull requests.
- **Weakness:** the same study classified 350 unmerged pull requests by hand. It ties 53% to concurrent changes or to how projects communicate their goals and practices, and 13% to technical reasons. The authors suggest that the model, or GitHub's version of it, may be clearer to a project's core team than to potential contributors. The hand check also found that 19% had in fact been merged.[^gousios-2014]
- **Weakness:** a fork shares Git data with its upstream. Content uploaded to a fork is accessible from the upstream and from all other forks.[^gh-pulls]

## How it goes wrong

- **Pull requests are abandoned.** In the 354 abandoned pull requests the 2022 study sampled, the probable reasons included difficulty addressing maintainers' comments (45.8%), lack of review (22.6%) and difficulty resolving CI failures (20.9%). One could have several reasons. Complex pull requests, novice contributors and lengthy reviews went with more abandonment.[^khatoonabadi-2022]
- **A stranger's code runs in your CI.** GitHub can require a maintainer to approve workflow runs for pull requests from forks. It advises inspecting the changes first, especially under `.github/workflows/`.[^gh-approve]
- **Helping on a branch can expose the fork's secrets.** If a fork contains Actions workflows, letting maintainers edit the branch also lets them edit those workflows, which can potentially reveal secrets.[^gh-allow-edits]
- **Deleting a fork to remove its content.** Data from any repository in a fork network may still be accessed from others in it after the fork is deleted.[^gh-forks]

## How to adopt it

Steps 1 and 5 are our reading of what the maintainers need to settle on their own side.

1. Protect the main branch of the upstream repository and give push access to maintainers only.
2. Write down how to contribute: fork, start a topic branch, open a pull request.[^gh-contributing]
3. Ask contributors to keep their main branch tracking the upstream one and to work on topic branches they can discard.[^progit-contributing]
4. Require approval before workflows run for outside contributors.[^gh-approve]
5. Say who reviews and how soon a first answer comes, and close what you will not take.

## How it relates

GitHub's guide to contributing speaks of "the GitHub flow of forking repositories, creating branches, and submitting pull requests".[^gh-contributing] [GitHub Flow](github-flow.md) covers the branch and pull request steps. The review itself is [pull request review](pull-request-review.md). The [email patch review workflow](email-patch-review-workflow.md) does the same job with messages in place of forks. Git's documentation says that merging branches and sending patches can be used in parallel.[^gitworkflows]

## What changes with AI

A 2026 preprint studied how 67 highly visible open source projects govern generative AI, using material up to February 2026. It reports that some have gone as far as suspending outside pull requests or moving to another platform.[^yang-2026] It also reports a project that limits how many pull requests a new contributor may have open.[^yang-2026]

GitHub lets a repository turn pull requests off or restrict them to collaborators,[^gh-disable] and, in a public repository, cap the open pull requests of each user without write access.[^gh-limits]

**Our reading:** the model rests on a stranger's change being worth a maintainer's time to read. Where agents make changes cheap to produce, set the limits before the queue forms.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^github-2008]: Chris Wanstrath (2008). [Oh yeah, there's pull requests now](https://github.blog/news-insights/the-library/oh-yeah-there-s-pull-requests-now/). Primary source, accessed 2026-12-26.

[^gh-pulls]: GitHub Docs (n.d.). [Pull requests (reference)](https://docs.github.com/en/pull-requests/reference/pull-requests). Primary source, accessed 2026-12-26.

[^gh-forks]: GitHub Docs (n.d.). [Forks (reference)](https://docs.github.com/en/pull-requests/reference/forks). Primary source, accessed 2026-12-26.

[^gh-contributing]: GitHub Docs (n.d.). [Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project). Primary source, accessed 2026-12-26.

[^gh-approve]: GitHub Docs (n.d.). [Approving workflow runs from forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks). Primary source, accessed 2026-12-26.

[^gh-allow-edits]: GitHub Docs (n.d.). [Allowing changes to a pull request branch created from a fork](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/allowing-changes-to-a-pull-request-branch-created-from-a-fork). Primary source, accessed 2026-12-26.

[^gh-disable]: GitHub Docs (n.d.). [Disabling pull requests](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/disabling-pull-requests). Primary source, accessed 2026-12-26.

[^gh-limits]: GitHub Docs (n.d.). [Limiting interactions in your repository](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository). Primary source, accessed 2026-12-26.

[^progit-distributed]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows). Commentary, accessed 2026-12-26.

[^progit-contributing]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Contributing to a Project](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project). Commentary, accessed 2026-12-26.

[^gitworkflows]: Git project (2026). [gitworkflows](https://git-scm.com/docs/gitworkflows). Primary source, accessed 2026-12-26.

[^gousios-2014]: Georgios Gousios, Martin Pinzger, Arie van Deursen (2014). [An Exploratory Study of the Pull-based Software Development Model](https://repository.tudelft.nl/record/uuid:1acda476-f94d-41be-9a61-b79de2992917). Field study or report, accessed 2026-12-26.

[^khatoonabadi-2022]: SayedHassan Khatoonabadi, Diego Elias Costa, Rabe Abdalkareem, Emad Shihab (2022). [On Wasted Contributions: Understanding the Dynamics of Contributor-Abandoned Pull Requests](https://arxiv.org/abs/2110.15447). Field study or report, accessed 2026-12-26.

[^yang-2026]: Wenhao Yang, Runzhi He, Minghui Zhou (2026). [To Ban or not to Ban? How Open Source Projects Govern GenAI Contributions (preprint)](https://arxiv.org/abs/2603.26487). Field study or report, accessed 2026-12-26.
