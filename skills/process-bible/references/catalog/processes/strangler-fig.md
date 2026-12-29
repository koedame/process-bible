# Strangler fig

`strangler-fig` · practice · How code flows · also called Strangler fig application, Application strangulation, Strangler pattern

A way to replace a system piece by piece, routing each request to the old or the new one until the old one can be deleted.

* This page as Markdown: https://process-bible.koeda.me/processes/strangler-fig.md
* Origin: Martin Fowler, 2004
* Starter kit: [Start a strangler fig replacement](../kits/strangler-fig.md)
* With AI (no-change-reported): Martin Fowler's 2024 article on the practice does not mention AI agents.[^fowler-2024]

## Words used here

| Word | What it means here |
|---|---|
| Legacy system | The old system being replaced, which keeps running while behavior moves out of it.[^fowler-2024] |
| Router | The part in front that sends each request to the old system or the new one.[^tbd-strangulation] |
| Seam | **Our reading:** a place where the old system can be split, so that one part can be replaced without rewriting the rest. |
| Cut-over rewrite | Rebuilding the whole system and switching to it on one date.[^fowler-2004] |
| Transitional architecture | Code built so that old and new can run together, and thrown away afterwards.[^fowler-2024] |

## What it solves

- **The risk of one big switch.** Fowler's main reason to choose it over a cut-over rewrite is reduced risk. It can give value steadily, and frequent releases let the team watch progress.[^fowler-2004]
- **Waiting years for a return.** Once a component works, the business can reap its value early, and the team learns more about how to replace the old system.[^fowler-2024]
- **Replacing a system that the new one still needs.** In DORA's description, a monolithic architecture gives way step by step to a more componentized one. New work follows service-oriented principles and may delegate to the system it is replacing.[^dora-loose]
- **Changing language.** The site presents strangulation for incompatible languages that do not run in the same process.[^tbd-strangulation]

## What it does not solve

- **The hard part of modernizing.** Fowler writes that the approach does not make it easy, and that without a change in organizational culture and leadership the new systems end up in a similar mess.[^fowler-2024]
- **A shared database underneath.** A 2025 single-case study reports a product that had evolved this way to around 100 microservices, about 80 of them open-source tools. Most microservices still used one commercial relational database, with a private schema each, and its license cost was tied to the database machines' virtual CPUs.[^sundelin-2025]
- **Our reading:** it does not tell you which existing behavior to move first. In one system in a 2019 study, the architects moved all read-based functionality first, to cut the load and ease the second step.[^fritzsch-2019] For where to cut, Fowler advises finding seams and says it is often useful to separate business needs.[^fowler-2024] A wrong cut leaves every change touching both sides.
- **Our reading:** the migration may never finish. Once the painful parts have moved, the rest of the old system can stay for years. In 2004 Fowler wrote that one unfinished project would have a large return even if it stopped there.[^fowler-2004] Decide whether stopping is acceptable for yours.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A product in use whose users cannot wait for new features | fits | Value arrives while the old system still runs.[^fowler-2024] DORA also names the pattern for iterative re-architecture.[^dora-loose] |
| Calls can be intercepted, such as web requests by URL | fits | The router is the mechanism the technique depends on.[^tbd-strangulation] |
| Old and new code in the same or a compatible language | strains | The site uses [branch by abstraction](branch-by-abstraction.md) for that case.[^tbd-strangulation] |
| A system with no clear seams | strains | Splitting it takes considerable work to find or insert seams.[^fowler-2024] |

## Strengths and weaknesses

- A study published in 2019 covers 14 systems, through 16 interviews with professionals based in Germany from 10 companies. In 7 systems, the pattern was used to replace the existing system gradually with microservices. Only 3 of the 14 had finished migrating.[^fritzsch-2019]
- The same study found rewriting more common, in 9 of the 14 systems.[^fritzsch-2019] A system can count in both groups, and the study does not compare their results.
- **Weakness:** old and new need transitional architecture to coexist, code that is thrown away afterwards. Fowler argues that the lower risk and earlier value outweigh its cost.[^fowler-2024]
- **Our reading:** two systems also need running, monitoring and people who understand them, and the router is one more part that can fail.

## How to adopt it

**Our reading:** steps 2 to 6 are how we would move one part at a time, using the router and the seams described above.

1. Agree the outcome you want from modernizing, since different groups often want different things.[^fowler-2024]
2. Find a seam where calls can be intercepted, and route everything to the old system through it.
3. Pick one small part, and agree the URLs, cookies and data it shares with the rest.
4. Build it in the new system, route its calls there, and keep the way back until you trust it.
5. Delete the old code for that part before you start the next.
6. Set a date to decide what happens to whatever is left.

## How it goes wrong

- **Our reading:** the router gathers business rules and becomes a third system. The sign is a feature that needs a change in the router.
- **Our reading:** new features keep going into the old system because it is quicker there. The sign is an old codebase that grows during the migration.
- **Our reading:** both systems write the same data with no rule for which one is right.

## Problems it addresses

* `legacy-rewrite-risk`: A new system grows around the edges of the old one and gives value in frequent releases, with less risk than a cut-over rewrite. (the proposer's own material)[^fowler-2004]

## Problems it is named as not solving

* `work-never-ends`: **Our reading:** It sets no date or budget for moving the last function and deleting the old system.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: A replacement takes a long time and users cannot wait for new features, which this approach can build on the new side first. (the proposer's own material)[^fowler-2024]
* Strains `release-cadence=single-delivery`: **Our reading:** With one delivery, users get nothing from moving the parts one at a time.

## Relations

* this used-with [Trunk-Based Development](trunk-based-development.md): The Trunk Based Development site describes strangulation as a way to make a large change while staying able to go live.
* [Branch by abstraction](branch-by-abstraction.md) alternative-to this: The Trunk Based Development site uses strangulation where old and new languages cannot share a process.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-2004]: Martin Fowler (2004). [Original Strangler Fig Application](https://martinfowler.com/bliki/OriginalStranglerFigApplication.html). Primary source, accessed 2026-12-27.

[^fowler-2024]: Martin Fowler (2024). [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html). Primary source, accessed 2026-12-27.

[^tbd-strangulation]: Paul Hammant (n.d.). [Trunk Based Development: Application strangulation](https://trunkbaseddevelopment.com/strangulation/). Commentary, accessed 2026-12-27.

[^dora-loose]: DORA (2025). [DORA capabilities: Loosely coupled teams](https://dora.dev/capabilities/loosely-coupled-teams/). Field study or report, accessed 2026-12-27.

[^fritzsch-2019]: Jonas Fritzsch, Justus Bogner, Stefan Wagner, Alfred Zimmermann (2019). [Microservices Migration in Industry: Intentions, Strategies, and Challenges](https://arxiv.org/abs/1906.04702). Field study or report, accessed 2026-12-27.

[^sundelin-2025]: Anders Sundelin, Javier Gonzalez-Huerta, Krzysztof Wnuk (2025). [Reducing Friction in Cloud Migration of Services](https://arxiv.org/abs/2503.07169). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
