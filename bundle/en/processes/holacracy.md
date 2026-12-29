---
type: Process
title: Holacracy
description: A written constitution that moves authority into roles and circles, which are changed through governance meetings.
x-pb-id: holacracy
x-pb-kind: framework
x-pb-layer: scaling
x-pb-origin:
  by: [Brian Robertson, HolacracyOne]
  year: 2007
  source: schell-2021
x-pb-relations: []
x-pb-solves:
  - problem: authority-unclear
    how: A role may have a written purpose, domains and accountabilities, and may act for its purpose unless a rule forbids it.
    evidence: origin
    source: constitution
  - problem: no-regular-improvement
    how: Anyone filling a role can bring a gap between how things are and how they could be to a meeting that changes roles and rules.
    evidence: origin
    source: constitution
x-pb-does-not-solve:
  - problem: knowledge-silos
    how: It assigns work to roles, and nothing in the parts read for this page spreads the skill of a role to a second person.
    evidence: reading
  - problem: priorities-unaligned
    how: A circle lead can set priorities and strategies, but the constitution does not say how to find good ones.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: Circles nest inside circles, and each inner circle is linked to the one around it.
    evidence: origin
    source: constitution
  - when: { team-count: one }
    effect: strains
    why: A full constitution with several meeting procedures is a lot of rules for one small group.
    evidence: reading
  - when: { requirements: evolving }
    effect: fits
    why: Roles and rules are changed by proposal as tensions appear, not redrawn once.
    evidence: origin
    source: constitution
  - when: { audit: traceability-required }
    effect: strains
    why: The authors of one study remark that legal questions of certified quality management, corporate governance and reporting under Holacracy are still to be solved.
    evidence: reading
    source: schell-2021
x-pb-ai-era:
  status: no-change-reported
  summary: The constitution text read here does not mention artificial intelligence or software agents as members.
  source: constitution
x-pb-sources:
  - key: constitution
    title: Holacracy Constitution
    author: HolacracyOne and contributors
    year: n.d.
    url: https://raw.githubusercontent.com/holacracyone/Holacracy-Constitution/master/Holacracy-Constitution.md
    kind: primary
    accessed: 2026-12-27
  - key: readme
    title: "Introduction: Holacracy Constitution"
    author: HolacracyOne
    year: n.d.
    url: https://github.com/holacracyone/Holacracy-Constitution
    kind: primary
    accessed: 2026-12-27
  - key: about
    title: About Holacracy
    author: HolacracyOne
    year: n.d.
    url: https://www.holacracy.org/about
    kind: primary
    accessed: 2026-12-27
  - key: schell-2021
    title: "Change the way of working. Ways into self-organization with the use of Holacracy: An empirical investigation"
    author: [Sabrina Schell, Nicole Bischof]
    year: 2021
    url: https://www.ost.ch/fileadmin/dateiliste/3_forschung_dienstleistung/institute/iol/publikationen/2021/schell_bischof_2021_emre.12457.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "Adopting it means declaring that a whole written constitution governs the organization, and the sources read here give no smaller trial to start with." }
x-pb-reviewed: 2026-12-27
---
Holacracy is a framework for governing and managing an organization, set out in a written constitution.[^readme] Those who adopt it cede their power to run the organization into its rules, except any power they have no authority to delegate.[^constitution] HolacracyOne maintains the framework.[^about]

## At a glance

![Tensions from the work of a circle go to governance meetings, where one role is split in two and later another is removed, while one tension becomes a next action](holacracy.svg)

The figure shows one circle over time. A tension is a gap a person sees between how a role is working and how it could work. Some tensions only need a next action. Others lead to a proposal to change the circle's roles, which a governance meeting adopts once no valid objection remains.[^constitution]

## Words used here

| Word | What it means here |
|---|---|
| Role | A written part of the organization with a purpose, domains or accountabilities, assigned to one or more people.[^constitution] **Our reading:** it is not a job title. |
| Circle | A group of roles, which a role can be broken down into.[^constitution] A study observed that circles did not work as teams.[^schell-2021] |
| Tension | A gap a person sees between how a role is working and how it could work.[^constitution] **Our reading:** it does not mean conflict between people. |
| Domain | Something a role controls, so that others need permission before they materially affect it.[^constitution] |
| Accountability | An ongoing activity that a role is expected to carry out.[^constitution] |
| Circle lead | The role that assigns roles in a circle and sets priorities.[^constitution] A 2021 study calls it lead link.[^schell-2021] **Our reading:** it is not meant to be a line manager. |

## Where it comes from

A 2021 study says Holacracy was invented in 2007 and promoted since 2015.[^schell-2021] The publisher's repository says Brian Robertson and HolacracyOne developed the constitution up to version 4.0, and lists further contributors for later versions.[^readme] Holacracy is a registered trademark of HolacracyOne.[^readme]

The constitution defines these parts:[^constitution]

- **Roles** may have a purpose, domains, which they control, and accountabilities, which are ongoing activities. A role can be assigned to one or more people.
- **Circles** organize roles. A role can be broken down into a circle of its own, so circles nest; the roles that the constitution itself defines are the exception.
- **Two roles** tie a circle to the one around it. A circle lead assigns roles and sets priorities and strategies. The circle may also elect a representative to carry its concerns outward.
- **Governance meetings** change roles and policies. **Tactical meetings** handle operations, with default steps such as checklists, metrics, project updates and an agenda of items to sort out.

## What it solves

- **Unclear authority.** A role may take any action for its purpose unless a rule forbids it. Before an action with a material effect on another role's domain it needs permission, which it may also get by announcing its intent and allowing time for objections.[^constitution]
- **Change that needs a reorganization.** A proposal to change a role must address a tension with an actual example. An objection must meet set criteria, and the facilitator may not judge how accurate or important the arguments for it are.[^constitution]
- **Arguing a change through.** By default, the meeting that adopts a change runs through these steps: present the proposal, clarifying questions, reactions, a chance to clarify, an objection round, then integration.[^constitution]

## What it does not solve

- **Belonging to a group.** A study of holacratic organizations in Switzerland observed that circles did not work as teams. Where a project needed collaboration, employees looked on their own for others to build a team with.[^schell-2021]
- **Care for the person behind the role.** The same study argues that roles cannot in practice be fully separated from persons, and that organizations need added space for personal matters and support such as coaches and a human resources function.[^schell-2021]
- **Learning the practice.** The publisher says the constitution is not an instruction manual, and that reading it will not teach you how to practice Holacracy.[^readme]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Several groups whose roles keep changing | fits | Circles nest and are changed by proposal.[^constitution] |
| People who want explicit rules about authority | fits | Authority is written into roles and policies.[^constitution] |
| People who want flexible, informal meetings | strains | From meetings they watched and from interviews, the authors report that meetings were judged highly formal and in part counterintuitive, especially at the start.[^schell-2021] |
| Managers who keep the old roles under new names | strains | In two companies of the study, former managers filled 90% of the lead link roles (now called circle lead), and some people kept treating them as managers.[^schell-2021] |
| An organization already in difficulty | strains | One interviewee would recommend it only for healthy organizations. This is a single opinion.[^schell-2021] |

## Strengths and weaknesses

- **Strength:** some interviewees valued that separating role and person helped keep work problems from becoming personal.[^schell-2021]
- **Strength:** one interviewee said the structured meetings leave no time for chat and get to the point. The same person had seen many people struggle with them, especially when a facilitator did not keep to the structure.[^schell-2021]
- **Weakness:** the study found self-leadership of particular importance while Holacracy is being introduced, and says the system lacks a role for mediating conflicts. One interviewee described conflicts that no one took the lead to solve, until the group booked a seminar.[^schell-2021]
- **Our reading:** the evidence is narrow. The study is an exploratory case study, mostly from interviews, in Switzerland.[^schell-2021] It does not measure performance.

## How it goes wrong

- **Meetings stall at the start.** Early meetings took long because people did not yet know the process, and some did not know when to raise a tension.[^schell-2021]
- **Shadow hierarchy.** Where former managers hold the lead link roles, they keep part of their old authority.[^schell-2021]
- **People opt out.** The study describes people who act as if nothing had changed, and others who actively resist and try to return to hierarchy. Where many in a circle did the latter, meetings and records suffered.[^schell-2021]
- **Teams vanish.** Splitting teams into roles and circles took away a team identity that the system does not rebuild by itself.[^schell-2021]

## How to adopt it

**Our reading:** treat it as a change to practice for a long period, not as a document to sign.

1. Decide who adopts it. The constitution is meant to be referred to by a declaration, such as a board resolution or a policy of the chief executive.[^readme]
2. If it helps, write the first roles; the constitution lets those who adopt it define an initial structure.[^constitution]
3. Train people in the two meeting types by holding them. Interviewees said it is learned by doing.[^schell-2021]
4. Arrange a way to handle conflicts, which the study found missing, and coaching, which it recommends.[^schell-2021]
5. Watch whether decisions still travel to former managers.[^schell-2021]

## How it relates

[Sociocracy](sociocracy.md) is another way of building an organization from circles, with its own consent procedure. A 2021 study names both as ways to change the design of a whole organization.[^schell-2021] **Our reading:** they look alike in linking circles through a leader and a representative; see the Sociocracy page before choosing.

## What changes with AI

The constitution text read here does not mention artificial intelligence.[^constitution]

- **Our reading:** an agent could be given a written role with a narrow domain, but the constitution assigns responsibilities to the people who fill roles. A team would have to decide for itself who answers for an agent's work.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^constitution]: HolacracyOne and contributors (n.d.). [Holacracy Constitution](https://raw.githubusercontent.com/holacracyone/Holacracy-Constitution/master/Holacracy-Constitution.md). Primary source, accessed 2026-12-27.

[^readme]: HolacracyOne (n.d.). [Introduction: Holacracy Constitution](https://github.com/holacracyone/Holacracy-Constitution). Primary source, accessed 2026-12-27.

[^about]: HolacracyOne (n.d.). [About Holacracy](https://www.holacracy.org/about). Primary source, accessed 2026-12-27.

[^schell-2021]: Sabrina Schell, Nicole Bischof (2021). [Change the way of working. Ways into self-organization with the use of Holacracy: An empirical investigation](https://www.ost.ch/fileadmin/dateiliste/3_forschung_dienstleistung/institute/iol/publikationen/2021/schell_bischof_2021_emre.12457.pdf). Field study or report, accessed 2026-12-27.
