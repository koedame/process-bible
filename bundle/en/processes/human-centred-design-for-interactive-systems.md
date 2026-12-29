---
type: Process
title: Human-centred design for interactive systems (ISO 9241-210)
description: An international standard that asks a team to understand the context of use, set user requirements, design and evaluate with users, and repeat where needed.
x-pb-id: human-centred-design-for-interactive-systems
x-pb-aliases: ["ISO 9241-210", "Human-centered design (HCD)"]
x-pb-kind: standard
x-pb-layer: deciding-what
x-pb-origin:
  by: [ISO]
  year: 2010
  source: iso-data
x-pb-relations:
  - to: design-thinking
    type: alternative-to
    note: Both work through user research, making, evaluation and iteration, and a study calls that core widely shared.
  - to: scrum
    type: used-with
    note: NIST writes that human-centred design works as part of other development lifecycles, agile ones among them.
x-pb-solves:
  - problem: user-needs-unknown
    how: It asks a team to understand the context of use, and a study reports that regular usability tests in one team reduced negotiation.
    evidence: field
    source: klip-2026
  - problem: requirements-unstatable
    how: Evaluation with users can send the work back to revise the user requirements.
    evidence: reading
x-pb-does-not-solve:
  - problem: usability-problems-stay
    how: Evaluating does not give a team the mandate to act, and a study of a Dutch government programme found that early on, acting on user needs was harder than understanding them.
    evidence: field
    source: klip-2026
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Understanding the context of use comes before the user requirements are specified.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The approach involves users throughout design and development, not only at milestones.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: An evaluation that reopens the requirements meets a scope that is already agreed.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2022 NIST publication on bias in AI outlines what a human-centred design method for AI systems, based on the standard, could comprise.
  source: sp-1270
x-pb-sources:
  - key: iso-data
    title: "ISO Open Data, deliverables metadata (the records for ISO 13407:1999, ISO 9241-210:2010 and ISO 9241-210:2019)"
    author: ISO
    year: 2026
    url: https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv
    kind: primary
    accessed: 2026-12-27
  - key: icom-2010
    title: "(Qualitäts-) Standards für Usability Professionals – welche sind das eigentlich? (i-com, in German)"
    author: Thomas Geis, Britta Hofmann, Christian Bogner and Knut Polkehn
    year: 2010
    url: https://germanupa.de/sites/default/files/2021-11/icomqualitaets-standards-usability-professionals.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: procontext-2019
    title: "Neues aus der Normung im Fachgebiet Usability / UX (webinar handout, in German)"
    author: Guido Tesch (ProContext Consulting)
    year: 2019
    url: https://www.procontext.de/aktuelles/images/posts2019/neues-aus-der-normung_webinar-german-upa_handout.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: sp-1270
    title: "Towards a Standard for Identifying and Managing Bias in Artificial Intelligence (NIST Special Publication 1270)"
    author: Reva Schwartz et al.
    year: 2022
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: nist-hcd
    title: "Human Centered Design (HCD)"
    author: NIST
    year: 2021
    url: https://www.nist.gov/itl/iad/human-centered-technologies/human-factors-human-centered-design
    kind: commentary
    accessed: 2026-12-27
  - key: nistir-7741
    title: "NIST Guide to the Processes Approach for Improving the Usability of Electronic Health Records (NISTIR 7741)"
    author: Robert M. Schumacher and Svetlana Z. Lowry
    year: 2010
    url: https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7741.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: klip-2026
    title: "From lab to line: mechanisms for anchoring human-centred design in public policy and service development (DRS2026)"
    author: Maike Klip and Jasper van Kuijk
    year: 2026
    url: https://www.diva-portal.org/smash/get/diva2:2081230/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: chavarria-2026
    title: "User Involvement in Robotic Wheelchair Development: A Decade of Limited Progress, a narrative review (preprint)"
    author: Mario Andres Chavarria et al.
    year: 2026
    url: https://arxiv.org/abs/2603.26543
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use." }
x-pb-reviewed: 2026-12-27
---
ISO 9241-210 is a standard for the human-centred design of interactive systems. According to ISO, it gives requirements and recommendations on human-centred design principles and activities for computer-based interactive systems throughout their life cycle, and its intended readers manage design processes.[^iso-data] In words NIST quotes from the 2010 edition, the approach "aims to make systems usable and useful by focusing on the users, their needs and requirements".[^nist-hcd]

Of the standard itself we have read only the scope statement that ISO publishes in its open data, and what others quote or reproduce from it. Besides that record, NIST publications and studies, this page draws on two German accounts: a 2010 article co-authored by Thomas Geis and a 2019 handout from a firm Geis founded.[^icom-2010][^procontext-2019]

## At a glance

![Planning and four activities on a time axis, with users involved across the four, and three dashed returns from evaluation to the design, the requirements or the context of use before a final gate](human-centred-design-for-interactive-systems.svg)

The team plans the work, then understands the context of use, specifies user requirements, produces design solutions and evaluates the design.[^klip-2026][^procontext-2019] Evaluation can send the work back to the design, to the requirements or to the context of use, and the cycle ends when the designed solution meets the user requirements.[^sp-1270][^procontext-2019] Users are involved throughout, and the process may start at different points.[^sp-1270][^klip-2026]

## Words used here

| Word | What it means here |
|---|---|
| Context of use | The users, their tasks and their environments, which the team has to understand explicitly.[^sp-1270] For AI systems, NIST also counts the organization that develops the system and the wider society where it runs.[^sp-1270] |
| User requirements | What the design has to meet for its users, derived from the context of use.[^icom-2010] **Our reading:** they are not the same as a list of requested features. |
| Evaluation | Checking the design, which can send the work back to the design, the requirements or the context of use.[^sp-1270][^procontext-2019] |
| Iteration | Going back to an earlier activity until the designed solution meets the user requirements.[^sp-1270][^procontext-2019] **Our reading:** an agile reader may take it for a fixed time box, which it is not here. |

## Where it comes from

ISO's records show three steps. ISO 13407:1999, on human-centred design processes, was replaced by ISO 9241-210:2010, published on 3 March 2010. That was replaced by the second edition, ISO 9241-210:2019, published on 4 July 2019, for which the records list no replacement.[^iso-data] The committee responsible is ISO/TC 159/SC 4.[^iso-data] The dates, replacement links, committee and scope statement come from the ISO Open Data deliverables metadata, made available by ISO under the [ODC Attribution License (ODC-By) 1.0](https://opendatacommons.org/licenses/by/1-0/).

A 2010 NIST guide cites a 2009 final draft of ISO 9241-210 and notes that it was formerly known as 13407.[^nistir-7741]

Thomas Geis co-authored a 2010 article whose author note says he had worked in DIN, ISO and DATech standards bodies since 1993.[^icom-2010] The article says the German edition of part 210 replaces that of 13407 at the start of 2010, while the 2019 handout dates that German edition to 2011.[^icom-2010][^procontext-2019] The article lists four activities in the standard: analyse the context of use, derive user requirements, find solutions on that basis and test them against the requirements.[^icom-2010]

For the 2019 edition, a webinar handout from ProContext, Geis's firm, names him as its editor. Its author is Guido Tesch, a consultant at the firm.[^procontext-2019] Its before-and-after figures change, in our translation from German, "test solutions against user requirements" to "evaluate solutions". The newer figure labels the returns "iterate when necessary".[^procontext-2019]

NIST SP 1270 lists what human-centred design involves under the 2019 edition: an explicit understanding of users, tasks and environments; users involved throughout; design driven and refined by evaluation; iteration; the whole user experience; and a team with several disciplines and perspectives.[^sp-1270] A NIST web page lists the same six points but attributes them to ISO 9241-110, and quotes the 2010 edition of part 210.[^nist-hcd]

## What it solves

- **Guessing how people work.** One activity is to understand the context of use, and users are involved during design and development.[^sp-1270] In a Dutch government programme that set out to apply human-centred design, one team ran usability tests every three weeks and shared the results weekly. The study reports that policy-makers and IT developers came to base decisions on user evidence, which reduced negotiation and prevented discussions dominated by organizational interests.[^klip-2026]
- **Designs that miss what users need.** NIST writes that human-centred design works to create more usable products, which reduces the risk that a system under-delivers, harms users or fails.[^sp-1270]
- **Our reading:** it gives a buyer and a supplier a shared list of activities and principles to ask about.

## What it does not solve

- **Which methods to use.** ISO's scope statement for the 2019 edition says the standard does not cover methods and techniques in detail, does not address health or safety in detail, and does not address every aspect of project management.[^iso-data]
- **How to do it inside an organization.** A 2026 study that used the standard as its lens says it does not specify how to implement the approach within government organizations.[^klip-2026] The handout from the 2019 editor's firm marks part 210 as only an introduction to running the approach in a project, and places the wider processes in ISO 9241-220.[^procontext-2019]
- **Acting on what was learned.** In the same programme, early observations showed that acting on user needs was a bigger challenge than understanding them. Service teams lacked the authority to adjust regulations. The study says the programme then built a mandate for itself.[^klip-2026]
- **Our reading:** it does not replace a development process. NIST writes that human-centred design works as part of other lifecycles, including waterfall, spiral and agile ones.[^sp-1270]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody knows yet what users need | fits | **Our reading:** understanding the context of use is one of its activities, next to specifying requirements. |
| Users can be reached only at milestones | strains | **Our reading:** the approach wants them involved throughout. |
| Scope is fixed by a contract | strains | **Our reading:** an evaluation may reopen requirements that are already agreed. |
| A large organization with separate policy, IT and service units | strains | A study of one Dutch multi-agency government programme reports barriers from mandate, staff turnover and split responsibilities.[^klip-2026] |

## Strengths and weaknesses

- **Strength:** it fits beside other ways of working. NIST names waterfall, spiral and agile lifecycles.[^sp-1270]
- **Our reading:** evaluation can reopen any of the three earlier activities, so a wrong reading of the context need not stay in the design. NIST's copy of the standard's diagram and the handout's figure both show those returns.[^sp-1270][^procontext-2019]
- **Our reading:** a team working from summaries may get differing accounts. Two NIST documents attribute the six principles differently.[^sp-1270][^nist-hcd]
- **Our reading:** records of use are thin. We found no study that compares teams that follow the standard with teams that do not. The Dutch study is one programme, with one researcher embedded in it, and its authors call the findings exploratory.[^klip-2026]
- **Our reading:** a weakness is that it asks for users and time to iterate throughout, while it leaves the choice of methods and the winning of authority to act to you.

## How it goes wrong

- **Users arrive only to evaluate.** A 2026 preprint reviews user involvement in robotic wheelchairs against principles shared by several design approaches. It reports that in its 23 included studies, involvement was mostly in testing and evaluation, and in most cases after key architectural decisions. In 15 of the 23, users took part only in evaluation.[^chavarria-2026]
- **The label without the users.** After a first screening, the same review excluded 27 of 50 papers, saying a substantial share of studies claiming participatory approaches gave no clear evidence of direct engagement with users with disabilities. None of the 23 it kept explicitly mentioned adherence to ISO 9241-210.[^chavarria-2026]
- **User involvement waits for internal agreement.** In the Dutch programme, teams wanted to align policy decisions first without citizens, which delayed their involvement.[^klip-2026]
- **Our reading:** watch for a plan that names one usability test near the end and no point where the requirements may change.

## How to adopt it

**Our reading:** a small version of the cycle has six steps.

1. Plan: name who the users are, which methods you will use, who does the work and when users take part.
2. Watch and interview users, and write down the context of use: who, which tasks, in what setting.
3. Write user requirements that a test can confirm or refute.
4. Make a design solution at the lowest fidelity that can answer the open question.
5. Test it with users. Record whether the gap is in the design, the requirements or the context, and go back there.
6. Stop when the design meets the user requirements, and say which users were not reached.

The handout from the 2019 editor's firm gives example outputs: user group profiles and personas for the context of use, then low-fidelity and high-fidelity prototypes, then usability test reports.[^procontext-2019]

NIST's guide for electronic health records shows the same habit for a related method, user-centred design: set user performance objectives, then test and adapt until the design meets them.[^nistir-7741]

## How it relates

[Design thinking](design-thinking.md) is another route through research, making and testing. The Dutch study calls that core widely shared, and chose the standard as its lens for its formality and auditability.[^klip-2026] [Scrum](scrum.md) sets a team's cadence, and NIST writes that the approach works inside agile lifecycles.[^sp-1270]

## What changes with AI

In 2022 NIST wrote that a human-centred design method for AI systems, based on the standard, could iteratively define the context of use, determine user and organizational requirements, develop the design and evaluate it.[^sp-1270] It stresses context of use, including the organization building the system and the wider society where it will run.[^sp-1270] The same publication calls research on combining the approach with how AI systems are built and deployed relatively recent.[^sp-1270]

**Our reading:** a generated screen or persona is not an evaluation with users. When AI produces design options quickly, fix in advance which of them users will try.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO 13407:1999, ISO 9241-210:2010 and ISO 9241-210:2019)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^icom-2010]: Thomas Geis, Britta Hofmann, Christian Bogner and Knut Polkehn (2010). [(Qualitäts-) Standards für Usability Professionals – welche sind das eigentlich? (i-com, in German)](https://germanupa.de/sites/default/files/2021-11/icomqualitaets-standards-usability-professionals.pdf). Commentary, accessed 2026-12-27.

[^procontext-2019]: Guido Tesch (ProContext Consulting) (2019). [Neues aus der Normung im Fachgebiet Usability / UX (webinar handout, in German)](https://www.procontext.de/aktuelles/images/posts2019/neues-aus-der-normung_webinar-german-upa_handout.pdf). Commentary, accessed 2026-12-27.

[^sp-1270]: Reva Schwartz et al (2022). [Towards a Standard for Identifying and Managing Bias in Artificial Intelligence (NIST Special Publication 1270)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf). Commentary, accessed 2026-12-27.

[^nist-hcd]: NIST (2021). [Human Centered Design (HCD)](https://www.nist.gov/itl/iad/human-centered-technologies/human-factors-human-centered-design). Commentary, accessed 2026-12-27.

[^nistir-7741]: Robert M. Schumacher and Svetlana Z. Lowry (2010). [NIST Guide to the Processes Approach for Improving the Usability of Electronic Health Records (NISTIR 7741)](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7741.pdf). Commentary, accessed 2026-12-27.

[^klip-2026]: Maike Klip and Jasper van Kuijk (2026). [From lab to line: mechanisms for anchoring human-centred design in public policy and service development (DRS2026)](https://www.diva-portal.org/smash/get/diva2:2081230/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^chavarria-2026]: Mario Andres Chavarria et al (2026). [User Involvement in Robotic Wheelchair Development: A Decade of Limited Progress, a narrative review (preprint)](https://arxiv.org/abs/2603.26543). Field study or report, accessed 2026-12-27.
