---
type: Process
title: Threat modeling
description: Analyzing a representation of a system to find security and privacy concerns, and deciding what to do about them.
x-pb-id: threat-modeling
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-origin:
  by: [No single originator (Loren Kohnfelder and Praerit Garg documented the first method at Microsoft)]
  year: 1999
  source: shostack
x-pb-relations:
  - to: design-docs
    type: used-with
    note: A design document has a place for security concerns, where the findings of a threat model can be recorded.
x-pb-solves:
  - problem: design-flaws-found-in-code
    how: The team analyzes a representation of the system and can pinpoint design issues that need mitigation early.
    evidence: origin
    source: manifesto
  - problem: security-late
    how: The threats found can inform later decisions in design, development and testing, as well as after deployment.
    evidence: origin
    source: manifesto
x-pb-does-not-solve:
  - problem: docs-out-of-date
    how: Shostack reported in 2008 that relating software models to the code was still an open problem.
    evidence: origin
    source: shostack
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: The manifesto asks teams to follow design changes in iterations, each scoped to a manageable part of the system.
    evidence: origin
    source: manifesto
  - when: { cost-of-late-change: high }
    effect: fits
    why: Microsoft presents it as a way to address risks before they become costly to fix.
    evidence: origin
    source: ms-tools
x-pb-ai-era:
  status: changed
  summary: Microsoft documents an open-source threat modeling tool with optional AI-assisted design and review, alongside its Threat Modeling Tool.
  source: ms-tools
x-pb-sources:
  - key: manifesto
    title: Threat Modeling Manifesto
    author: Threat Modeling Manifesto authors
    year: n.d.
    url: https://www.threatmodelingmanifesto.org/
    kind: primary
    accessed: 2026-12-27
  - key: shostack
    title: Experiences Threat Modeling at Microsoft
    author: Adam Shostack
    year: 2008
    url: https://shostack.org/files/papers/modsec08/Shostack-ModSec08-Experiences-Threat-Modeling-At-Microsoft.pdf
    kind: primary
    accessed: 2026-12-27
  - key: ms-tools
    title: Microsoft threat modeling tools
    author: Microsoft
    year: 2026
    url: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool
    kind: primary
    accessed: 2026-12-27
  - key: owasp-cs
    title: Threat Modeling Cheat Sheet
    author: OWASP Cheat Sheet Series
    year: n.d.
    url: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
    kind: commentary
    accessed: 2026-12-27
  - key: stevens
    title: "The Battle for New York: A Case Study of Applied Digital Threat Modeling at the Enterprise Level"
    author: [Rock Stevens, Daniel Votipka, Elissa M. Redmiles, Colin Ahern, Patrick Sweeney, Michelle L. Mazurek]
    year: 2018
    url: https://www.usenix.org/system/files/conference/usenixsecurity18/sec18-stevens.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: threat-modeling
x-pb-reviewed: 2026-12-27
---
Threat modeling means analyzing representations of a system to highlight concerns about its security and privacy characteristics.[^manifesto] A team draws or describes what it is building, asks what can go wrong, and decides what to do. It covers many different activities,[^shostack] and there is no universally accepted standard process.[^owasp-cs]

## At a glance

![Two time lines. Without a threat model, a flaw in the design is found in the system, after much work has been built on it, and the fix goes back to the design. With threat modeling, the design is modeled early and little work goes back, and the same questions are asked again at each design change](threat-modeling.svg)

The figure is schematic. A flaw asked about early sends back little work, and one found after much has been built on it sends the fix back under all of that. Microsoft presents threat modeling as addressing risks before they become costly to fix.[^ms-tools] To model, the team draws or describes what it is building and asks the manifesto's four questions: "What are we working on? What can go wrong? What are we going to do about it? Did we do a good enough job?"[^manifesto] It asks them again as the design changes.[^manifesto]

## Words used here

| Word | What it means here |
|---|---|
| Threat | **Our reading:** something that could go wrong for security or privacy. A threat in a model need not have happened, or have an attacker already known. |
| Model | A drawing or description of the system that the team analyzes.[^manifesto] **Our reading:** it is not a mathematical or machine learning model. |
| Data flow | The movement of data between parts of the system and outside parties, often drawn as a data flow diagram.[^owasp-cs] |
| Trust boundaries | **Our reading:** the lines in a diagram where data passes between parts that are trusted to different degrees. |
| Mitigation | An action that reduces the likelihood of a threat. Agreed mitigations are turned into security requirements the team can act on.[^owasp-cs] |

## Where it comes from

Threat modeling has no single inventor that the sources here name. Adam Shostack reported in 2008 that Microsoft had had documented threat modeling methodologies since 1999. The methodology was first documented in an internal document of that year by Loren Kohnfelder and Praerit Garg, and he says this was not the first time anyone threat modeled there. Later versions appeared in books in 2001, 2002, 2004 and 2006.[^shostack] This page takes 1999 as the year, which dates that documented method, not the idea.

A group of industry professionals, academics and authors wrote the Threat Modeling Manifesto to share what they had learned. It gives values and principles and is not a how-to.[^manifesto]

## What it solves

- **Design problems found late.** The analysis can pinpoint design and implementation issues that need mitigation, early in or throughout the life of a system.[^manifesto]
- **Security with no list of concerns.** The result is a set of threats that can inform later decisions in design, development, testing and after deployment.[^manifesto]
- **Little awareness of the system.** OWASP names increased security awareness and visibility of the system among the gains, besides finding risks early.[^owasp-cs]

## What it does not solve

- **Keeping model and code in step.** Shostack listed the comparison of software models to code as an open problem in 2008.[^shostack]
- **A choice of method.** OWASP says there is no universally accepted industry standard for the process.[^owasp-cs]
- **Our reading:** **Proof that you are safe.** A model lists what the people in the room thought of. It does not show that nothing else exists, so keep testing what you ship.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A design that keeps changing | fits | The manifesto asks for iterations that follow design changes, each scoped to manageable parts.[^manifesto] |
| Late fixes are expensive | fits | Microsoft presents it as addressing risks before they become costly to fix.[^ms-tools] |
| Teams without security skills | strains | OWASP lists a lack of security knowledge among developers as a challenge, and suggests inviting a security team member.[^owasp-cs] |
| A tight schedule | strains | OWASP says the work can be complex and time-consuming, and often hard to reconcile with tight schedules.[^owasp-cs] |

## Strengths and weaknesses

- A field study introduced a threat modeling framework called Center of Gravity to 25 defenders at New York City Cyber Command. After 30 days, 20 reported using its concepts in daily work, without further prompting.[^stevens]
- The same study reports 147 mitigation strategies. Participants rated 33 percent as new, 31 percent as improving existing defenses and 36 percent as already sufficiently in place.[^stevens]
- It also reports defenses that stopped account hijackings and intrusion attempts in the following 120 days.[^stevens]
- The study is mostly observational, with one framework and no control group, and two leaders judged the plans. Its authors name these limits and possible demand and selection effects.[^stevens]
- Shostack reported that many participants at Microsoft had no formal training, and that threat modeling can seem disconnected from development.[^shostack]
- **Our reading:** the drawing is the strong part for a new team, because it shows disagreements about how the system works before any threat is named.

## How it goes wrong

- **The hero threat modeler.** The manifesto warns against believing it depends on a special talent.[^manifesto]
- **Admiring the problem.** The manifesto asks teams to go beyond analyzing the problem and reach practical solutions.[^manifesto]
- **One perfect picture.** The manifesto prefers several representations to a single ideal one, since different ones can show different problems.[^manifesto]
- **Checkbox compliance.** The manifesto values finding and fixing design issues over it.[^manifesto]
- **Once and never again.** OWASP says a model should be maintained and updated alongside the system, not done as a one-time task.[^owasp-cs]

## How to adopt it

1. Draw the data flows and trust boundaries of the system.[^owasp-cs] **Our reading:** start with one feature being designed now.
2. Ask the four questions as a diverse team that includes the relevant experts.[^manifesto]
3. For each threat, choose to eliminate, mitigate, transfer or accept it, and turn mitigations into requirements.[^owasp-cs]
4. Check that the diagram matches what was built and that each mitigation can be tested.[^owasp-cs]
5. **Our reading:** revisit the model after a new feature, a security incident or a change of architecture.

## How it relates

A [design document](design-docs.md) is a natural home for the result. **Our reading:** a threat model that nobody can find has to be redone, so keep it next to the design it describes. Secure development life cycles include threat modeling as one activity among many, and this page covers only that activity.

## What changes with AI

- Microsoft's page on its tools describes SecureDesignStudio, whose core modeling needs no AI, with optional AI-assisted design and review. It tells users to choose an AI provider their organization has approved, and to review the design with their team.[^ms-tools]
- **Our reading:** a model can propose threats from a diagram in seconds. Treat them as a draft to argue with, and check that the diagram is true first.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^manifesto]: Threat Modeling Manifesto authors (n.d.). [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/). Primary source, accessed 2026-12-27.

[^shostack]: Adam Shostack (2008). [Experiences Threat Modeling at Microsoft](https://shostack.org/files/papers/modsec08/Shostack-ModSec08-Experiences-Threat-Modeling-At-Microsoft.pdf). Primary source, accessed 2026-12-27.

[^ms-tools]: Microsoft (2026). [Microsoft threat modeling tools](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool). Primary source, accessed 2026-12-27.

[^owasp-cs]: OWASP Cheat Sheet Series (n.d.). [Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html). Commentary, accessed 2026-12-27.

[^stevens]: Rock Stevens, Daniel Votipka, Elissa M. Redmiles, Colin Ahern, Patrick Sweeney, Michelle L. Mazurek (2018). [The Battle for New York: A Case Study of Applied Digital Threat Modeling at the Enterprise Level](https://www.usenix.org/system/files/conference/usenixsecurity18/sec18-stevens.pdf). Field study or report, accessed 2026-12-27.
