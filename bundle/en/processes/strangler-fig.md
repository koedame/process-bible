---
type: Process
title: Strangler fig
description: A way to replace a system piece by piece, routing each request to the old or the new one until the old one can be deleted.
x-pb-id: strangler-fig
x-pb-kind: practice
x-pb-layer: code-flow
x-pb-aliases: [Strangler fig application, Application strangulation, Strangler pattern]
x-pb-origin:
  by: [Martin Fowler]
  year: 2004
  source: fowler-2004
x-pb-relations:
  - to: trunk-based-development
    type: used-with
    note: The Trunk Based Development site describes strangulation as a way to make a large change while staying able to go live.
x-pb-solves:
  - problem: legacy-rewrite-risk
    how: A new system grows around the edges of the old one and gives value in frequent releases, with less risk than a cut-over rewrite.
    evidence: origin
    source: fowler-2004
x-pb-does-not-solve:
  - problem: work-never-ends
    how: It sets no date or budget for moving the last function and deleting the old system.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: A replacement takes a long time and users cannot wait for new features, which this approach can build on the new side first.
    evidence: origin
    source: fowler-2024
  - when: { release-cadence: single-delivery }
    effect: strains
    why: With one delivery, users get nothing from moving the parts one at a time.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Martin Fowler's 2024 article on the practice does not mention AI agents.
  source: fowler-2024
x-pb-sources:
  - key: fowler-2004
    title: Original Strangler Fig Application
    author: Martin Fowler
    year: 2004
    url: https://martinfowler.com/bliki/OriginalStranglerFigApplication.html
    kind: primary
    accessed: 2026-12-27
  - key: fowler-2024
    title: Strangler Fig
    author: Martin Fowler
    year: 2024
    url: https://martinfowler.com/bliki/StranglerFigApplication.html
    kind: primary
    accessed: 2026-12-27
  - key: tbd-strangulation
    title: "Trunk Based Development: Application strangulation"
    author: Paul Hammant
    year: n.d.
    url: https://trunkbaseddevelopment.com/strangulation/
    kind: commentary
    accessed: 2026-12-27
  - key: dora-loose
    title: "DORA capabilities: Loosely coupled teams"
    author: DORA
    year: 2025
    url: https://dora.dev/capabilities/loosely-coupled-teams/
    kind: field
    accessed: 2026-12-27
  - key: fritzsch-2019
    title: "Microservices Migration in Industry: Intentions, Strategies, and Challenges"
    author: [Jonas Fritzsch, Justus Bogner, Stefan Wagner, Alfred Zimmermann]
    year: 2019
    url: https://arxiv.org/abs/1906.04702
    kind: field
    accessed: 2026-12-27
  - key: sundelin-2025
    title: Reducing Friction in Cloud Migration of Services
    author: [Anders Sundelin, Javier Gonzalez-Huerta, Krzysztof Wnuk]
    year: 2025
    url: https://arxiv.org/abs/2503.07169
    kind: field
    accessed: 2026-12-27
x-pb-kit: strangler-fig
x-pb-reviewed: 2026-12-27
---
Strangler fig is a gradual way to replace a legacy system. New code is built on top of the old system yet separate from it, often starting with new features, and behavior moves across bit by bit.[^fowler-2024] The name comes from vines that grow on a host tree, which may die and leave the fig in its shape.[^fowler-2024]

## At a glance

![A time axis where the new system's share of functions grows in steps, each step going live, until the old system is deleted; below, a rewrite that goes live only once](strangler-fig.svg)

Time runs from left to right, and height shows which system serves the functions. A router in front sends each request to one of the two.[^tbd-strangulation] At each step one more part moves to the new system and goes live, so the old share gets thinner until it can be deleted.[^tbd-strangulation] The dashed line underneath is a rewrite that reaches users only at its one switch.[^fowler-2004]

## Words used here

| Word | What it means here |
|---|---|
| Legacy system | The old system being replaced, which keeps running while behavior moves out of it.[^fowler-2024] |
| Router | The part in front that sends each request to the old system or the new one.[^tbd-strangulation] |
| Seam | **Our reading:** a place where the old system can be split, so that one part can be replaced without rewriting the rest. |
| Cut-over rewrite | Rebuilding the whole system and switching to it on one date.[^fowler-2004] |
| Transitional architecture | Code built so that old and new can run together, and thrown away afterwards.[^fowler-2024] |

## Where it comes from

Martin Fowler saw strangler figs in the rain forests of Queensland in 2001 and posted a short note about the metaphor a couple of years later.[^fowler-2024] The note is dated 29 June 2004. It answers the cut-over rewrite, where a big switch date looms, new features keep arriving and even old bugs often have to be rebuilt.[^fowler-2004] It was first titled "Strangler Application". Fowler renamed it in April 2019 because the short form "strangler" had lost the plant and sounded violent.[^fowler-2004]

The Trunk Based Development site sketches a hypothetical airline that wants to move its online purchasing from Perl to Elixir. The web server already in front of Perl would send the URLs of a finished part, such as the loyalty account page, to the new application. The two have to agree on URLs and cookies and be deployed in step. Later the new application can sit in front and pass what it does not yet handle back to the old one, until that last delegation is cut.[^tbd-strangulation]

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

## How it goes wrong

- **Our reading:** the router gathers business rules and becomes a third system. The sign is a feature that needs a change in the router.
- **Our reading:** new features keep going into the old system because it is quicker there. The sign is an old codebase that grows during the migration.
- **Our reading:** both systems write the same data with no rule for which one is right.

## How to adopt it

**Our reading:** steps 2 to 6 are how we would move one part at a time, using the router and the seams described above.

1. Agree the outcome you want from modernizing, since different groups often want different things.[^fowler-2024]
2. Find a seam where calls can be intercepted, and route everything to the old system through it.
3. Pick one small part, and agree the URLs, cookies and data it shares with the rest.
4. Build it in the new system, route its calls there, and keep the way back until you trust it.
5. Delete the old code for that part before you start the next.
6. Set a date to decide what happens to whatever is left.

## How it relates

The Trunk Based Development site separates two techniques by language. Strangulation is for incompatible languages that do not share a process, and [branch by abstraction](branch-by-abstraction.md) is for the same or compatible ones.[^tbd-strangulation] The site describes both beside [trunk-based development](trunk-based-development.md).[^tbd-strangulation]

## What changes with AI

Fowler's 2024 article does not mention AI agents.[^fowler-2024] It says that details of existing behavior are often hard to figure out, and that much of that behavior is not wanted.[^fowler-2024]

**Our reading:** an agent can port one part quickly, so the slow steps become deciding which behavior to keep and moving its data. Write tests for the behavior you want before the agent starts, or it will copy the rest too.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-2004]: Martin Fowler (2004). [Original Strangler Fig Application](https://martinfowler.com/bliki/OriginalStranglerFigApplication.html). Primary source, accessed 2026-12-27.

[^fowler-2024]: Martin Fowler (2024). [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html). Primary source, accessed 2026-12-27.

[^tbd-strangulation]: Paul Hammant (n.d.). [Trunk Based Development: Application strangulation](https://trunkbaseddevelopment.com/strangulation/). Commentary, accessed 2026-12-27.

[^dora-loose]: DORA (2025). [DORA capabilities: Loosely coupled teams](https://dora.dev/capabilities/loosely-coupled-teams/). Field study or report, accessed 2026-12-27.

[^fritzsch-2019]: Jonas Fritzsch, Justus Bogner, Stefan Wagner, Alfred Zimmermann (2019). [Microservices Migration in Industry: Intentions, Strategies, and Challenges](https://arxiv.org/abs/1906.04702). Field study or report, accessed 2026-12-27.

[^sundelin-2025]: Anders Sundelin, Javier Gonzalez-Huerta, Krzysztof Wnuk (2025). [Reducing Friction in Cloud Migration of Services](https://arxiv.org/abs/2503.07169). Field study or report, accessed 2026-12-27.
