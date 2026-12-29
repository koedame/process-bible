# ResearchOps

`researchops` · practice · Many teams together · also called Research Operations, ReOps

The people, mechanisms and strategies that support user research, from recruiting participants to consent, data and past findings.

* This page as Markdown: https://process-bible.koeda.me/processes/researchops.md
* Origin: ResearchOps Community, 2018
* Starter kit: [Start ResearchOps](../kits/researchops.md)
* With AI (changed): A Defra pilot that used AI in discovery had to adapt research recruitment, with updated consent forms for participants whose data AI would process.[^defra-ai]

## Words used here

| Word | What it means here |
|---|---|
| Participant | **Our reading:** a person who takes part in a research study, usually a user or possible user of the service. |
| Panel | **Our reading:** a standing group of people who can be asked to take part in studies. |
| Repository | A store of research that lets more people find and use earlier findings.[^nn-repos] **Our reading:** this is not a code repository. Some accounts on this page say library. |
| Governance | The rules for consent, privacy and how information is stored.[^nn-reops] **Our reading:** it does not mean how the organization is run. |
| Secondary research | **Our reading:** answering a question from research already done, without running a new study. |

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

## How to adopt it

1. Study your own researchers through surveys, focus groups or interviews, and start with the biggest pain points.[^nn-reops][^ho-2019]
2. Look at participant management early. NN/g calls it often low-hanging fruit.[^nn-reops]
3. Write down how consent and data are handled, and who keeps that text current. Defra says its manual needs stewards.[^defra-manual]
4. Give new researchers the guidance on their first day, as the Home Office team did with its onboarding list.[^ho-2019]
5. Start a library with clear goals, its users involved, an agreed taxonomy and a named owner.[^nn-repos]

## How it goes wrong

- **Nobody owns the repository.** In the NN/g survey, 29% of respondents said their repository had no owner.[^nn-repos]
- **Tools put people off.** The same study names frustrating tools among the reasons repositories were not adopted.[^nn-repos]
- **Built before asking its users.** Ofsted said it would have benefited from research with the library's users first.[^ofsted-2020]
- **Our reading:** all areas at once. A team that tries to stand up all six together delays help on the one that hurts.

## Problems it addresses

* `manual-chores-crowd-out-work`: A UK government discovery named recruitment, device management, administration and similar support that might help researchers run their projects. (a study or report)[^gds-2019]
* `shared-practice-lost`: A shared manual gives researchers common guidance on recruitment, consent and data protection. (a study or report)[^defra-manual]

## Problems it is named as not solving

* `usability-problems-stay`: **Our reading:** A well-kept library makes a finding easier to find, but does not schedule the fix.
* `discovery-stops-at-delivery`: **Our reading:** Easier research is still optional for a team that only builds from its backlog.

## The rows the chooser weighs

* Fits `team-count=many`: NN/g says the work of scaling research often falls to existing research staff, and that ResearchOps can provide relief. (a study or report)[^nn-reops]
* Strains `team-count=one`: **Our reading:** One team running occasional studies may not have enough repeated work to pay for a dedicated role.

## Relations

* this part-of [DesignOps](designops.md): NN/g calls ResearchOps a specialized area of DesignOps. The ResearchOps Community describes it on its own terms.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^reops-about]: ResearchOps Community (n.d.). [About ResearchOps](https://researchops.community/about/). Primary source, accessed 2026-12-27.

[^nn-reops]: Kate Kaplan (2020). [ResearchOps 101](https://www.nngroup.com/articles/research-ops-101/). Commentary, accessed 2026-12-27.

[^gds-2019]: Jonathan Rodriguez (2019). [Understanding research operations in government](https://userresearch.blog.gov.uk/2019/05/30/understanding-research-operations-in-government/). Field study or report, accessed 2026-12-27.

[^ho-2019]: Lisa Perez (2019). [Getting meta in Research Operations: researching researchers](https://hodigital.blog.gov.uk/2019/09/19/getting-meta-in-research-operations-researching-researchers/). Field study or report, accessed 2026-12-27.

[^ofsted-2020]: Salma Patel (2020). [How we developed a simple user research library at Ofsted](https://userresearch.blog.gov.uk/2020/04/30/how-we-developed-a-simple-user-research-library-at-ofsted/). Field study or report, accessed 2026-12-27.

[^dfe-2020]: Tom Adams (2020). [Covid-19 and beyond – why we’re hiring a research operations lead](https://dfedigital.blog.gov.uk/2020/10/09/research-operations/). Field study or report, accessed 2026-12-27.

[^nn-repos]: Maria Rosala (2024). [Why Research Repositories Fail and How to Get Them Right](https://www.nngroup.com/articles/why-repositories-fail/). Field study or report, accessed 2026-12-27.

[^defra-manual]: Jason Stockwell (2025). [Why we built a user research manual (and why it matters more than you think)](https://defradigital.blog.gov.uk/2025/08/21/why-we-built-a-user-research-manual-and-why-it-matters-more-than-you-think/). Field study or report, accessed 2026-12-27.

[^defra-ai]: Jenny Taylor, Zoe Wilkins, Chris Leo (2025). [Using AI to accelerate delivery during the discovery phase](https://defradigital.blog.gov.uk/2025/09/18/using-ai-to-accelerate-delivery-during-the-discovery-phase/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
