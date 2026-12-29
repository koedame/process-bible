---
type: Process
title: Premortem
description: An exercise run after a team has been briefed on a plan, in which it imagines that the plan has failed and works out why.
x-pb-id: premortem
x-pb-kind: practice
x-pb-layer: steering-improving
x-pb-aliases: [pre-mortem, Pre-mortem Method of Risk Assessment]
x-pb-origin:
  by: [Gary Klein]
  year: 2007
  source: klein
x-pb-relations:
  - to: blameless-postmortem
    type: confused-with
    note: A UK defence handbook explains a pre-mortem by comparing it with a post-mortem; one examines an imagined failure, the other a real one.
x-pb-solves:
  - problem: big-risks-ignored
    how: After a briefing on the plan, the team imagines that the plan has failed and lists the threats and hurdles that could do it.
    evidence: origin
    source: klein
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: It lists ways a plan could fail and puts no number on how likely each one is.
    evidence: reading
  - problem: failures-repeat
    how: It reasons about a failure that has not happened, so it does not record what real failures taught.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A short exercise can be run again each time the plan changes.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: fits
    why: A weakness found before work starts can be removed by changing the plan.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Causes that only the customer knows about are unlikely to be named by a team meeting alone.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 study compared premortems with other exercises on a plan for an automated system, and a preprint builds a similar step into how a model is prompted and trained.
  source: kannan-2026
x-pb-sources:
  - key: klein
    title: Premortem
    author: [Gary Klein]
    year: 2026
    url: https://www.gary-klein.com/premortem
    kind: primary
    accessed: 2026-12-27
  - key: mitchell-1989
    title: "Back to the future: Temporal perspective in the explanation of events (abstract)"
    author: [Deborah J. Mitchell, J. Edward Russo, Nancy Pennington]
    year: 1989
    url: https://doi.org/10.1002/bdm.3960020103
    kind: field
    accessed: 2026-12-27
  - key: mod
    title: Red Teaming Handbook, third edition
    author: [UK Ministry of Defence]
    year: 2021
    url: https://assets.publishing.service.gov.uk/media/61702155e90e07197867eb93/20210625-Red_Teaming_Handbook.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: pattinson-2018
    title: "Pre-mortems: identifying opportunities and risks"
    author: [Colin Pattinson]
    year: 2018
    url: https://digitalhealth.blog.gov.uk/2018/09/20/pre-mortem-identifying-opportunities-and-risks/
    kind: field
    accessed: 2026-12-27
  - key: gilmartin-2019
    title: Brainwriting Premortem (abstract)
    author: [Heather Gilmartin, Emily Lawrence, Chelsea Leonard, Marina McCreight, Lynette Kelley, Brandi Lippmann, Andrew Coy, Robert E. Burke]
    year: 2019
    url: https://doi.org/10.1097/ncq.0000000000000360
    kind: field
    accessed: 2026-12-27
  - key: bettin-2022
    title: "Identifying and Addressing Risks in the Early Design of a Sociotechnical System through Premortem (abstract)"
    author: [Briana Bettin, Kelly Steelman, Charles Wallace, Dana Pontious, Elizabeth Veinott]
    year: 2022
    url: https://doi.org/10.1177/1071181322661307
    kind: field
    accessed: 2026-12-27
  - key: kannan-2026
    title: "Evaluating Public Plans for AI Systems: Comparing Premortem and Promortems (abstract)"
    author: [Anusha Kannan, Anna Hartz, Elizabeth Veinott]
    year: 2026
    url: https://doi.org/10.1177/10711813261498843
    kind: field
    accessed: 2026-12-27
  - key: invthink
    title: "InvThink: Premortem Reasoning for Safer Language Models (version 3)"
    author: [Yubin Kim and co-authors]
    year: 2026
    url: https://arxiv.org/abs/2510.01569
    kind: field
    accessed: 2026-12-27
x-pb-kit: premortem
x-pb-reviewed: 2026-12-27
---
A premortem is an exercise for a team with a proposed plan. The team imagines that the plan has failed and then produces the threats and hurdles that could explain it.[^klein]

## At a glance

![Premortem on a time axis: looking back after a failure judges the plan only at the end, while a premortem judges it just after planning and traces imagined causes back to decisions that can still change](premortem.svg)

Time runs from left to right. In the upper line the plan is judged when it has already failed. In the lower line it is judged soon after it is made, against a failure that exists only in the team's imagination. The dashed curves are causes traced back from that failure to decisions that lie ahead. Those decisions are what the team can still change.

## Words used here

| Word | What it means here |
|---|---|
| Immediate cause | A factor that would directly bring about the failure, occurring just before it in the sequence of events.[^mod] |
| Post-mortem | **Our reading:** an examination of the causes after something has died or failed. |
| Private beta | **Our reading:** an early release of a service to a limited group of invited users. |
| Sprint | **Our reading:** a short fixed period of planned work, a term the team takes from agile methods. |

## Where it comes from

Gary Klein's own page says he "developed the Pre-mortem Method of Risk Assessment in 2007". It describes the exercise as typically beginning after a team has been briefed on a plan.[^klein]

Earlier experiments had studied prospective hindsight: explaining a future event as if it had already happened. A 1989 paper's abstract reports that uncertainty about the outcome strongly affected the explanations people gave, while the time perspective showed little influence in its first experiment.[^mitchell-1989] The abstract does not measure any effect of a team premortem.

## What it solves

- **Hurdles that nobody has listed yet.** The team leader asks everyone to imagine failure, and everyone contributes threats and hurdles.[^klein]
- **A list of worries with no action.** The UK Ministry of Defence's version traces each immediate cause back until it reaches a decision in the plan, then identifies actions such as changing the plan or its direction.[^mod]

## What it does not solve

- **Our reading:** it produces no estimate of how likely a cause is, and a ranking by vote records what the team fears.
- **Our reading:** it cannot bring in knowledge that nobody in the room has. A cause that only users or suppliers know about stays hidden unless they take part.
- **Our reading:** someone has to own each proposed action, or it may never happen.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | **Our reading:** a short exercise can be repeated when the plan changes. |
| Late changes are expensive | fits | **Our reading:** a weakness found before work starts can be removed by changing the plan. |
| The customer is met only at milestones | strains | **Our reading:** a team meeting alone is unlikely to name causes that only the customer knows. |

## Strengths and weaknesses

- **Strength:** in one Veterans Health Administration study of a care transition programme, ten silent written sessions with clinicians from ten facilities produced 217 distinct ideas about why an intervention might have failed, imagined in advance. The abstract reports high satisfaction and psychological safety.[^gilmartin-2019] The abstract names no comparison group.
- **Strength:** a research team that used it early in the design of software for a new system found it valuable for risks it had not expected and for communication in the team.[^bettin-2022] This is the team's own account.
- **Our reading:** an imagined cause is a hypothesis, so a group can spend its time on vivid causes and miss dull, likely ones.

## How it goes wrong

- **Owners are left for later.** A UK digital health team reports that it ran out of time, did not assign owners to the actions, and agreed to do so at the next week's planning.[^pattinson-2018]
- **Our reading:** the session is held after the decision is taken and nothing may change. The exercise then only records worries.
- **Our reading:** people with less power hold back the causes that point at a leader. Writing ideas down silently before discussion gives them a way in.

## How to adopt it

**Our reading:** the steps without a footnote are our additions to the exercise that Klein and the UK Ministry of Defence describe.[^klein][^mod]

1. Brief the team on the plan.[^klein]
2. Ask everyone to assume that the plan has failed, and say what failure looks like.[^mod]
3. Have people write immediate causes on their own, then collect them.
4. For each cause, work backwards until you reach a decision the team controls.[^mod]
5. Choose actions, give each an owner and a date, and change the plan where needed.
6. Set a time to look at the list again.

A UK digital health team ran one session of about two hours before a private beta. The team split into two groups, one imagining a disaster and the other a great success. They then voted for the top three risks and opportunities, and planned next steps. The team also invited people from the wider organisation and moved some actions into its current sprint.[^pattinson-2018]

## How it relates

A pre-mortem resembles a post-mortem, but it happens before the event.[^mod] The catalog's Blameless postmortem examines a failure that did occur.

## What changes with AI

- One 2026 conference study compared critique, premortem and "promortem" on a proposed automated high-speed rail plan, in two experiments: one with individuals (N = 108) and one with groups (N = 30). Its abstract reports that the premortem lowered confidence, which recovered once solutions were generated, and that effects were stronger in groups.[^kannan-2026]
- A preprint prompts or trains a language model to list possible harms, analyse them and set constraints before it answers, and calls this premortem reasoning. It is a method for models and not a team exercise.[^invthink]
- **Our reading:** an assistant can add causes to the list, but the team still has to judge which ones apply and who will act.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^klein]: Gary Klein (2026). [Premortem](https://www.gary-klein.com/premortem). Primary source, accessed 2026-12-27.

[^mitchell-1989]: Deborah J. Mitchell, J. Edward Russo, Nancy Pennington (1989). [Back to the future: Temporal perspective in the explanation of events (abstract)](https://doi.org/10.1002/bdm.3960020103). Field study or report, accessed 2026-12-27.

[^mod]: UK Ministry of Defence (2021). [Red Teaming Handbook, third edition](https://assets.publishing.service.gov.uk/media/61702155e90e07197867eb93/20210625-Red_Teaming_Handbook.pdf). Commentary, accessed 2026-12-27.

[^pattinson-2018]: Colin Pattinson (2018). [Pre-mortems: identifying opportunities and risks](https://digitalhealth.blog.gov.uk/2018/09/20/pre-mortem-identifying-opportunities-and-risks/). Field study or report, accessed 2026-12-27.

[^gilmartin-2019]: Heather Gilmartin, Emily Lawrence, Chelsea Leonard, Marina McCreight, Lynette Kelley, Brandi Lippmann, Andrew Coy, Robert E. Burke (2019). [Brainwriting Premortem (abstract)](https://doi.org/10.1097/ncq.0000000000000360). Field study or report, accessed 2026-12-27.

[^bettin-2022]: Briana Bettin, Kelly Steelman, Charles Wallace, Dana Pontious, Elizabeth Veinott (2022). [Identifying and Addressing Risks in the Early Design of a Sociotechnical System through Premortem (abstract)](https://doi.org/10.1177/1071181322661307). Field study or report, accessed 2026-12-27.

[^kannan-2026]: Anusha Kannan, Anna Hartz, Elizabeth Veinott (2026). [Evaluating Public Plans for AI Systems: Comparing Premortem and Promortems (abstract)](https://doi.org/10.1177/10711813261498843). Field study or report, accessed 2026-12-27.

[^invthink]: Yubin Kim and co-authors (2026). [InvThink: Premortem Reasoning for Safer Language Models (version 3)](https://arxiv.org/abs/2510.01569). Field study or report, accessed 2026-12-27.
