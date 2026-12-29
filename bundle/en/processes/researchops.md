---
type: Process
title: ResearchOps
description: The people, mechanisms and strategies that support user research, from recruiting participants to consent, data and past findings.
x-pb-id: researchops
x-pb-kind: practice
x-pb-layer: scaling
x-pb-aliases: [Research Operations, ReOps]
x-pb-origin:
  by: [ResearchOps Community]
  year: 2018
  source: reops-about
x-pb-relations:
  - to: designops
    type: part-of
    note: NN/g calls ResearchOps a specialized area of DesignOps. The ResearchOps Community describes it on its own terms.
x-pb-solves:
  - problem: manual-chores-crowd-out-work
    how: A UK government discovery named recruitment, device management, administration and similar support that might help researchers run their projects.
    evidence: field
    source: gds-2019
  - problem: shared-practice-lost
    how: A shared manual gives researchers common guidance on recruitment, consent and data protection.
    evidence: field
    source: defra-manual
x-pb-does-not-solve:
  - problem: usability-problems-stay
    how: A well-kept library makes a finding easier to find, but does not schedule the fix.
    evidence: reading
  - problem: discovery-stops-at-delivery
    how: Easier research is still optional for a team that only builds from its backlog.
    evidence: reading
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: NN/g says the work of scaling research often falls to existing research staff, and that ResearchOps can provide relief.
    evidence: field
    source: nn-reops
  - when: { team-count: one }
    effect: strains
    why: One team running occasional studies may not have enough repeated work to pay for a dedicated role.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: A Defra pilot that used AI in discovery had to adapt research recruitment, with updated consent forms for participants whose data AI would process.
  source: defra-ai
x-pb-sources:
  - key: reops-about
    title: About ResearchOps
    author: ResearchOps Community
    year: n.d.
    url: https://researchops.community/about/
    kind: primary
    accessed: 2026-12-27
  - key: nn-reops
    title: ResearchOps 101
    author: Kate Kaplan
    year: 2020
    url: https://www.nngroup.com/articles/research-ops-101/
    kind: commentary
    accessed: 2026-12-27
  - key: gds-2019
    title: Understanding research operations in government
    author: Jonathan Rodriguez
    year: 2019
    url: https://userresearch.blog.gov.uk/2019/05/30/understanding-research-operations-in-government/
    kind: field
    accessed: 2026-12-27
  - key: ho-2019
    title: "Getting meta in Research Operations: researching researchers"
    author: Lisa Perez
    year: 2019
    url: https://hodigital.blog.gov.uk/2019/09/19/getting-meta-in-research-operations-researching-researchers/
    kind: field
    accessed: 2026-12-27
  - key: ofsted-2020
    title: How we developed a simple user research library at Ofsted
    author: Salma Patel
    year: 2020
    url: https://userresearch.blog.gov.uk/2020/04/30/how-we-developed-a-simple-user-research-library-at-ofsted/
    kind: field
    accessed: 2026-12-27
  - key: dfe-2020
    title: "Covid-19 and beyond – why we’re hiring a research operations lead"
    author: Tom Adams
    year: 2020
    url: https://dfedigital.blog.gov.uk/2020/10/09/research-operations/
    kind: field
    accessed: 2026-12-27
  - key: nn-repos
    title: Why Research Repositories Fail and How to Get Them Right
    author: Maria Rosala
    year: 2024
    url: https://www.nngroup.com/articles/why-repositories-fail/
    kind: field
    accessed: 2026-12-27
  - key: defra-manual
    title: Why we built a user research manual (and why it matters more than you think)
    author: Jason Stockwell
    year: 2025
    url: https://defradigital.blog.gov.uk/2025/08/21/why-we-built-a-user-research-manual-and-why-it-matters-more-than-you-think/
    kind: field
    accessed: 2026-12-27
  - key: defra-ai
    title: Using AI to accelerate delivery during the discovery phase
    author: [Jenny Taylor, Zoe Wilkins, Chris Leo]
    year: 2025
    url: https://defradigital.blog.gov.uk/2025/09/18/using-ai-to-accelerate-delivery-during-the-discovery-phase/
    kind: field
    accessed: 2026-12-27
  - key: ukgov-ai-2025
    title: "One Big Thing 'AI for All' is live"
    author: Government Reform
    year: 2025
    url: https://moderncivilservice.blog.gov.uk/2025/10/14/one-big-thing-ai-for-all-is-live/
    kind: commentary
    accessed: 2026-12-27
  - key: nn-ai-tools
    title: The Methodological Problems Hiding in Your Research Tools
    author: Maria Rosala
    year: 2026
    url: https://www.nngroup.com/articles/research-tool-problems/
    kind: commentary
    accessed: 2026-12-27
  - key: candello-2025
    title: "The Emerging Use of GenAI for UX Research in Software Development: Challenges and Opportunities"
    author: [Heloisa Candello, Werner Geyer, Siya Kunde, Michael Muller, Daita Sarkar, Jessica He, Mariela Claudia Lanza, Carlos Rosemberg, Gord Davison, Lisa Pelletier]
    year: 2025
    url: https://arxiv.org/abs/2512.15944
    kind: field
    accessed: 2026-12-27
x-pb-kit: researchops
x-pb-reviewed: 2026-12-27
---
ResearchOps, short for research operations, supports the people who do user research. The ResearchOps Community defines it as "the people, mechanisms, and strategies that set user research in motion."[^reops-about] It covers the recurring work around studies, so that each study does not set it up again.[^nn-reops]

## At a glance

![Two studies start and end above two lasting lines, one holding participants, consent rules and tools, the other a research library that passes what the first study found to the second](researchops.svg)

The figure reads from left to right. Studies are bounded, while the participant panel, the rules, the tools and the library stay. The second study draws on the same panel and starts from what the first one found, the reuse that NN/g describes.[^nn-reops] NN/g names six areas: participants, governance, knowledge, tools, competency and advocacy.[^nn-reops]

Teams in several UK government departments have written about running it.[^ho-2019][^dfe-2020][^defra-manual] **Our reading:** they describe what was set up, and none of them compares research quality with and without it.

## Words used here

| Word | What it means here |
|---|---|
| Participant | **Our reading:** a person who takes part in a research study, usually a user or possible user of the service. |
| Panel | **Our reading:** a standing group of people who can be asked to take part in studies. |
| Repository | A store of research that lets more people find and use earlier findings.[^nn-repos] **Our reading:** this is not a code repository. Some accounts on this page say library. |
| Governance | The rules for consent, privacy and how information is stored.[^nn-reops] **Our reading:** it does not mean how the organization is run. |
| Secondary research | **Our reading:** answering a question from research already done, without running a new study. |

## Where it comes from

The ResearchOps Community says it arrived at its definition after a global series of workshops in 2018, and calls the field an "emergent consequence of knowledge work at scale".[^reops-about] It sets out eight pillars, among them recruitment and administration, data and knowledge management, governance, and tools and infrastructure.[^reops-about] It also notes that not everyone in ResearchOps is a researcher: recruiters and research librarians work in it too.[^reops-about] **Our reading:** 2018 dates the Community's definition, not the first research operations work.

In 2019 a writer at the UK Government Digital Service (GDS) still called it a "relatively new concept" and said its scope within government was still being defined.[^gds-2019] NN/g's 2020 introduction places it inside [DesignOps](designops.md) and describes it as optimizing people, processes and craft to amplify research at scale.[^nn-reops]

## What it solves

- **Researchers do the administration.** GDS wrote that without support researchers can find themselves doing a disproportionate amount of it, and that visits showed many research teams required more operational support.[^gds-2019]
- **Recruiting participants is hard.** A two-person Home Office team interviewed its own researchers, which confirmed recruitment as an issue.[^ho-2019] The Community calls recruitment among the most challenging aspects.[^reops-about]
- **Each researcher does it differently.** The environment department, Defra, wrote a manual, citing inconsistency in recruitment, consent, data storage and language.[^defra-manual]
- **Past research cannot be found.** Ofsted, the schools inspectorate, built a simple library and reported that insights were now shared across service teams and that secondary research was being done on existing data.[^ofsted-2020]

## What it does not solve

- **Our reading:** it supports research and does not decide what gets built. A finding can be easy to find and still be ignored.
- **A repository does not fill itself.** In NN/g's survey of over 400 UX and ResearchOps professionals, only 9% described a mature, thriving repository. Too much work to contribute was one of four big reasons why repositories were not adopted.[^nn-repos]
- **Storage is not a library.** The Home Office team concluded that file storage is not enough, because different readers need different things.[^ho-2019]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Research is scaling across an organization | fits | The work of scaling research often falls to the researchers already there.[^nn-reops] |
| A sudden need for many participants and new procedures | fits | A three-person team at the Department for Education recruited over 250 users in four months during the COVID-19 pandemic.[^dfe-2020] |
| Non-researchers run studies | fits | NN/g lists competency, including that of non-researchers, among the areas.[^nn-reops] |
| One team with occasional studies | strains | **Our reading:** there may not be enough repeated work to pay for a role; a checklist and one shared folder may do. |
| Researchers have no time and leaders give no support for sharing | strains | The Ofsted account says contributing needs both time and leadership buy-in.[^ofsted-2020] |

## Strengths and weaknesses

- **Strength:** it can start small. The Department for Education team did its early work with a borrowed team, no budget and spreadsheets.[^dfe-2020]
- NN/g puts consent, privacy and information storage within its scope, under governance.[^nn-reops]
- **Weakness:** shared findings carry participants' data. Ofsted had to decide access carefully despite anonymization, and removed videos and recordings of participants.[^ofsted-2020]
- **Weakness:** a library needs continuing work. Ofsted reported that reminding people to contribute takes time.[^ofsted-2020]

## How it goes wrong

- **Nobody owns the repository.** In the NN/g survey, 29% of respondents said their repository had no owner.[^nn-repos]
- **Tools put people off.** The same study names frustrating tools among the reasons repositories were not adopted.[^nn-repos]
- **Built before asking its users.** Ofsted said it would have benefited from research with the library's users first.[^ofsted-2020]
- **Our reading:** all areas at once. A team that tries to stand up all six together delays help on the one that hurts.

## How to adopt it

1. Study your own researchers through surveys, focus groups or interviews, and start with the biggest pain points.[^nn-reops][^ho-2019]
2. Look at participant management early. NN/g calls it often low-hanging fruit.[^nn-reops]
3. Write down how consent and data are handled, and who keeps that text current. Defra says its manual needs stewards.[^defra-manual]
4. Give new researchers the guidance on their first day, as the Home Office team did with its onboarding list.[^ho-2019]
5. Start a library with clear goals, its users involved, an agreed taxonomy and a named owner.[^nn-repos]

## How it relates

It is the research counterpart of [DesignOps](designops.md), and NN/g treats it as a specialized area of that practice.[^nn-reops] **Our reading:** small organizations may put both under one person.

## What changes with AI

- **Consent has to cover the tools.** A Defra discovery pilot had to adapt recruitment, for example with new consent forms for participants whose data AI would process. The team also found that meeting transcripts were not always accurate and had to be checked.[^defra-ai]
- **Tools need vetting.** Maria Rosala of NN/g shows AI-generated test tasks that lead the participant. She advises asking vendors about AI features, piloting with trained researchers on real studies and setting guardrails for teams without expertise.[^nn-ai-tools]
- **Libraries gain summaries.** A UK government blog describes a National Health Service research finder where a language model summarizes uploaded research and users review and edit the summaries. It says this can save considerable time and lower the risk of duplicated work, a claim of the publisher.[^ukgov-ai-2025]
- **Trust is limited.** In 21 interviews at one global technology company, most participants reported low trust in AI for producing insights, citing a lack of traceability, inconsistent outputs, missing content and invented, wrongly attributed quotes. The source is a preprint.[^candello-2025]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^reops-about]: ResearchOps Community (n.d.). [About ResearchOps](https://researchops.community/about/). Primary source, accessed 2026-12-27.

[^nn-reops]: Kate Kaplan (2020). [ResearchOps 101](https://www.nngroup.com/articles/research-ops-101/). Commentary, accessed 2026-12-27.

[^gds-2019]: Jonathan Rodriguez (2019). [Understanding research operations in government](https://userresearch.blog.gov.uk/2019/05/30/understanding-research-operations-in-government/). Field study or report, accessed 2026-12-27.

[^ho-2019]: Lisa Perez (2019). [Getting meta in Research Operations: researching researchers](https://hodigital.blog.gov.uk/2019/09/19/getting-meta-in-research-operations-researching-researchers/). Field study or report, accessed 2026-12-27.

[^ofsted-2020]: Salma Patel (2020). [How we developed a simple user research library at Ofsted](https://userresearch.blog.gov.uk/2020/04/30/how-we-developed-a-simple-user-research-library-at-ofsted/). Field study or report, accessed 2026-12-27.

[^dfe-2020]: Tom Adams (2020). [Covid-19 and beyond – why we’re hiring a research operations lead](https://dfedigital.blog.gov.uk/2020/10/09/research-operations/). Field study or report, accessed 2026-12-27.

[^nn-repos]: Maria Rosala (2024). [Why Research Repositories Fail and How to Get Them Right](https://www.nngroup.com/articles/why-repositories-fail/). Field study or report, accessed 2026-12-27.

[^defra-manual]: Jason Stockwell (2025). [Why we built a user research manual (and why it matters more than you think)](https://defradigital.blog.gov.uk/2025/08/21/why-we-built-a-user-research-manual-and-why-it-matters-more-than-you-think/). Field study or report, accessed 2026-12-27.

[^defra-ai]: Jenny Taylor, Zoe Wilkins, Chris Leo (2025). [Using AI to accelerate delivery during the discovery phase](https://defradigital.blog.gov.uk/2025/09/18/using-ai-to-accelerate-delivery-during-the-discovery-phase/). Field study or report, accessed 2026-12-27.

[^ukgov-ai-2025]: Government Reform (2025). [One Big Thing 'AI for All' is live](https://moderncivilservice.blog.gov.uk/2025/10/14/one-big-thing-ai-for-all-is-live/). Commentary, accessed 2026-12-27.

[^nn-ai-tools]: Maria Rosala (2026). [The Methodological Problems Hiding in Your Research Tools](https://www.nngroup.com/articles/research-tool-problems/). Commentary, accessed 2026-12-27.

[^candello-2025]: Heloisa Candello, Werner Geyer, Siya Kunde, Michael Muller, Daita Sarkar, Jessica He, Mariela Claudia Lanza, Carlos Rosemberg, Gord Davison, Lisa Pelletier (2025). [The Emerging Use of GenAI for UX Research in Software Development: Challenges and Opportunities](https://arxiv.org/abs/2512.15944). Field study or report, accessed 2026-12-27.
