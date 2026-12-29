# Lean Software Development

`lean-software-development` · framework · How a team runs

Mary and Tom Poppendieck's principles for cutting waste and waiting across the whole path from a customer need to delivered software.

* This page as Markdown: https://process-bible.koeda.me/processes/lean-software-development.md
* Origin: Mary Poppendieck, Tom Poppendieck, 2003
* Starter kit: [Start Lean Software Development](../kits/lean-software-development.md)
* With AI (no-change-reported): A 2026 preprint found review demand exceeding review capacity at one company as AI-authored pull requests increased.[^he-2026]

## Words used here

| Word | What it means here |
|---|---|
| Waste | In the 2019 essay's account of lean, extra work that does not add value.[^grown-up] The software kinds include partially done work, extra features and delays.[^petersen] |
| Flow efficiency | Working time divided by total time.[^grown-up] **Our reading:** it says how long work waits, and not how busy people are. |
| Pull system | Accepting work only at the rate items are completed, with at most a small buffer.[^grown-up] |
| Friction | The word Mary Poppendieck preferred by 2019 for much the same thing as waste.[^grown-up] |
| Value stream maps | **Our reading:** drawings of each step and wait between a request and its delivery. |

## What it solves

- **Work that spends its life waiting.** The 2019 essay measures how much of a market opportunity's trip through development goes into work on it, and asks how fast the trip could be with no backlogs or loopbacks.[^grown-up]
- **Too much started.** The 2019 essay says to accept work at the rate items are released, to keep at most a small buffer, and to answer each request quickly with a date or a refusal.[^grown-up]
- **Defects found at the end.** Lean software development came to focus on automated testing, integration and deployment, against a sequence that left defects undetected for weeks or months.[^backstory]
- **Features nobody needed.** The 2019 essay calls building the wrong thing the biggest waste in software engineering, and says to validate the business effect of each feature as it is deployed.[^grown-up]

A doctoral thesis by Kai Petersen tabulates the book's seven software wastes against manufacturing's:[^petersen]

| Manufacturing waste | Software waste |
|---|---|
| Inventory | Partially done work[^petersen] |
| Over-production | Extra features[^petersen] |
| Extra processing | Extra processes[^petersen] |
| Transportation | Handovers[^petersen] |
| Motion | Motion and task switching[^petersen] |
| Waiting | Delays[^petersen] |
| Defects | Defects[^petersen] |

By 2019, Mary Poppendieck preferred the word "friction" for much the same thing.[^grown-up] The essay names the four biggest sources: inefficient flow, dependencies in the code, IT departments run as cost centers, and proxies between engineers and customers.[^grown-up]

## What it does not solve

- **Our reading:** it does not give a team a calendar. The essays read for this page prescribe no set of meetings and fix no single cycle length, so a team still has to choose how it plans and reviews.
- **Copying a factory.** The 2019 essay says attempts to apply lean production tools to development have a dismal track record.[^grown-up]
- **Our reading:** it offers no records for an auditor. The four essays read for this page do not mention compliance, audits or traceability.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements are guesses | fits | Content is settled as late as possible, after learning about the problem and the technical options.[^grown-up] |
| Changes can ship continuously | fits | Small releases set up short, direct feedback loops with customers.[^grown-up] |
| Features are contracted in advance | strains | The 2015 essay says IT departments that contract with business colleagues for such features are incompatible with full-stack teams responsible for business metrics.[^backstory] |
| Customers appear only at milestones | strains | **Our reading:** a small release teaches little if nobody responds to it for months. |

## Strengths and weaknesses

- **Our reading:** it looks at the whole path. Petersen's comparison of principles and practices finds that lean and agile agree on goals, and that lean stresses the end-to-end flow more, with practices such as value stream maps and pull systems.[^petersen]
- **Weakness:** evidence on the end-to-end flow practices was thin when Petersen wrote in 2010. He reported that several books described end-to-end flow practices, but that no research documented their benefits and challenges.[^petersen]
- **One case, judged by perception.** At Ericsson, Petersen's own lean-inspired flow measures were seen as useful by practitioners. The thesis judged usefulness from their perception and feedback, and said actual improvements would not be visible in the measures immediately.[^petersen]
- **Our reading:** treat the flow efficiency figures as claims to test on your own work. The 2015 essay puts traditional development typically below 10%, agile practices usually at 30 to 40%, and thriving internet companies approaching 70% and often quite a bit higher. Neither it nor the 2019 essay says what data these software figures come from.[^backstory][^grown-up]

The seven wastes are not the only list. Todd Sedano lists nine, among them building the wrong product, rework, knowledge loss and psychological distress. The same page calls one company very lean and agile, and says it has already eliminated some common types of waste.[^sedano]

## How to adopt it

1. Take one recent change and write down when it was requested and when it was released. Divide the hours of work on it by the total hours between those two points.[^backstory][^grown-up]
2. Count how many items reach production in a week or a month, and stop accepting more than that.[^grown-up]
3. Answer each new request quickly with a promise date you can keep, or with "no".[^grown-up]
4. Integrate into the main branch often with automated tests, and fix a broken main branch before anything else.[^grown-up]
5. **Our reading:** after each release, check whether it got the result the requester wanted, and let that answer choose the next item.

## How it goes wrong

- **Following the plan and measuring the variance.** The 2015 essay says this practice does not allow for learning.[^backstory]
- **"Right the first time" read as a frozen specification.** The 2019 essay says early attempts to apply lean tools in software development often used "Get it Right the First Time" to insist on a complete, unchangeable description before the project started.[^grown-up] The 2001 essay tells of a government contract that required sign-off on an external design document before coding could begin. The users took two months to approve it.[^programming]
- **A backlog that only grows.** Many organizations accept more than they finish and then prioritize the pile again and again.[^grown-up]
- **The change does not last.** Petersen summarizes a study by Middleton of two teams: they could not sustain the lean method because of the hierarchy, traditional promotion patterns and fear of forcing errors into the open.[^petersen]

## Problems it addresses

* `work-waits-in-queues`: It measures how much of a piece of work's time in the process is spent working on it, and reduces the friction that slows it down. (the proposer's own material)[^grown-up]
* `too-much-wip`: A pull system accepts work only at the rate the team completes it. (the proposer's own material)[^grown-up]
* `defects-found-late`: It builds quality in with automated tests and frequent integration instead of a testing phase at the end. (the proposer's own material)[^backstory]
* `building-unwanted-things`: It asks for early, frequent feedback from real customers on small releases. (the proposer's own material)[^backstory]

## Problems it is named as not solving

* `compliance-evidence`: **Our reading:** The four essays read for this page do not mention compliance, audits or traceability.

## The rows the chooser weighs

* Fits `requirements=evolving`: Content is settled as late as possible so that the team can learn about the problem first. (the proposer's own material)[^grown-up]
* Fits `release-cadence=continuous`: Small changes delivered continuously give short, direct feedback from customers. (the proposer's own material)[^grown-up]
* Strains `work-type=fixed-scope-contract`: A 2015 essay says IT departments that contract with business colleagues for pre-specified features are incompatible with full-stack teams responsible for business metrics. (the proposer's own material)[^backstory]
* Strains `customer-access=milestones-only`: **Our reading:** Learning from small releases needs someone who can respond between milestones.

## Relations

* this derived-from [Lean](lean.md): A 2015 essay says the 2003 book merged lean manufacturing principles with agile practices and product development thinking.
* this used-with [Kanban Method](kanban-method.md): The 2015 essay says Kanban gave teams a way to increase flow efficiency.
* this used-with [Continuous Delivery](continuous-delivery.md): A 2019 essay calls the CI/CD pipeline the technical enabler of lean in software engineering.
* this used-with [Extreme Programming](extreme-programming.md): A 2001 essay says Extreme Programming, among others, had in effect applied lean manufacturing's rules to software.
* [DevOps](devops.md) derived-from this: Willis names Lean Software Development as the other strong influence.
* [Value stream mapping](value-stream-mapping.md) used-with this: A 2015 thesis says Mary and Tom Poppendieck give a brief three-step process for it in software.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^programming]: Mary Poppendieck (2001). [Lean Programming (first published in Software Development Magazine, 2001)](https://www.leanessays.com/2010/11/lean-programming.html). Primary source, accessed 2026-12-26.

[^backstory]: Mary Poppendieck (2015). [Lean Software Development: The Backstory](https://www.leanessays.com/2015/06/lean-software-development-history.html). Primary source, accessed 2026-12-26.

[^grown-up]: Mary Poppendieck (2019). [Grown-Up Lean](https://www.leanessays.com/2019/07/grown-up-lean.html). Primary source, accessed 2026-12-26.

[^petersen]: Kai Petersen (2010). [Implementing Lean and Agile Software Development in Industry (doctoral dissertation)](https://www.diva-portal.org/smash/get/diva2:835490/FULLTEXT01.pdf). Field study or report, accessed 2026-12-26.

[^sedano]: Todd Sedano (n.d.). [Software Development Wastes](http://sedano.org/software-development-wastes/). Field study or report, accessed 2026-12-26.

[^he-2026]: Hao He, Shyam Agarwal, Yegor Denisov-Blanch, Pavel Azaletskiy, Sanmi Koyejo, Bogdan Vasilescu (2026). [AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate](https://arxiv.org/abs/2607.01904). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
