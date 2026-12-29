# Premortem

`premortem` · practice · Steering and improving · also called pre-mortem, Pre-mortem Method of Risk Assessment

An exercise run after a team has been briefed on a plan, in which it imagines that the plan has failed and works out why.

* This page as Markdown: https://process-bible.koeda.me/processes/premortem.md
* Origin: Gary Klein, 2007
* Starter kit: [Start premortems](../kits/premortem.md)
* With AI (re-evaluated): A 2026 study compared premortems with other exercises on a plan for an automated system, and a preprint builds a similar step into how a model is prompted and trained.[^kannan-2026]

## Words used here

| Word | What it means here |
|---|---|
| Immediate cause | A factor that would directly bring about the failure, occurring just before it in the sequence of events.[^mod] |
| Post-mortem | **Our reading:** an examination of the causes after something has died or failed. |
| Private beta | **Our reading:** an early release of a service to a limited group of invited users. |
| Sprint | **Our reading:** a short fixed period of planned work, a term the team takes from agile methods. |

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

## How to adopt it

**Our reading:** the steps without a footnote are our additions to the exercise that Klein and the UK Ministry of Defence describe.[^klein][^mod]

1. Brief the team on the plan.[^klein]
2. Ask everyone to assume that the plan has failed, and say what failure looks like.[^mod]
3. Have people write immediate causes on their own, then collect them.
4. For each cause, work backwards until you reach a decision the team controls.[^mod]
5. Choose actions, give each an owner and a date, and change the plan where needed.
6. Set a time to look at the list again.

A UK digital health team ran one session of about two hours before a private beta. The team split into two groups, one imagining a disaster and the other a great success. They then voted for the top three risks and opportunities, and planned next steps. The team also invited people from the wider organisation and moved some actions into its current sprint.[^pattinson-2018]

## How it goes wrong

- **Owners are left for later.** A UK digital health team reports that it ran out of time, did not assign owners to the actions, and agreed to do so at the next week's planning.[^pattinson-2018]
- **Our reading:** the session is held after the decision is taken and nothing may change. The exercise then only records worries.
- **Our reading:** people with less power hold back the causes that point at a leader. Writing ideas down silently before discussion gives them a way in.

## Problems it addresses

* `big-risks-ignored`: After a briefing on the plan, the team imagines that the plan has failed and lists the threats and hurdles that could do it. (the proposer's own material)[^klein]

## Problems it is named as not solving

* `estimates-unreliable`: **Our reading:** It lists ways a plan could fail and puts no number on how likely each one is.
* `failures-repeat`: **Our reading:** It reasons about a failure that has not happened, so it does not record what real failures taught.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** A short exercise can be run again each time the plan changes.
* Fits `cost-of-late-change=high`: **Our reading:** A weakness found before work starts can be removed by changing the plan.
* Strains `customer-access=milestones-only`: **Our reading:** Causes that only the customer knows about are unlikely to be named by a team meeting alone.

## Relations

* this confused-with [Blameless postmortem](blameless-postmortem.md): A UK defence handbook explains a pre-mortem by comparing it with a post-mortem; one examines an imagined failure, the other a real one.
* [After Action Review](after-action-review.md) alternative-to this: A premortem imagines failure before the work; an after action review looks at what happened.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^klein]: Gary Klein (2026). [Premortem](https://www.gary-klein.com/premortem). Primary source, accessed 2026-12-27.

[^mod]: UK Ministry of Defence (2021). [Red Teaming Handbook, third edition](https://assets.publishing.service.gov.uk/media/61702155e90e07197867eb93/20210625-Red_Teaming_Handbook.pdf). Commentary, accessed 2026-12-27.

[^pattinson-2018]: Colin Pattinson (2018). [Pre-mortems: identifying opportunities and risks](https://digitalhealth.blog.gov.uk/2018/09/20/pre-mortem-identifying-opportunities-and-risks/). Field study or report, accessed 2026-12-27.

[^gilmartin-2019]: Heather Gilmartin, Emily Lawrence, Chelsea Leonard, Marina McCreight, Lynette Kelley, Brandi Lippmann, Andrew Coy, Robert E. Burke (2019). [Brainwriting Premortem (abstract)](https://doi.org/10.1097/ncq.0000000000000360). Field study or report, accessed 2026-12-27.

[^bettin-2022]: Briana Bettin, Kelly Steelman, Charles Wallace, Dana Pontious, Elizabeth Veinott (2022). [Identifying and Addressing Risks in the Early Design of a Sociotechnical System through Premortem (abstract)](https://doi.org/10.1177/1071181322661307). Field study or report, accessed 2026-12-27.

[^kannan-2026]: Anusha Kannan, Anna Hartz, Elizabeth Veinott (2026). [Evaluating Public Plans for AI Systems: Comparing Premortem and Promortems (abstract)](https://doi.org/10.1177/10711813261498843). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
