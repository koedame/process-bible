---
type: Process
title: V-Modell XT
description: Germany's federal reference model for system development projects, which fits products, roles and decision gates to each project by tailoring.
x-pb-id: v-modell-xt
x-pb-kind: framework
x-pb-layer: whole-effort
x-pb-origin:
  by: [Federal Republic of Germany]
  year: 2005
  source: soto-2007
x-pb-relations:
  - to: v-model
    type: confused-with
    note: "Our reading: the name and the V picture suggest the plain V-model. V-Modell XT adds products, roles, decision gates and tailoring, and sets its V inside a management model."
  - to: iterative-and-incremental-development
    type: implements
    note: The 2.3 federal edition is laid out for iterative work, with the development cycle run through several times.
  - to: scrum
    type: used-with
    note: The 2.3 federal edition includes a Scrum flow for steering a contractor's software development.
x-pb-solves:
  - problem: process-inconsistent
    how: It gives client and contractor one vocabulary and one description of the procedure to start from.
    evidence: origin
    source: bund-23
  - problem: compliance-evidence
    how: Named results must be finished at each decision gate, the gate decision is documented, and departures from the model are recorded with their reasons.
    evidence: origin
    source: bund-23
  - problem: authority-unclear
    how: Each product has exactly one responsible role, and its decision points call for a decision on how the project goes on.
    evidence: origin
    source: bund-23
  - problem: one-size-process
    how: Tailoring picks the project type and characteristics and yields matching products, roles and flow.
    evidence: origin
    source: bund-23
x-pb-does-not-solve:
  - problem: code-health-declines
    how: The 2.3 federal edition says code should be reviewed regularly and checked against coding guidelines, and we found no refactoring practice in it.
    evidence: reading
x-pb-fit:
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: Client and contractor run separate projects joined by a defined interface, with a formal acceptance.
    evidence: origin
    source: bund-23
  - when: { audit: traceability-required }
    effect: fits
    why: The federal edition states that it meets the courts of audit's 2011 minimum IT requirements for project management, development and test and release.
    evidence: origin
    source: bund-23
  - when: { requirements: fixed-upfront }
    effect: fits
    why: In a joint or in-house project, its incremental strategy suits above all requirements judged relatively stable and low technical risk.
    evidence: origin
    source: bund-23
  - when: { requirements: unknown }
    effect: fits
    why: In a joint or in-house project, its prototypical strategy starts from the view that requirements often cannot be defined in advance, and is used above all where building the system carries risk.
    evidence: origin
    source: bund-23
  - when: { team-count: one }
    effect: strains
    why: A small team takes on roles, products and gates built for projects with a steering committee.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: The 2.3 federal edition does not mention artificial intelligence, and a 2019 paper works out how to run projects that build AI components inside the model.
  source: bregenzer-2019
x-pb-sources:
  - key: bund-23
    title: "V-Modell XT Bund, Version 2.3 (in German)"
    author: [V-Modell-XT-Bund-Autoren]
    year: 2019
    url: https://www.itzbund.de/static/download/Produkte/VMXT/V-Modell-XT-Bund-2.3.pdf
    kind: primary
    accessed: 2026-12-27
  - key: weit-24
    title: "V-Modell XT und V-Modell XT Bund in Version 2.4 erschienen (in German)"
    author: [WEIT e.V.]
    year: 2024
    url: https://weit-verein.de/v-modell-xt-und-v-modell-xt-bund-in-version-2-4-erschienen/
    kind: primary
    accessed: 2026-12-27
  - key: weit-variants
    title: "Übersicht der frei zugänglichen V-Modell XT Varianten (in German)"
    author: [WEIT e.V.]
    year: n.d.
    url: https://weit-verein.de/das-v-modell-xt/uebersicht-der-frei-zugaenglichen-v-modell-xt-varianten/
    kind: primary
    accessed: 2026-12-27
  - key: soto-2007
    title: "Maintaining a Large Process Model Aligned with a Process Standard: An Industrial Example"
    author: [Martín Soto, Jürgen Münch]
    year: 2007
    url: https://arxiv.org/abs/1401.4808
    kind: field
    accessed: 2026-12-27
  - key: soto-2008
    title: "The Secret Life of a Process Description: A Look into the Evolution of a Large Process Model"
    author: [Martín Soto, Alexis Ocampo, Jürgen Münch]
    year: 2008
    url: https://arxiv.org/abs/1401.4282
    kind: field
    accessed: 2026-12-27
  - key: armbrust-2007
    title: Experiences and Results from Tailoring and Deploying a Large Process Standard in a Company
    author: [Ove Armbrust, Jan Ebell, Ulrike Hammerschall, Jürgen Münch, Daniela Thoma]
    year: 2007
    url: http://ove-armbrust.de/downloads/Armbrust-SPIP-SI-EuroSPI2007.pdf
    kind: field
    accessed: 2026-12-27
  - key: kuhrmann-2015
    title: "From Pragmatic to Systematic Software Process Improvement: An Evaluated Approach"
    author: [Marco Kuhrmann, Daniel Méndez Fernández]
    year: 2015
    url: https://arxiv.org/abs/1702.05723
    kind: field
    accessed: 2026-12-27
  - key: bregenzer-2019
    title: Is the V-Model XT ready for IT-projects applying CRISP-DM? (in German)
    author: [Stefan Bregenzer]
    year: 2019
    url: https://ceur-ws.org/Vol-2454/paper_77.pdf
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: v-modell-xt
x-pb-reviewed: 2026-12-27
---
V-Modell XT is the German federal government's reference model for planning and carrying out system development projects. It defines the products a project must deliver, the roles answerable for them and the decision points where progress is judged, and it is tailored to each project.[^bund-23] The V-shaped development path its name recalls is one part of it.[^bund-23]

## At a glance

![V-Modell XT as a V over time: decision gates run from project approval down to units designed and up again to completion, an arc on each level links a test's specification to its verdict, and an arrow returns for the next iteration](v-modell-xt.svg)

Time runs from left to right, and a gate lower on the page decides on a finer part of the system. The development "V" specifies and decomposes on the way down, and builds and integrates on the way up. Test specifications come from the descending side and test records from the ascending side, level by level. At each gate the project is checked and a decision is taken on going on. Projects usually run through the V several times.[^bund-23] The arcs, the choice of gates and their pairing are our simplification; the 2.3 federal edition describes 23 decision points.[^bund-23] The gate names are our translations from German. Reports from 2007 record use in two private companies.[^armbrust-2007][^soto-2007]

## Words used here

| Word | What it means here |
|---|---|
| Product | Any result a project creates or uses, such as a document, a plan or software.[^bund-23] **Our reading:** it is not only the thing shipped to users. |
| Decision point | A quality gate where progress is checked against the products due and someone decides whether the project goes on.[^bund-23] |
| Tailoring | Choosing the project type, its variant and the project characteristics, which settles what applies to one project.[^bund-23] |
| Execution strategy | The chosen ordering of decision points, and so of the products and activities.[^bund-23] |
| Project type | The basic kind of project, which roughly fixes the building blocks and characteristics that apply.[^bund-23] |

## Where it comes from

The German V-Modell dates to the mid-1980s. V-Modell 97 was released as a software development standard for the federal government and stayed unchanged until 2004, when a publicly funded consortium of industrial and research institutions reworked it into V-Modell XT.[^soto-2008] Version 1.0 was finished in January 2005.[^soto-2007]

The model is now maintained by WEIT e.V., an association for its further development,[^weit-variants] which released version 2.4 of both the general model and the federal edition on 24 May 2024.[^weit-24] The federal edition, V-Modell XT Bund, adapts it for federal authorities as client and for development inside them. This page relies on parts of that edition's version 2.3 of 2019, which is in German.[^bund-23] English terms and wording taken from the German sources are our translations. WEIT's announcement of 2.4 lists added accessibility requirements, a removed reference on other standards and a web-based tailoring assistant among the changes.[^weit-24]

The federal edition describes itself as an offer by the Federal Government Commissioner for IT to all federal authorities that run system development projects.[^bund-23] A 2019 paper in German states that an interministerial coordination committee has made V-Modell XT compulsory for federal authorities since November 2004; this is our translation.[^bregenzer-2019]

The "XT" stands for "extreme tailoring" or "extendable".[^bund-23]

## What it solves

- **No shared way of working.** Detailed descriptions and defined terms give the people involved one vocabulary, which the model says reduces friction between client and contractor and inside teams.[^bund-23]
- **Deviations seen late.** Prescribed results, responsible roles and decision points are meant to make a project transparent, so that departures from plan and risks surface early.[^bund-23]
- **Results that are incomplete or weak.** The model describes what each result should contain and has results checked early, by their authors and, where required, by independent quality assurance.[^bund-23]
- **Federal rules scattered across standards.** The federal edition builds in the economic-feasibility method WiBe and the procurement guide UfAB, and links information security work to the decision points.[^bund-23]

## What it does not solve

- **Running the system afterwards.** The model covers planning, developing and further developing IT systems, designing operating tasks, and first coordinating who will maintain and extend them. It does not cover organising and carrying out those tasks after that.[^bund-23]
- **Hardware and pure contractor work, in the federal edition.** V-Modell XT Bund leaves hardware development and pure contractor projects to the general V-Modell XT and its variants.[^bund-23]
- **Our reading:** code that gets harder to change. The 2.3 federal edition lets requirements cover changeability, and says code should be reviewed regularly and checked against coding guidelines with tools.[^bund-23] We found no refactoring practice in it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A client has a contractor build the system | fits | The two sides run separate projects joined by a defined interface; the client sets requirements and checks the results.[^bund-23] |
| Requirements relatively stable, low technical risk | fits | Where client and contractor work in one project, as in in-house development, the incremental strategy suits this above all; client changes inside an increment are to be avoided and taken into the next one.[^bund-23] |
| Requirements cannot be settled up front | fits | In such a joint project, the prototypical strategy delivers in stages and is used above all where building carries risk. With a separate contractor, the client can instead ask for agile development and refine requirements as results arrive.[^bund-23] |
| Auditors require evidence | fits | The federal edition states that it meets the audit courts' 2011 minimum IT requirements for project management, software development and test and release.[^bund-23] |
| One small team, its own product | strains | **Our reading:** steering committee, named roles and gate decisions cost a lot when one group decides everything anyway. |

## Strengths and weaknesses

- **Our reading:** test work is planned with the design it checks, so a requirement or specification has a named place where it will be tested.
- **Our reading:** another is that tailoring is part of the model, so leaving things out follows a stated procedure.
- **Our reading:** it is heavy. Someone has to understand the model well enough to tailor it before it saves anyone time.

A study of one privately held company of about 1,200 employees reports that its tailoring removed more than half of the original model elements as irrelevant and then added new ones. A newer version of the model had appeared meanwhile. By March 2007 the company had not tried to merge it in, though members of its software process group had expressed interest in doing so, at least in part.[^soto-2007]

The retailer Josef Witt tailored the model for its data processing department of 80 employees. Its staff and research partners report about 330 person days for analysis and design and about 370 for training and deployment. They report that projects were running as fast as before. They also report unified terms and templates, better documentation and, after about a year, almost all employees convinced. The report gives no comparison measurement of quality.[^armbrust-2007]

## How it goes wrong

**The shipped project types may not cover yours.** At Josef Witt, except for client-server development, none of the company's relevant project types existed in the standard model, so they had to be created.[^armbrust-2007]

**Staff resist it.** The same report says many employees were sceptical at the start. It says constant information and involving all departments removed those fears, and counts a help desk and management backing among the success factors.[^armbrust-2007]

**The tailored copy drifts from the standard.** In the case Soto and Münch studied, it was very difficult to work out by hand how much the company and the standard had each changed, so the effort of aligning them was hard to estimate. With their comparison tool, the authors judged alignment probably viable, but had not yet done it.[^soto-2007]

- **Our reading:** gates turn into signature collection. A gate that never leads to a repeat, a restart or a stop has stopped judging.

## How to adopt it

1. In the federal edition, have the project mandate, the economic-feasibility estimate and the information security checklist ready before the start.[^bund-23]
2. Tailor: choose the project type, its variant and the project characteristics, using the project assistant.[^bund-23]
3. Plan the decision points in the order the chosen execution strategy allows, with dates.[^bund-23]
4. Give every product one responsible role, and decide who does the independent checks.[^bund-23]
5. Record every departure from the model, such as a dropped product or activity, with its reason.[^bund-23]
6. **Our reading:** before company-wide use, try the tailored model on a new project and budget for training and help, not only for writing the process.

## How it relates

The development "V" is one part of the model. It is embedded in a management model covering project management, quality assurance, problem and change handling and configuration management.[^bund-23] **Our reading:** the [V-model](v-model.md) as a lifecycle shape says which test answers which design step. V-Modell XT also says who owns each document and who decides when to go on.

The model is designed for [iterative work](iterative-and-incremental-development.md), and its federal edition says methods such as [Scrum](scrum.md) or Kanban can, depending on the project, be combined with it, above all to shape the base of the V.[^bund-23]

WEIT lists variants for Bavaria's finance administration, the Bundeswehr and the federal IT provider, and industry adaptations at Witt Weiden and EADS.[^weit-variants] Kuhrmann and Méndez Fernández describe a German government agency that had its own variant of the federal edition and released one major process update a year.[^kuhrmann-2015]

## What changes with AI

The 2.3 federal edition does not mention artificial intelligence.[^bund-23] WEIT's announcement of 2.4 names no AI change among those it highlights.[^weit-24]

A 2019 paper by an author at the Federal Ministry of Finance compares the model with CRISP-DM, a process for data mining projects, to prepare for projects that build AI components. It concludes that V-Modell XT can serve as their base with changes, such as a new data catalogue product. It also concludes that trained-model artefacts without source code can be handled under the rules for software modules. It states that practical evaluation is still missing. The paper is in German; this summary is our translation.[^bregenzer-2019]

- **Our reading:** that paper is about building AI into a system. When AI writes the code, we would keep the gates and test records and check that someone still reads what passes them.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^bund-23]: V-Modell-XT-Bund-Autoren (2019). [V-Modell XT Bund, Version 2.3 (in German)](https://www.itzbund.de/static/download/Produkte/VMXT/V-Modell-XT-Bund-2.3.pdf). Primary source, accessed 2026-12-27.

[^weit-24]: WEIT e.V (2024). [V-Modell XT und V-Modell XT Bund in Version 2.4 erschienen (in German)](https://weit-verein.de/v-modell-xt-und-v-modell-xt-bund-in-version-2-4-erschienen/). Primary source, accessed 2026-12-27.

[^weit-variants]: WEIT e.V (n.d.). [Übersicht der frei zugänglichen V-Modell XT Varianten (in German)](https://weit-verein.de/das-v-modell-xt/uebersicht-der-frei-zugaenglichen-v-modell-xt-varianten/). Primary source, accessed 2026-12-27.

[^soto-2007]: Martín Soto, Jürgen Münch (2007). [Maintaining a Large Process Model Aligned with a Process Standard: An Industrial Example](https://arxiv.org/abs/1401.4808). Field study or report, accessed 2026-12-27.

[^soto-2008]: Martín Soto, Alexis Ocampo, Jürgen Münch (2008). [The Secret Life of a Process Description: A Look into the Evolution of a Large Process Model](https://arxiv.org/abs/1401.4282). Field study or report, accessed 2026-12-27.

[^armbrust-2007]: Ove Armbrust, Jan Ebell, Ulrike Hammerschall, Jürgen Münch, Daniela Thoma (2007). [Experiences and Results from Tailoring and Deploying a Large Process Standard in a Company](http://ove-armbrust.de/downloads/Armbrust-SPIP-SI-EuroSPI2007.pdf). Field study or report, accessed 2026-12-27.

[^kuhrmann-2015]: Marco Kuhrmann, Daniel Méndez Fernández (2015). [From Pragmatic to Systematic Software Process Improvement: An Evaluated Approach](https://arxiv.org/abs/1702.05723). Field study or report, accessed 2026-12-27.

[^bregenzer-2019]: Stefan Bregenzer (2019). [Is the V-Model XT ready for IT-projects applying CRISP-DM? (in German)](https://ceur-ws.org/Vol-2454/paper_77.pdf). Commentary, accessed 2026-12-27.
