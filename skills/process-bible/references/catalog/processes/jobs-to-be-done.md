# Jobs to Be Done

`jobs-to-be-done` · framework · Deciding what to build · also called JTBD

A family of approaches that study the progress or task people buy a product for, and design toward that.

* This page as Markdown: https://process-bible.koeda.me/processes/jobs-to-be-done.md
* Origin: Tony Ulwick, 1990
* Starter kit: [Jobs to Be Done starter kit](../kits/jobs-to-be-done.md)
* With AI (no-change-reported): A 2026 paper built a JTBD questioning strategy into an LLM interviewer and evaluated it in a controlled simulation with scripted answers.[^aithal]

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

## How to adopt it

Step 1, deciding which of the two questions you have, is our reading of where to start.

1. Choose the question: why people switch to or from you, or which parts of a known job are poorly served.
2. For the first, interview people who switched. Ask what they did, what pushed and pulled them, and what they feared or were used to.[^moesta]
3. For the second, state the job without naming a solution, map its steps, and collect the outcomes people want at each step.[^strategyn-guide]
4. Before ranking those outcomes, survey a statistically valid sample on how important each is and how satisfied they are.[^strategyn-guide]
5. **Our reading:** write down one product decision the findings changed. If none did, stop before scaling the study up.

## How it goes wrong

- **A job story with no problem in it.** In 113 job stories collected from public sources that followed the template, only 36 described a problematic situation. The authors say this often harms the story.[^lucassen]
- **A solution written as a job story.** The same authors note that the short template does not stop anyone from writing a job story that is highly solution-oriented.[^lucassen]
- **The product stays in the interview.** Moesta says the hardest part is to take your product's name out. He finds it easier to start by asking about a competitor's product.[^moesta]
- **Vague words are accepted.** "Easy" can mean less time or less effort. Moesta says to keep asking until the word turns into an action a developer can use.[^moesta]
- **Our reading:** the team writes job statements at a desk, from what it already believed, and calls them research. The sign is that no statement can be traced to a person.

## Problems it addresses

* `user-needs-unknown`: Interviews reconstruct what people actually did and what progress they were trying to make when they switched products. (the proposer's own material)[^moesta]
* `building-unwanted-things`: In Ulwick's Outcome-Driven Innovation, a survey of importance and satisfaction shows which needs are underserved before a product strategy is set. (the proposer's own material)[^strategyn-guide]

## Problems it is named as not solving

* `work-starts-unready`: In one case study, developers found the project brief and its job stories too high level for software development. (a study or report)[^lucassen]

## The rows the chooser weighs

* Fits `work-type=new-product`: Moesta says people already get the job done through some other category, so it can be studied before the product exists. (the proposer's own material)[^moesta]
* Strains `customer-access=milestones-only`: In one case study of a job story method, the lead product manager said too many activities needed customers, who may be difficult to reach in time. (a study or report)[^lucassen]
* Strains `work-type=maintenance-operations`: **Our reading:** A queue of fixes and routine changes rarely turns on why someone chose the product.

## Relations

* this alternative-to [User Stories](user-stories.md): Job stories, a requirements format drawn from Jobs to Be Done, started as an alternative to user stories.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^strategyn-history]: Strategyn (n.d.). [The History of Jobs to Be Done: How Tony Ulwick Created JTBD](https://strategyn.com/jobs-to-be-done/history-of-jtbd/). Primary source, accessed 2026-12-27.

[^strategyn-guide]: Tony Ulwick (n.d.). [Jobs-to-be-Done (A Comprehensive Guide)](https://strategyn.com/jobs-to-be-done/). Primary source, accessed 2026-12-27.

[^moesta]: Des Traynor, Bob Moesta (2016). [Bob Moesta on Jobs-to-be-Done (interview transcript, Intercom blog)](https://www.intercom.com/blog/podcasts/podcast-bob-moesta-on-jobs-to-be-done). Primary source, accessed 2026-12-27.

[^lucassen]: Garm Lucassen, Maxim van de Keuken, Fabiano Dalpiaz, Sjaak Brinkkemper, Gijs Willem Sloof, Johan Schlingmann (2018). [Jobs-to-be-Done Oriented Requirements Engineering: A Method for Defining Job Stories](https://webspace.science.uu.nl/~dalpi001/papers/luca-keuk-dalp-brin-18-refsq.pdf). Field study or report, accessed 2026-12-27.

[^livio]: Viivi Livio (2018). [Applying Jobs-to-Be-Done theory to designing a business-to-business software product (master's thesis abstract, Aalto University)](https://aaltodoc.aalto.fi/items/372deb0f-ccf8-4d78-9602-4ef6e444c9e9). Field study or report, accessed 2026-12-27.

[^aithal]: Manjushree Aithal, Alexander Kotz, James Mitchell (2026). [LadderTeam: Dual-Agent Laddering Elicitation Framework](https://arxiv.org/abs/2608.17029). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
