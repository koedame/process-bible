# Product Discovery

`product-discovery` · practice · Deciding what to build

Work that finds out whether a product idea is worth building, mostly with prototypes, before engineers build the product.

* This page as Markdown: https://process-bible.koeda.me/processes/product-discovery.md
* Origin: Marty Cagan, 2007
* Starter kit: [Product Discovery starter kit](../kits/product-discovery.md)
* With AI (changed): Cagan wrote in 2025 that generative AI tools can make live-data prototypes faster and cheaper than user prototypes.[^prototypes-2025]

## Words used here

| Word | What it means here |
|---|---|
| Delivery | Building the production-quality product: Cagan's "building to earn", against discovery's "building to learn".[^prototypes-2025] |
| Prototype | Something made to test a risk, only as realistic as that risk needs.[^prototypes-2025] **Our reading:** it is not an early version of the production code. |
| Value | One of the four risks: the question whether customers will buy the product, or users will pick it up.[^risks-2017] |
| Business viability | Whether the solution suits the rest of the business.[^risks-2017] |
| Time box | A fixed period of work on a chosen focus, followed by reflection, which Cagan says is not the same as a time limit. He suggests it to teams that take far too long in discovery.[^timebox-2012] |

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

## How to adopt it

**Our reading:** apart from the four risks named in step 2, these steps are our own way of running one round of discovery.

1. Write the idea, the user and the problem in a few lines.
2. Name which of value, usability, feasibility and business viability is most in doubt.[^risks-2017]
3. Make the cheapest prototype that can answer that one doubt.
4. Put it in front of the people who can answer: users, engineers or the affected part of the business.
5. Record what you saw, then build, drop or try again.
6. Keep the product manager, designer and lead engineer in each round.

## How it goes wrong

- **Scheduled like construction.** Discovery gets a fixed number of weeks, and the engineers start when they are up, whatever was learned.[^discovery-2007]
- **A document instead of discovery.** The product manager writes requirements without prototyping or testing. Writing details down after discovery, to help remote engineers, is fine in Cagan's view.[^documents-2021]
- **The prototype as a handout.** The team makes it to communicate a design and does not test it.[^prototypes-2025]
- **Too slow.** Cagan occasionally meets teams that take far too long, and suggests they try a time box. He puts it between one day and one week, and allows longer only for hardware.[^timebox-2012]
- **Just get something done.** Cagan was wary of time-boxing because it can swing a team toward output over outcome.[^timebox-2012]
- **Feedback that stops short of developers.** In one startup of the prototyping study, sales staff and the chief executive gathered insight that was not communicated efficiently to developers elsewhere, which led to rework.[^nguyen-2017]

## Problems it addresses

* `building-unwanted-things`: A team validates that users want the product and finds a usable, useful and feasible solution before engineers build it. (the proposer's own material)[^discovery-2007]
* `big-risks-ignored`: Value, usability, feasibility and business viability risks are tackled before deciding to build. (the proposer's own material)[^beyond-2017]

## Problems it is named as not solving

* `dates-slip`: Cagan says discovery is not predictable, and that management may fear months with nothing to show. (the proposer's own material)[^discovery-2007]
* `defects-found-late`: **Our reading:** It tests whether a solution is worth building, not whether the production code that follows is correct.

## The rows the chooser weighs

* Fits `requirements=unknown`: The work starts from finding out whether real users want the product and what solution would serve them. (the proposer's own material)[^discovery-2007]
* Fits `work-type=new-product`: Cagan says most startups do not have the funding to go two years before they gain traction. (the proposer's own material)[^discovery-2007]
* Strains `work-type=fixed-scope-contract`: **Our reading:** A finding that the sold solution is wrong has nowhere to go without renegotiation.
* Strains `customer-access=milestones-only`: **Our reading:** Prototypes need people to test them on far more often than milestones offer.
* Strains `work-type=maintenance-operations`: **Our reading:** A defect fix or routine change seldom leaves open whether anyone wants it.

## Relations

* this part-of [Dual-track agile](dual-track-agile.md): Dual-track agile runs discovery and delivery side by side, as two tracks.
* this used-with [Design Sprint](design-sprint.md): Cagan describes a one-week discovery sprint, which some call a design sprint, as one way to do discovery work.
* [Continuous Discovery (Opportunity Solution Tree)](continuous-discovery.md) implements this: It is one named way of deciding what to build before and while building it.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^discovery-2007]: Marty Cagan (2007). [Product Discovery](https://www.svpg.com/product-discovery/). Primary source, accessed 2026-12-27.

[^timebox-2012]: Marty Cagan (2012). [Time-Boxing Product Discovery](https://www.svpg.com/time-boxing-product-discovery/). Primary source, accessed 2026-12-27.

[^beyond-2017]: Marty Cagan (2017). [Beyond Lean and Agile](https://www.svpg.com/beyond-lean-and-agile/). Primary source, accessed 2026-12-27.

[^risks-2017]: Marty Cagan (2017). [The Four Big Risks](https://www.svpg.com/four-big-risks/). Primary source, accessed 2026-12-27.

[^documents-2021]: Marty Cagan (2021). [Discovery vs. Documentation](https://www.svpg.com/discovery-vs-documentation/). Primary source, accessed 2026-12-27.

[^prototypes-2025]: Marty Cagan (2025). [The Purpose of Prototypes](https://www.svpg.com/the-purpose-of-prototypes/). Primary source, accessed 2026-12-27.

[^nguyen-2017]: Anh Nguyen Duc, Xiaofeng Wang, Pekka Abrahamsson (2017). [What influences the speed of prototyping? An empirical investigation of twenty software startups (author's version)](https://arxiv.org/abs/1712.00674). Field study or report, accessed 2026-12-27.

[^rinkineva-2022]: Tuomas Rinkineva (2022). [How can startup companies maximize their chances of success by doing continuous product discovery? (master's thesis, Aalto University, abstract)](https://aaltodoc.aalto.fi/items/c8da9a44-5688-4900-ad32-cb972975be0e). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
