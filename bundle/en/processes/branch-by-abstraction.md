---
type: Process
title: Branch by abstraction
description: A way to replace a part of a codebase on the main line, by putting a layer in front of it and swapping what stands behind the layer.
x-pb-id: branch-by-abstraction
x-pb-kind: practice
x-pb-layer: code-flow
x-pb-origin:
  by: [Stacy Curl]
  year: 2007
  source: tbd-bba
x-pb-relations:
  - to: feature-toggles
    type: used-with
    note: A toggle can decide which implementation behind the abstraction runs.
  - to: continuous-delivery
    type: used-with
    note: Keeping the system building and running at all times lets releases continue during the replacement.
  - to: strangler-fig
    type: alternative-to
    note: The Trunk Based Development site uses strangulation where old and new languages cannot share a process.
x-pb-solves:
  - problem: legacy-rewrite-risk
    how: ThoughtWorks' Go team replaced iBatis with Hibernate behind an abstraction while teammates kept working and the product stayed able to go live.
    evidence: origin
    source: tbd-bba
  - problem: late-integration
    how: A change that would sit on a branch goes to the shared trunk in commits that must not break the build.
    evidence: origin
    source: tbd-bba
  - problem: unfinished-blocks-release
    how: The new implementation can be committed switched off, and no commit may jeopardize the ability to go live.
    evidence: origin
    source: tbd-bba
x-pb-does-not-solve:
  - problem: multiple-versions
    how: It does not suit a product that must support old APIs and previous releases for more than a short period.
    evidence: origin
    source: tbd-bba
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: A rule of the technique is that no pushed commit should jeopardize the ability to go live.
    evidence: origin
    source: tbd-bba
  - when: { work-type: ongoing-product }
    effect: fits
    why: The technique aims not to slow the many developers who depend on the code being replaced.
    evidence: origin
    source: tbd-bba
x-pb-ai-era:
  status: no-change-reported
  summary: Martin Fowler's 2014 article on the technique does not mention AI agents.
  source: fowler-bba
x-pb-sources:
  - key: fowler-bba
    title: Branch By Abstraction
    author: Martin Fowler
    year: 2014
    url: https://martinfowler.com/bliki/BranchByAbstraction.html
    kind: primary
    accessed: 2026-12-27
  - key: tbd-bba
    title: "Trunk Based Development: Branch by Abstraction"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/branch-by-abstraction/
    kind: primary
    accessed: 2026-12-27
  - key: tbd-strangulation
    title: "Trunk Based Development: Application strangulation"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/strangulation/
    kind: primary
    accessed: 2026-12-27
  - key: shahin-2018
    title: An Empirical Study of Architecting for Continuous Delivery and Deployment
    author: [Mojtaba Shahin, Mansooreh Zahedi, Muhammad Ali Babar, Liming Zhu]
    year: 2018
    url: https://arxiv.org/abs/1808.08796
    kind: field
    accessed: 2026-12-27
x-pb-kit: branch-by-abstraction
x-pb-reviewed: 2026-12-27
---
Branch by Abstraction is a technique for making a change that takes a long time to finish while everyone keeps committing to the trunk. The team puts an abstraction around the code to be replaced, writes a second implementation behind it, switches over and removes the old one.[^tbd-bba]

## At a glance

![One trunk over time: an abstraction is added, the new code is written switched off behind it, a switch moves callers over, then the old code and the abstraction are removed](branch-by-abstraction.svg)

Time runs from left to right. The abstraction goes in first and comes out last. While it is in place, the old code keeps running and the new code can be committed next to it, switched off. One small commit switches them. The trunk must be able to go live at every point, in the middle of the replacement as well. The lower line is the branch this replaces, which keeps the change away from everyone else until one merge at the end.[^tbd-bba]

## Words used here

| Word | What it means here |
|---|---|
| Trunk | The one shared line of code that everyone keeps committing to while the replacement is under way.[^tbd-bba] **Our reading:** Git users may know it as `main`. |
| Abstraction | A layer put around the code to be replaced, so that an old and a new implementation can sit behind it. It normally comes out again at the end.[^tbd-bba] |
| Client code | The code that calls the part being replaced. The team moves it behind the abstraction, often a section at a time.[^fowler-bba] |
| Supplier | What the client code calls behind the abstraction: the old implementation or the new one.[^fowler-bba] |

## Where it comes from

Teams used the technique for years before it had a popular name.[^fowler-bba] Fowler writes that Paul Hammant introduced the term while arguing for trunk-based development, and that Hammant credits Stacy Curl with coming up with it.[^fowler-bba] The Trunk Based Development site says Curl named it in 2007, and that it is unknown when a team first used the technique.[^tbd-bba] Before it, a team facing a long disruptive change made a branch for it, or arranged for everyone else to stop for a while.[^tbd-bba]

The site gives these as the ideal steps:[^tbd-bba]

1. Put an abstraction around the code to be replaced, in as many commits as needed.
2. Write a second implementation of the abstraction, perhaps turned off so that other developers do not yet depend on it.
3. Turn the switch on for the rest of the team.
4. Remove the old implementation.
5. Remove the abstraction.

In what Fowler calls a common case, the team moves client code behind the abstraction gradually and uses the chance to improve unit test coverage. It then switches one section of client code at a time to the new supplier.[^fowler-bba] Some replacements cannot be split like that and switch all at once.[^fowler-bba]

Two rules bound it: the many developers who depend on the code are not slowed, and no commit pushed to the shared repository may jeopardize the ability to go live.[^tbd-bba]

## What it solves

- **A large replacement without a long branch.** ThoughtWorks' CI daemon Go moved from the iBatis persistence library to Hibernate this way.[^tbd-bba] The team also replaced its web interface framework with Ruby on Rails, as Jez Humble describes.[^fowler-bba]
- **A pause that costs little.** The build keeps compiling the unfinished second implementation, so the team can pause the migration and resume it later. Unit tests for both implementations guard it further.[^tbd-bba]
- **Large changes under continuous delivery.** A 2018 study reports from its interviews, naming three interviewees, that long-lived feature branches are a stumbling block to continuous delivery. The authors, citing other work, associate such branches with delayed feedback and harder merges. They describe this technique as one that can be combined with feature toggles for large changes to a system in production.[^shahin-2018]

## What it does not solve

- **Old versions that customers still run.** It does not suit a team that must support old APIs and previous releases for more than a short time, that is, when customers or detached client apps choose when to upgrade.[^tbd-bba]
- **Our reading:** the layer alone does not tell anyone whether the new implementation behaves like the old one. Feature flags can run the new one in test environments for comparison.[^fowler-bba] Plan that work.
- **Our reading:** it gives no help with data that both implementations write. Plan that before the second implementation starts.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Several days of work on code that many developers use | fits | This is the case the technique is written for.[^tbd-bba] |
| Old and new code in the same or compatible languages | fits | The site uses it there, and strangulation across incompatible languages.[^tbd-strangulation] |
| Old releases supported for more than a short period | strains | The site says it does not suit this.[^tbd-bba] |
| Code with no clear boundary to abstract | strains | **Our reading:** step 1 then becomes a refactoring project of its own. |

## Strengths and weaknesses

- **Strength:** the team can leave the abstraction in place afterwards if unit tests gain from the extra seam.[^tbd-bba]
- **Weakness:** cancelling is still cheap, but it costs a little more than deleting a long-running branch.[^tbd-bba]
- **Our reading:** the codebase carries two implementations and an extra layer for as long as the work lasts. Anyone who reads that code has to follow both.
- One interviewee in the 2018 study said that branch by abstraction can make feature toggles much more elegant, when interfaces separate the implementation details and toggles select the implementation.[^shahin-2018] That is one practitioner's view.

## How it goes wrong

- **Our reading:** the switch is flipped and the old code stays. The sign is a second implementation that nobody has run for months.
- **Our reading:** the abstraction copies the old library's shape, so the new one has to imitate it. The sign is new code that converts its own types back into the old ones.
- **Our reading:** the switched-off code is compiled but not tested, and the flip is its first real run.

## How to adopt it

The site's ideal steps are listed above.[^tbd-bba] Steps 1, 2 and 5 here are our reading of how to apply them on a first try.

1. Pick one dependency or component that will take more than a few days to replace.
2. Write the abstraction with only the calls that exist today, and move every caller to it.
3. Add the new implementation behind a switch that defaults to off, and run tests against both.[^tbd-bba]
4. Compare the two in a test environment, then turn the new one on in one small commit.[^fowler-bba][^tbd-bba]
5. Delete the old code, the switch and any layer that earns nothing.

## How it relates

It gives teams that practice [trunk-based development](trunk-based-development.md) a way to keep a long change on the trunk.[^tbd-bba] [Feature toggles](feature-toggles.md) can supply the switch, and [Continuous Delivery](continuous-delivery.md) can go on while the work does. [Strangler fig](strangler-fig.md) replaces a system by routing calls between an old and a new application.[^tbd-strangulation]

## What changes with AI

Fowler's 2014 article does not mention AI agents.[^fowler-bba]

**Our reading:** an agent can do the mechanical part of step 1, moving many callers onto the abstraction, in commits small enough to review. The team still chooses where the boundary goes and decides when the new implementation is good enough to switch on.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-bba]: Martin Fowler (2014). [Branch By Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html). Primary source, accessed 2026-12-27.

[^tbd-bba]: Paul Hammant (n.d.). [Trunk Based Development: Branch by Abstraction](https://trunkbaseddevelopment.com/branch-by-abstraction/). Primary source, accessed 2026-12-27.

[^tbd-strangulation]: Paul Hammant (n.d.). [Trunk Based Development: Application strangulation](https://trunkbaseddevelopment.com/strangulation/). Primary source, accessed 2026-12-27.

[^shahin-2018]: Mojtaba Shahin, Mansooreh Zahedi, Muhammad Ali Babar, Liming Zhu (2018). [An Empirical Study of Architecting for Continuous Delivery and Deployment](https://arxiv.org/abs/1808.08796). Field study or report, accessed 2026-12-27.
