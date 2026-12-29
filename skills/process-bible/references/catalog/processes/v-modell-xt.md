# V-Modell XT

`v-modell-xt` · framework · The whole effort

Germany's federal reference model for system development projects, which fits products, roles and decision gates to each project by tailoring.

* This page as Markdown: https://process-bible.koeda.me/processes/v-modell-xt.md
* Origin: Federal Republic of Germany, 2005
* Starter kit: [Starting V-Modell XT](../kits/v-modell-xt.md)
* With AI (re-evaluated): The 2.3 federal edition does not mention artificial intelligence, and a 2019 paper works out how to run projects that build AI components inside the model.[^bregenzer-2019]

## Words used here

| Word | What it means here |
|---|---|
| Product | Any result a project creates or uses, such as a document, a plan or software.[^bund-23] **Our reading:** it is not only the thing shipped to users. |
| Decision point | A quality gate where progress is checked against the products due and someone decides whether the project goes on.[^bund-23] |
| Tailoring | Choosing the project type, its variant and the project characteristics, which settles what applies to one project.[^bund-23] |
| Execution strategy | The chosen ordering of decision points, and so of the products and activities.[^bund-23] |
| Project type | The basic kind of project, which roughly fixes the building blocks and characteristics that apply.[^bund-23] |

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

## How to adopt it

1. In the federal edition, have the project mandate, the economic-feasibility estimate and the information security checklist ready before the start.[^bund-23]
2. Tailor: choose the project type, its variant and the project characteristics, using the project assistant.[^bund-23]
3. Plan the decision points in the order the chosen execution strategy allows, with dates.[^bund-23]
4. Give every product one responsible role, and decide who does the independent checks.[^bund-23]
5. Record every departure from the model, such as a dropped product or activity, with its reason.[^bund-23]
6. **Our reading:** before company-wide use, try the tailored model on a new project and budget for training and help, not only for writing the process.

## How it goes wrong

**The shipped project types may not cover yours.** At Josef Witt, except for client-server development, none of the company's relevant project types existed in the standard model, so they had to be created.[^armbrust-2007]

**Staff resist it.** The same report says many employees were sceptical at the start. It says constant information and involving all departments removed those fears, and counts a help desk and management backing among the success factors.[^armbrust-2007]

**The tailored copy drifts from the standard.** In the case Soto and Münch studied, it was very difficult to work out by hand how much the company and the standard had each changed, so the effort of aligning them was hard to estimate. With their comparison tool, the authors judged alignment probably viable, but had not yet done it.[^soto-2007]

- **Our reading:** gates turn into signature collection. A gate that never leads to a repeat, a restart or a stop has stopped judging.

## Problems it addresses

* `process-inconsistent`: It gives client and contractor one vocabulary and one description of the procedure to start from. (the proposer's own material)[^bund-23]
* `compliance-evidence`: Named results must be finished at each decision gate, the gate decision is documented, and departures from the model are recorded with their reasons. (the proposer's own material)[^bund-23]
* `authority-unclear`: Each product has exactly one responsible role, and its decision points call for a decision on how the project goes on. (the proposer's own material)[^bund-23]
* `one-size-process`: Tailoring picks the project type and characteristics and yields matching products, roles and flow. (the proposer's own material)[^bund-23]

## Problems it is named as not solving

* `code-health-declines`: **Our reading:** The 2.3 federal edition says code should be reviewed regularly and checked against coding guidelines, and we found no refactoring practice in it.

## The rows the chooser weighs

* Fits `work-type=fixed-scope-contract`: Client and contractor run separate projects joined by a defined interface, with a formal acceptance. (the proposer's own material)[^bund-23]
* Fits `audit=traceability-required`: The federal edition states that it meets the courts of audit's 2011 minimum IT requirements for project management, development and test and release. (the proposer's own material)[^bund-23]
* Fits `requirements=fixed-upfront`: In a joint or in-house project, its incremental strategy suits above all requirements judged relatively stable and low technical risk. (the proposer's own material)[^bund-23]
* Fits `requirements=unknown`: In a joint or in-house project, its prototypical strategy starts from the view that requirements often cannot be defined in advance, and is used above all where building the system carries risk. (the proposer's own material)[^bund-23]
* Strains `team-count=one`: **Our reading:** A small team takes on roles, products and gates built for projects with a steering committee.

## Relations

* this confused-with [V-model (Vee model)](v-model.md): Our reading: the name and the V picture suggest the plain V-model. V-Modell XT adds products, roles, decision gates and tailoring, and sets its V inside a management model.
* this implements [Iterative and incremental development](iterative-and-incremental-development.md): The 2.3 federal edition is laid out for iterative work, with the development cycle run through several times.
* this used-with [Scrum](scrum.md): The 2.3 federal edition includes a Scrum flow for steering a contractor's software development.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^bund-23]: V-Modell-XT-Bund-Autoren (2019). [V-Modell XT Bund, Version 2.3 (in German)](https://www.itzbund.de/static/download/Produkte/VMXT/V-Modell-XT-Bund-2.3.pdf). Primary source, accessed 2026-12-27.

[^soto-2007]: Martín Soto, Jürgen Münch (2007). [Maintaining a Large Process Model Aligned with a Process Standard: An Industrial Example](https://arxiv.org/abs/1401.4808). Field study or report, accessed 2026-12-27.

[^armbrust-2007]: Ove Armbrust, Jan Ebell, Ulrike Hammerschall, Jürgen Münch, Daniela Thoma (2007). [Experiences and Results from Tailoring and Deploying a Large Process Standard in a Company](http://ove-armbrust.de/downloads/Armbrust-SPIP-SI-EuroSPI2007.pdf). Field study or report, accessed 2026-12-27.

[^bregenzer-2019]: Stefan Bregenzer (2019). [Is the V-Model XT ready for IT-projects applying CRISP-DM? (in German)](https://ceur-ws.org/Vol-2454/paper_77.pdf). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
