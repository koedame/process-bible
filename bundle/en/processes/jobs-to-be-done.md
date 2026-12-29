---
type: Process
title: Jobs to Be Done
description: A family of approaches that study the progress or task people buy a product for, and design toward that.
x-pb-id: jobs-to-be-done
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-aliases: [JTBD]
x-pb-origin:
  by: [Tony Ulwick]
  year: 1990
  source: strategyn-history
x-pb-relations:
  - to: user-stories
    type: alternative-to
    note: Job stories, a requirements format drawn from Jobs to Be Done, started as an alternative to user stories.
x-pb-solves:
  - problem: user-needs-unknown
    how: Interviews reconstruct what people actually did and what progress they were trying to make when they switched products.
    evidence: origin
    source: moesta
  - problem: building-unwanted-things
    how: In Ulwick's Outcome-Driven Innovation, a survey of importance and satisfaction shows which needs are underserved before a product strategy is set.
    evidence: origin
    source: strategyn-guide
x-pb-does-not-solve:
  - problem: work-starts-unready
    how: In one case study, developers found the project brief and its job stories too high level for software development.
    evidence: field
    source: lucassen
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: Moesta says people already get the job done through some other category, so it can be studied before the product exists.
    evidence: origin
    source: moesta
  - when: { customer-access: milestones-only }
    effect: strains
    why: In one case study of a job story method, the lead product manager said too many activities needed customers, who may be difficult to reach in time.
    evidence: field
    source: lucassen
  - when: { work-type: maintenance-operations }
    effect: strains
    why: A queue of fixes and routine changes rarely turns on why someone chose the product.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: A 2026 paper built a JTBD questioning strategy into an LLM interviewer and evaluated it in a controlled simulation with scripted answers.
  source: aithal
x-pb-sources:
  - key: strategyn-history
    title: "The History of Jobs to Be Done: How Tony Ulwick Created JTBD"
    author: Strategyn
    year: n.d.
    url: https://strategyn.com/jobs-to-be-done/history-of-jtbd/
    kind: primary
    accessed: 2026-12-27
  - key: strategyn-guide
    title: Jobs-to-be-Done (A Comprehensive Guide)
    author: Tony Ulwick
    year: n.d.
    url: https://strategyn.com/jobs-to-be-done/
    kind: primary
    accessed: 2026-12-27
  - key: moesta
    title: Bob Moesta on Jobs-to-be-Done (interview transcript, Intercom blog)
    author: [Des Traynor, Bob Moesta]
    year: 2016
    url: https://www.intercom.com/blog/podcasts/podcast-bob-moesta-on-jobs-to-be-done
    kind: primary
    accessed: 2026-12-27
  - key: lucassen
    title: "Jobs-to-be-Done Oriented Requirements Engineering: A Method for Defining Job Stories"
    author: [Garm Lucassen, Maxim van de Keuken, Fabiano Dalpiaz, Sjaak Brinkkemper, Gijs Willem Sloof, Johan Schlingmann]
    year: 2018
    url: https://webspace.science.uu.nl/~dalpi001/papers/luca-keuk-dalp-brin-18-refsq.pdf
    kind: field
    accessed: 2026-12-27
  - key: livio
    title: "Applying Jobs-to-Be-Done theory to designing a business-to-business software product (master's thesis abstract, Aalto University)"
    author: Viivi Livio
    year: 2018
    url: https://aaltodoc.aalto.fi/items/372deb0f-ccf8-4d78-9602-4ef6e444c9e9
    kind: field
    accessed: 2026-12-27
  - key: aithal
    title: "LadderTeam: Dual-Agent Laddering Elicitation Framework"
    author: [Manjushree Aithal, Alexander Kotz, James Mitchell]
    year: 2026
    url: https://arxiv.org/abs/2608.17029
    kind: field
    accessed: 2026-12-27
x-pb-kit: jobs-to-be-done
x-pb-reviewed: 2026-12-27
---
Jobs to Be Done (JTBD) explains a purchase by the job the buyer wants done. Tony Ulwick's firm, Strategyn, defines that job as a "task, goal, or objective" that a customer wants to accomplish in a particular situation.[^strategyn-guide] Bob Moesta speaks of the progress a buyer is trying to make.[^moesta] The accounts of who started it differ.

## At a glance

![Two time axes. In one, a buyer leaves an old product for a new one and keeps using it, pushed and pulled toward it and with anxiety and habit drawn as holding them back. In the other, one job runs through eight steps, each with outcomes, some of them underserved](jobs-to-be-done.svg)

Both rows are schematic. The top row follows Moesta's account: a buyer switches from one solution to another, and an interview afterwards reconstructs why. Push and pull move the buyer toward the new one. Moesta also looks for anxiety and habit, and calls what a buyer stops using fired. The big hire is the purchase, and the little hires are the later uses.[^moesta] **Our reading:** anxiety and habit hold the buyer back, so the figure draws them against the switch. The bottom row follows Ulwick: the job has eight steps in order, and each has desired outcomes. A survey finds which outcomes matter and are poorly served. The same guide also says an average job has 10 to 20 of these steps.[^strategyn-guide] The number of outcomes and the marked ones are invented for the picture.

## What people mean by it

The name covers more than one method. A 2018 research paper, quoting a 2016 book by Christensen and co-authors, calls it a "set of principles" from which many practices have grown.[^lucassen]

| What "we do JTBD" can mean | How to tell | What to expect |
|---|---|---|
| Interviews about why someone switched products | People are asked what they did, and what pushed and pulled them | An account of causes from people who switched[^moesta] |
| Outcome-Driven Innovation, Ulwick's process[^strategyn-history] | A job is mapped in steps, and a survey rates desired outcomes | A list of underserved and overserved outcomes[^strategyn-guide] |
| Writing job stories | Backlog entries start "When [situation]" | **Our reading:** a way of wording needs, only as good as the research behind it[^lucassen] |

**Our reading:** ask how many people were asked, and what they were asked about: a purchase they made, or how important each outcome is.

## Words used here

| Word | What it means here |
|---|---|
| Job | What the buyer wants done: in Strategyn's words a "task, goal, or objective" in a particular situation,[^strategyn-guide] in Moesta's the progress a buyer is trying to make.[^moesta] |
| Desired outcomes | Results that people want at a step of the job, which a survey rates for importance and current satisfaction.[^strategyn-guide] |
| Underserved | Said of an outcome that matters and is poorly served.[^strategyn-guide] |
| Hire | Moesta's image for buying and using a product: the big hire is the purchase, the little hires are the later uses, and a product that is dropped is fired.[^moesta] |
| Job story | A sentence of the form "When [situation], I want (to) [motivation], so that (I can) [expected outcome]".[^lucassen] |

## Where it comes from

Strategyn's history says Tony Ulwick created the theory in 1990, after years as a product manager at IBM, and called his process Outcome-Driven Innovation (ODI). It says he introduced it to Clayton Christensen of Harvard Business School, who popularized it in *The Innovator's Solution* in 2003.[^strategyn-history] Strategyn's guide dates the name ODI and that introduction to 1999.[^strategyn-guide] This page takes 1990 as the year, which is Ulwick's account.

Moesta gives another line. In a 2016 interview he says the work started in the late 1980s and early 1990s, and was formalized in 1993 and 1994 when he began working with Christensen. He also credits what he learned as an intern to W. Edwards Deming.[^moesta]

A 2018 research paper gives a third picture. It calls ODI, which it dates to 1996, the most similar predecessor of Jobs to Be Done, and says Christensen introduced the notion of jobs to be done ten years later.[^lucassen] Christensen's side appears here only as these accounts report it.

## What it solves

- **Guessing why people buy.** Moesta found that what people said and what they did differed. His interviews ask what a buyer did and felt, and set opinions about the product aside.[^moesta]
- **Seeing only your own category.** For a product that does not exist yet, he says, people already get the job done through another category, and the team looks there.[^moesta]
- **Ranking needs by argument.** In ODI, a survey rates each desired outcome for importance and current satisfaction, which shows which needs are underserved and which overserved.[^strategyn-guide]
- **A strategy that ages with its product.** Strategyn says the job stays the same while products and technology change.[^strategyn-guide] **Our reading:** check this for your own market before you plan years around it.

## What it does not solve

- **How to run it.** The abstract of a 2018 master's thesis reports that, in building a model for its case, the author found the theory gave little appropriate guidance on applying it.[^livio]
- **Designing the interface.** The same abstract says JTBD alone is not enough to create a user interface design, though jobs and desired outcomes might give some input.[^livio]
- **One agreed method.** The authors of a 2018 research paper found no concrete guidelines for defining jobs, job stories or desired outcomes from what interviews reveal.[^lucassen]
- **Our reading:** it does not tell you whether a solution works, although Strategyn says ODI predicts which products will win before they are built.[^strategyn-guide] A job can be right and the thing built for it can still fail in use, so test what you build.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A product that does not exist yet | fits | Moesta says the job is already being done some other way, which can be studied.[^moesta] |
| Customers are hard to reach | strains | In one case study of a job story method, the lead product manager named this as a drawback.[^lucassen] |
| Mostly maintenance work | strains | **Our reading:** fixes and routine changes rarely turn on why someone chose the product. |
| Purchases made from habit | strains | Moesta says he cannot uncover the causes from habitual buyers, and talks to people who switched.[^moesta] |

## Strengths and weaknesses

A research team built a method for job stories and applied it at one software company, with four interviews and ten survey responses. The lead product manager said the project brief and job stories brought him no large new insight, but were effective for scoping a project and explaining customer priorities inside the company. Three marketers valued the project brief most.[^lucassen]

The same evaluation names two major drawbacks: too many activities need customers, and the product manager found the method too slow by agile standards. Two developers found the output too high level to build from, though useful for new hires.[^lucassen] The authors evaluated their own method and call the work exploratory.[^lucassen]

- **Our reading:** the interview form asks about something that already happened, which a buyer can recount.

Strategyn reports that ODI succeeds 86 percent of the time and calls the figure independently verified.[^strategyn-guide] This is the seller's claim about its own method, and the guide does not say who verified it. **Our reading:** do not use it to choose.

## How it goes wrong

- **A job story with no problem in it.** In 113 job stories collected from public sources that followed the template, only 36 described a problematic situation. The authors say this often harms the story.[^lucassen]
- **A solution written as a job story.** The same authors note that the short template does not stop anyone from writing a job story that is highly solution-oriented.[^lucassen]
- **The product stays in the interview.** Moesta says the hardest part is to take your product's name out. He finds it easier to start by asking about a competitor's product.[^moesta]
- **Vague words are accepted.** "Easy" can mean less time or less effort. Moesta says to keep asking until the word turns into an action a developer can use.[^moesta]
- **Our reading:** the team writes job statements at a desk, from what it already believed, and calls them research. The sign is that no statement can be traced to a person.

## How to adopt it

Step 1, deciding which of the two questions you have, is our reading of where to start.

1. Choose the question: why people switch to or from you, or which parts of a known job are poorly served.
2. For the first, interview people who switched. Ask what they did, what pushed and pulled them, and what they feared or were used to.[^moesta]
3. For the second, state the job without naming a solution, map its steps, and collect the outcomes people want at each step.[^strategyn-guide]
4. Before ranking those outcomes, survey a statistically valid sample on how important each is and how satisfied they are.[^strategyn-guide]
5. **Our reading:** write down one product decision the findings changed. If none did, stop before scaling the study up.

## How it relates

A job story reads "When [situation], I want (to) [motivation], so that (I can) [expected outcome]", a format Alan Klement proposed.[^lucassen] It replaces the role in a [user story](user-stories.md) with the situation. A research paper reports that practitioners have started to use job stories alongside user stories. It quotes Klement, who says user stories can be written as potential solutions to a job story.[^lucassen]

## What changes with AI

Ulwick's guide and the 2016 interview with Moesta do not discuss AI.[^strategyn-guide][^moesta]

- A 2026 paper describes a language model that interviews people about interface feedback, with JTBD as one of three questioning strategies. Its main evaluation used scripted answers to judge the questions, after a first check with one person and seven simulated personas.[^aithal]
- **Our reading:** a model can draft job statements from nothing. Treat those as guesses. The method rests on what real buyers did.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^strategyn-history]: Strategyn (n.d.). [The History of Jobs to Be Done: How Tony Ulwick Created JTBD](https://strategyn.com/jobs-to-be-done/history-of-jtbd/). Primary source, accessed 2026-12-27.

[^strategyn-guide]: Tony Ulwick (n.d.). [Jobs-to-be-Done (A Comprehensive Guide)](https://strategyn.com/jobs-to-be-done/). Primary source, accessed 2026-12-27.

[^moesta]: Des Traynor, Bob Moesta (2016). [Bob Moesta on Jobs-to-be-Done (interview transcript, Intercom blog)](https://www.intercom.com/blog/podcasts/podcast-bob-moesta-on-jobs-to-be-done). Primary source, accessed 2026-12-27.

[^lucassen]: Garm Lucassen, Maxim van de Keuken, Fabiano Dalpiaz, Sjaak Brinkkemper, Gijs Willem Sloof, Johan Schlingmann (2018). [Jobs-to-be-Done Oriented Requirements Engineering: A Method for Defining Job Stories](https://webspace.science.uu.nl/~dalpi001/papers/luca-keuk-dalp-brin-18-refsq.pdf). Field study or report, accessed 2026-12-27.

[^livio]: Viivi Livio (2018). [Applying Jobs-to-Be-Done theory to designing a business-to-business software product (master's thesis abstract, Aalto University)](https://aaltodoc.aalto.fi/items/372deb0f-ccf8-4d78-9602-4ef6e444c9e9). Field study or report, accessed 2026-12-27.

[^aithal]: Manjushree Aithal, Alexander Kotz, James Mitchell (2026). [LadderTeam: Dual-Agent Laddering Elicitation Framework](https://arxiv.org/abs/2608.17029). Field study or report, accessed 2026-12-27.
