---
type: Comparison
title: Waterfall, V-model, W-model and Spiral
description: The four differ in when test work starts and in what decides the next step, so a mistake made in the requirements stays hidden for different lengths of time.
x-pb-id: sequential-life-cycles
x-pb-items: [waterfall-model, v-model, w-model, spiral-model]
x-pb-sources:
  - key: larman
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: boehm-1988
    title: A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)
    author: [Barry W. Boehm]
    year: 1988
    url: https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf
    kind: primary
    accessed: 2026-12-27
  - key: boehm-2000
    title: "Spiral Development: Experience, Principles, and Refinements, CMU/SEI-2000-SR-008, edited by Wilfred J. Hansen"
    author: Barry Boehm
    year: 2000
    url: https://resources.sei.cmu.edu/asset_files/SpecialReport/2000_003_001_13655.pdf
    kind: primary
    accessed: 2026-12-27
  - key: forsberg
    title: "The Relationship of System Engineering to the Project Cycle (1991 conference paper, reprinted by the Center for Systems Management with an addendum)"
    author: [Kevin Forsberg, Harold Mooz]
    year: 1991
    url: https://web.archive.org/web/20090227123750id_/http://www.csm.com/repository/model/rep/o/pdf/Relationship%20of%20SE%20to%20Proj%20Cycle.pdf
    kind: primary
    accessed: 2026-12-27
  - key: spillner
    title: "Management des Testprozesses von Anfang an: Das W-Modell"
    author: Andreas Spillner
    year: 2002
    url: https://dl.gi.de/server/api/core/bitstreams/e7bfdb42-3020-48c5-9306-a66f6ae586e6/content
    kind: primary
    accessed: 2026-12-27
  - key: kneuper-2018
    title: "Die geschichtliche Entwicklung des V-Modells (IUBH Discussion Papers, IT & Engineering 1/2018, in German)"
    author: Ralf Kneuper
    year: 2018
    url: https://www.econstor.eu/bitstream/10419/229134/1/iubh-dp-it2018-1.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: petersen
    title: "The Waterfall Model in Large-Scale Development (PROFES 2009)"
    author: [Kai Petersen, Claes Wohlin, Dejan Baca]
    year: 2009
    url: https://www.diva-portal.org/smash/get/diva2:835760/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: kasauli-2020
    title: "Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)"
    author: [Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa]
    year: 2020
    url: https://arxiv.org/abs/2106.11187
    kind: field
    accessed: 2026-12-27
  - key: suzuki
    title: Wモデルとは何か
    author: Mikio Suzuki
    year: 2012
    url: https://jasst.jp/symposium/jasst12tokyo/pdf/D4-1.pdf
    kind: field
    accessed: 2026-12-27
  - key: sebok
    title: Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)
    author: [David Endler, Mike Yokell, Garry Roedler]
    year: 2026
    url: https://sebokwiki.org/wiki/Sequential_Development_Approach
    kind: commentary
    accessed: 2026-12-27
  - key: ha-2025
    title: "Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)"
    author: [Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc]
    year: 2025
    url: https://arxiv.org/abs/2509.13942
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
The [waterfall model](../processes/waterfall-model.md) runs requirements, design, coding and testing as successive stages.[^larman] The [V-model](../processes/v-model.md) plans a check for each level when the level is defined.[^forsberg] The [W-model](../processes/w-model.md) runs testing as a process of its own beside development.[^spillner] The [spiral model](../processes/spiral-model.md) lets risk decide what a project does next.[^boehm-1988] **Our reading:** choose by the mistake you fear most. For requirements nobody can test, pick the W-model. For a doubt about what users need, or about whether a design can work, pick the spiral. When each level must show how it was checked, pick the V-model.

## At a glance

![The same project four times on one scale: waterfall starts tests in the testing stage, the V-model plans checks on the way down, the W-model has testers write cases beside development, and the spiral prototypes first; a vague wording and a wrong need are marked where each is found](sequential-life-cycles.svg)

**Our reading:** all four rows carry two mistakes made while the requirements are written: a sentence too vague to test, and a need that is read wrongly. The lines end where each is likely to be found, and the positions are a sketch with no measurement behind them. A wrong need survives every test that is derived from the document that holds it, so three rows find it only when users judge the result. The spiral finds it early only when someone has named it as a risk. In the V row, settling how each requirement will be verified while writing it lowers the chance of a vague one getting through.[^forsberg] In the waterfall row, the test work starts late because the row shows the single pass.

## Side by side

| Question | Waterfall | V-model | W-model | Spiral |
|---|---|---|---|---|
| What decides the next step? | The stage before it.[^larman] | The level above on the way down, the level below on the way up.[^forsberg] | The development step, with testing running beside it.[^spillner] | The risks that are still open.[^boehm-1988] |
| When does test work start? | **Our reading:** in the single pass, when the testing stage is reached. | Test philosophy and planning grow with the breakdown of the system.[^forsberg] | At the project's start: what a test needs is prepared during the step it will later check.[^spillner] | **Our reading:** when a risk calls for it. Risk also decides how much testing is enough.[^boehm-1988] |
| When can a wrong need come to light? | **Our reading:** in a single pass, when users try the result. | At validation by the user, after the system is built, unless early models or user evaluation off the core come first.[^forsberg] | **Our reading:** when users try the result, because the prepared tests repeat the documents. | Where users cannot say what they want until they see it, prototyping runs alongside requirements and architecture.[^boehm-2000] |
| How does a late change travel? | In a case study at Ericsson, faults found late were hard to fix.[^petersen] | A change after preliminary design review should wait for a later release, or restart the whole V.[^forsberg] | The prepared test documents change with each requirement change.[^spillner] | The model accommodates rework and going back when new risks or better options appear.[^boehm-1988] |
| Who has to be there early? | **Our reading:** the people who approve each stage's documents, since the next stage builds on them. | Test, operation and manufacturing experts, or early gates are passed too soon.[^forsberg] | Testers, from the requirements review on.[^spillner] | The people who can commit money and time to each next step.[^boehm-2000] |
| How does it go hollow? | Late stages absorb delays and testing is cut.[^petersen] | Traceability falls behind, as in one study of agile teams inside a V-shaped process.[^kasauli-2020] | The testers' hours are left out of the plan, as in one account.[^suzuki] | A risk list that nobody acts on.[^boehm-2000] |

## Which one to pick

- **Our reading:** pick the waterfall when the requirements will not move and the people who check you want stage documents. A sequential approach suits stable requirements with regulatory, safety or contract duties.[^sebok]
- **Our reading:** pick the V-model when each level of the system needs its own check on record, as in hardware and software built together. Kneuper reports that many functional safety standards for software require or expect a V-shaped model.[^kneuper-2018]
- **Our reading:** pick the W-model when you already work level by level and testers join too late. It needs testers who can do more than copy requirements into test cases.[^suzuki]
- **Our reading:** pick the spiral when you cannot say yet whether the design will work or what users will accept. Someone must be able to find and rank risks, which the model relies on.[^boehm-1988]
- **Our reading:** do not pick the spiral as a name for a waterfall repeated in increments. The 2000 report names that among the most significant misconceptions about it.[^boehm-2000]

## How they relate

The left side of the Vee descends as in the waterfall, and the Vee then turns upward to integrate and verify.[^forsberg] Spillner asks for the V-model to be replaced, or at least extended, by the W-model.[^spillner] The spiral can choose a waterfall sequence when its assumptions hold.[^boehm-2000] An addendum to the V-model paper draws the spiral as the risk analysis and user evaluation done off the core of the V.[^forsberg]

**Our reading:** these links mean you can mix. A project can keep the V for its levels, take testers into the reviews as the W-model asks, and run a spiral-style prototype for the one part nobody understands.

## What the choice leaves open

- **Our reading:** none of the four tells you what is worth building. Each starts from needs that someone else has to state.
- **Our reading:** integration comes after programming in the waterfall, the V and the W, and the spiral leaves it to the sequence its risks select.
- A test case that only repeats its requirement finds little. Suzuki calls writing test cases that way an anti-pattern of the W-model.[^suzuki]
- **Our reading:** the studies cited for these four do not put teams of people through the same project under two of them. One preprint compared waterfall and V-model workflows run by LLM agents, on small projects.[^ha-2025]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^larman]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (technical report USC-CSE-88-500)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^boehm-2000]: Barry Boehm (2000). [Spiral Development: Experience, Principles, and Refinements, CMU/SEI-2000-SR-008, edited by Wilfred J. Hansen](https://resources.sei.cmu.edu/asset_files/SpecialReport/2000_003_001_13655.pdf). Primary source, accessed 2026-12-27.

[^forsberg]: Kevin Forsberg, Harold Mooz (1991). [The Relationship of System Engineering to the Project Cycle (1991 conference paper, reprinted by the Center for Systems Management with an addendum)](https://web.archive.org/web/20090227123750id_/http://www.csm.com/repository/model/rep/o/pdf/Relationship%20of%20SE%20to%20Proj%20Cycle.pdf). Primary source, accessed 2026-12-27.

[^spillner]: Andreas Spillner (2002). [Management des Testprozesses von Anfang an: Das W-Modell](https://dl.gi.de/server/api/core/bitstreams/e7bfdb42-3020-48c5-9306-a66f6ae586e6/content). Primary source, accessed 2026-12-27.

[^kneuper-2018]: Ralf Kneuper (2018). [Die geschichtliche Entwicklung des V-Modells (IUBH Discussion Papers, IT & Engineering 1/2018, in German)](https://www.econstor.eu/bitstream/10419/229134/1/iubh-dp-it2018-1.pdf). Commentary, accessed 2026-12-27.

[^petersen]: Kai Petersen, Claes Wohlin, Dejan Baca (2009). [The Waterfall Model in Large-Scale Development (PROFES 2009)](https://www.diva-portal.org/smash/get/diva2:835760/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^kasauli-2020]: Rashidah Kasauli, Eric Knauss, Joyce Nakatumba-Nabende, Benjamin Kanagwa (2020). [Agile Islands in a Waterfall Environment: Requirements Engineering Challenges and Strategies in Automotive (EASE 2020 paper, read as the arXiv copy)](https://arxiv.org/abs/2106.11187). Field study or report, accessed 2026-12-27.

[^suzuki]: Mikio Suzuki (2012). [Wモデルとは何か](https://jasst.jp/symposium/jasst12tokyo/pdf/D4-1.pdf). Field study or report, accessed 2026-12-27.

[^sebok]: David Endler, Mike Yokell, Garry Roedler (2026). [Sequential Development Approach (Guide to the Systems Engineering Body of Knowledge)](https://sebokwiki.org/wiki/Sequential_Development_Approach). Commentary, accessed 2026-12-27.

[^ha-2025]: Duc Minh Ha, Phu Trac Kien, Tho Quan, Anh Nguyen-Duc (2025). [Evaluating Classical Software Process Models as Coordination Mechanisms for LLM-Based Software Generation (preprint)](https://arxiv.org/abs/2509.13942). Field study or report, accessed 2026-12-27.
