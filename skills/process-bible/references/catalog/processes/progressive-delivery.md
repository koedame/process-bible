# Progressive delivery

`progressive-delivery` · practice · Delivery and operations

A change reaches users in widening groups, chosen by policy, with observation at each step deciding whether to widen further.

* This page as Markdown: https://process-bible.koeda.me/processes/progressive-delivery.md
* Origin: James Governor, 2018
* Starter kit: [Start progressive delivery](../kits/progressive-delivery.md)
* With AI (no-change-reported): The 2018 post that introduced the term does not mention AI agents.[^governor]

## Words used here

| Word | What it means here |
|---|---|
| Blast radius | How many users a change would affect, and in what ways.[^governor] |
| Promote | **Our reading:** to accept the new version at one step and widen its reach. Argo Rollouts can do this from metric results.[^argo] |
| Rollback | **Our reading:** returning users to the old version. |
| Canarying | **Our reading:** giving a change to a small part first and checking it before going further. |
| Feature flags | **Our reading:** switches that show a feature to chosen users without a new deployment. |

## What it solves

- **Containing the effect of a change.** A rollout can start with a chosen group and widen the blast radius step by step until everyone has the new version.[^governor]
- **Deciding on evidence.** Metric analysis can drive automated promotion or rollback.[^argo]
- **Releasing by rule.** Governor notes that business policy or compliance may require a feature to reach only one geography.[^governor]

## What it does not solve

- **Our reading:** it does not build the pipeline. A team that deploys by hand once a quarter has to fix that first.
- **Its canary form does not work for every application.** Some cannot have different versions running in parallel.[^argo]
- **Our reading:** a team still has to say which signals stop a rollout.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A team already has continuous integration and delivery | fits | Governor calls them the basis of everything good in modern software development.[^governor] |
| Targets differ, such as many clusters or stores | fits | Governor gives examples of choosing which targets get a change first.[^governor] |
| Old and new versions cannot run together | strains | A canary needs both versions to run at once.[^argo] |
| Work is done by queue workers or holds locks on shared resources | strains | The Argo Rollouts comparison says its canary strategy does not work with these.[^argo] |

## Strengths and weaknesses

- **Strength:** Governor notes that LaunchDarkly, a feature flagging service, lets organisations give functionality to some users, gather feedback and then deliver it more widely.[^governor]
- **Our reading:** the machinery has a cost. Routing, flags and monitoring all have to exist and be kept working.
- **Our reading:** the term names a basket of skills rather than a fixed procedure, so two teams can mean different things by it.

**Our reading:** the evidence on this page does not measure progressive delivery as a whole. The Google SRE Workbook covers one part of it, canarying.[^sre-canary]

## How to adopt it

1. Pick one group to receive changes first, such as internal users.[^governor]
2. Choose a few metrics that show harm to users.[^sre-canary]
3. Widen in stages, and name the result that sends users back.[^governor][^sre-canary]
4. **Our reading:** automate promotion and rollback once you trust your metrics. Argo Rollouts can do both from metric results.[^argo]

## How it goes wrong

- **Checks that nobody trusts.** Noisy canary checks can end up disabled or ignored, which the Google SRE Workbook says can defeat the point.[^sre-canary]
- **Our reading:** the rollout widens on a timer. Each step then passes because time passed, and nobody looked.
- **Our reading:** a change sits at a small share for weeks, and the team keeps two versions alive without deciding.

## Problems it addresses

* `bad-release-hits-everyone`: A change reaches a chosen group of users first, and the number it affects widens gradually. (the proposer's own material)[^governor]

## Problems it is named as not solving

* `releases-rare`: **Our reading:** It shapes how a release spreads and leaves how often a team can release unchanged.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: Governor calls continuous integration and delivery the basis of modern development and adds new practices to it. (the proposer's own material)[^governor]
* Strains `release-cadence=single-delivery`: **Our reading:** With one delivery there are no successive audiences to widen to.

## Relations

* this derived-from [Continuous Delivery](continuous-delivery.md): Governor calls continuous integration and delivery the basis of modern development and says some of the ideas were arguably already there.
* this used-with [Canary release](canary-release.md): Canarying is one of the skills Governor names when he introduces the term.
* this used-with [Feature toggles](feature-toggles.md): Feature flags are another of the skills he names.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^governor]: James Governor (2018). [Towards Progressive Delivery](https://redmonk.com/jgovernor/towards-progressive-delivery/). Primary source, accessed 2026-12-27.

[^argo]: Argo Rollouts documentation (n.d.). [Concepts](https://argo-rollouts.readthedocs.io/en/stable/concepts/). Primary source, accessed 2026-12-27.

[^sre-canary]: Alec Warner, Štěpán Davidovič (2018). [Canarying Releases (Site Reliability Workbook, chapter 16)](https://sre.google/workbook/canarying-releases/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
