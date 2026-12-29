---
type: Process
title: Participatory Design
description: A commitment that the people a system will affect help design it and have a share in the decisions, with roots in Scandinavian work with trade unions.
x-pb-id: participatory-design
x-pb-kind: value-set
x-pb-layer: deciding-what
x-pb-aliases: [Co-operative Design, Cooperative Design, Collective Resource Approach]
x-pb-origin:
  by: [Scandinavian researchers, Nordic trade unions]
  year: 1970
  source: gregory
x-pb-relations:
  - to: human-centred-design-for-interactive-systems
    type: confused-with
    note: Our view is that both involve users, but involvement alone does not give the people affected the share in decisions that participatory design asks for.
  - to: design-thinking
    type: confused-with
    note: Our view is that a workshop or interview with users can inform a team without giving those users any say in what is decided.
x-pb-solves:
  - problem: user-needs-unknown
    how: People who do the work take part as co-designers, so their skills, including tacit knowledge, become a resource for the design.
    evidence: reading
    source: ehn
  - problem: requirements-unstatable
    how: In the Utopia project, graphic workers carried out page make-up and image processing on simulation equipment to develop their requirements in concrete form.
    evidence: origin
    source: coop
x-pb-does-not-solve:
  - problem: scope-priority-fights
    how: A shared say does not settle a dispute. The Utopia researchers report that management opposed the changes in work the union suggested, and the union opposed the technology management suggested.
    evidence: reading
    source: coop
  - problem: discovery-stops-at-delivery
    how: A paper reports that a follow-up of ten projects linked discontinued participation to short-term focus and to resources withdrawn when projects finished.
    evidence: field
    source: olsson
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: The Utopia project used it to work toward tools for a technology that was only emerging.
    evidence: reading
    source: coop
  - when: { cost-of-late-change: high }
    effect: fits
    why: Cheap mock-ups let the people affected object before anything expensive is built.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Learning from each other and trying designs together take repeated contact.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A say in the design means little if the scope was settled before the people affected arrived.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2023 review measured participatory AI projects against ideas from participatory design and other fields, and found that most consulted stakeholders without giving them much say.
  source: delgado
x-pb-sources:
  - key: coop
    title: "Co-operative Design: perspectives on 20 years with 'the Scandinavian IT Design Model' (NordiCHI 2000)"
    author: [Susanne Bødker, Pelle Ehn, Dan Sjögren, Yngve Sundblad]
    year: 2000
    url: https://www.nordichi.net/Proceedings2000/Keynote/01CoOp.pdf
    kind: primary
    accessed: 2026-12-27
  - key: ehn
    title: "Participation in Design Things (PDC 2008)"
    author: Pelle Ehn
    year: 2008
    url: https://www.diva-portal.org/smash/get/diva2:1408103/FULLTEXT01.pdf
    kind: primary
    accessed: 2026-12-27
  - key: gregory
    title: "Scandinavian Approaches to Participatory Design (International Journal of Engineering Education 19(1))"
    author: Judith Gregory
    year: 2003
    url: https://www.ijee.ie/articles/Vol19-1/IJEE1353.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: cpsr
    title: Participatory Design
    author: Computer Professionals for Social Responsibility
    year: n.d.
    url: http://cpsr.org/issues/pd
    kind: commentary
    accessed: 2026-12-27
  - key: goransdotter
    title: "Transitional Design Histories (doctoral dissertation, Umeå University), chapter 4"
    author: Maria Göransdotter
    year: 2020
    url: https://www.diva-portal.org/smash/get/diva2:1459618/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: olsson
    title: A participatory process supporting design of future work (Uppsala University)
    author: [Eva Olsson, Niklas Johansson, Jan Gulliksen, Bengt Sandblad]
    year: n.d.
    url: https://www.diva-portal.org/smash/get/diva2:1861612/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: gautam
    title: "p for political: Participation Without Agency Is Not Enough (PDC 2020)"
    author: [Aakash Gautam, Deborah Tatar]
    year: 2020
    url: https://arxiv.org/abs/2005.03534
    kind: field
    accessed: 2026-12-27
  - key: wacnik
    title: "Participatory Design: A Systematic Review and Insights for Future Practice"
    author: [Peter Wacnik, Shanna Daly, Aditi Verma]
    year: 2024
    url: https://arxiv.org/abs/2409.17952
    kind: field
    accessed: 2026-12-27
  - key: delgado
    title: "The Participatory Turn in AI Design: Theoretical Foundations and the Current State of Practice (EAAMO 2023)"
    author: [Fernando Delgado, Stephen Yang, Michael Madaio, Qian Yang]
    year: 2023
    url: https://arxiv.org/abs/2310.00907
    kind: field
    accessed: 2026-12-27
  - key: sloane
    title: Participation is not a Design Fix for Machine Learning
    author: [Mona Sloane, Emanuel Moss, Olaitan Awomolo, Laura Forlano]
    year: 2020
    url: https://arxiv.org/abs/2007.02423
    kind: commentary
    accessed: 2026-12-27
  - key: birhane
    title: "Power to the People? Opportunities and Challenges for Participatory AI (EAAMO 2022)"
    author: [Abeba Birhane, William Isaac, Vinodkumar Prabhakaran, et al.]
    year: 2022
    url: https://arxiv.org/abs/2209.07572
    kind: commentary
    accessed: 2026-12-27
  - key: mokryn
    title: "AI as Anchor: How Interview Sequencing Relates to the Appropriation of Synthetic Stakeholder Voices in Design Process (preprint)"
    author: [Osnat Mokryn, Oshrat Ayalon, Noga Dines, Orit Shaer]
    year: 2026
    url: https://arxiv.org/abs/2611.22740
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "It is a commitment about who takes part and who decides, with many possible methods; start with a method and agree what say the participants have." }
x-pb-reviewed: 2026-12-27
---
Participatory design holds that the people a system will affect should have a say in how it is designed.[^ehn] They work with designers as co-designers, and the approach grew out of Scandinavian efforts to extend democracy at work.[^ehn]

## At a glance

![Above, the people affected are asked once and the designers decide alone. Below, the two lines meet repeatedly and both pass the decision, with a dashed loop back to meet again, and use continues after the project ends](participatory-design.svg)

Time runs from left to right. In the top row the people affected hand over what they know once and then drop out. In the lower row they keep meeting the designers, learn from each other, try mock-ups and share the decision.[^coop][^gregory] The dashed loop stands for design that goes round again.[^gregory] Computer Professionals for Social Responsibility, which sponsored the field's biennial conferences from 1990, describes it as an approach that "places a premium on the active involvement of workplace practitioners" in design and decision-making.[^cpsr][^gregory] **Our reading:** the difference between the rows is who is present when something is decided. A workshop alone does not put a team in the lower row.

Four researchers from the Utopia project wrote in 2000 that low-tech prototyping and early design sessions with users had spread into general practice.[^coop] A 2003 overview by a researcher in the Oslo group that Kristen Nygaard founded says the Scandinavian approaches are set apart by political commitments rather than by particular methods.[^gregory]

## Words used here

| Word | What it means here |
|---|---|
| Co-designers | People a system will affect who take part in designing it.[^ehn] **Our reading:** being interviewed or testing a design is not enough to make someone one. |
| Mock-ups | Low-cost stand-ins, such as cardboard and paper, that people can handle and try out.[^coop] **Our reading:** they are not polished pictures of the finished screens. |

## Where it comes from

Its roots are in movements toward democratization at work in the Scandinavian countries, and in the 1970s joint decision-making about new technology became important there.[^ehn] The founding stance sided with stakeholders who had few resources, typically local trade unions, and expected controversy rather than consensus.[^ehn]

An early project of the Norwegian Iron and Metal Workers' Union with the Norwegian Computing Center is dated as begun in 1970 by one account and as running from 1971 to 1973 by another.[^gregory][^goransdotter] Later projects included DEMOS in Sweden, DUE in Denmark, Utopia with the Nordic graphic workers, and Florence with nurses in Norway.[^gregory][^goransdotter]

The Utopia project started in 1981 on the initiative of the Nordic labor unions for graphic workers.[^coop] Looking back at the 1980s, researchers in this tradition wrote that they had a strategy for socio-technical change but were weak on design methods.[^coop] In Utopia, graphic workers and researchers used mock-ups of cardboard and paper, picture slides and a workstation for prototypes.[^coop]

The approach has had several names, among them Collective Resource Approach and Cooperative Design.[^gregory] By 2000 the four Utopia authors wrote that they had "become more of designers than of politicians".[^coop]

## What it solves

- **Skills left out of the design.** Ehn gives a second reason besides democracy: making existing skills, including tacit knowledge, a resource in design. He judges it probably the strongest motive in many organizations in the long run.[^ehn]
- **People unable to state requirements.** In Utopia, a technology laboratory let graphic workers develop requirements and wishes by actually carrying out page make-up and image processing on simulation equipment.[^coop]
- **People with no say over what changes their work.** The third motive for user participation, after better knowledge and less resistance, is the right to take part in decisions likely to affect one's work.[^gregory]

The Utopia authors say its main results were less the pilot tool than experience and methods.[^coop] The union members came away knowing, at least as well as their employers, what to require of the new technology.[^coop]

## What it does not solve

- **A conflict of interests.** In the early 1980s the work led to no change in production: management opposed the union's proposals for work, and the union opposed management's technology.[^coop] The authors report contributions to changes in laws and agreements, although the work itself did not really become more "rewarding". By 2000, they write, production had changed in the direction the union and the workers had suggested.[^coop]
- **Power outside the room.** Gregory quotes Bjerknes and Bratteteig, writing in 1995. Cooperative design's focus on process, action and situatedness, they warn, "tends to disconnect the design process from the larger organisational context in which power is enacted". A democratic process does not always give a democratic result.[^gregory]
- **Lasting participation.** One paper reports that Clement and Van den Besselaar's follow-up of ten projects explained discontinued participation by the projects' short-term focus and by resources withdrawn when they finished.[^olsson]
- **Who gets to participate.** Citing Bjerknes and Bratteteig, a chapter of a 2020 dissertation notes that Utopia's choice to design with skilled workers also aimed to keep unskilled workers out of the trade.[^goransdotter]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Tools for a new technology are being shaped | fits | **Our reading:** it can help here. The Utopia project used it while graphic workstation technology was still emerging.[^coop] |
| Late changes are expensive | fits | **Our reading:** cheap mock-ups let people object before the costly part. |
| Users can be reached only at milestones | strains | **Our reading:** mutual learning needs repeated contact. |
| Scope is fixed before users join | strains | **Our reading:** there is little left for them to decide. |
| Participants do not feel able to act | strains | Researchers working with trafficking survivors in Nepal argue that the assumption of agency may not hold for vulnerable groups. They would build agency through small, personal interactions before asking for larger political participation.[^gautam] |
| A product spreads far beyond the people consulted | strains | Writing about machine learning, Sloane and coauthors argue that the value of consultation is diluted as a product scales past its original context.[^sloane] |

## Strengths and weaknesses

- **Strength:** it offers concrete ways to take part. Hands-on mock-ups, prototypes and organizational games replaced system descriptions, alongside activities such as future workshops.[^ehn]
- **Strength:** it treats disagreement as material. The 2003 overview names conflicts and contradictions as resources in design.[^gregory]
- **Weakness:** it takes time from people who have other jobs. In a later project with a Danish labor inspection service, the Utopia authors put much weight on training. They report that it was at times a problem to relieve participants of their normal workload.[^coop]
- **Weakness:** it is not always carried through. The Utopia authors wrote in 2000 that involving users early had become a standard most developers at least paid lip service to. When it was not followed, the usual reasons were time constraints and lack of insight, though they also saw inherent difficulties.[^coop]

## How it goes wrong

- **A friendly group that never meets the power.** The Utopia authors say that in a later project they occasionally worked with a group without much concern for its relationships in the organization. Perhaps, they add, this shows how easily a friendly atmosphere seduces everyone until the real power issues show up.[^coop]
- **Participation in name.** A 2022 paper notes a caution about "participation-washing", where efforts are mislabeled as participation, weakly executed, or use participants' voices to reach aims fixed in advance.[^birhane] **Our reading:** the sign is that nobody can name a decision the participants changed.
- **Consultation that becomes a performance.** Writing about city planning, Sloane and coauthors say required participation workshops can become performative, with experts not taking the recommendations into account.[^sloane]
- **Assuming involvement makes it fair.** A 2024 systematic review concludes: "Simply involving stakeholders does not automatically lead to an equitable design process or just outcomes."[^wacnik]

## How to adopt it

It is a commitment, so there is no single set of steps. **Our reading:** before picking a method, a team can do the following.

1. Name who the system affects, including people who will not use it and people whose work it may remove.
2. Say which decisions they share, which they only advise on and which are closed, and tell them.
3. Arrange paid working time for them, and agree this with whoever manages them.
4. Start by watching and learning each other's work, then try rough mock-ups before anything is built.
5. Record what changed because of them, and tell them when something they asked for is refused.
6. Decide who keeps listening and changing the system after the project ends.

The Utopia authors advise finding the right participants, tools, techniques and physical space. All groups should be able to make contributions that mean something to themselves and to the others. In some cases, they say, this requires a serious change of attitude.[^coop]

## How it relates

**Our reading:** [Contextual Design](contextual-design.md) also brings users into design, and the two are easily confused. [Human-centred design](human-centred-design-for-interactive-systems.md) and [design thinking](design-thinking.md) can be run with users involved while others keep every decision. Ask who can say no.

## What changes with AI

Delgado and coauthors analyzed 80 research papers that described their approach as participatory AI, and interviewed 12 of their authors.[^delgado] Most projects consulted stakeholders on narrow choices and gave them little say in the design.[^delgado] Of 68 that gathered preferences or values, 57 engaged the stakeholders only once, and none of the 80 let stakeholders rule out using AI, since all were defined as AI projects from the start.[^delgado]

The same review found projects using stand-ins for stakeholders, including models trained on their preferences. It warns that stand-ins may not speak for others, go-betweens may leave some voices out, and models of preferences can go out of date. It also notes some researchers generating synthetic user data with language models.[^delgado]

A preprint studied eight student teams that used AI-simulated stakeholders alongside human interviews. A researcher found matching elements in the final designs for 39 of 43 prominent concerns from humans and 22 of 32 from the simulations.[^mokryn] Twelve concerns came from both sources, and the authors say the two rates are not evidence that one source is better.[^mokryn] It was one course, comparing two orders of holding the interviews.[^mokryn]

**Our reading:** AI can help people try a design sooner, for example by producing a rough prototype during a session. A simulated user cannot take a share in a decision or refuse one, so it does not replace the people affected. When the system being designed is an AI system, keep "should we build this at all" open to them.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^coop]: Susanne Bødker, Pelle Ehn, Dan Sjögren, Yngve Sundblad (2000). [Co-operative Design: perspectives on 20 years with 'the Scandinavian IT Design Model' (NordiCHI 2000)](https://www.nordichi.net/Proceedings2000/Keynote/01CoOp.pdf). Primary source, accessed 2026-12-27.

[^ehn]: Pelle Ehn (2008). [Participation in Design Things (PDC 2008)](https://www.diva-portal.org/smash/get/diva2:1408103/FULLTEXT01.pdf). Primary source, accessed 2026-12-27.

[^gregory]: Judith Gregory (2003). [Scandinavian Approaches to Participatory Design (International Journal of Engineering Education 19(1))](https://www.ijee.ie/articles/Vol19-1/IJEE1353.pdf). Commentary, accessed 2026-12-27.

[^cpsr]: Computer Professionals for Social Responsibility (n.d.). [Participatory Design](http://cpsr.org/issues/pd). Commentary, accessed 2026-12-27.

[^goransdotter]: Maria Göransdotter (2020). [Transitional Design Histories (doctoral dissertation, Umeå University), chapter 4](https://www.diva-portal.org/smash/get/diva2:1459618/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^olsson]: Eva Olsson, Niklas Johansson, Jan Gulliksen, Bengt Sandblad (n.d.). [A participatory process supporting design of future work (Uppsala University)](https://www.diva-portal.org/smash/get/diva2:1861612/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^gautam]: Aakash Gautam, Deborah Tatar (2020). [p for political: Participation Without Agency Is Not Enough (PDC 2020)](https://arxiv.org/abs/2005.03534). Field study or report, accessed 2026-12-27.

[^wacnik]: Peter Wacnik, Shanna Daly, Aditi Verma (2024). [Participatory Design: A Systematic Review and Insights for Future Practice](https://arxiv.org/abs/2409.17952). Field study or report, accessed 2026-12-27.

[^delgado]: Fernando Delgado, Stephen Yang, Michael Madaio, Qian Yang (2023). [The Participatory Turn in AI Design: Theoretical Foundations and the Current State of Practice (EAAMO 2023)](https://arxiv.org/abs/2310.00907). Field study or report, accessed 2026-12-27.

[^sloane]: Mona Sloane, Emanuel Moss, Olaitan Awomolo, Laura Forlano (2020). [Participation is not a Design Fix for Machine Learning](https://arxiv.org/abs/2007.02423). Commentary, accessed 2026-12-27.

[^birhane]: Abeba Birhane, William Isaac, Vinodkumar Prabhakaran, et al (2022). [Power to the People? Opportunities and Challenges for Participatory AI (EAAMO 2022)](https://arxiv.org/abs/2209.07572). Commentary, accessed 2026-12-27.

[^mokryn]: Osnat Mokryn, Oshrat Ayalon, Noga Dines, Orit Shaer (2026). [AI as Anchor: How Interview Sequencing Relates to the Appropriation of Synthetic Stakeholder Voices in Design Process (preprint)](https://arxiv.org/abs/2611.22740). Field study or report, accessed 2026-12-27.
