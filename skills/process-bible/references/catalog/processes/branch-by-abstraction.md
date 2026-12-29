# Branch by abstraction

`branch-by-abstraction` · practice · How code flows

A way to replace a part of a codebase on the main line, by putting a layer in front of it and swapping what stands behind the layer.

* This page as Markdown: https://process-bible.koeda.me/processes/branch-by-abstraction.md
* Origin: Stacy Curl, 2007
* Starter kit: [Start Branch by Abstraction](../kits/branch-by-abstraction.md)
* With AI (no-change-reported): Martin Fowler's 2014 article on the technique does not mention AI agents.[^fowler-bba]

## Words used here

| Word | What it means here |
|---|---|
| Trunk | The one shared line of code that everyone keeps committing to while the replacement is under way.[^tbd-bba] **Our reading:** Git users may know it as `main`. |
| Abstraction | A layer put around the code to be replaced, so that an old and a new implementation can sit behind it. It normally comes out again at the end.[^tbd-bba] |
| Client code | The code that calls the part being replaced. The team moves it behind the abstraction, often a section at a time.[^fowler-bba] |
| Supplier | What the client code calls behind the abstraction: the old implementation or the new one.[^fowler-bba] |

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

## How to adopt it

The site's ideal steps are listed above.[^tbd-bba] Steps 1, 2 and 5 here are our reading of how to apply them on a first try.

1. Pick one dependency or component that will take more than a few days to replace.
2. Write the abstraction with only the calls that exist today, and move every caller to it.
3. Add the new implementation behind a switch that defaults to off, and run tests against both.[^tbd-bba]
4. Compare the two in a test environment, then turn the new one on in one small commit.[^fowler-bba][^tbd-bba]
5. Delete the old code, the switch and any layer that earns nothing.

## How it goes wrong

- **Our reading:** the switch is flipped and the old code stays. The sign is a second implementation that nobody has run for months.
- **Our reading:** the abstraction copies the old library's shape, so the new one has to imitate it. The sign is new code that converts its own types back into the old ones.
- **Our reading:** the switched-off code is compiled but not tested, and the flip is its first real run.

## Problems it addresses

* `legacy-rewrite-risk`: ThoughtWorks' Go team replaced iBatis with Hibernate behind an abstraction while teammates kept working and the product stayed able to go live. (the proposer's own material)[^tbd-bba]
* `late-integration`: A change that would sit on a branch goes to the shared trunk in commits that must not break the build. (the proposer's own material)[^tbd-bba]
* `unfinished-blocks-release`: The new implementation can be committed switched off, and no commit may jeopardize the ability to go live. (the proposer's own material)[^tbd-bba]

## Problems it is named as not solving

* `multiple-versions`: It does not suit a product that must support old APIs and previous releases for more than a short period. (the proposer's own material)[^tbd-bba]

## The rows the chooser weighs

* Fits `release-cadence=continuous`: A rule of the technique is that no pushed commit should jeopardize the ability to go live. (the proposer's own material)[^tbd-bba]
* Fits `work-type=ongoing-product`: The technique aims not to slow the many developers who depend on the code being replaced. (the proposer's own material)[^tbd-bba]

## Relations

* this used-with [Feature toggles](feature-toggles.md): A toggle can decide which implementation behind the abstraction runs.
* this used-with [Continuous Delivery](continuous-delivery.md): Keeping the system building and running at all times lets releases continue during the replacement.
* this alternative-to [Strangler fig](strangler-fig.md): The Trunk Based Development site uses strangulation where old and new languages cannot share a process.
* [Trunk-Based Development](trunk-based-development.md) used-with this: It lets a long replacement proceed on the trunk without a long-lived branch.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-bba]: Martin Fowler (2014). [Branch By Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html). Primary source, accessed 2026-12-27.

[^tbd-bba]: Paul Hammant (n.d.). [Trunk Based Development: Branch by Abstraction](https://trunkbaseddevelopment.com/branch-by-abstraction/). Primary source, accessed 2026-12-27.

[^tbd-strangulation]: Paul Hammant (n.d.). [Trunk Based Development: Application strangulation](https://trunkbaseddevelopment.com/strangulation/). Primary source, accessed 2026-12-27.

[^shahin-2018]: Mojtaba Shahin, Mansooreh Zahedi, Muhammad Ali Babar, Liming Zhu (2018). [An Empirical Study of Architecting for Continuous Delivery and Deployment](https://arxiv.org/abs/1808.08796). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
