---
type: Process
title: Product Discovery
description: Work that finds out whether a product idea is worth building, mostly with prototypes, before engineers build the product.
x-pb-id: product-discovery
x-pb-kind: practice
x-pb-layer: deciding-what
x-pb-origin:
  by: [Marty Cagan]
  year: 2007
  source: discovery-2007
x-pb-relations:
  - to: dual-track-agile
    type: part-of
    note: Dual-track agile runs discovery and delivery side by side, as two tracks.
  - to: design-sprint
    type: used-with
    note: Cagan describes a one-week discovery sprint, which some call a design sprint, as one way to do discovery work.
x-pb-solves:
  - problem: building-unwanted-things
    how: A team validates that users want the product and finds a usable, useful and feasible solution before engineers build it.
    evidence: origin
    source: discovery-2007
  - problem: big-risks-ignored
    how: Value, usability, feasibility and business viability risks are tackled before deciding to build.
    evidence: origin
    source: beyond-2017
x-pb-does-not-solve:
  - problem: dates-slip
    how: Cagan says discovery is not predictable, and that management may fear months with nothing to show.
    evidence: origin
    source: discovery-2007
  - problem: defects-found-late
    how: It tests whether a solution is worth building, not whether the production code that follows is correct.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: The work starts from finding out whether real users want the product and what solution would serve them.
    evidence: origin
    source: discovery-2007
  - when: { work-type: new-product }
    effect: fits
    why: Cagan says most startups do not have the funding to go two years before they gain traction.
    evidence: origin
    source: discovery-2007
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A finding that the sold solution is wrong has nowhere to go without renegotiation.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Prototypes need people to test them on far more often than milestones offer.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: strains
    why: A defect fix or routine change seldom leaves open whether anyone wants it.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: Cagan wrote in 2025 that generative AI tools can make live-data prototypes faster and cheaper than user prototypes.
  source: prototypes-2025
x-pb-sources:
  - key: discovery-2007
    title: Product Discovery
    author: Marty Cagan
    year: 2007
    url: https://www.svpg.com/product-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: continuous-2012
    title: Continuous Discovery
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/continuous-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: timebox-2012
    title: Time-Boxing Product Discovery
    author: Marty Cagan
    year: 2012
    url: https://www.svpg.com/time-boxing-product-discovery/
    kind: primary
    accessed: 2026-12-27
  - key: sprints-2016
    title: Discovery Sprints
    author: Marty Cagan
    year: 2016
    url: https://www.svpg.com/discovery-sprints/
    kind: primary
    accessed: 2026-12-27
  - key: beyond-2017
    title: Beyond Lean and Agile
    author: Marty Cagan
    year: 2017
    url: https://www.svpg.com/beyond-lean-and-agile/
    kind: primary
    accessed: 2026-12-27
  - key: risks-2017
    title: The Four Big Risks
    author: Marty Cagan
    year: 2017
    url: https://www.svpg.com/four-big-risks/
    kind: primary
    accessed: 2026-12-27
  - key: documents-2021
    title: Discovery vs. Documentation
    author: Marty Cagan
    year: 2021
    url: https://www.svpg.com/discovery-vs-documentation/
    kind: primary
    accessed: 2026-12-27
  - key: prototypes-2025
    title: The Purpose of Prototypes
    author: Marty Cagan
    year: 2025
    url: https://www.svpg.com/the-purpose-of-prototypes/
    kind: primary
    accessed: 2026-12-27
  - key: nguyen-2017
    title: "What influences the speed of prototyping? An empirical investigation of twenty software startups (author's version)"
    author: [Anh Nguyen Duc, Xiaofeng Wang, Pekka Abrahamsson]
    year: 2017
    url: https://arxiv.org/abs/1712.00674
    kind: field
    accessed: 2026-12-27
  - key: rinkineva-2022
    title: "How can startup companies maximize their chances of success by doing continuous product discovery? (master's thesis, Aalto University, abstract)"
    author: Tuomas Rinkineva
    year: 2022
    url: https://aaltodoc.aalto.fi/items/c8da9a44-5688-4900-ad32-cb972975be0e
    kind: field
    accessed: 2026-12-27
  - key: jansen-2026
    title: "Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market"
    author: [Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden]
    year: 2026
    url: https://arxiv.org/abs/2612.15607
    kind: field
    accessed: 2026-12-27
x-pb-kit: product-discovery
x-pb-reviewed: 2026-12-27
---
Product discovery, as Marty Cagan uses the name, is the work of finding out what is worth building. A team discovers whether real users want the product, and discovers a solution that is usable, useful and feasible, before building it.[^discovery-2007] Cagan later put it as "building to learn", against delivery's "building to earn".[^prototypes-2025]

## At a glance

![Two rows on one time axis: in the upper row three long builds each end in a release where the idea is judged, and in the lower row many short prototype loops, some dropped or changed, come before one build of the same length](product-discovery.svg)

Time runs from left to right, and each arc runs from a plan to the moment someone judges it. Above, the engineers build, test and deploy software to learn whether it works, so each release serves as a very expensive prototype.[^discovery-2007] Below, short prototype loops test the risks first, and engineering builds the solution that survived.[^prototypes-2025] The lower row follows a single idea; by 2012 Cagan argued for continuous discovery beside delivery.[^continuous-2012] **Our reading:** a real project may need more than one build after discovery.

## Words used here

| Word | What it means here |
|---|---|
| Delivery | Building the production-quality product: Cagan's "building to earn", against discovery's "building to learn".[^prototypes-2025] |
| Prototype | Something made to test a risk, only as realistic as that risk needs.[^prototypes-2025] **Our reading:** it is not an early version of the production code. |
| Value | One of the four risks: the question whether customers will buy the product, or users will pick it up.[^risks-2017] |
| Business viability | Whether the solution suits the rest of the business.[^risks-2017] |
| Time box | A fixed period of work on a chosen focus, followed by reflection, which Cagan says is not the same as a time limit. He suggests it to teams that take far too long in discovery.[^timebox-2012] |

## Where it comes from

In a 2007 article Cagan described a familiar sequence: a product manager has four weeks to define an idea, users turn out unimpressed, and engineering builds it anyway because the time is up. He wrote that inventing a product is a creative process that companies still schedule like building a house. He preferred "product discovery" to "requirements and design" to stress two things to discover: whether real users want the product, and what solution serves them.[^discovery-2007] This page dates the term from that article; we did not check whether others used the words earlier.

The 2007 article calls discovery a phase.[^discovery-2007] By 2012 Cagan argued against a discovery phase that delivers several weeks of backlog at once, and for continuously identifying, validating and describing new items.[^continuous-2012]

In 2017 he wrote that the first edition of his book Inspired had counted value to the business under "valuable", and he now named four risks. Value asks whether customers will buy the product, or users will pick it up. Usability asks whether they can work out how to use it. Feasibility asks whether the engineers' time, skills and technology are enough to build it. Business viability asks whether it suits the rest of the business.[^risks-2017] He gives the first and last to the product manager, usability to the designer and feasibility to the lead engineer.[^risks-2017]

## What it solves

- **Building what users do not want.** The first aim is to validate that real users want the product, and the second to find a solution that works for them and can be built.[^discovery-2007]
- **Risks met at the end.** Cagan describes strong teams as tackling the four risks before they decide to build anything.[^beyond-2017]
- **Expensive learning.** Cagan counts shipping production software among the slowest and costliest ways to find out whether an idea works.[^timebox-2012]
- **Specifications nobody tested.** A requirements document written instead of discovery leaves open whether customers will buy the thing, or whether engineers can deliver it.[^documents-2021]

## What it does not solve

- **A date.** The discovery process is not predictable, and Cagan says management struggles with that.[^discovery-2007]
- **A finished product.** Cagan says generative AI prototyping tools are generally meant for something other than building the product itself. A production solution still has to be reliable, maintainable and secure.[^prototypes-2025]
- **Our reading:** it does not choose which problem deserves a team. The 2007 article has discovery validate the market opportunity,[^discovery-2007] and in 2017 Cagan wrote that discovery finds solutions to the business problems a team is assigned in its objectives.[^beyond-2017]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody knows whether users want it | fits | That question comes first.[^discovery-2007] |
| A startup with limited money | fits | Cagan says most startups lack the funding to go two years before traction.[^discovery-2007] |
| Scope is fixed by a contract | strains | **Our reading:** a finding against the sold solution needs renegotiation. |
| Users are reachable only at milestones | strains | **Our reading:** prototypes need testers far more often. |
| Routine fixes and maintenance | strains | **Our reading:** there is seldom an open question about demand. |

## Strengths and weaknesses

- **Strength:** in Cagan's account, the risk being tested sets how realistic a prototype has to be. A feasibility prototype may need no user interface at all.[^prototypes-2025]
- **Strength:** Cagan says engineers need not wait for discovery to end. They should take part, and can get some infrastructure ready meanwhile.[^discovery-2007]
- **Weakness:** Cagan says talking to users, prototyping and testing do not help if the team does not change course on what it learns.[^discovery-2007]
- **Weakness:** useful feedback can be hard to find. In a study of 20 European startups' prototyping, one chief executive found little of interest at events and shallow feedback from people around town, then turned to innovative users from startups and research, and noted many ideas.[^nguyen-2017]
- **Our reading:** the case that discovery leads to better products is mostly the proposer's argument. We read no controlled comparison with building without it.

A 2022 master's thesis on startups, of which we read the abstract, interviewed product leadership at four organizations and observed the author's employer. It suggests that discovery should run continuously beside delivery, and put weight on understanding the problem before moving to solutions.[^rinkineva-2022]

## How it goes wrong

- **Scheduled like construction.** Discovery gets a fixed number of weeks, and the engineers start when they are up, whatever was learned.[^discovery-2007]
- **A document instead of discovery.** The product manager writes requirements without prototyping or testing. Writing details down after discovery, to help remote engineers, is fine in Cagan's view.[^documents-2021]
- **The prototype as a handout.** The team makes it to communicate a design and does not test it.[^prototypes-2025]
- **Too slow.** Cagan occasionally meets teams that take far too long, and suggests they try a time box. He puts it between one day and one week, and allows longer only for hardware.[^timebox-2012]
- **Just get something done.** Cagan was wary of time-boxing because it can swing a team toward output over outcome.[^timebox-2012]
- **Feedback that stops short of developers.** In one startup of the prototyping study, sales staff and the chief executive gathered insight that was not communicated efficiently to developers elsewhere, which led to rework.[^nguyen-2017]

## How to adopt it

**Our reading:** apart from the four risks named in step 2, these steps are our own way of running one round of discovery.

1. Write the idea, the user and the problem in a few lines.
2. Name which of value, usability, feasibility and business viability is most in doubt.[^risks-2017]
3. Make the cheapest prototype that can answer that one doubt.
4. Put it in front of the people who can answer: users, engineers or the affected part of the business.
5. Record what you saw, then build, drop or try again.
6. Keep the product manager, designer and lead engineer in each round.

## How it relates

[Dual-track agile](dual-track-agile.md) puts discovery beside delivery, continuously.[^continuous-2012] [Continuous Discovery](continuous-discovery.md) is one named way of doing it. Cagan describes a discovery sprint, which some call a [design sprint](design-sprint.md): a one-week time box for at least one substantial problem or risk. He recommends it when a team is struggling to learn discovery, has something big and critical or difficult to tackle, or moves too slowly.[^sprints-2016]

## What changes with AI

Cagan wrote in 2025 that tools such as Lovable, Bolt and Figma Make have brought the cost of live-data prototypes so low that they can be faster and cheaper than user prototypes. He adds that many people misread what the tools are for: discovering a solution, and generally not building the product.[^prototypes-2025]

- A 2026 report on one insurance project describes domain experts and product staff building disposable prompt-driven prototypes, from which an agent pipeline writes backlog items that people review. Its authors say this depends on experts who know the domain well, stay involved and can express intent as working software.[^jansen-2026]
- **Our reading:** a convincing prototype made in an hour can pass for a tested idea. Ask who used it, and what they did, before counting it as evidence.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^discovery-2007]: Marty Cagan (2007). [Product Discovery](https://www.svpg.com/product-discovery/). Primary source, accessed 2026-12-27.

[^continuous-2012]: Marty Cagan (2012). [Continuous Discovery](https://www.svpg.com/continuous-discovery/). Primary source, accessed 2026-12-27.

[^timebox-2012]: Marty Cagan (2012). [Time-Boxing Product Discovery](https://www.svpg.com/time-boxing-product-discovery/). Primary source, accessed 2026-12-27.

[^sprints-2016]: Marty Cagan (2016). [Discovery Sprints](https://www.svpg.com/discovery-sprints/). Primary source, accessed 2026-12-27.

[^beyond-2017]: Marty Cagan (2017). [Beyond Lean and Agile](https://www.svpg.com/beyond-lean-and-agile/). Primary source, accessed 2026-12-27.

[^risks-2017]: Marty Cagan (2017). [The Four Big Risks](https://www.svpg.com/four-big-risks/). Primary source, accessed 2026-12-27.

[^documents-2021]: Marty Cagan (2021). [Discovery vs. Documentation](https://www.svpg.com/discovery-vs-documentation/). Primary source, accessed 2026-12-27.

[^prototypes-2025]: Marty Cagan (2025). [The Purpose of Prototypes](https://www.svpg.com/the-purpose-of-prototypes/). Primary source, accessed 2026-12-27.

[^nguyen-2017]: Anh Nguyen Duc, Xiaofeng Wang, Pekka Abrahamsson (2017). [What influences the speed of prototyping? An empirical investigation of twenty software startups (author's version)](https://arxiv.org/abs/1712.00674). Field study or report, accessed 2026-12-27.

[^rinkineva-2022]: Tuomas Rinkineva (2022). [How can startup companies maximize their chances of success by doing continuous product discovery? (master's thesis, Aalto University, abstract)](https://aaltodoc.aalto.fi/items/c8da9a44-5688-4900-ad32-cb972975be0e). Field study or report, accessed 2026-12-27.

[^jansen-2026]: Remo H. Jansen, Sarah Kellerman, Barry Owens, Anthony Siggers, Kiara McFadden (2026). [Rebuilding an Enterprise Software Development Lifecycle Around Coding Agents: An Industrial Experience Report from the London Specialty Insurance Market](https://arxiv.org/abs/2612.15607). Field study or report, accessed 2026-12-27.
