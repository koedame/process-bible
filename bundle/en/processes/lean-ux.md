---
type: Process
title: Lean UX
description: A way of designing products in which a team turns assumptions into hypotheses and tests the risky, valuable ones with the least work it can.
x-pb-id: lean-ux
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-origin:
  by: [Jeff Gothelf]
  year: 2011
  source: smashing
x-pb-relations:
  - to: lean-startup
    type: derived-from
    note: A 2022 course paper describes Lean UX as based on design thinking, Lean Startup and Agile.
  - to: design-thinking
    type: derived-from
    note: The same 2022 course paper names design thinking as one of its three bases.
  - to: scrum
    type: used-with
    note: Gothelf wrote that the 2021 third edition has a richer section on agile and UX, informed by the authors' work with scrum.org.
  - to: dual-track-agile
    type: alternative-to
    note: A 2022 course paper merged Lean UX and Scrum into one process, instead of running the parallel tracks of dual-track agile.
x-pb-solves:
  - problem: building-unwanted-things
    how: It states each idea as a hypothesis, tests the risky and valuable ones, and pivots or drops those that fail.
    evidence: origin
    source: canvas-howto
  - problem: discovery-stops-at-delivery
    how: It asks for customers to try the prototype regularly, ideally once a week.
    evidence: reading
x-pb-does-not-solve:
  - problem: dates-slip
    how: The sources read for this page give no rules for estimating or forecasting.
    evidence: reading
  - problem: decisions-forgotten
    how: It cuts design documents, and the working product does not record why a choice was made.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: The canvas starts from a business problem that names no solution, so the team has to discover one.
    evidence: origin
    source: canvas-howto
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: Gothelf wrote in 2011 that agencies find it harder because they sell deliverables.
    evidence: origin
    source: smashing
  - when: { customer-access: milestones-only }
    effect: strains
    why: A 2016 master's thesis on an Ericsson project found most users busy, and online meetings with them rather difficult to set up at first.
    evidence: field
    source: grama-2016
  - when: { team-count: many }
    effect: strains
    why: A 2020 review cites a 2018 article that calls Lean UX often challenging in large organizations where engineering dominates.
    evidence: field
    source: review-2020
x-pb-ai-era:
  status: changed
  summary: In 2026 Gothelf proposed writing a Lean UX hypothesis first and reusing it as the evaluation for an AI feature.
  source: ai-eval
x-pb-sources:
  - key: smashing
    title: "Lean UX – Getting Out Of The Deliverables Business"
    author: Jeff Gothelf
    year: 2011
    url: https://www.smashingmagazine.com/2011/03/lean-ux-getting-out-of-the-deliverables-business/
    kind: primary
    accessed: 2026-12-27
  - key: announce
    title: "Announcing: The Lean UX Book!"
    author: Jeff Gothelf
    year: 2011
    url: https://jeffgothelf.com/blog/announcing-the-lean-ux-book/
    kind: primary
    accessed: 2026-12-27
  - key: book-site
    title: Lean UX, third edition (book site)
    author: Jeff Gothelf and Josh Seiden
    year: 2021
    url: https://leanuxbook.com/
    kind: primary
    accessed: 2026-12-27
  - key: third-edition
    title: What's new in the latest edition of Lean UX?
    author: Jeff Gothelf
    year: 2021
    url: https://jeffgothelf.com/blog/whats-new-lean-ux-book-3rd-edition/
    kind: primary
    accessed: 2026-12-27
  - key: canvas-v2
    title: Lean UX Canvas V2
    author: Jeff Gothelf
    year: 2019
    url: https://jeffgothelf.com/blog/leanuxcanvas-v2/
    kind: primary
    accessed: 2026-12-27
  - key: canvas-howto
    title: How to use the Lean UX Canvas
    author: Jeff Gothelf
    year: 2021
    url: https://jeffgothelf.com/blog/how-to-use-the-lean-ux-canvas/
    kind: primary
    accessed: 2026-12-27
  - key: product-canvas
    title: The Lean Product Canvas
    author: Jeff Gothelf
    year: 2024
    url: https://jeffgothelf.com/blog/the-lean-product-canvas/
    kind: primary
    accessed: 2026-12-27
  - key: ai-impact
    title: The Impact of AI on UX Design Work
    author: Jeff Gothelf
    year: 2025
    url: https://jeffgothelf.com/blog/the-impact-of-ai-on-ux-design-work/
    kind: primary
    accessed: 2026-12-27
  - key: ai-eval
    title: How to turn a Lean UX hypothesis into an AI eval before you build anything
    author: Jeff Gothelf
    year: 2026
    url: https://jeffgothelf.com/blog/how-to-turn-a-lean-ux-hypothesis-into-an-ai-eval-before-you-build-anything/
    kind: primary
    accessed: 2026-12-27
  - key: grama-2016
    title: "Adapting Lean User Experience Process for Enterprise Environment (master's degree project, KTH)"
    author: Cristian Grama
    year: 2016
    url: https://www.diva-portal.org/smash/get/diva2:956909/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: review-2020
    title: "Lean UX: A Systematic Literature Review"
    author: David Aarlien and Ricardo Colomo-Palacios
    year: 2020
    url: https://www.rcolomo.com/papers/376.pdf
    kind: field
    accessed: 2026-12-27
  - key: course-2022
    title: "Integrating User Experience into Agile: An Experience Report on Lean UX and Scrum"
    author: Manal M. Alhammad and Ana M. Moreno
    year: 2022
    url: https://arxiv.org/abs/2204.11329
    kind: field
    accessed: 2026-12-27
x-pb-kit: lean-ux
x-pb-reviewed: 2026-12-27
---
Jeff Gothelf's Lean UX takes its cue from Lean and Agile development. It cuts back on deliverables so that a team can give its attention to the experience it is designing.[^smashing] A team states what it assumes as hypotheses and runs small experiments to learn whether to continue, pivot or drop an idea.[^canvas-howto]

## At a glance

![A stack of hypotheses passes a sort by risk and value: valuable low-risk ideas are built, low-value ideas are not tested, and risky valuable ones go through short test cycles, ideally weekly](lean-ux.svg)

Time runs from left to right. Hypotheses are sorted before any testing. A valuable idea with low risk is built, shipped and measured, a low-value one is not tested, and a risky, valuable one gets an experiment.[^canvas-howto] The 2011 article asks the team to prototype the core flows and bring customers in regularly, ideally once a week.[^smashing] Each short arc is the wait between making a prototype and hearing what customers make of it. If the hypothesis holds, the team asks what to learn next; if it fails, the team pivots or kills it.[^canvas-howto]

## Words used here

| Word | What it means here |
|---|---|
| Deliverables | Documents and other things a designer hands over, such as wireframes and specifications.[^smashing] **Our reading:** a project manager may count the working product as one too. |
| Waste | Anything that the development of the working product ends up not using.[^smashing] |
| Hypotheses | Assumptions stated so that an experiment can show whether to continue, pivot or drop an idea.[^canvas-howto] |
| Business outcomes | Measurable changes in what people do.[^canvas-howto] **Our reading:** a shipped feature is not one. |

## Where it comes from

Jeff Gothelf described Lean UX in Smashing Magazine in March 2011. He argued that UX designers had come to be judged and paid for their documents, when what matters is how good and successful the resulting experience is. He defined waste as "anything that is ultimately not used in the development of the working product".[^smashing]

In October 2011 he announced a book for O'Reilly under the working title of the article.[^announce] A 2020 literature review dates the book to 2013 and calls it the origin of Lean UX.[^review-2020] The third edition, by Gothelf and Josh Seiden, appeared in 2021.[^book-site][^third-edition] It is organized around the Lean UX Canvas, a single-page tool.[^book-site][^third-edition]

The canvas has eight boxes: business problem, business outcomes, users, user outcomes and benefits, solutions, hypotheses, the most important thing to learn, and the least work to learn it.[^canvas-howto] Gothelf published a second version in 2019.[^canvas-v2] In 2024 he and Seiden renamed it the Lean Product Canvas and added a Lean Strategy Canvas beside it.[^product-canvas]

## What it solves

- **Design work that ends up unused.** The team can start on a whiteboard or with a quick wireframe, then prototypes only the core flows. Once validated, the prototype serves as the specification.[^smashing]
- **Feedback that arrives late.** Gothelf says frequent review by the team cuts the time spent heading the wrong way and lets developers start earlier.[^smashing]
- **Starting from a feature.** The first box states a business problem and proposes no solution. Business outcomes are measurable changes in what people do.[^canvas-howto]
- **Testing every idea.** A map of risk against perceived value picks what to test: the hypotheses that are high in both.[^canvas-howto]

## What it does not solve

- **Records of complex rules.** Gothelf allows that written records may help later maintenance of complex business rules, but he sees no such use for design documents.[^smashing]
- **Our reading:** it does not judge a hypothesis for you. The team has to say what result would show it is wrong. Gothelf's 2026 post adds a line to the hypothesis for this, naming a behavior, a level and a date.[^ai-eval]
- **Our reading:** it shortens the wait for an answer about a design. It gives no promise about delivery dates, and the sources read for this page give no estimating rules.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody knows yet what will work | fits | The first box states a problem and no solution, so the team has to discover one.[^canvas-howto] |
| An agency paid for deliverables | strains | Less documentation means less to bill, though Gothelf argues that faster, better work can make it up. He suggests client reviews twice or three times a week.[^smashing] |
| An offshore vendor has little contact with the designers and needs documentation | strains | Gothelf says Lean UX may then "not work in its entirety".[^smashing] |
| Users are inside a large company and busy | strains | A 2016 master's thesis on an Ericsson project, with internal users, found online meetings rather hard to set up at first.[^grama-2016] |
| A large client organization with many stakeholders | strains | A review reports that one 2014 account found decisions harder to distribute with large client organizations.[^review-2020] |

## Strengths and weaknesses

- **The proposer on tools:** Gothelf says Lean UX uses all the usual UX tools, each at the depth the immediate problem needs.[^smashing]
- **The proposer on design by committee:** Gothelf answers that the designer still drives the design while the team gives feedback early.[^smashing]
- **Our reading:** these two points are the proposer's view of his own approach. They are not field results.
- **Weakness:** field evidence is thin. A review performed in early 2020 counts 12 primary studies and suggests case studies that compare Lean UX with other methods as future work.[^review-2020]
- **Weakness:** hypotheses are hard to write. In a graduate course run in 2019 and 2020, every team struggled to define them, particularly in the first two one-week sprints. By the third, they wrote better, testable ones.[^course-2022]
- **Our reading:** the course is evidence about students who were new to Lean UX, using a gamified framework from the authors' own research.[^course-2022] It does not show how practitioners fare.

## How it goes wrong

- **Outcomes that are hard to measure.** In the course, most teams wrote business outcomes that were hard to measure or vaguely put, such as raising market awareness.[^course-2022]
- **No pass mark.** The Ericsson team wrote down expected signals for its three hypotheses but set no exact metrics. It then read its interview notes as suggesting that all three held.[^grama-2016] **Our reading:** if every hypothesis comes back confirmed, check whether any answer could have refuted it.
- **Design and code crammed into one week.** Students found it overwhelming for one team to design, build and validate in one-week sprints, mainly because each sprint had to end in a product increment. Almost all teams still managed, with extra time. The paper says the Lean UX authors picture a two-week sprint.[^course-2022]
- **An organization that expects deliverables.** The thesis reports that managers understood little about UX, which made the work harder, and that the organization expected deliverables at the end.[^grama-2016]
- **A team that is not all there.** A review reports that one study found it hard to reach good UX when the whole team was not involved throughout.[^review-2020]

## How to adopt it

Step 1 is our reading of how to set up the first session.

1. Put designers, developers and the person who owns the product in one room, with one business problem.
2. Fill the eight boxes of the canvas, and give each business outcome a number.[^canvas-howto]
3. Sort the hypotheses by risk and perceived value, and take the riskiest valuable one.[^canvas-howto]
4. Before the test, write what result would make you pivot or drop it.[^ai-eval]
5. Run the smallest experiment that answers it: an interview, a paper prototype, a landing page or an A/B test.[^canvas-howto]
6. Bring customers in regularly, ideally once a week. Gothelf says that with regular testing you can cut to three participants a week.[^smashing]

## How it relates

A 2022 course paper describes Lean UX as based on [design thinking](design-thinking.md), [Lean Startup](lean-startup.md) and Agile.[^course-2022] The same paper integrated it into [Scrum](scrum.md) as one process. It set that against [dual-track agile](dual-track-agile.md), which manages design and development as parallel tracks.[^course-2022]

## What changes with AI

In 2025 Gothelf wrote that a clickable prototype, once days or weeks of work, now takes hours at most. He also warned that a team which leaves AI to understand its customers risks handing its critical thinking to a model with built-in prejudice and little grasp of context.[^ai-impact]

In 2026 he proposed writing the hypothesis before prompting a prototype, then turning it into the evaluation of an AI feature, with a pass mark written as a rate. He keeps the business outcome out of the evaluation. A passing score can show that output is fit to put before customers, but in his account only the customers can show that the hypothesis is true and worth something to them.[^ai-eval]

**Our reading:** the field studies on this page do not examine AI. When a prototype takes hours, recruiting people to try it can become the slow step, so book them before you generate variants.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^smashing]: Jeff Gothelf (2011). [Lean UX – Getting Out Of The Deliverables Business](https://www.smashingmagazine.com/2011/03/lean-ux-getting-out-of-the-deliverables-business/). Primary source, accessed 2026-12-27.

[^announce]: Jeff Gothelf (2011). [Announcing: The Lean UX Book!](https://jeffgothelf.com/blog/announcing-the-lean-ux-book/). Primary source, accessed 2026-12-27.

[^book-site]: Jeff Gothelf and Josh Seiden (2021). [Lean UX, third edition (book site)](https://leanuxbook.com/). Primary source, accessed 2026-12-27.

[^third-edition]: Jeff Gothelf (2021). [What's new in the latest edition of Lean UX?](https://jeffgothelf.com/blog/whats-new-lean-ux-book-3rd-edition/). Primary source, accessed 2026-12-27.

[^canvas-v2]: Jeff Gothelf (2019). [Lean UX Canvas V2](https://jeffgothelf.com/blog/leanuxcanvas-v2/). Primary source, accessed 2026-12-27.

[^canvas-howto]: Jeff Gothelf (2021). [How to use the Lean UX Canvas](https://jeffgothelf.com/blog/how-to-use-the-lean-ux-canvas/). Primary source, accessed 2026-12-27.

[^product-canvas]: Jeff Gothelf (2024). [The Lean Product Canvas](https://jeffgothelf.com/blog/the-lean-product-canvas/). Primary source, accessed 2026-12-27.

[^ai-impact]: Jeff Gothelf (2025). [The Impact of AI on UX Design Work](https://jeffgothelf.com/blog/the-impact-of-ai-on-ux-design-work/). Primary source, accessed 2026-12-27.

[^ai-eval]: Jeff Gothelf (2026). [How to turn a Lean UX hypothesis into an AI eval before you build anything](https://jeffgothelf.com/blog/how-to-turn-a-lean-ux-hypothesis-into-an-ai-eval-before-you-build-anything/). Primary source, accessed 2026-12-27.

[^grama-2016]: Cristian Grama (2016). [Adapting Lean User Experience Process for Enterprise Environment (master's degree project, KTH)](https://www.diva-portal.org/smash/get/diva2:956909/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^review-2020]: David Aarlien and Ricardo Colomo-Palacios (2020). [Lean UX: A Systematic Literature Review](https://www.rcolomo.com/papers/376.pdf). Field study or report, accessed 2026-12-27.

[^course-2022]: Manal M. Alhammad and Ana M. Moreno (2022). [Integrating User Experience into Agile: An Experience Report on Lean UX and Scrum](https://arxiv.org/abs/2204.11329). Field study or report, accessed 2026-12-27.
