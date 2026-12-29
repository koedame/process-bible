# Human-centred design for interactive systems (ISO 9241-210)

`human-centred-design-for-interactive-systems` · standard · Deciding what to build · also called ISO 9241-210, Human-centered design (HCD)

An international standard that asks a team to understand the context of use, set user requirements, design and evaluate with users, and repeat where needed.

* This page as Markdown: https://process-bible.koeda.me/processes/human-centred-design-for-interactive-systems.md
* Origin: ISO, 2010
* Starter kit: nothing to start: A standard states requirements and recommendations; start from the activities and apply them inside the way of working you already use.
* With AI (re-evaluated): A 2022 NIST publication on bias in AI outlines what a human-centred design method for AI systems, based on the standard, could comprise.[^sp-1270]

## Words used here

| Word | What it means here |
|---|---|
| Context of use | The users, their tasks and their environments, which the team has to understand explicitly.[^sp-1270] For AI systems, NIST also counts the organization that develops the system and the wider society where it runs.[^sp-1270] |
| User requirements | What the design has to meet for its users, derived from the context of use.[^icom-2010] **Our reading:** they are not the same as a list of requested features. |
| Evaluation | Checking the design, which can send the work back to the design, the requirements or the context of use.[^sp-1270][^procontext-2019] |
| Iteration | Going back to an earlier activity until the designed solution meets the user requirements.[^sp-1270][^procontext-2019] **Our reading:** an agile reader may take it for a fixed time box, which it is not here. |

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

## How it goes wrong

- **Users arrive only to evaluate.** A 2026 preprint reviews user involvement in robotic wheelchairs against principles shared by several design approaches. It reports that in its 23 included studies, involvement was mostly in testing and evaluation, and in most cases after key architectural decisions. In 15 of the 23, users took part only in evaluation.[^chavarria-2026]
- **The label without the users.** After a first screening, the same review excluded 27 of 50 papers, saying a substantial share of studies claiming participatory approaches gave no clear evidence of direct engagement with users with disabilities. None of the 23 it kept explicitly mentioned adherence to ISO 9241-210.[^chavarria-2026]
- **User involvement waits for internal agreement.** In the Dutch programme, teams wanted to align policy decisions first without citizens, which delayed their involvement.[^klip-2026]
- **Our reading:** watch for a plan that names one usability test near the end and no point where the requirements may change.

## Problems it addresses

* `user-needs-unknown`: It asks a team to understand the context of use, and a study reports that regular usability tests in one team reduced negotiation. (a study or report)[^klip-2026]
* `requirements-unstatable`: **Our reading:** Evaluation with users can send the work back to revise the user requirements.

## Problems it is named as not solving

* `usability-problems-stay`: Evaluating does not give a team the mandate to act, and a study of a Dutch government programme found that early on, acting on user needs was harder than understanding them. (a study or report)[^klip-2026]

## The rows the chooser weighs

* Fits `requirements=unknown`: **Our reading:** Understanding the context of use comes before the user requirements are specified.
* Strains `customer-access=milestones-only`: **Our reading:** The approach involves users throughout design and development, not only at milestones.
* Strains `work-type=fixed-scope-contract`: **Our reading:** An evaluation that reopens the requirements meets a scope that is already agreed.

## Relations

* this alternative-to [Design Thinking (d.school five modes)](design-thinking.md): Both work through user research, making, evaluation and iteration, and a study calls that core widely shared.
* this used-with [Scrum](scrum.md): NIST writes that human-centred design works as part of other development lifecycles, agile ones among them.
* [Participatory Design](participatory-design.md) confused-with this: Our view is that both involve users, but involvement alone does not give the people affected the share in decisions that participatory design asks for.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^iso-data]: ISO (2026). [ISO Open Data, deliverables metadata (the records for ISO 13407:1999, ISO 9241-210:2010 and ISO 9241-210:2019)](https://isopublicstorageprod.blob.core.windows.net/opendata/_latest/iso_deliverables_metadata/csv/iso_deliverables_metadata.csv). Primary source, accessed 2026-12-27.

[^icom-2010]: Thomas Geis, Britta Hofmann, Christian Bogner and Knut Polkehn (2010). [(Qualitäts-) Standards für Usability Professionals – welche sind das eigentlich? (i-com, in German)](https://germanupa.de/sites/default/files/2021-11/icomqualitaets-standards-usability-professionals.pdf). Commentary, accessed 2026-12-27.

[^procontext-2019]: Guido Tesch (ProContext Consulting) (2019). [Neues aus der Normung im Fachgebiet Usability / UX (webinar handout, in German)](https://www.procontext.de/aktuelles/images/posts2019/neues-aus-der-normung_webinar-german-upa_handout.pdf). Commentary, accessed 2026-12-27.

[^sp-1270]: Reva Schwartz et al (2022). [Towards a Standard for Identifying and Managing Bias in Artificial Intelligence (NIST Special Publication 1270)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf). Commentary, accessed 2026-12-27.

[^nist-hcd]: NIST (2021). [Human Centered Design (HCD)](https://www.nist.gov/itl/iad/human-centered-technologies/human-factors-human-centered-design). Commentary, accessed 2026-12-27.

[^nistir-7741]: Robert M. Schumacher and Svetlana Z. Lowry (2010). [NIST Guide to the Processes Approach for Improving the Usability of Electronic Health Records (NISTIR 7741)](https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir7741.pdf). Commentary, accessed 2026-12-27.

[^klip-2026]: Maike Klip and Jasper van Kuijk (2026). [From lab to line: mechanisms for anchoring human-centred design in public policy and service development (DRS2026)](https://www.diva-portal.org/smash/get/diva2:2081230/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^chavarria-2026]: Mario Andres Chavarria et al (2026). [User Involvement in Robotic Wheelchair Development: A Decade of Limited Progress, a narrative review (preprint)](https://arxiv.org/abs/2603.26543). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
