---
type: Process
title: Design Sprint
description: A five-day process in which a small team turns a big challenge into a realistic prototype and watches customers react to it.
x-pb-id: design-sprint
x-pb-aliases: [Google Design Sprint]
x-pb-kind: workflow
x-pb-layer: deciding-what
x-pb-origin:
  by: [Jake Knapp]
  year: 2010
  source: gv
x-pb-relations:
  - to: design-thinking
    type: derived-from
    note: A 2024 preprint describes design sprints as rooted in design thinking.
  - to: sprint
    type: confused-with
    note: Both are called sprints; a Scrum Sprint repeats as the team's working cycle, and a Design Sprint is a five-day workshop on one challenge.
x-pb-solves:
  - problem: building-unwanted-things
    how: Customers react to a prototype on Friday, before the team builds and launches the product.
    evidence: origin
    source: gv
  - problem: prototype-too-slow
    how: The team sets aside one day, Thursday, to turn a storyboard into a realistic fake.
    evidence: reading
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: It expects knowledge of the context and user requirements before Monday, and its own customer contact comes on Friday.
    evidence: field
    source: larusdottir-2019
  - problem: discovery-stops-at-delivery
    how: It is one week on one challenge; the authors mention follow-up sprints and say customer interviews can be run at any time, but their guide sets no routine for either.
    evidence: reading
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: It is offered as a way to test a new idea before paying to create it.
    evidence: origin
    source: book-site
  - when: { cost-of-late-change: high }
    effect: fits
    why: Customer reactions arrive before the time and expense of the real thing are spent.
    evidence: origin
    source: book-site
  - when: { requirements: unknown }
    effect: strains
    why: One course study says background research on context and requirements should be done before the sprint starts.
    evidence: field
    source: larusdottir-2019
  - when: { customer-access: milestones-only }
    effect: strains
    why: Friday needs five target customers on a date fixed a few days ahead.
    evidence: reading
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Five blocked days are hard to protect for people who must answer urgent requests.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: The authors now offer it for deciding what to build as AI moves the cost of building toward zero.
  source: guide
x-pb-sources:
  - key: gv
    title: The Design Sprint
    author: GV
    year: n.d.
    url: https://www.gv.com/sprint/
    kind: primary
    accessed: 2026-12-27
  - key: guide
    title: "Design Sprint: How to solve big problems and test new ideas in just five days"
    author: [Jake Knapp, John Zeratsky]
    year: n.d.
    url: https://www.character.vc/guide/design-sprint
    kind: primary
    accessed: 2026-12-27
  - key: book-site
    title: "Sprint: How to Solve Big Problems and Test New Ideas in Just Five Days (the authors' page for the book)"
    author: Character Capital
    year: n.d.
    url: https://www.character.vc/sprint
    kind: primary
    accessed: 2026-12-27
  - key: larusdottir-2019
    title: "Balance Talking and Doing! Using Google Design Sprint to Enhance an Intensive UCD Course"
    author: [Marta Larusdottir, Virpi Roto, Jan Stage, Andrés Lucero, Ilja Šmorgun]
    year: 2019
    url: https://users.aalto.fi/~luceroa1/publications/2019/larusdottir19_balance.pdf
    kind: field
    accessed: 2026-12-27
  - key: housin-2021
    title: "The impact of Design Thinking in innovation: A case study at Scania IT (master's level thesis, KTH)"
    author: Mazin Housin
    year: 2021
    url: https://www.diva-portal.org/smash/get/diva2:1622350/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: rosala-2020
    title: How Well Discovery Phases Are Performed in UX Projects
    author: Maria Rosala
    year: 2020
    url: https://www.nngroup.com/articles/discoveries-in-industry-revealed/
    kind: field
    accessed: 2026-12-27
  - key: grange-2024
    title: "The Human-GenAI Value Loop in Human-Centered Innovation: Beyond the Magical Narrative (preprint)"
    author: [Camille Grange, Theophile Demazure, Mickael Ringeval, Simon Bourdeau, Cedric Martineau]
    year: 2024
    url: https://arxiv.org/abs/2407.17495
    kind: field
    accessed: 2026-12-27
x-pb-kit: design-sprint
x-pb-reviewed: 2026-12-27
---
The Design Sprint is GV's "five-day process for answering critical business questions through design, prototyping, and testing ideas" with customers.[^gv] A small team maps the problem, sketches solutions, decides between them, builds a prototype and tests it, one step a day.[^guide]

## At a glance

![A five-day time axis on which options widen and narrow; a gate on Wednesday lets through the one winning sketch drawn here, and an arc carries Monday's questions to five customers on Friday](design-sprint.svg)

The week runs from left to right, and height shows how many options are open. Monday gathers what the team and its experts know and narrows it to one target customer and moment. On Tuesday each person sketches a solution, and on Wednesday the Decider, the person with the say, chooses what gets tested.[^guide] The figure shows one winner; when winning ideas conflict, a team may prototype two or three rivals.[^guide] Thursday builds a realistic prototype, and Friday puts it in front of five target customers, after which the Decider settles the next step.[^guide] Recruiting those customers starts on Tuesday and runs beside the other work.[^gv][^guide] The long arc is the wait for an answer: the questions written on Monday meet customer reactions in the same week, without building and launching the product.[^gv][^guide]

## Words used here

| Word | What it means here |
|---|---|
| Decider | The person with the say, who chooses what gets tested and settles the next step.[^guide] |
| Prototype | Something built on Thursday that only has to be real enough to draw honest reactions, and is meant to be thrown away.[^guide] |
| Discovery | Early research on a problem.[^rosala-2020] **Our reading:** a design sprint does not stand in for it. |

## Where it comes from

Jake Knapp began running design sprints at Google in 2010. In 2012 he brought them to GV (Google Ventures), where colleagues added to the process. Michael Margolis, for one, found a way to get clear customer research results in a day.[^gv] A 2019 paper, drawing on the book, says Knapp had seen that group brainstorms felt exciting, yet the best ideas often came from people working alone on a hard problem against the clock.[^larusdottir-2019]

Knapp, John Zeratsky and Braden Kowitz set the method out in the book *Sprint*.[^larusdottir-2019] It was published in 2016.[^book-site] We did not read the book; we read the authors' and GV's public pages.

## What it solves

- **Spending months before anyone reacts.** GV presents the sprint as a shortcut to learning without building and launching.[^gv]
- **Debate that does not end.** GV says a sprint can short-circuit debate that keeps going round, and fit months of time into one week.[^gv]
- **Arguing over ideas nobody can see.** On Thursday the storyboard becomes a prototype that only has to be real enough to draw honest reactions.[^guide]
- **Our reading:** it forces a named person to choose, on a known day, between options that are written down side by side.

## What it does not solve

- **Learning who the users are.** In a course study, some students missed user involvement during the sprint. The authors say research on context and user requirements should be done before it starts.[^larusdottir-2019]
- **Thorough evaluation.** The same authors say the fifth day gives basic user testing, and that more thorough evaluation might be needed for better results.[^larusdottir-2019]
- **Our reading:** it does not build the product. The prototype is meant to be thrown away,[^guide] so the engineering estimate, the architecture and the release all come after Friday.
- **Our reading:** five interviews can show whether people understand and want something enough to try it during an interview. They cannot show how many will pay or keep using it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new idea, before money goes into creating it | fits | The authors offer it for seeing customer reactions first.[^book-site] |
| High stakes, too little time, or a team that is stuck | fits | These are the three cases the authors name.[^guide] |
| Nothing is known yet about users and their needs | strains | A course study says that research belongs before the sprint.[^larusdottir-2019] |
| Customers can be reached only at set milestones | strains | **Our reading:** Friday needs five of the right people, confirmed within days. |
| The team also handles urgent support | strains | **Our reading:** the authors ask for five full days[^guide], which interruptions will break. |

## Strengths and weaknesses

- **Strength:** the steps are spelled out, and each feeds the next. In a two-week design course, 19 students ran it in the first week. They rated the whole process above every other item they were asked about, and liked its detailed instructions and time limits.[^larusdottir-2019] These are ratings of the process. The paper does not assess the designs the students made.
- **Strength:** in one company case, a sprint on an internal IT service, based on the company's own format, which suggests four days, produced a prototype and a backlog that the team later followed. The thesis author facilitated that sprint and compared it with no other way of working, so it is not an independent test.[^housin-2021]
- **Weakness:** the authors say first-time teams in particular need all five days.[^guide] **Our reading:** for a team of seven, the largest the authors suggest, that is 35 person-days on one challenge.[^guide]
- **Weakness:** customers enter on the last day. After the course, many students reflected that user research before the sprint might have helped, and one felt that starting without it was like cheating.[^larusdottir-2019]
- **Evidence:** a 2019 online survey by Nielsen Norman Group asked about discovery, the early research on a problem. Of 249 practitioners, 24% said their last discovery phase included a design sprint. It was a convenience sample, and the figure does not say whether the sprints helped.[^rosala-2020]
- **Our reading:** how much a sprint improves outcomes is open. Of the studies cited here, only the course paper compares a year using a sprint with a year without one. It compares how students rated single methods, and calls that comparison indicative.[^larusdottir-2019]

## How it goes wrong

- **No Decider in the room.** The authors warn that without one, decisions will not stick.[^guide] If the Decider cannot join the entire sprint, they ask for a delegate who can.[^guide]
- **Used in place of discovery.** Nielsen Norman Group's author warns that cutting discovery short, or swapping it for a design sprint, may leave some teams starting design from solution ideas that rest on no real problem.[^rosala-2020]
- **A team unsure of its roles.** In the thesis's company case, participants were at first confused about their roles and worried about the time, and one suggestion was to skip the process and discuss a plan at once. By the second day, most concluded that the approach let them be more creative.[^housin-2021]
- **Our reading:** the prototype tests well and is treated as half-built software. Say on Monday that it will be thrown away.
- **Our reading:** the Decider's choice is treated as the test result. That choice picks what to test; Friday says how people reacted to it.

## How to adopt it

1. Choose a big challenge, and get a Decider who will take part or name a delegate.[^guide]
2. Recruit a team of seven or fewer with different skills, pick a facilitator, and block five full days.[^guide]
3. Before the week, do the background research on the users, their context and their requirements.[^larusdottir-2019]
4. Monday: set a long-term goal, list the questions, map the problem, hear experts, and choose a target.[^guide]
5. Tuesday: look at existing solutions, then have each person sketch alone. Start recruiting customers.[^guide]
6. Wednesday: critique the sketches, let the Decider choose, and draw a storyboard.[^guide]
7. Thursday: build the prototype, do a trial run of it and write the interview script. Friday: interview five customers while the team watches, then record the next step.[^guide]

## How it relates

[Design thinking](design-thinking.md) is the wider body of practice that a 2024 preprint says design sprints are rooted in.[^grange-2024] A [Sprint](sprint.md) in Scrum shares the name. It is the cycle a team works in all the time, while a Design Sprint is a one-week workshop on a single challenge.

## What changes with AI

The authors' guide says AI is pushing the cost of building products toward zero, and offers the sprint as a "method for deciding what to build and how to stand out from the competition". The guide gives no AI-specific steps.[^guide]

A preprint followed three sprints that used generative AI, at three organizations from April to November 2023. Their format differed from Knapp's: it gave the problem more time and spread over a few weeks. The practitioner who facilitated them was one of the research team.[^grange-2024]

- In the first sprint, ChatGPT as an extra team member needed a co-facilitator to run it, which appeared impractical, so later sprints used it as the facilitator's tool.[^grange-2024]
- It helped with summarizing, rewording and sorting. In the sprints, only people voted on which opportunities to pursue.[^grange-2024]
- Handling the volume of text and prompts during workshops stayed hard in the second sprint. The third turned to custom GPTs, each built for one task, to address such inefficiencies.[^grange-2024]
- The authors expect that shorter formats, which may skimp on framing and context, could gain less from generative AI.[^grange-2024]

**Our reading:** if a working-looking prototype now takes hours, the scarce parts of the week are a good question, the right five customers and a Decider's attention. Keep Friday's interviews with real people; the week is built to observe that reaction, and a model's guess is not an observation of it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^gv]: GV (n.d.). [The Design Sprint](https://www.gv.com/sprint/). Primary source, accessed 2026-12-27.

[^guide]: Jake Knapp, John Zeratsky (n.d.). [Design Sprint: How to solve big problems and test new ideas in just five days](https://www.character.vc/guide/design-sprint). Primary source, accessed 2026-12-27.

[^book-site]: Character Capital (n.d.). [Sprint: How to Solve Big Problems and Test New Ideas in Just Five Days (the authors' page for the book)](https://www.character.vc/sprint). Primary source, accessed 2026-12-27.

[^larusdottir-2019]: Marta Larusdottir, Virpi Roto, Jan Stage, Andrés Lucero, Ilja Šmorgun (2019). [Balance Talking and Doing! Using Google Design Sprint to Enhance an Intensive UCD Course](https://users.aalto.fi/~luceroa1/publications/2019/larusdottir19_balance.pdf). Field study or report, accessed 2026-12-27.

[^housin-2021]: Mazin Housin (2021). [The impact of Design Thinking in innovation: A case study at Scania IT (master's level thesis, KTH)](https://www.diva-portal.org/smash/get/diva2:1622350/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^rosala-2020]: Maria Rosala (2020). [How Well Discovery Phases Are Performed in UX Projects](https://www.nngroup.com/articles/discoveries-in-industry-revealed/). Field study or report, accessed 2026-12-27.

[^grange-2024]: Camille Grange, Theophile Demazure, Mickael Ringeval, Simon Bourdeau, Cedric Martineau (2024). [The Human-GenAI Value Loop in Human-Centered Innovation: Beyond the Magical Narrative (preprint)](https://arxiv.org/abs/2407.17495). Field study or report, accessed 2026-12-27.
