---
type: Process
title: Lean Startup
description: Eric Ries's approach to building a new product under extreme uncertainty, by testing it with customers in short Build-Measure-Learn loops and then changing course or staying on it.
x-pb-id: lean-startup
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-origin:
  by: [Eric Ries]
  year: 2008
  source: name-2008
x-pb-relations:
  - to: customer-development
    type: derived-from
    note: Ries's 2008 post names Customer Development as the example of the rapid, customer-centric iteration that drives a lean startup.
  - to: extreme-programming
    type: derived-from
    note: Ries's 2008 post calls a book on Extreme Programming his first introduction to this kind of thinking.
x-pb-solves:
  - problem: building-unwanted-things
    how: A minimum viable product puts the idea in front of customers before the team has spent months perfecting it.
    evidence: origin
    source: principles
  - problem: investment-unchecked
    how: Every pass through the loop ends in a decision to pivot or persevere, informed by how customers responded.
    evidence: reading
x-pb-does-not-solve:
  - problem: code-health-declines
    how: The loop sets no rules for design, tests or review, so the team must bring its own engineering practices.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: It is written for products created under conditions of extreme uncertainty.
    evidence: origin
    source: principles
  - when: { work-type: new-product }
    effect: fits
    why: Its premise is that a startup is an experiment on whether a product should be built.
    evidence: origin
    source: principles
  - when: { customer-access: milestones-only }
    effect: strains
    why: The loop waits for customers to respond, so rare access to them makes every pass slow.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: strains
    why: A minimum product released early may be unsafe or too costly to change for hardware or regulated work.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A contract that fixes what to build leaves a pivot nowhere to go.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2025 preprint on 1,800 Chinese startups reports that investment in AI and the Lean Startup method complement each other in product innovation.
  source: wang-wu-2025
x-pb-sources:
  - key: principles
    title: "The Lean Startup: Methodology (archived copy)"
    author: theleanstartup.com
    year: n.d.
    url: https://web.archive.org/web/20250101181952/https://theleanstartup.com/principles
    kind: primary
    accessed: 2026-12-27
  - key: name-2008
    title: "The lean startup (Startup Lessons Learned, September 2008)"
    author: Eric Ries
    year: 2008
    url: http://www.startuplessonslearned.com/2008/09/lean-startup.html
    kind: primary
    accessed: 2026-12-27
  - key: pivot-2009
    title: "Pivot, don't jump to a new vision (Startup Lessons Learned)"
    author: Eric Ries
    year: 2009
    url: http://www.startuplessonslearned.com/2009/06/pivot-dont-jump-to-new-vision.html
    kind: primary
    accessed: 2026-12-27
  - key: mvp-2009
    title: "Minimum Viable Product: a guide (Startup Lessons Learned)"
    author: Eric Ries
    year: 2009
    url: http://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html
    kind: primary
    accessed: 2026-12-27
  - key: fowler-diffusion
    title: "SemanticDiffusion"
    author: Martin Fowler
    year: 2006
    url: https://martinfowler.com/bliki/SemanticDiffusion.html
    kind: commentary
    accessed: 2026-12-29
  - key: camuffo-2024
    title: "A scientific approach to entrepreneurial decision-making: Large-scale replication and extension (Strategic Management Journal)"
    author: Arnaldo Camuffo, Alfonso Gambardella, Danilo Messinese, Elena Novelli, Emilio Paolucci and Chiara Spina
    year: 2024
    url: https://openaccess.city.ac.uk/id/eprint/32437/8/Strategic%20Management%20Journal%20-%202024%20-%20Camuffo%20-%20A%20scientific%20approach%20to%20entrepreneurial%20decision%E2%80%90making%20Large%E2%80%90scale.pdf
    kind: field
    accessed: 2026-12-27
  - key: khanna-2018
    title: "From MVPs to pivots: a hypothesis-driven journey of two software startups (authors' version)"
    author: Dron Khanna, Anh Nguyen-Duc and Xiaofeng Wang
    year: 2018
    url: https://arxiv.org/abs/1808.05630
    kind: field
    accessed: 2026-12-27
  - key: giardino-2014
    title: "Why early-stage software startups fail: a behavioral framework (authors' version)"
    author: Carmine Giardino, Xiaofeng Wang and Pekka Abrahamsson
    year: 2014
    url: https://arxiv.org/abs/1709.04749
    kind: field
    accessed: 2026-12-27
  - key: wang-wu-2025
    title: "Artificial Intelligence, Lean Startup Method, and Product Innovations (preprint)"
    author: Gavin (Xiaoning) Wang and Lynn Wu
    year: 2025
    url: https://arxiv.org/abs/2506.16334
    kind: field
    accessed: 2026-12-27
  - key: lu-2026
    title: "Generative AI Use in Entrepreneurship: An Integrative Review and an Empowerment-Entrapment Framework (preprint)"
    author: Jackson G. Lu, Gerui Gloria Zhao and Anna Manyi Zheng
    year: 2026
    url: https://arxiv.org/abs/2604.02567
    kind: field
    accessed: 2026-12-27
x-pb-kit: lean-startup
x-pb-reviewed: 2026-12-27
---
Lean Startup is Eric Ries's approach to creating and managing startups, institutions that make new products or services under extreme uncertainty. A team turns an idea into a product, measures how customers respond, and learns whether to pivot, which means changing course, or to persevere.[^principles]

## At a glance

![Above, one long arc waits until a finished product reaches customers; below, short build-measure-learn loops each end in a decision, and one decision moves the work to a new course](lean-startup.svg)

Time runs from left to right, and each arc is the wait until customers judge what was built. The upper line is what the methodology page of the Lean Startup site argues against: months or years spent perfecting a product before prospective customers see it. The lower line cuts the work into minimum viable products (MVPs). After each, the team perseveres or pivots to a new fundamental hypothesis.[^principles] A pivot stays grounded in what the team has learned.[^pivot-2009]

## What people mean by it

Ries defines the minimum viable product (MVP) as the version of a new product that lets a team collect the most validated learning about customers with the least effort.[^mvp-2009] Martin Fowler notes that the name has also been used for a first release that cost 12 million dollars.[^fowler-diffusion]

| What "our MVP" can mean | How to tell | What to expect |
|---|---|---|
| A step taken to learn | The team can name what it wants to find out about customers | A judgment about what to build for that question, which may not be a minimal product[^mvp-2009] |
| A first release | There is a launch date and a feature list | **Our reading:** a product to ship, with no result that would change the plan |

**Our reading:** ask what the team will know after this that it does not know now. A first release can still be the right thing to build, as long as nobody expects it to have tested the idea.

## Words used here

| Word | What it means here |
|---|---|
| Startup | An institution that makes new products or services under extreme uncertainty.[^principles] **Our reading:** size and age are not the test. |
| Validated learning | Learning that a team has tested by experiment, and the unit in which it counts progress.[^principles] |
| Innovation accounting | Ways to measure progress, set milestones and prioritize work.[^principles] **Our reading:** it is not the bookkeeping of a finance department. |
| Pivot | A change of course to a new fundamental hypothesis, decided after measuring.[^principles] It stays grounded in what the team has learned.[^pivot-2009] |

## Where it comes from

Ries published his first thoughts on the term "lean startup" in September 2008. He chose "lean" for low spending and for Lean Thinking. He named three drivers: open source and free software platforms, agile development, and rapid customer-centric iteration as in the Customer Development process. He also called Kent Beck's book on Extreme Programming his first introduction to this kind of thinking.[^name-2008]

In 2009 he described the pivot and defined the minimum viable product on the same blog.[^pivot-2009][^mvp-2009] His book, *The Lean Startup*, followed in 2011.[^camuffo-2024] The Lean Startup site lists five principles: entrepreneurs are everywhere, entrepreneurship is management, validated learning, innovation accounting and Build-Measure-Learn.[^principles]

## What it solves

- **Building what nobody wants.** The methodology page says too many startups spend months or years perfecting a product without showing it to prospective customers. When they fail to reach broad uptake, it says, the cause is often that they never spoke to those customers. An MVP starts the learning as quickly as possible.[^principles]
- **Counting output as progress.** The unit of progress is validated learning, which a team can check by running experiments. Innovation accounting adds ways to measure progress, set milestones and prioritize work.[^principles]
- **Holding on to a failing plan.** When measurement shows that the drivers of the business model are not moving, the site calls that a sign to pivot.[^principles]
- **Our reading:** its main use is to force an early, explicit statement of what would have to be true. A team that cannot say that has nothing to measure.

## What it does not solve

- **Our reading:** it does not build the product well. The methodology page gives no rules for design, tests or review, although it does name the Five Whys for studying problems along the way.[^principles]
- **Our reading:** a small product is not the goal. Ries writes that an MVP calls for judgment and adds overhead, and that someone who only wants to scratch a clear itch or build for a quick flip does not need one.[^mvp-2009]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody knows whether the product should be built | fits | The method treats the startup as an experiment on that question.[^principles] |
| Customers can be reached only at milestones | strains | **Our reading:** each loop then waits for the next milestone. |
| Hardware, safety or regulated work | strains | **Our reading:** an early minimum product may be unsafe, and a pivot after tooling or approval costs far more. |
| Scope fixed by contract | strains | **Our reading:** the client has already chosen what a pivot would question. |

## Strengths and weaknesses

- Four randomized trials with 759 firms tested a more scientific way of using tools such as the business model canvas and A/B testing. Treated firms dropped more ideas and earned more on average. They were also more likely to make one radical pivot and less likely to make more than two.[^camuffo-2024]
- The trials do not test Lean Startup against no method. Both groups were taught frameworks such as the business model canvas, and both were exposed to interviews, surveys and A/B testing. Only the treated group was taught to derive hypotheses from a theory of the problem and test them rigorously.[^camuffo-2024]
- **Our reading:** these trials support adding a theory of the problem and explicit hypotheses to the loop. They say less about the loop on its own.
- **Weakness of this evidence:** the gain was EUR 6,999 more cumulative revenue on average, against a sample mean of about EUR 15,753, and many firms earned nothing. Only one of the four trials, taken alone, gave a revenue estimate with p below 0.05. The authors caution that other samples might yield different results.[^camuffo-2024]
- **Our reading:** a weakness is that the loop needs a product that can be changed cheaply and often. Where each release or change of tooling is costly, few loops fit into the time and money there is.

## How it goes wrong

- **Building first, refining later.** A study of two failed software startups found that they refined an early prototype to launch quickly. They set no business hypotheses at the start, so they had no MVP in Ries's sense.[^giardino-2014] We would watch for a release date with no question attached to it.
- **MVPs and hypotheses drift apart.** In two software startups, some MVPs tested no hypothesis and some hypotheses were never tested, though the founders did learn. The authors also worked in the startups as team members.[^khanna-2018]
- **Pivoting without an anchor.** Ries warns against jumping from one vision to something completely different, which makes no use of what was learned about customers.[^pivot-2009]
- **Persevering by default.** Ries calls such startups the "living dead": they keep working without real progress and hope the next feature brings traction.[^pivot-2009] **Our reading:** before the MVP ships, write down the number that would make you pivot.

## How to adopt it

1. Name the problem that needs to be solved.[^principles]
2. **Our reading:** write your riskiest belief about it as a statement that could turn out false, with the measure and the result that would change your mind.
3. Build the smallest thing that collects that learning. It may be a simple test: Ries writes that an AdWords smoke test would have exposed one bad feature concept sooner.[^mvp-2009]
4. Put it in front of customers and measure what they do, with metrics that can show cause and effect.[^principles]
5. Hold a scheduled pivot-or-persevere meeting. Ries describes IMVU, a company he co-founded, whose roughly two-month cycles each ended with an advisory board meeting on goals, raw results and conclusions.[^pivot-2009]
6. Shorten the next loop.[^principles]

## How it relates

[Customer Development](customer-development.md) supplied the iteration with customers that Ries counted among his three drivers, and agile development supplied another.[^name-2008] He described a lean startup with a problem team doing customer development and a solution team doing agile development, joined by one feedback loop.[^pivot-2009] [Extreme Programming](extreme-programming.md) is where he first met this kind of thinking.[^name-2008]

## What changes with AI

The methodology page, in a copy archived in January 2025, does not mention AI.[^principles]

A 2025 preprint studied 1,800 Chinese startups from 2011 to 2020. It reports that AI capability and the Lean Startup method complement each other in product innovation. In the authors' results, AI that searches for opportunities pairs with MVPs for first releases. AI that optimizes pairs with A/B tests for later versions, and the crossed pairs showed no such gain. The study inferred who used the method from job posts, social media and news, and the authors note that archival data may not settle causality.[^wang-wu-2025]

A 2026 review preprint reports a study of nine startups, which found that generative AI can lower the cost of experiments and let several run in parallel. The same review warns that confident-sounding AI output may lead founders to verify too little, with customer feedback among the checks skipped.[^lu-2026]

**Our reading:** a cheaper Build step moves the limit to Measure. Ten prototypes need ten times the customer attention to judge, so decide which hypothesis each one tests before generating it. A model that answers as a customer is another guess, not a measurement.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^principles]: theleanstartup.com (n.d.). [The Lean Startup: Methodology (archived copy)](https://web.archive.org/web/20250101181952/https://theleanstartup.com/principles). Primary source, accessed 2026-12-27.

[^name-2008]: Eric Ries (2008). [The lean startup (Startup Lessons Learned, September 2008)](http://www.startuplessonslearned.com/2008/09/lean-startup.html). Primary source, accessed 2026-12-27.

[^pivot-2009]: Eric Ries (2009). [Pivot, don't jump to a new vision (Startup Lessons Learned)](http://www.startuplessonslearned.com/2009/06/pivot-dont-jump-to-new-vision.html). Primary source, accessed 2026-12-27.

[^mvp-2009]: Eric Ries (2009). [Minimum Viable Product: a guide (Startup Lessons Learned)](http://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html). Primary source, accessed 2026-12-27.

[^fowler-diffusion]: Martin Fowler (2006). [SemanticDiffusion](https://martinfowler.com/bliki/SemanticDiffusion.html). Commentary, accessed 2026-12-29.

[^camuffo-2024]: Arnaldo Camuffo, Alfonso Gambardella, Danilo Messinese, Elena Novelli, Emilio Paolucci and Chiara Spina (2024). [A scientific approach to entrepreneurial decision-making: Large-scale replication and extension (Strategic Management Journal)](https://openaccess.city.ac.uk/id/eprint/32437/8/Strategic%20Management%20Journal%20-%202024%20-%20Camuffo%20-%20A%20scientific%20approach%20to%20entrepreneurial%20decision%E2%80%90making%20Large%E2%80%90scale.pdf). Field study or report, accessed 2026-12-27.

[^khanna-2018]: Dron Khanna, Anh Nguyen-Duc and Xiaofeng Wang (2018). [From MVPs to pivots: a hypothesis-driven journey of two software startups (authors' version)](https://arxiv.org/abs/1808.05630). Field study or report, accessed 2026-12-27.

[^giardino-2014]: Carmine Giardino, Xiaofeng Wang and Pekka Abrahamsson (2014). [Why early-stage software startups fail: a behavioral framework (authors' version)](https://arxiv.org/abs/1709.04749). Field study or report, accessed 2026-12-27.

[^wang-wu-2025]: Gavin (Xiaoning) Wang and Lynn Wu (2025). [Artificial Intelligence, Lean Startup Method, and Product Innovations (preprint)](https://arxiv.org/abs/2506.16334). Field study or report, accessed 2026-12-27.

[^lu-2026]: Jackson G. Lu, Gerui Gloria Zhao and Anna Manyi Zheng (2026). [Generative AI Use in Entrepreneurship: An Integrative Review and an Empowerment-Entrapment Framework (preprint)](https://arxiv.org/abs/2604.02567). Field study or report, accessed 2026-12-27.
