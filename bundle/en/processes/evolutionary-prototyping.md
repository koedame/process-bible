---
type: Process
title: Evolutionary prototyping
description: Build a working prototype early, let users try it, and grow that same code into the delivered system.
x-pb-id: evolutionary-prototyping
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-aliases: [Keep-it prototyping]
x-pb-origin:
  by: [Daniel D. McCracken, Michael A. Jackson]
  year: 1982
  source: boehm-1988
x-pb-relations:
  - to: waterfall-model
    type: reaction-to
    note: Boehm says concerns about waterfall's document-driven stages led to the evolutionary development model.
  - to: spiral-model
    type: used-with
    note: A spiral project may take evolutionary prototyping as its next step when user-interface or performance risks strongly dominate.
  - to: code-and-fix-model
    type: confused-with
    note: Boehm says evolutionary development is generally difficult to distinguish from code-and-fix.
  - to: evolutionary-delivery
    type: confused-with
    note: In this site's view, evolutionary prototyping is about growing a prototype's code, while evolutionary delivery is about handing users a series of releases.
x-pb-solves:
  - problem: requirements-unstatable
    how: It suits users who say they cannot tell what they want but will know it when they see it.
    evidence: field
    source: boehm-1988
  - problem: stakeholder-feedback-late
    how: In a review of 39 case studies of prototyping, throwaway and evolutionary alike, 20 reported more end-user participation and two reported less.
    evidence: field
    source: gordon-1995
x-pb-does-not-solve:
  - problem: big-risks-ignored
    how: Boehm reports that where users' systems could not take unplanned change, projects came to grief by evolving much hard-to-change code before addressing architecture and usage.
    evidence: field
    source: boehm-1988
  - problem: code-health-declines
    how: A review of case studies reports that design quality suffers when design standards are not enforced on an evolving prototype.
    evidence: field
    source: gordon-1995
  - problem: estimates-unreliable
    how: A review of case studies found the effects of prototyping on cost estimation inconclusive.
    evidence: field
    source: gordon-1995
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: It is well matched to users who cannot say what they want in advance, and operational experience sets the direction.
    evidence: field
    source: boehm-1988
  - when: { customer-access: milestones-only }
    effect: strains
    why: Too little user participation can cancel some of the benefits of prototyping.
    evidence: field
    source: gordon-1995
  - when: { team-count: many }
    effect: strains
    why: Boehm says the model often wrongly assumes users' systems can take unplanned change, as when independently evolved applications must later be closely integrated.
    evidence: reading
    source: boehm-1988
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A review reports three underbid projects and warns that early visible output can make the later phases look easy.
    evidence: field
    source: gordon-1995
x-pb-ai-era:
  status: changed
  summary: Interviewed product team members say AI-assisted prototyping speeds iteration and still needs manual debugging and review.
  source: li-2026
x-pb-sources:
  - key: boehm-1988
    title: A Spiral Model of Software Development and Enhancement (IEEE Computer, May 1988; read in a course reader that labels it ACM SIGSOFT Software Engineering Notes, August 1986)
    author: [Barry W. Boehm]
    year: 1988
    url: https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf
    kind: primary
    accessed: 2026-12-27
  - key: larman-2003
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: gordon-1995
    title: "Rapid Prototyping: Lessons Learned"
    author: [V. Scott Gordon, James M. Bieman]
    year: 1995
    url: https://www.cs.colostate.edu/~bieman/Pubs/GordonBiemanSW95.pdf
    kind: field
    accessed: 2026-12-27
  - key: giardino-2016
    title: "Software Development in Startup Companies: The Greenfield Startup Model (authors' arXiv copy of the IEEE Transactions on Software Engineering paper)"
    author: [Carmine Giardino, Nicolò Paternoster, Michael Unterkalmsteiner, Tony Gorschek, Pekka Abrahamsson]
    year: 2016
    url: https://arxiv.org/abs/2308.09438
    kind: field
    accessed: 2026-12-27
  - key: li-2026
    title: "Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration"
    author: [Jie Li, Youyang Hou, Laura Lin, Ruihao Zhu, Hancheng Cao, Abdallah El Ali]
    year: 2026
    url: https://arxiv.org/abs/2509.10652
    kind: field
    accessed: 2026-12-27
x-pb-kit: evolutionary-prototyping
x-pb-reviewed: 2026-12-27
---
Evolutionary prototyping builds a prototype that is kept: all or part of it stays in the delivered product. Often the team designs, changes and reviews it in repeated cycles until the system is complete. In throwaway prototyping, by contrast, the prototype is discarded.[^gordon-1995]

## At a glance

![Two rows on a time axis: in the upper one four versions grow taller, each tried by users and feeding the next, ending in delivery; in the lower one a prototype is dropped and the product is built again](evolutionary-prototyping.svg)

In the upper row, each version expands the one before it, users try it, and what they learn steers the next one.[^boehm-1988] The last version is delivered. **Our reading:** with short cycles, a wrong guess about what users need can be caught early. In the lower row, the throwaway kind, the prototype is discarded and only what the team learned carries over.[^gordon-1995] Lengths, heights and the number of versions are schematic.

## Words used here

| Word | What it means here |
|---|---|
| Prototype | A working version that may stay in the delivered product; in the throwaway kind it is discarded.[^gordon-1995] **Our reading:** in interface design the word often means a mock-up that was never meant to run as the product. |

## Where it comes from

Boehm describes an "evolutionary development model" whose stages are expanding increments of a working software product, steered by operational experience. He says concerns about the waterfall model led to it, and he cites McCracken and Jackson's 1982 article for it.[^boehm-1988] **Our reading:** this page treats that model and evolutionary prototyping as one approach. McCracken and Jackson had also argued against the waterfall in a book chapter in 1981.[^larman-2003]

Larman and Basili write that evolutionary prototyping does not usually use time-boxed iterations. They say it was common in early-1980s work on artificial intelligence systems. They also report a 1982 reference to a $100 million military command and control project successfully built with it.[^larman-2003]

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

## How it goes wrong

- **The hurried prototype ships as it is.** A prototype built quickly, massaged into the product and then hurriedly documented can be very hard to maintain.[^gordon-1995]
- **Users take the prototype for the product.** With too much access, users may read a prototype's gaps as shoddy design, and in two cases this contributed to failure. In another, the method was abandoned because it led users to expect a complete system soon.[^gordon-1995]
- **Performance is checked late.** Inefficient code can stay in the final product when nobody measures it.[^gordon-1995]
- **Beginners make the design decisions.** The authors say it may be dangerous to put inexperienced programmers into this work, especially where high-level design is needed.[^gordon-1995]
- **A throwaway prototype is kept.** Managers see it and decide to save money by turning it into the product, and the result is often poorly designed.[^gordon-1995]

## How to adopt it

These steps follow advice in the case study review, much of it given for prototyping of either kind.[^gordon-1995]

1. Before coding, define the purpose and scope of the prototype, including whether it will be kept, and hold to them.
2. Limit the scope to a subset, often the user interface, and do not derive the whole design from that interface.
3. Agree on a design and documentation checklist that each piece of kept code must pass.
4. Put a design step into every cycle, and measure performance from the start.
5. Have real end users try the prototype in a controlled setting, and tell them it is not a working system.

## How it relates

Boehm's spiral model can choose evolutionary prototyping as its next step when performance or user-interface risks strongly dominate, and other steps when other risks do.[^boehm-1988] **Our reading:** [code-and-fix](code-and-fix-model.md) looks similar from outside, since both change running code. Keep them apart by the checklist and the user trials.

## What changes with AI

- Interviews with 22 product team members, published in 2026, describe a workflow of ideation, generation, debugging and review. It sped up iteration and lowered barriers to taking part. Participants also reported unreliable code, integration trouble and over-reliance. Many used these tools mainly for personal projects or early prototypes, not production.[^li-2026]
- The authors draw from the interviews a practice of treating generated output as provisional. Participants frequently corrected logic by hand, particularly where it failed on edge cases.[^li-2026]
- **Our reading:** a working screen now takes less effort to make, so decide in writing, before the demo, whether its code will be kept. The 1995 review reports that managers who see a throwaway prototype may decide to keep it.[^gordon-1995]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (IEEE Computer, May 1988; read in a course reader that labels it ACM SIGSOFT Software Engineering Notes, August 1986)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^larman-2003]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^gordon-1995]: V. Scott Gordon, James M. Bieman (1995). [Rapid Prototyping: Lessons Learned](https://www.cs.colostate.edu/~bieman/Pubs/GordonBiemanSW95.pdf). Field study or report, accessed 2026-12-27.

[^giardino-2016]: Carmine Giardino, Nicolò Paternoster, Michael Unterkalmsteiner, Tony Gorschek, Pekka Abrahamsson (2016). [Software Development in Startup Companies: The Greenfield Startup Model (authors' arXiv copy of the IEEE Transactions on Software Engineering paper)](https://arxiv.org/abs/2308.09438). Field study or report, accessed 2026-12-27.

[^li-2026]: Jie Li, Youyang Hou, Laura Lin, Ruihao Zhu, Hancheng Cao, Abdallah El Ali (2026). [Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration](https://arxiv.org/abs/2509.10652). Field study or report, accessed 2026-12-27.
