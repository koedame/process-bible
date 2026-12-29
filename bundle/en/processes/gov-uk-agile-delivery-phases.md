---
type: Process
title: GOV.UK Agile Delivery Phases
description: Discovery, alpha, beta and live, the phases UK government teams use to build a digital service, with points where it can stop and service assessments it may have to take.
x-pb-id: gov-uk-agile-delivery-phases
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-aliases: [Discovery-Alpha-Beta-Live]
x-pb-origin:
  by: [Government Digital Service]
  year: 2013
  source: building-the-standard
x-pb-relations:
  - to: waterfall-model
    type: reaction-to
    note: The Service Manual introduces its agile approach by contrasting it with waterfall methods, where feedback arrives only at the end.
  - to: stage-gate
    type: confused-with
    note: Both put decision points between stages, but a GOV.UK assessment checks a service against the Service Standard, and a Stage-Gate® gate decides whether to fund the next stage.
  - to: service-design
    type: used-with
    note: Ontario's Service design playbook follows discovery, alpha, beta and live as its digital service design lifecycle.
x-pb-solves:
  - problem: user-needs-unknown
    how: Discovery starts with learning about the users and what they are trying to achieve, before the team commits to building.
    evidence: origin
    source: discovery
  - problem: big-risks-ignored
    how: A crucial part of alpha is to identify the riskiest assumptions and test them, before the team builds the real service.
    evidence: origin
    source: alpha
  - problem: investment-unchecked
    how: Discovery ends with a decision whether to move on, and if research shows that stopping is best, stopping saves time and money.
    evidence: origin
    source: discovery
  - problem: bad-release-hits-everyone
    how: Beta rolls the service out to a limited number of invited people before it opens to anyone who needs it.
    evidence: origin
    source: beta
x-pb-does-not-solve:
  - problem: fragmented-service
    how: The manual asks a team to work with related services towards a whole problem, and we found nothing in the phase pages that gives it authority over their parts.
    evidence: reading
    source: live
  - problem: dates-slip
    how: The manual says there is no set time period for a discovery, though about 4 to 8 weeks is typical, so entering the phases does not fix a delivery date.
    evidence: reading
    source: discovery
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Discovery has the team learn what users are trying to achieve before it commits to building a service.
    evidence: origin
    source: discovery
  - when: { work-type: new-product }
    effect: fits
    why: A new service has open questions about need and approach for discovery and alpha to answer.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A contract that fixes the deliverables before discovery leaves little to decide at the end of discovery or alpha.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Each phase leans on research with users, which a team cannot do if it meets them only at milestones.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: A 7 September 2026 update to the assessment guidance adds an AI expert to panels for services that use AI, and teams might be asked about AI tools used to design and develop them.
  source: assessments
x-pb-sources:
  - key: agile-delivery
    title: Agile delivery
    author: [Government Digital Service]
    year: n.d.
    url: https://www.gov.uk/service-manual/agile-delivery
    kind: primary
    accessed: 2026-12-27
  - key: intro
    title: "Agile and government services: an introduction"
    author: [Government Digital Service]
    year: 2022
    url: https://www.gov.uk/service-manual/agile-delivery/agile-government-services-introduction
    kind: primary
    accessed: 2026-12-27
  - key: discovery
    title: How the discovery phase works
    author: [Government Digital Service]
    year: 2021
    url: https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works
    kind: primary
    accessed: 2026-12-27
  - key: alpha
    title: How the alpha phase works
    author: [Government Digital Service]
    year: 2019
    url: https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works
    kind: primary
    accessed: 2026-12-27
  - key: beta
    title: How the beta phase works
    author: [Government Digital Service]
    year: 2021
    url: https://www.gov.uk/service-manual/agile-delivery/how-the-beta-phase-works
    kind: primary
    accessed: 2026-12-27
  - key: live
    title: How the live phase works
    author: [Government Digital Service]
    year: 2019
    url: https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works
    kind: primary
    accessed: 2026-12-27
  - key: retiring
    title: Retiring your service
    author: [Government Digital Service]
    year: 2025
    url: https://www.gov.uk/service-manual/agile-delivery/retiring-your-service
    kind: primary
    accessed: 2026-12-27
  - key: assessments
    title: What happens at a service assessment
    author: [Government Digital Service]
    year: 2026
    url: https://www.gov.uk/service-manual/service-assessments/how-service-assessments-work
    kind: primary
    accessed: 2026-12-27
  - key: spending
    title: Getting approval to spend money on a service
    author: [Government Digital Service]
    year: 2026
    url: https://www.gov.uk/service-manual/agile-delivery/getting-approval-to-spend-money-on-a-service
    kind: primary
    accessed: 2026-12-27
  - key: building-the-standard
    title: Building the standard
    author: [Government Digital Service]
    year: 2013
    url: https://gds.blog.gov.uk/2013/03/21/building-the-standard/
    kind: primary
    accessed: 2026-12-27
  - key: nao-2022
    title: "Use of Agile in large-scale digital change programmes: A good practice guide for audit and risk assurance committees"
    author: [National Audit Office]
    year: 2022
    url: https://www.nao.org.uk/wp-content/uploads/2022/10/12282-Use-of-Agile-in-large-scale-digital-change-programmes-NAO.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ontario-playbook
    title: Service design playbook
    author: [Government of Ontario]
    year: 2026
    url: https://www.ontario.ca/page/service-design-playbook
    kind: commentary
    accessed: 2026-12-27
  - key: ontario-standard
    title: Digital Service Standard
    author: [Government of Ontario]
    year: 2025
    url: https://www.ontario.ca/page/digital-service-standard
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: gov-uk-agile-delivery-phases
x-pb-reviewed: 2026-12-27
---
The GOV.UK agile delivery phases are the stages a UK government team takes a digital service through: discovery, alpha, beta, live and retirement.[^agile-delivery] The Service Manual says that government digital services must be built and run with an agile approach.[^intro]

## At a glance

![The four phases on one time axis: one problem in discovery, several ideas tried and dropped in alpha, then one service that opens to invited users and later to anyone, with a decision or an assessment between phases](gov-uk-agile-delivery-phases.svg)

Time runs from left to right. Discovery studies one problem and ends in a decision to go on or stop.[^discovery] Alpha tries several ideas with throwaway prototypes and ends in a decision about which, if any, to build.[^alpha] A service that needs assessment also has an alpha assessment.[^alpha][^assessments] Beta builds that idea, first for invited users and then, after a beta assessment, for anyone who needs it.[^beta] A live assessment at the end of public beta leads to live, where the team keeps improving the service.[^live] The drawing is schematic: the widths say nothing about how long a phase takes.

Outside the UK government, this page draws on two documents of the Government of Ontario that use the same four phases.[^ontario-playbook][^ontario-standard] **Our reading:** records of what the phases change are thin, since these describe how to work and do not measure results.

## Words used here

| Word | What it means here |
|---|---|
| Service | What the team builds and runs for its users, taken through all the phases.[^agile-delivery] **Our reading:** it means more than one piece of software such as a web service. |
| Alpha | The phase for trying ideas with throwaway prototypes.[^alpha] **Our reading:** in much software work an alpha is an early release of the product; here nothing from it is meant to be released. |
| Beta | The phase that builds the chosen idea, first for invited users and then for anyone who needs it.[^beta] |
| Assessment | A peer review by experienced specialists of whether a service meets the Service Standard.[^assessments] |

## Where it comes from

The Government Digital Service (GDS) was asked to draw up the Digital by Default Service Standard, against which all new services would be judged, as set out in the government's digital strategy.[^building-the-standard] The work grew into a manual. In a post of 21 March 2013, GDS wrote that the manual's beta set its guidance in "the discovery->alpha->beta->live lifecycle of a project", and that the manual itself had gone through a discovery, an alpha and a beta. The post uses the lifecycle as something already in place and does not say when the phases were named.[^building-the-standard] The year 2013 given for this page is the date of that post, not of the first use of the phases.

The pages have changed since. Assessment ratings changed in April 2024, and criteria for services that use AI were added in September 2026.[^assessments] Digital and technology spend controls were replaced on 1 April 2026, and central government departments are now responsible for making most of their own digital and technology spending decisions.[^spending] The discovery page, last updated in 2021, still tells teams to check whether they need spend controls approval.[^discovery]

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

## How it goes wrong

- **Our reading:** discovery is used to confirm a solution chosen beforehand. The manual says a team might be handed one, and asks it to interrogate it before research starts.[^discovery]
- **Early analysis done too thinly.** A National Audit Office guide on agile in large programmes, not on these phases, names a risk where technology brings more complex business change. Full discovery, not only the user journey, and other early work may be skipped at the start or done superficially.[^nao-2022]
- **Our reading:** the alpha prototype becomes the product. The manual asks for something only complex enough to test ideas, not production quality code.[^alpha]
- **Our reading:** the service stays in public beta, because moving to live needs one more assessment and nothing forces the date.[^live]

## How to adopt it

1. Write the problem to solve, not the solution, and set a goal for discovery.[^discovery]
2. In discovery, study users and constraints, decide how success will be measured, then decide whether to go on.[^discovery]
3. In alpha, name the riskiest assumptions and test them with prototypes the public cannot use.[^alpha]
4. In beta, build the service, invite a few users first, and open it to everyone only after an assessment.[^beta]
5. In live, keep improving from user research, and plan how to redirect users and protect their data if the service is retired.[^live][^retiring]

**Our reading:** outside government, a review by people who are not on the team can stand in for an assessment. Agree before alpha what the review will look at.

## How it relates

The manual sets its agile approach against [waterfall](waterfall-model.md) methods, where feedback comes only at the end.[^intro] **Our reading:** its decision points look like the gates of the [Stage-Gate®](stage-gate.md) process, but the question differs. An assessment asks whether a service meets the Service Standard, and a gate asks whether to pay for the next stage. The team's own decisions after discovery and alpha do weigh cost and budget.[^discovery][^alpha]

Ontario's playbook calls discovery, alpha, beta and live its digital [service design](service-design.md) lifecycle. It gives longer typical times than GOV.UK for alpha, 8 to 12 weeks against 6 to 8.[^ontario-playbook][^alpha]

## What changes with AI

- A 7 September 2026 update says a panel assessing a service that includes AI has an AI expert. Teams are asked about the AI parts, and might be asked about AI tools used to design and develop the service.[^assessments]
- **Our reading:** coding agents make an alpha prototype cheaper, so a team can test more ideas in the usual 6 to 8 weeks.[^alpha] Agree before alpha starts that none of that code goes into beta.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^agile-delivery]: Government Digital Service (n.d.). [Agile delivery](https://www.gov.uk/service-manual/agile-delivery). Primary source, accessed 2026-12-27.

[^intro]: Government Digital Service (2022). [Agile and government services: an introduction](https://www.gov.uk/service-manual/agile-delivery/agile-government-services-introduction). Primary source, accessed 2026-12-27.

[^discovery]: Government Digital Service (2021). [How the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works). Primary source, accessed 2026-12-27.

[^alpha]: Government Digital Service (2019). [How the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works). Primary source, accessed 2026-12-27.

[^beta]: Government Digital Service (2021). [How the beta phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-beta-phase-works). Primary source, accessed 2026-12-27.

[^live]: Government Digital Service (2019). [How the live phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works). Primary source, accessed 2026-12-27.

[^retiring]: Government Digital Service (2025). [Retiring your service](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service). Primary source, accessed 2026-12-27.

[^assessments]: Government Digital Service (2026). [What happens at a service assessment](https://www.gov.uk/service-manual/service-assessments/how-service-assessments-work). Primary source, accessed 2026-12-27.

[^spending]: Government Digital Service (2026). [Getting approval to spend money on a service](https://www.gov.uk/service-manual/agile-delivery/getting-approval-to-spend-money-on-a-service). Primary source, accessed 2026-12-27.

[^building-the-standard]: Government Digital Service (2013). [Building the standard](https://gds.blog.gov.uk/2013/03/21/building-the-standard/). Primary source, accessed 2026-12-27.

[^nao-2022]: National Audit Office (2022). [Use of Agile in large-scale digital change programmes: A good practice guide for audit and risk assurance committees](https://www.nao.org.uk/wp-content/uploads/2022/10/12282-Use-of-Agile-in-large-scale-digital-change-programmes-NAO.pdf). Commentary, accessed 2026-12-27.

[^ontario-playbook]: Government of Ontario (2026). [Service design playbook](https://www.ontario.ca/page/service-design-playbook). Commentary, accessed 2026-12-27.

[^ontario-standard]: Government of Ontario (2025). [Digital Service Standard](https://www.ontario.ca/page/digital-service-standard). Commentary, accessed 2026-12-27.
