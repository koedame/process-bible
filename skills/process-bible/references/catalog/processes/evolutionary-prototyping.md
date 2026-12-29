# Evolutionary prototyping

`evolutionary-prototyping` · lifecycle-model · The whole effort · also called Keep-it prototyping

Build a working prototype early, let users try it, and grow that same code into the delivered system.

* This page as Markdown: https://process-bible.koeda.me/processes/evolutionary-prototyping.md
* Origin: Daniel D. McCracken, Michael A. Jackson, 1982
* Starter kit: [Starting evolutionary prototyping](../kits/evolutionary-prototyping.md)
* With AI (changed): Interviewed product team members say AI-assisted prototyping speeds iteration and still needs manual debugging and review.[^li-2026]

## Words used here

| Word | What it means here |
|---|---|
| Prototype | A working version that may stay in the delivered product; in the throwaway kind it is discarded.[^gordon-1995] **Our reading:** in interface design the word often means a mock-up that was never meant to run as the product. |

## What it solves

- **Users who cannot specify.** Boehm says the model suits users who say, "I can't tell you what I want, but I'll know it when I see it."[^boehm-1988]
- **A long wait for something usable.** It gives users a rapid initial operational capability and a realistic operational basis for deciding the next improvements. Boehm calls it ideally matched to applications in fourth-generation languages.[^boehm-1988]
- **Poor fit and poor ease of use.** In a review of 39 case studies, 22 reported a better match with user needs and one a worse one. Ease of use improved in 17 and worsened in none. The counts cover all 39 cases: throwaway, evolutionary and those that do not say which.[^gordon-1995]

## What it does not solve

- **Architecture.** Where users' systems cannot take unplanned change, Boehm reports, projects came to grief by evolving a lot of hard-to-change code before addressing long-range architectural and usage considerations.[^boehm-1988]
- **Systems that cannot follow unplanned paths.** The model rests on an often unrealistic assumption that the user's operational system can accommodate unplanned change. Boehm names later close integration of independently evolved applications, temporary workarounds for software deficiencies that harden into constraints, and gradual replacement of a large, poorly modularized system.[^boehm-1988]
- **A forecast of cost.** The case studies are inconclusive on how prototyping affects cost estimates.[^gordon-1995]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Users cannot say what they want | fits | Operational experience sets the direction.[^boehm-1988] |
| High risk of a wrong user interface or decision support, and low risk from budget, schedule, large-system integration and workaround lock-in | fits | Boehm says this mix of risks makes his spiral model equivalent to the evolutionary one.[^boehm-1988] |
| Users only appear at milestones | strains | Too little user participation can cancel some benefits.[^gordon-1995] |
| Independently evolved applications must later be closely integrated | strains | The users' systems may not take unplanned change.[^boehm-1988] |
| A bid is made once early output is visible | strains | Three cases were underbid, and the authors warn that such output makes later phases look easy.[^gordon-1995] |

## Strengths and weaknesses

- **Strength:** 16 of the 39 case studies reported less development effort and one reported more, counting prototyping of every kind.[^gordon-1995]
- **Weakness:** among evolutionary cases, five reported worse performance and one better.[^gordon-1995]
- **Mixed:** among evolutionary cases, design quality improved in five and worsened in three. Maintainability improved in five and worsened in four, in the paper's Figure 5.[^gordon-1995] The text says slightly more sources saw maintainability fall among evolutionary cases, but Figure 5 counts more gains than losses.[^gordon-1995]
- **Large systems:** every case with at least 100,000 lines of code used the evolutionary kind. The authors add that its problems grow somewhat with size.[^gordon-1995]

The review's authors expect some bias, because 33 of the 39 cases report success and failures are seldom reported. The studies are mostly subjective accounts from single projects, and definitions vary between them.[^gordon-1995] This page cites the authors' preprint; the article in IEEE Software was revised further.[^gordon-1995]

A study of 13 early-stage web startups found that they preferred to build a prototype and refine it over time, which the authors liken to evolutionary prototyping. They validated features with users early. They also accumulated technical debt. In startups that survive and grow, the authors say, this and other factors lead to a need to re-engineer the product.[^giardino-2016]

## How to adopt it

These steps follow advice in the case study review, much of it given for prototyping of either kind.[^gordon-1995]

1. Before coding, define the purpose and scope of the prototype, including whether it will be kept, and hold to them.
2. Limit the scope to a subset, often the user interface, and do not derive the whole design from that interface.
3. Agree on a design and documentation checklist that each piece of kept code must pass.
4. Put a design step into every cycle, and measure performance from the start.
5. Have real end users try the prototype in a controlled setting, and tell them it is not a working system.

## How it goes wrong

- **The hurried prototype ships as it is.** A prototype built quickly, massaged into the product and then hurriedly documented can be very hard to maintain.[^gordon-1995]
- **Users take the prototype for the product.** With too much access, users may read a prototype's gaps as shoddy design, and in two cases this contributed to failure. In another, the method was abandoned because it led users to expect a complete system soon.[^gordon-1995]
- **Performance is checked late.** Inefficient code can stay in the final product when nobody measures it.[^gordon-1995]
- **Beginners make the design decisions.** The authors say it may be dangerous to put inexperienced programmers into this work, especially where high-level design is needed.[^gordon-1995]
- **A throwaway prototype is kept.** Managers see it and decide to save money by turning it into the product, and the result is often poorly designed.[^gordon-1995]

## Problems it addresses

* `requirements-unstatable`: It suits users who say they cannot tell what they want but will know it when they see it. (a study or report)[^boehm-1988]
* `stakeholder-feedback-late`: In a review of 39 case studies of prototyping, throwaway and evolutionary alike, 20 reported more end-user participation and two reported less. (a study or report)[^gordon-1995]

## Problems it is named as not solving

* `big-risks-ignored`: Boehm reports that where users' systems could not take unplanned change, projects came to grief by evolving much hard-to-change code before addressing architecture and usage. (a study or report)[^boehm-1988]
* `code-health-declines`: A review of case studies reports that design quality suffers when design standards are not enforced on an evolving prototype. (a study or report)[^gordon-1995]
* `estimates-unreliable`: A review of case studies found the effects of prototyping on cost estimation inconclusive. (a study or report)[^gordon-1995]

## The rows the chooser weighs

* Fits `requirements=unknown`: It is well matched to users who cannot say what they want in advance, and operational experience sets the direction. (a study or report)[^boehm-1988]
* Strains `customer-access=milestones-only`: Too little user participation can cancel some of the benefits of prototyping. (a study or report)[^gordon-1995]
* Strains `team-count=many`: **Our reading:** Boehm says the model often wrongly assumes users' systems can take unplanned change, as when independently evolved applications must later be closely integrated.[^boehm-1988]
* Strains `work-type=fixed-scope-contract`: A review reports three underbid projects and warns that early visible output can make the later phases look easy. (a study or report)[^gordon-1995]

## Relations

* this reaction-to [Waterfall model](waterfall-model.md): Boehm says concerns about waterfall's document-driven stages led to the evolutionary development model.
* this used-with [Spiral model](spiral-model.md): A spiral project may take evolutionary prototyping as its next step when user-interface or performance risks strongly dominate.
* this confused-with [Code-and-fix model](code-and-fix-model.md): Boehm says evolutionary development is generally difficult to distinguish from code-and-fix.
* this confused-with [Evolutionary Delivery](evolutionary-delivery.md): In this site's view, evolutionary prototyping is about growing a prototype's code, while evolutionary delivery is about handing users a series of releases.
* [Spike](spike.md) confused-with this: An evolutionary prototype is kept and grown, while a spike is meant to be discarded.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (IEEE Computer, May 1988; read in a course reader that labels it ACM SIGSOFT Software Engineering Notes, August 1986)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^gordon-1995]: V. Scott Gordon, James M. Bieman (1995). [Rapid Prototyping: Lessons Learned](https://www.cs.colostate.edu/~bieman/Pubs/GordonBiemanSW95.pdf). Field study or report, accessed 2026-12-27.

[^giardino-2016]: Carmine Giardino, Nicolò Paternoster, Michael Unterkalmsteiner, Tony Gorschek, Pekka Abrahamsson (2016). [Software Development in Startup Companies: The Greenfield Startup Model (authors' arXiv copy of the IEEE Transactions on Software Engineering paper)](https://arxiv.org/abs/2308.09438). Field study or report, accessed 2026-12-27.

[^li-2026]: Jie Li, Youyang Hou, Laura Lin, Ruihao Zhu, Hancheng Cao, Abdallah El Ali (2026). [Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration](https://arxiv.org/abs/2509.10652). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
