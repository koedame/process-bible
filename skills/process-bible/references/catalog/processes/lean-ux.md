# Lean UX

`lean-ux` · framework · Deciding what to build

A way of designing products in which a team turns assumptions into hypotheses and tests the risky, valuable ones with the least work it can.

* This page as Markdown: https://process-bible.koeda.me/processes/lean-ux.md
* Origin: Jeff Gothelf, 2011
* Starter kit: [Start Lean UX](../kits/lean-ux.md)
* With AI (changed): In 2026 Gothelf proposed writing a Lean UX hypothesis first and reusing it as the evaluation for an AI feature.[^ai-eval]

## Words used here

| Word | What it means here |
|---|---|
| Deliverables | Documents and other things a designer hands over, such as wireframes and specifications.[^smashing] **Our reading:** a project manager may count the working product as one too. |
| Waste | Anything that the development of the working product ends up not using.[^smashing] |
| Hypotheses | Assumptions stated so that an experiment can show whether to continue, pivot or drop an idea.[^canvas-howto] |
| Business outcomes | Measurable changes in what people do.[^canvas-howto] **Our reading:** a shipped feature is not one. |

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

## How to adopt it

Step 1 is our reading of how to set up the first session.

1. Put designers, developers and the person who owns the product in one room, with one business problem.
2. Fill the eight boxes of the canvas, and give each business outcome a number.[^canvas-howto]
3. Sort the hypotheses by risk and perceived value, and take the riskiest valuable one.[^canvas-howto]
4. Before the test, write what result would make you pivot or drop it.[^ai-eval]
5. Run the smallest experiment that answers it: an interview, a paper prototype, a landing page or an A/B test.[^canvas-howto]
6. Bring customers in regularly, ideally once a week. Gothelf says that with regular testing you can cut to three participants a week.[^smashing]

## How it goes wrong

- **Outcomes that are hard to measure.** In the course, most teams wrote business outcomes that were hard to measure or vaguely put, such as raising market awareness.[^course-2022]
- **No pass mark.** The Ericsson team wrote down expected signals for its three hypotheses but set no exact metrics. It then read its interview notes as suggesting that all three held.[^grama-2016] **Our reading:** if every hypothesis comes back confirmed, check whether any answer could have refuted it.
- **Design and code crammed into one week.** Students found it overwhelming for one team to design, build and validate in one-week sprints, mainly because each sprint had to end in a product increment. Almost all teams still managed, with extra time. The paper says the Lean UX authors picture a two-week sprint.[^course-2022]
- **An organization that expects deliverables.** The thesis reports that managers understood little about UX, which made the work harder, and that the organization expected deliverables at the end.[^grama-2016]
- **A team that is not all there.** A review reports that one study found it hard to reach good UX when the whole team was not involved throughout.[^review-2020]

## Problems it addresses

* `building-unwanted-things`: It states each idea as a hypothesis, tests the risky and valuable ones, and pivots or drops those that fail. (the proposer's own material)[^canvas-howto]
* `discovery-stops-at-delivery`: **Our reading:** It asks for customers to try the prototype regularly, ideally once a week.

## Problems it is named as not solving

* `dates-slip`: **Our reading:** The sources read for this page give no rules for estimating or forecasting.
* `decisions-forgotten`: **Our reading:** It cuts design documents, and the working product does not record why a choice was made.

## The rows the chooser weighs

* Fits `requirements=unknown`: The canvas starts from a business problem that names no solution, so the team has to discover one. (the proposer's own material)[^canvas-howto]
* Strains `work-type=fixed-scope-contract`: Gothelf wrote in 2011 that agencies find it harder because they sell deliverables. (the proposer's own material)[^smashing]
* Strains `customer-access=milestones-only`: A 2016 master's thesis on an Ericsson project found most users busy, and online meetings with them rather difficult to set up at first. (a study or report)[^grama-2016]
* Strains `team-count=many`: A 2020 review cites a 2018 article that calls Lean UX often challenging in large organizations where engineering dominates. (a study or report)[^review-2020]

## Relations

* this derived-from [Lean Startup](lean-startup.md): A 2022 course paper describes Lean UX as based on design thinking, Lean Startup and Agile.
* this derived-from [Design Thinking (d.school five modes)](design-thinking.md): The same 2022 course paper names design thinking as one of its three bases.
* this used-with [Scrum](scrum.md): Gothelf wrote that the 2021 third edition has a richer section on agile and UX, informed by the authors' work with scrum.org.
* this alternative-to [Dual-track agile](dual-track-agile.md): A 2022 course paper merged Lean UX and Scrum into one process, instead of running the parallel tracks of dual-track agile.
* [Dual-track agile](dual-track-agile.md) used-with this: Cagan wrote in 2012 that "Lean UX and Dual-Track Agile are made for each other."

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^smashing]: Jeff Gothelf (2011). [Lean UX – Getting Out Of The Deliverables Business](https://www.smashingmagazine.com/2011/03/lean-ux-getting-out-of-the-deliverables-business/). Primary source, accessed 2026-12-27.

[^canvas-howto]: Jeff Gothelf (2021). [How to use the Lean UX Canvas](https://jeffgothelf.com/blog/how-to-use-the-lean-ux-canvas/). Primary source, accessed 2026-12-27.

[^ai-eval]: Jeff Gothelf (2026). [How to turn a Lean UX hypothesis into an AI eval before you build anything](https://jeffgothelf.com/blog/how-to-turn-a-lean-ux-hypothesis-into-an-ai-eval-before-you-build-anything/). Primary source, accessed 2026-12-27.

[^grama-2016]: Cristian Grama (2016). [Adapting Lean User Experience Process for Enterprise Environment (master's degree project, KTH)](https://www.diva-portal.org/smash/get/diva2:956909/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^review-2020]: David Aarlien and Ricardo Colomo-Palacios (2020). [Lean UX: A Systematic Literature Review](https://www.rcolomo.com/papers/376.pdf). Field study or report, accessed 2026-12-27.

[^course-2022]: Manal M. Alhammad and Ana M. Moreno (2022). [Integrating User Experience into Agile: An Experience Report on Lean UX and Scrum](https://arxiv.org/abs/2204.11329). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
