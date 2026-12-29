---
type: Process
title: Lean Software Development
description: Mary and Tom Poppendieck's principles for cutting waste and waiting across the whole path from a customer need to delivered software.
x-pb-id: lean-software-development
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [Mary Poppendieck, Tom Poppendieck]
  year: 2003
  source: backstory
x-pb-relations:
  - to: lean
    type: derived-from
    note: A 2015 essay says the 2003 book merged lean manufacturing principles with agile practices and product development thinking.
  - to: kanban-method
    type: used-with
    note: The 2015 essay says Kanban gave teams a way to increase flow efficiency.
  - to: continuous-delivery
    type: used-with
    note: A 2019 essay calls the CI/CD pipeline the technical enabler of lean in software engineering.
  - to: extreme-programming
    type: used-with
    note: A 2001 essay says Extreme Programming, among others, had in effect applied lean manufacturing's rules to software.
x-pb-solves:
  - problem: work-waits-in-queues
    how: It measures how much of a piece of work's time in the process is spent working on it, and reduces the friction that slows it down.
    evidence: origin
    source: grown-up
  - problem: too-much-wip
    how: A pull system accepts work only at the rate the team completes it.
    evidence: origin
    source: grown-up
  - problem: defects-found-late
    how: It builds quality in with automated tests and frequent integration instead of a testing phase at the end.
    evidence: origin
    source: backstory
  - problem: building-unwanted-things
    how: It asks for early, frequent feedback from real customers on small releases.
    evidence: origin
    source: backstory
x-pb-does-not-solve:
  - problem: compliance-evidence
    how: The four essays read for this page do not mention compliance, audits or traceability.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Content is settled as late as possible so that the team can learn about the problem first.
    evidence: origin
    source: grown-up
  - when: { release-cadence: continuous }
    effect: fits
    why: Small changes delivered continuously give short, direct feedback from customers.
    evidence: origin
    source: grown-up
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A 2015 essay says IT departments that contract with business colleagues for pre-specified features are incompatible with full-stack teams responsible for business metrics.
    evidence: origin
    source: backstory
  - when: { customer-access: milestones-only }
    effect: strains
    why: Learning from small releases needs someone who can respond between milestones.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: A 2026 preprint found review demand exceeding review capacity at one company as AI-authored pull requests increased.
  source: he-2026
x-pb-sources:
  - key: programming
    title: Lean Programming (first published in Software Development Magazine, 2001)
    author: [Mary Poppendieck]
    year: 2001
    url: https://www.leanessays.com/2010/11/lean-programming.html
    kind: primary
    accessed: 2026-12-26
  - key: backstory
    title: "Lean Software Development: The Backstory"
    author: [Mary Poppendieck]
    year: 2015
    url: https://www.leanessays.com/2015/06/lean-software-development-history.html
    kind: primary
    accessed: 2026-12-26
  - key: grown-up
    title: Grown-Up Lean
    author: [Mary Poppendieck]
    year: 2019
    url: https://www.leanessays.com/2019/07/grown-up-lean.html
    kind: primary
    accessed: 2026-12-26
  - key: demand
    title: When Demand Exceeds Capacity
    author: [Mary Poppendieck]
    year: 2022
    url: https://www.leanessays.com/2022/06/when-demand-exceeds-capacity.html
    kind: primary
    accessed: 2026-12-26
  - key: petersen
    title: Implementing Lean and Agile Software Development in Industry (doctoral dissertation)
    author: [Kai Petersen]
    year: 2010
    url: https://www.diva-portal.org/smash/get/diva2:835490/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-26
  - key: sedano
    title: Software Development Wastes
    author: [Todd Sedano]
    year: n.d.
    url: http://sedano.org/software-development-wastes/
    kind: field
    accessed: 2026-12-26
  - key: he-2026
    title: "AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate"
    author: [Hao He, Shyam Agarwal, Yegor Denisov-Blanch, Pavel Azaletskiy, Sanmi Koyejo, Bogdan Vasilescu]
    year: 2026
    url: https://arxiv.org/abs/2607.01904
    kind: field
    accessed: 2026-12-26
x-pb-kit: lean-software-development
x-pb-reviewed: 2026-12-26
---
Lean Software Development is a set of principles for developing software that Mary and Tom Poppendieck published as a book in 2003. Mary Poppendieck later wrote that it was presented as a theoretical framework for developing and evolving agile practices.[^backstory] It builds on [Lean](lean.md) and has its own list of principles and wastes.[^backstory][^petersen] It covers the whole path from a customer's need to the delivered software.[^backstory]

## At a glance

![Two time lines from a request: in the typical process, four short pieces of work are spread through a long wait before release; in the lean one, the same amount of work is released after a short wait, a small buffer replaces the backlog, and requests beyond capacity are refused](lean-software-development.svg)

Time runs from left to right, and both lines carry the same amount of hands-on work (blue). The pale amber band is the whole time from request to release. A 2019 essay puts the flow efficiency of a typical software development process, working time divided by total time, at around 10%, and says a lean one should be over 50%.[^grown-up] The arc runs from the request to the release, where customers can first respond to the result. On the lean line, work is accepted only as fast as it is finished, and a request beyond that is refused at once.[^grown-up]

## Words used here

| Word | What it means here |
|---|---|
| Waste | In the 2019 essay's account of lean, extra work that does not add value.[^grown-up] The software kinds include partially done work, extra features and delays.[^petersen] |
| Flow efficiency | Working time divided by total time.[^grown-up] **Our reading:** it says how long work waits, and not how busy people are. |
| Pull system | Accepting work only at the rate items are completed, with at most a small buffer.[^grown-up] |
| Friction | The word Mary Poppendieck preferred by 2019 for much the same thing as waste.[^grown-up] |
| Value stream maps | **Our reading:** drawings of each step and wait between a request and its delivery. |

## Where it comes from

In a 2001 essay, Mary Poppendieck described how a video cassette plant where she worked, facing Japanese competition, switched to pull scheduling. She summed up lean manufacturing and Total Quality Management as ten rules, argued that agile methods had in effect applied them to software, and called the result Lean Programming.[^programming]

The 2003 book, *Lean Software Development*, merged lean manufacturing principles with agile practices and product development thinking, particularly Donald Reinertsen's *Managing the Design Factory*. The essay says the practices that emerged were aimed at the flaws of the prevailing methods. One of the biggest was sequential development, which left testing and integration to the end. The book's seven principles were:[^backstory]

1. "Eliminate waste"
2. "Amplify learning"
3. "Decide as late as possible"
4. "Deliver as fast as possible"
5. "Empower the team"
6. "Build quality in"
7. "See the whole"

In 2019, Mary Poppendieck listed six characteristics that she had observed in lean organizations and would consider "first principles": customer focus, rapid flow, systematic learning, built-in quality, respect for people, and a long-term, whole-system view.[^grown-up]

This page rests on Mary Poppendieck's essays and on studies. The book's own text was not read.

**How it differs from Lean.** The 2015 essay says lean software development might be considered a subset of lean product development, built on the same principles. It says the practices of development differ from those of production, and that moving factory practices into development has led to some disastrous results. Production aims to reduce variation, while development needs to create it in order to learn.[^backstory]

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

## How it goes wrong

- **Following the plan and measuring the variance.** The 2015 essay says this practice does not allow for learning.[^backstory]
- **"Right the first time" read as a frozen specification.** The 2019 essay says early attempts to apply lean tools in software development often used "Get it Right the First Time" to insist on a complete, unchangeable description before the project started.[^grown-up] The 2001 essay tells of a government contract that required sign-off on an external design document before coding could begin. The users took two months to approve it.[^programming]
- **A backlog that only grows.** Many organizations accept more than they finish and then prioritize the pile again and again.[^grown-up]
- **The change does not last.** Petersen summarizes a study by Middleton of two teams: they could not sustain the lean method because of the hierarchy, traditional promotion patterns and fear of forcing errors into the open.[^petersen]

## How to adopt it

1. Take one recent change and write down when it was requested and when it was released. Divide the hours of work on it by the total hours between those two points.[^backstory][^grown-up]
2. Count how many items reach production in a week or a month, and stop accepting more than that.[^grown-up]
3. Answer each new request quickly with a promise date you can keep, or with "no".[^grown-up]
4. Integrate into the main branch often with automated tests, and fix a broken main branch before anything else.[^grown-up]
5. **Our reading:** after each release, check whether it got the result the requester wanted, and let that answer choose the next item.

## How it relates

[Lean](lean.md) is the wider body of thought that started in manufacturing. This page covers the Poppendiecks' translation of it into software.[^backstory] Use this page when the question is about code, releases and product teams.

The [Kanban Method](kanban-method.md) gave teams a visual way to limit work in progress and raise flow efficiency.[^backstory] [Continuous Delivery](continuous-delivery.md) supplies the pipeline that the 2019 essay calls the technical enabler of lean in software.[^grown-up] The 2001 essay saw [Extreme Programming](extreme-programming.md) as one of the agile methods that had already applied lean rules in effect.[^programming]

Mary Poppendieck is critical of [Scrum](scrum.md). The 2019 essay says its unlimited backlogs, relatively long iterations, proxy product owners and silence on technical disciplines earn it a "not recommended" rating for lean practitioners today.[^grown-up]

## What changes with AI

The essays read for this page do not discuss AI that writes code. The 2019 essay mentions artificial intelligence only in passing.[^grown-up]

- A 2026 preprint follows 802 developers at one software company that set out to double merged pull requests per engineer with AI. It reached the target in the tenth month.[^he-2026]
- In the same study, load per reviewer doubled, and the share of pull requests with a written human comment fell from about 39% to 21%. The company closed the gap by routing review to automation.[^he-2026]
- Its authors describe one AI-forward company with uncapped tool budgets and say their estimates are better read as an upper bound than as an industry average.[^he-2026]
- **Our reading:** the study was not about Lean Software Development, but we would count code that waits for review as what the method calls partially done work. A team using agents can limit what it starts to what it can review, and measure time from request to release rather than pull requests merged. For the queue arithmetic, a 2022 essay gives waiting time as the number of items in a length-limited, first-in, first-out queue divided by the average completion rate.[^demand]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^programming]: Mary Poppendieck (2001). [Lean Programming (first published in Software Development Magazine, 2001)](https://www.leanessays.com/2010/11/lean-programming.html). Primary source, accessed 2026-12-26.

[^backstory]: Mary Poppendieck (2015). [Lean Software Development: The Backstory](https://www.leanessays.com/2015/06/lean-software-development-history.html). Primary source, accessed 2026-12-26.

[^grown-up]: Mary Poppendieck (2019). [Grown-Up Lean](https://www.leanessays.com/2019/07/grown-up-lean.html). Primary source, accessed 2026-12-26.

[^demand]: Mary Poppendieck (2022). [When Demand Exceeds Capacity](https://www.leanessays.com/2022/06/when-demand-exceeds-capacity.html). Primary source, accessed 2026-12-26.

[^petersen]: Kai Petersen (2010). [Implementing Lean and Agile Software Development in Industry (doctoral dissertation)](https://www.diva-portal.org/smash/get/diva2:835490/FULLTEXT01.pdf). Field study or report, accessed 2026-12-26.

[^sedano]: Todd Sedano (n.d.). [Software Development Wastes](http://sedano.org/software-development-wastes/). Field study or report, accessed 2026-12-26.

[^he-2026]: Hao He, Shyam Agarwal, Yegor Denisov-Blanch, Pavel Azaletskiy, Sanmi Koyejo, Bogdan Vasilescu (2026). [AI Writes Faster Than Humans Can Review: A Longitudinal Study of an Enterprise 2x Mandate](https://arxiv.org/abs/2607.01904). Field study or report, accessed 2026-12-26.
