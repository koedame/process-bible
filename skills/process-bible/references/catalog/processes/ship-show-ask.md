# Ship / Show / Ask

`ship-show-ask` · workflow · How code flows

A branching strategy in which the author of each change decides whether to merge without review, merge and then discuss, or discuss before merging.

* This page as Markdown: https://process-bible.koeda.me/processes/ship-show-ask.md
* Origin: Rouan Wilsenach, 2021
* Starter kit: [Start Ship / Show / Ask](../kits/ship-show-ask.md)
* With AI (no-change-reported): The 2021 article does not mention AI agents.[^wilsenach]

## Words used here

| Word | What it means here |
|---|---|
| Mainline | The shared line of code that every change ends up on.[^wilsenach] **Our reading:** teams often name it `main`, `master` or trunk. |
| Releasable | In a state that could go out to users. The team uses techniques such as feature toggles to keep the mainline that way.[^wilsenach] |
| Pull request | Here a way to show a change or to start a discussion. Approval is not required to merge it.[^wilsenach] **Our reading:** in many teams a pull request cannot merge without one. |

## What it solves

- **A wait on every change.** Waiting for approval takes time, and more Showing releases some of that pressure.[^wilsenach]
- **Changes nobody discusses.** In teams that always commit straight to the mainline, and above all in teams that talk too little, problems can surface weeks later. Showing the interesting changes starts that conversation sooner.[^wilsenach]

## What it does not solve

- **Design agreed too late.** By the time a pull request is opened, time has gone into a solution that may not be the best one, so the article tells teams to talk before they start.[^wilsenach]
- **Missing trust.** The article calls an approval step a band-aid that will not fix a trust problem, and proposes training, discussion and ensemble programming to build trust.[^wilsenach]
- **Our reading:** it does not make the mainline safe. A shipped or shown change relies on the automated checks, and a team with weak checks finds the fault in production. The article asks teams to keep the mainline releasable with techniques such as feature toggles.[^wilsenach]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Changes go live continuously | fits | The strategy combines pull request features with the ability to keep shipping changes.[^wilsenach] |
| Familiar work, high trust, shared quality standards | fits | The team will Ship more.[^wilsenach] |
| New team or new kind of work | fits, with more Show and Ask | There is more need for conversation.[^wilsenach] |
| Review required for every change by regulation | strains | Some teams will not have much flexibility.[^wilsenach] |
| No safe way to put changes on the mainline | strains | The team needs techniques that keep the mainline releasable.[^wilsenach] |

## Strengths and weaknesses

- **Strength:** the team keeps pull requests and their tools, and each author can still hold back a change for discussion.[^wilsenach]
- celebrate company publishes it as an engineering guideline. The guideline ties Ship to trivial changes with no technical or architectural decision. It says this works best for codebases with high quality standards, such as high test coverage and static analysis.[^celebrate]
- **Our reading:** the author judges the risk of their own change. A change the author wrongly thinks routine reaches the mainline unread.
- **Our reading:** the evidence is thin. We found one company's guideline and no study that measures what happens to teams that adopt the strategy.

## How to adopt it

**Our reading:** a team that works through pull requests could move to the three routes in these five steps.

1. Make the checks on the mainline run on every change, and fix what makes them unreliable.
2. Stop requiring approval to merge, and let authors merge their own pull requests.
3. Agree on a few examples of each route from your own code.
4. Send a notification for each Shown pull request, and set a time of day to read them.
5. After a month, look at the faults that reached users and at the Shown changes without comments, and adjust the examples.

## How it goes wrong

- **Everything is an Ask.** If too many changes queue for feedback, the feedback gets worse or progress slows.[^wilsenach]
- **The pull request replaces the conversation.** People decide on an approach without discussing it, and reviewers then find it harder to suggest another one.[^wilsenach]
- **Branches live long.** The bigger the change and the longer the branch, the worse the late-design problem becomes.[^wilsenach]
- **Our reading:** nobody reads what was Shown. The sign is a list of merged pull requests with no comments.

## Problems it addresses

* `change-approval-slow`: Approval is no longer a condition for merging, and the author picks which changes wait for feedback. (the proposer's own material)[^wilsenach]
* `review-queues`: Changes that are Shown go live without waiting, which relieves a queue of changes waiting for approval. (the proposer's own material)[^wilsenach]

## Problems it is named as not solving

* `compliance-evidence`: Some teams will not have much flexibility, because certain highly regulated industries require an approval or review process for every change. (the proposer's own material)[^wilsenach]
* `main-branch-breaks`: **Our reading:** A change that is shipped or shown reaches the mainline before any person reviews it, so the automated checks have to catch the fault.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: The article says the strategy combines the features of pull requests with the ability to keep shipping changes. (the proposer's own material)[^wilsenach]
* Strains `audit=traceability-required`: Certain highly regulated industries require an approval or review process for every change. (the proposer's own material)[^wilsenach]
* Strains `who-writes-code=mostly-agents`: **Our reading:** The choice of route rests on trust and shared quality standards, which a team has to settle anew for work an agent wrote.

## Relations

* this reaction-to [Pull request review](pull-request-review.md): Wilsenach keeps pull requests and drops approval as a condition for merging them.
* this used-with [Continuous Integration](continuous-integration.md): The article relies on Continuous Integration and Continuous Delivery techniques to keep the mainline releasable.
* this used-with [Feature toggles](feature-toggles.md): The article gives feature toggles as one way to keep the mainline releasable.
* this used-with [Pair Programming](pair-programming.md): A footnote in the article names pair programming as a technique for continuous communication in a team.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wilsenach]: Rouan Wilsenach (2021). [Ship / Show / Ask](https://martinfowler.com/articles/ship-show-ask.html). Primary source, accessed 2026-12-27.

[^celebrate]: celebrate company (n.d.). [Engineering Culture at celebrate company: Ship / Show / Ask](https://kartenmacherei.github.io/engineering-culture/technical-foundation/ship-show-ask.html). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
