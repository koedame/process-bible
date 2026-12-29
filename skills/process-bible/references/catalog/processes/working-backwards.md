# Working Backwards (PR/FAQ)

`working-backwards` · workflow · Deciding what to build · also called PR/FAQ, PRFAQ, Amazon Working Backwards

Amazon's way of defining a product by writing its launch press release and FAQ first, then working toward the documents closer to implementation.

* This page as Markdown: https://process-bible.koeda.me/processes/working-backwards.md
* Origin: Amazon, 2006
* Starter kit: [Start Working Backwards with one PR/FAQ](../kits/working-backwards.md)
* With AI (changed): In 2026 Amazon's CTO proposed building and using a prototype before writing, when the problem is clear and the approach is uncertain.[^vogels-2026]

## Words used here

| Word | What it means here |
|---|---|
| Press release | The first document, written before the build, saying what the product does and why it exists.[^vogels-2006] **Our reading:** it is an internal planning text, written as if for launch day. |
| FAQ | Questions and answers written after the press release, including questions that others asked on reading it.[^vogels-2006] |
| Customer experience | A detailed definition of what the customer will meet, with screen mock-ups, or use cases with code snippets for a web service.[^vogels-2006] |
| Review | A meeting on a PR/FAQ that either sends it back for more work or passes it to development.[^dunn-2022] |

## What it solves

- **Building past what the customer needs.** Vogels says Amazon uses the process to meet the customer's need, and not more than that. He states the goal as "to drive simplicity through a continuous, explicit customer focus".[^vogels-2006]
- **A vague idea of what will be built.** He reports that after the press release, FAQ, mock-ups and user manuals, the plan is much clearer and the whole team shares one vision of the product.[^vogels-2006]
- **Explaining the plan again and again.** The same documents explain the new product to other teams.[^vogels-2006] A product leader adds that product managers can send one PR/FAQ to many readers instead of answering the same questions in many forums.[^dunn-2022]
- **Judging the presenter instead of the idea.** The same leader argues that a written narrative keeps a review on the idea, where slides can hide its rough areas.[^dunn-2022]

## What it does not solve

- **Finding the customer's problem.** One product leader says a PR/FAQ works best as a checkpoint, once a product manager is moderately or highly confident that discovery is sufficient to propose an idea. During discovery the teams use mock-ups, prototypes and whiteboards with customers and colleagues.[^dunn-2022]
- **Design and architecture.** The same account says the PR/FAQ says nothing about the interface, its behavior, the system architecture or the implementation choices.[^dunn-2022]
- **The route from vision to product.** A designer whose team wrote a press release for a whole new platform of apps and hardware says they "had no idea how to get from that vision to a working product". He concludes that a PR/FAQ should not be the first step.[^sauve-2025]
- **Our reading:** an approved press release is not evidence that customers will buy. One product leader's template has customer quotes that the writer makes up before anyone has received the product.[^dunn-2022]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| New products or ventures | fits | At one energy group, all 11 interviewees, each with experience of it, found it useful for innovation and new internal ventures.[^ates-2024] |
| Uncertainty or ambiguity is high | strains | One product leader has found the PR/FAQ less successful there.[^dunn-2022] |
| Coding agents can build a trial version quickly | strains | With a clear problem and a doubtful approach, Vogels now says to prototype before writing.[^vogels-2026] |
| Mostly fixes and routine operations | strains | **Our reading:** there is no launch to announce. |

## Strengths and weaknesses

A 2024 case study covers one Fortune 500 energy group through 11 interviews in October and November 2021, one author's observations at its workshops and company documents. The authors report that since 2021 the company formed 143 teams and identified 58 innovation projects using the approach, and that it has created two new internal ventures. The article does not set these counts against another method's. One of its two authors heads innovation strategy at a major oil and gas company, and the article does not say whether that is the company studied.[^ates-2024]

- One interviewee in that study says its tools align innovators and top management through a shared language, and are simple enough to need no special skills. Everyone interviewed had used the approach, and the study compares it with no other in a controlled way.[^ates-2024]
- Vogels, speaking of Amazon's own practice, says writing lets people who cannot code define what gets built.[^vogels-2026]
- **Strength:** the designer who criticizes a platform-wide press release praises the FAQ: he says that answering questions together leaves a team with shared clarity, for example on what the first version supports.[^sauve-2025]
- **Weakness:** a crisp document is hard work, and Vogels calls it nearly impossible without a clear view of the customer's problem.[^vogels-2026]
- **Weakness:** Vogels argues that a document written after building and using a prototype is better than one written before, because it no longer rests on the writer's assumptions.[^vogels-2026]

## How to adopt it

**Our reading:** step 1 is where to start. The later steps carry their sources.

1. Pick one idea, and name its customer and the problem.
2. Write a short press release for the first release you could ship.[^sauve-2025]
3. Write the FAQ. Add the questions readers ask.[^vogels-2006]
4. Hold a review that starts with everyone reading in silence. One leader allows 10 to 12 minutes, then 20 to 30 for discussion.[^dunn-2022]
5. End with a decision: revise and return, proceed with named fixes, or proceed.[^dunn-2022]
6. **Our reading:** once the idea is approved, take Vogels's later steps: draw the screens or write the use cases, then the user manual.[^vogels-2006]

## How it goes wrong

- **The press release covers the whole dream.** The designer quoted above calls his team's platform-wide release inspiring but "kind of useless". He advises writing one for just the first release, something the team can ship within its timeline, budget and capacity.[^sauve-2025]
- **Wanting to skip part of the template.** A product leader takes that urge as a sign of not having thought the idea through, particularly with the invented customer quotes.[^dunn-2022]
- **Nobody agrees what is expected.** An interviewee in the case study recalls that management kept wanting bigger ideas. The team moved between many of them and, with no common view of what good looked like, never got one approved.[^ates-2024]
- **The company around it does not move.** The study names these pitfalls: rigid processes, reliance on leaders and experts for decisions, a core business that takes the attention, and a culture where failure is not an option.[^ates-2024]
- **Our reading:** the document is polished for the review and left unchanged when building teaches something new. The product leader says new FAQs are likely to come up during development, and the product manager judges whether a change is large enough for a second review.[^dunn-2022]

## Problems it addresses

* `building-unwanted-things`: The team starts from the customer and writes the launch press release and FAQ first, to meet the customer's need and not more than that. (the proposer's own material)[^vogels-2006]
* `requirements-misread`: **Our reading:** Before building, the team shares a press release, FAQ, mock-ups or use cases and a user manual that describe one product.

## Problems it is named as not solving

* `user-needs-unknown`: One product leader treats it as a checkpoint after enough discovery, and uses rougher tools such as mock-ups and prototypes while uncertainty is high. (a study or report)[^dunn-2022]
* `design-flaws-found-in-code`: **Our reading:** It does not cover system architecture or technical choices, so it gives no early review of flaws in them.[^dunn-2022]

## The rows the chooser weighs

* Fits `work-type=new-product`: In a case study of one energy group, all 11 interviewees, each with experience of it, found it useful for innovation and new internal ventures. (a study or report)[^ates-2024]
* Strains `requirements=unknown`: One product leader has found it less successful at high levels of uncertainty or ambiguity. (a study or report)[^dunn-2022]
* Strains `who-writes-code=people-with-ai-assistants`: Amazon's CTO wrote in 2026 that with a clear customer problem but an uncertain approach, a team should build a prototype before writing. (the proposer's own material)[^vogels-2026]
* Strains `work-type=maintenance-operations`: **Our reading:** A fault to fix or a routine request has no launch to announce.

## Relations

* this used-with [Architecture Decision Records](architecture-decision-records.md): A product leader's account leaves architecture choices out of the PR/FAQ and puts them in engineering or architecture design records (ADR).
* this confused-with [Readme Driven Development](readme-driven-development.md): Both write a document meant for users before building, a launch announcement in one and a README in the other.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^vogels-2006]: Werner Vogels (2006). [Working Backwards](https://www.allthingsdistributed.com/2006/11/working_backwards.html). Primary source, accessed 2026-12-27.

[^vogels-2026]: Werner Vogels (2026). [A return to two-pizza culture](https://www.allthingsdistributed.com/2026/06/return-to-two-pizza-culture.html). Primary source, accessed 2026-12-27.

[^ates-2024]: Aylin Ates, Kumuda Suppayah (2024). [Disciplined Innovation: A Case Study of the Amazon Working Backwards Approach to Internal Corporate Venturing](https://strathprints.strath.ac.uk/88360/7/Ates-Suppayah-RTM-2024-case-study-of-Amazon-Working-Backwards-approach-to-internal-corporate-venturing.pdf). Field study or report, accessed 2026-12-27.

[^dunn-2022]: Julian Dunn (2022). [Demystifying the PR/FAQ](https://www.juliandunn.net/2022/09/09/demystifying-the-pr-faq/). Field study or report, accessed 2026-12-27.

[^sauve-2025]: Dan Sauvé (2025). [Nothing Works Out of the Box (Good Process Is Built, Not Chosen)](https://dansauve.com/2025/07/31/nothing-works-out-of-the-box-good-process-is-built-not-chosen/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
