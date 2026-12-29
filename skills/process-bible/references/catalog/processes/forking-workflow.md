# Forking workflow

`forking-workflow` · workflow · How code flows · also called Fork and pull model, Fork and pull request workflow, Integration-manager workflow

Each contributor pushes to their own copy of a repository and asks a maintainer to pull the changes.

* This page as Markdown: https://process-bible.koeda.me/processes/forking-workflow.md
* Origin: GitHub, 2008
* Starter kit: [Start the forking workflow](../kits/forking-workflow.md)
* With AI (changed): A 2026 preprint on 67 open source projects reports that, in response to generative AI, some have suspended outside pull requests or moved platform.[^yang-2026]

## Words used here

| Word | What it means here |
|---|---|
| Fork | Your own copy of a repository, which you can push to without permission from the original.[^gh-pulls] **Our reading:** in open source talk, a fork can also mean a project that has split off for good. |
| Upstream | The repository a fork was made from, which maintainers write to.[^gh-pulls][^progit-distributed] |
| Pull request | A request that the maintainer take changes from your branch or fork.[^github-2008][^gh-pulls] **Our reading:** some hosts, such as GitLab, call it a merge request. |
| Maintainer | Someone who can write to the upstream repository, reviews what is offered and merges it.[^progit-distributed] |
| Topic branch | A branch for one piece of work, easy to discard if the work is rejected.[^progit-contributing] |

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

## How to adopt it

Steps 1 and 5 are our reading of what the maintainers need to settle on their own side.

1. Protect the main branch of the upstream repository and give push access to maintainers only.
2. Write down how to contribute: fork, start a topic branch, open a pull request.[^gh-contributing]
3. Ask contributors to keep their main branch tracking the upstream one and to work on topic branches they can discard.[^progit-contributing]
4. Require approval before workflows run for outside contributors.[^gh-approve]
5. Say who reviews and how soon a first answer comes, and close what you will not take.

## How it goes wrong

- **Pull requests are abandoned.** In the 354 abandoned pull requests the 2022 study sampled, the probable reasons included difficulty addressing maintainers' comments (45.8%), lack of review (22.6%) and difficulty resolving CI failures (20.9%). One could have several reasons. Complex pull requests, novice contributors and lengthy reviews went with more abandonment.[^khatoonabadi-2022]
- **A stranger's code runs in your CI.** GitHub can require a maintainer to approve workflow runs for pull requests from forks. It advises inspecting the changes first, especially under `.github/workflows/`.[^gh-approve]
- **Helping on a branch can expose the fork's secrets.** If a fork contains Actions workflows, letting maintainers edit the branch also lets them edit those workflows, which can potentially reveal secrets.[^gh-allow-edits]
- **Deleting a fork to remove its content.** Data from any repository in a fork network may still be accessed from others in it after the fork is deleted.[^gh-forks]

## Problems it addresses

* `outside-contributions`: Where the owner allows forks, a person who can read a repository can propose changes without permission to push to it. (the proposer's own material)[^gh-pulls]

## Problems it is named as not solving

* `review-queues`: In ten popular GitHub projects, lack of review from maintainers was one probable reason external contributors abandoned pull requests. (a study or report)[^khatoonabadi-2022]
* `late-integration`: **Our reading:** A branch in a fork drifts from the upstream repository until someone brings the two together.

## The rows the chooser weighs

* Fits `team-count=many`: **Our reading:** Layers of maintainers can each pull from the repositories below them and share the work of choosing changes.
* Strains `team-count=one`: GitHub says small teams working on private projects more commonly share one repository. (the proposer's own material)[^gh-pulls]
* Strains `who-writes-code=mostly-agents`: **Our reading:** Opening a pull request from a fork gets cheap while each one still needs a maintainer.

## Relations

* this alternative-to [Email patch review workflow](email-patch-review-workflow.md): The Git project has subsystem maintainers publish branches to be merged, while everyone else sends patches by mail.
* this used-with [GitHub Flow](github-flow.md): GitHub's guide to contributing follows GitHub flow with a fork, a branch and a pull request.
* this used-with [Pull request review](pull-request-review.md): The pull request from the fork is where the change is reviewed.
* [Centralized workflow](centralized-workflow.md) alternative-to this: Instead of everyone pushing to one repository, each developer publishes their own and another person pulls from it.
* [Collective Code Construction Contract](collective-code-construction-contract.md) derived-from this: The specification calls itself an evolution of GitHub's fork and pull model.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^github-2008]: Chris Wanstrath (2008). [Oh yeah, there's pull requests now](https://github.blog/news-insights/the-library/oh-yeah-there-s-pull-requests-now/). Primary source, accessed 2026-12-26.

[^gh-pulls]: GitHub Docs (n.d.). [Pull requests (reference)](https://docs.github.com/en/pull-requests/reference/pull-requests). Primary source, accessed 2026-12-26.

[^gh-forks]: GitHub Docs (n.d.). [Forks (reference)](https://docs.github.com/en/pull-requests/reference/forks). Primary source, accessed 2026-12-26.

[^gh-contributing]: GitHub Docs (n.d.). [Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project). Primary source, accessed 2026-12-26.

[^gh-approve]: GitHub Docs (n.d.). [Approving workflow runs from forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks). Primary source, accessed 2026-12-26.

[^gh-allow-edits]: GitHub Docs (n.d.). [Allowing changes to a pull request branch created from a fork](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/allowing-changes-to-a-pull-request-branch-created-from-a-fork). Primary source, accessed 2026-12-26.

[^progit-distributed]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Distributed Workflows](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows). Commentary, accessed 2026-12-26.

[^progit-contributing]: Scott Chacon, Ben Straub (2014). [Pro Git, Distributed Git: Contributing to a Project](https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project). Commentary, accessed 2026-12-26.

[^gousios-2014]: Georgios Gousios, Martin Pinzger, Arie van Deursen (2014). [An Exploratory Study of the Pull-based Software Development Model](https://repository.tudelft.nl/record/uuid:1acda476-f94d-41be-9a61-b79de2992917). Field study or report, accessed 2026-12-26.

[^khatoonabadi-2022]: SayedHassan Khatoonabadi, Diego Elias Costa, Rabe Abdalkareem, Emad Shihab (2022). [On Wasted Contributions: Understanding the Dynamics of Contributor-Abandoned Pull Requests](https://arxiv.org/abs/2110.15447). Field study or report, accessed 2026-12-26.

[^yang-2026]: Wenhao Yang, Runzhi He, Minghui Zhou (2026). [To Ban or not to Ban? How Open Source Projects Govern GenAI Contributions (preprint)](https://arxiv.org/abs/2603.26487). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
