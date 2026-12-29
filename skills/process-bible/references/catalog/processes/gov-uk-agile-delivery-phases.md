# GOV.UK Agile Delivery Phases

`gov-uk-agile-delivery-phases` · lifecycle-model · The whole effort · also called Discovery-Alpha-Beta-Live

Discovery, alpha, beta and live, the phases UK government teams use to build a digital service, with points where it can stop and service assessments it may have to take.

* This page as Markdown: https://process-bible.koeda.me/processes/gov-uk-agile-delivery-phases.md
* Origin: Government Digital Service, 2013
* Starter kit: [Start a service with discovery, alpha, beta and live](../kits/gov-uk-agile-delivery-phases.md)
* With AI (changed): A 7 September 2026 update to the assessment guidance adds an AI expert to panels for services that use AI, and teams might be asked about AI tools used to design and develop them.[^assessments]

## Words used here

| Word | What it means here |
|---|---|
| Service | What the team builds and runs for its users, taken through all the phases.[^agile-delivery] **Our reading:** it means more than one piece of software such as a web service. |
| Alpha | The phase for trying ideas with throwaway prototypes.[^alpha] **Our reading:** in much software work an alpha is an early release of the product; here nothing from it is meant to be released. |
| Beta | The phase that builds the chosen idea, first for invited users and then for anyone who needs it.[^beta] |
| Assessment | A peer review by experienced specialists of whether a service meets the Service Standard.[^assessments] |

## What it solves

- **Building before the problem is understood.** Discovery is for learning about users, constraints and policy intent, and the manual says not to start building the service in it.[^discovery]
- **Leaving the hard questions to the end.** Alpha tests the riskiest assumptions with prototypes, often only for the parts expected to be most challenging.[^alpha]
- **Money that keeps flowing into a weak idea.** A team can stop at the end of discovery, and can stop, or repeat discovery or alpha, at the end of alpha.[^discovery][^alpha]
- **A first release that reaches everyone.** Private beta invites a limited number of people, so that the team gets feedback and improves the service before public beta.[^beta]

## What it does not solve

- **Our reading:** a problem that crosses several departments stays divided. The manual asks a live service to keep working with the teams of related services and to plan that work in a roadmap. We found nothing in the phase pages that gives it authority over them.[^live]
- **Our reading:** the phases do not promise a date. The manual says there is no set time period for a discovery, and that about 4 to 8 weeks is typical.[^discovery]
- **Our reading:** they say little about how a team plans its week. The manual covers ways of working on other pages, and the phase pages are about what to learn and when to decide.[^agile-delivery]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody yet knows what users need | fits | Discovery has the team learn what users are trying to achieve before it commits to building a service. A solution handed to the team is reframed as a problem to solve.[^discovery] |
| A new service | fits | **Our reading:** discovery and alpha have open questions to answer. |
| A contract that fixes the deliverables first | strains | **Our reading:** there is little left to decide at the end of discovery or alpha. |
| Users can be reached only at milestones | strains | **Our reading:** each phase leans on research with users. |

## Strengths and weaknesses

- **Strength:** stopping is an accepted outcome. The manual says it is not a failure to stop at the end of discovery if research shows that this is best.[^discovery]
- **Our reading:** an assessment need not end in pass or fail. The manual calls it a peer review by experienced specialists, with a green, amber or red result. An amber service goes on while it fixes the problems, usually within 3 months. A departmental panel may rate a service met or not met instead.[^assessments]
- **Strength:** the text is public, under the Open Government Licence where a page does not say otherwise.[^agile-delivery]
- **Our reading:** alpha spends money on code that is expected to be thrown away, which is hard to defend where budgets count only shipped features.[^alpha]
- **Our reading:** a red result keeps the service in its current phase until it is reassessed, so a team needs slack in its plan for that wait.[^assessments]

## How to adopt it

1. Write the problem to solve, not the solution, and set a goal for discovery.[^discovery]
2. In discovery, study users and constraints, decide how success will be measured, then decide whether to go on.[^discovery]
3. In alpha, name the riskiest assumptions and test them with prototypes the public cannot use.[^alpha]
4. In beta, build the service, invite a few users first, and open it to everyone only after an assessment.[^beta]
5. In live, keep improving from user research, and plan how to redirect users and protect their data if the service is retired.[^live][^retiring]

**Our reading:** outside government, a review by people who are not on the team can stand in for an assessment. Agree before alpha what the review will look at.

## How it goes wrong

- **Our reading:** discovery is used to confirm a solution chosen beforehand. The manual says a team might be handed one, and asks it to interrogate it before research starts.[^discovery]
- **Early analysis done too thinly.** A National Audit Office guide on agile in large programmes, not on these phases, names a risk where technology brings more complex business change. Full discovery, not only the user journey, and other early work may be skipped at the start or done superficially.[^nao-2022]
- **Our reading:** the alpha prototype becomes the product. The manual asks for something only complex enough to test ideas, not production quality code.[^alpha]
- **Our reading:** the service stays in public beta, because moving to live needs one more assessment and nothing forces the date.[^live]

## Problems it addresses

* `user-needs-unknown`: Discovery starts with learning about the users and what they are trying to achieve, before the team commits to building. (the proposer's own material)[^discovery]
* `big-risks-ignored`: A crucial part of alpha is to identify the riskiest assumptions and test them, before the team builds the real service. (the proposer's own material)[^alpha]
* `investment-unchecked`: Discovery ends with a decision whether to move on, and if research shows that stopping is best, stopping saves time and money. (the proposer's own material)[^discovery]
* `bad-release-hits-everyone`: Beta rolls the service out to a limited number of invited people before it opens to anyone who needs it. (the proposer's own material)[^beta]

## Problems it is named as not solving

* `fragmented-service`: **Our reading:** The manual asks a team to work with related services towards a whole problem, and we found nothing in the phase pages that gives it authority over their parts.[^live]
* `dates-slip`: **Our reading:** The manual says there is no set time period for a discovery, though about 4 to 8 weeks is typical, so entering the phases does not fix a delivery date.[^discovery]

## The rows the chooser weighs

* Fits `requirements=unknown`: Discovery has the team learn what users are trying to achieve before it commits to building a service. (the proposer's own material)[^discovery]
* Fits `work-type=new-product`: **Our reading:** A new service has open questions about need and approach for discovery and alpha to answer.
* Strains `work-type=fixed-scope-contract`: **Our reading:** A contract that fixes the deliverables before discovery leaves little to decide at the end of discovery or alpha.
* Strains `customer-access=milestones-only`: **Our reading:** Each phase leans on research with users, which a team cannot do if it meets them only at milestones.

## Relations

* this reaction-to [Waterfall model](waterfall-model.md): The Service Manual introduces its agile approach by contrasting it with waterfall methods, where feedback arrives only at the end.
* this confused-with [Stage-Gate®](stage-gate.md): Both put decision points between stages, but a GOV.UK assessment checks a service against the Service Standard, and a Stage-Gate® gate decides whether to fund the next stage.
* this used-with [Service Design](service-design.md): Ontario's Service design playbook follows discovery, alpha, beta and live as its digital service design lifecycle.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^agile-delivery]: Government Digital Service (n.d.). [Agile delivery](https://www.gov.uk/service-manual/agile-delivery). Primary source, accessed 2026-12-27.

[^discovery]: Government Digital Service (2021). [How the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works). Primary source, accessed 2026-12-27.

[^alpha]: Government Digital Service (2019). [How the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works). Primary source, accessed 2026-12-27.

[^beta]: Government Digital Service (2021). [How the beta phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-beta-phase-works). Primary source, accessed 2026-12-27.

[^live]: Government Digital Service (2019). [How the live phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works). Primary source, accessed 2026-12-27.

[^retiring]: Government Digital Service (2025). [Retiring your service](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service). Primary source, accessed 2026-12-27.

[^assessments]: Government Digital Service (2026). [What happens at a service assessment](https://www.gov.uk/service-manual/service-assessments/how-service-assessments-work). Primary source, accessed 2026-12-27.

[^nao-2022]: National Audit Office (2022). [Use of Agile in large-scale digital change programmes: A good practice guide for audit and risk assurance committees](https://www.nao.org.uk/wp-content/uploads/2022/10/12282-Use-of-Agile-in-large-scale-digital-change-programmes-NAO.pdf). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
