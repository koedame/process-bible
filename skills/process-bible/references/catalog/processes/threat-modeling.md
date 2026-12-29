# Threat modeling

`threat-modeling` · practice · Building it right

Analyzing a representation of a system to find security and privacy concerns, and deciding what to do about them.

* This page as Markdown: https://process-bible.koeda.me/processes/threat-modeling.md
* Origin: No single originator (Loren Kohnfelder and Praerit Garg documented the first method at Microsoft), 1999
* Starter kit: [Start threat modeling](../kits/threat-modeling.md)
* With AI (changed): Microsoft documents an open-source threat modeling tool with optional AI-assisted design and review, alongside its Threat Modeling Tool.[^ms-tools]

## Words used here

| Word | What it means here |
|---|---|
| Threat | **Our reading:** something that could go wrong for security or privacy. A threat in a model need not have happened, or have an attacker already known. |
| Model | A drawing or description of the system that the team analyzes.[^manifesto] **Our reading:** it is not a mathematical or machine learning model. |
| Data flow | The movement of data between parts of the system and outside parties, often drawn as a data flow diagram.[^owasp-cs] |
| Trust boundaries | **Our reading:** the lines in a diagram where data passes between parts that are trusted to different degrees. |
| Mitigation | An action that reduces the likelihood of a threat. Agreed mitigations are turned into security requirements the team can act on.[^owasp-cs] |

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

## How to adopt it

1. Draw the data flows and trust boundaries of the system.[^owasp-cs] **Our reading:** start with one feature being designed now.
2. Ask the four questions as a diverse team that includes the relevant experts.[^manifesto]
3. For each threat, choose to eliminate, mitigate, transfer or accept it, and turn mitigations into requirements.[^owasp-cs]
4. Check that the diagram matches what was built and that each mitigation can be tested.[^owasp-cs]
5. **Our reading:** revisit the model after a new feature, a security incident or a change of architecture.

## How it goes wrong

- **The hero threat modeler.** The manifesto warns against believing it depends on a special talent.[^manifesto]
- **Admiring the problem.** The manifesto asks teams to go beyond analyzing the problem and reach practical solutions.[^manifesto]
- **One perfect picture.** The manifesto prefers several representations to a single ideal one, since different ones can show different problems.[^manifesto]
- **Checkbox compliance.** The manifesto values finding and fixing design issues over it.[^manifesto]
- **Once and never again.** OWASP says a model should be maintained and updated alongside the system, not done as a one-time task.[^owasp-cs]

## Problems it addresses

* `design-flaws-found-in-code`: The team analyzes a representation of the system and can pinpoint design issues that need mitigation early. (the proposer's own material)[^manifesto]
* `security-late`: The threats found can inform later decisions in design, development and testing, as well as after deployment. (the proposer's own material)[^manifesto]

## Problems it is named as not solving

* `docs-out-of-date`: Shostack reported in 2008 that relating software models to the code was still an open problem. (the proposer's own material)[^shostack]

## The rows the chooser weighs

* Fits `requirements=evolving`: The manifesto asks teams to follow design changes in iterations, each scoped to a manageable part of the system. (the proposer's own material)[^manifesto]
* Fits `cost-of-late-change=high`: Microsoft presents it as a way to address risks before they become costly to fix. (the proposer's own material)[^ms-tools]

## Relations

* this used-with [Design docs](design-docs.md): A design document has a place for security concerns, where the findings of a threat model can be recorded.
* [Microsoft Security Development Lifecycle](microsoft-security-development-lifecycle.md) used-with this: Security design review with threat modeling is one of its ten practices.
* [Secure Software Development Framework](secure-software-development-framework.md) used-with this: Risk modeling of the design, such as threat modeling, is one of the SSDF's tasks.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^manifesto]: Threat Modeling Manifesto authors (n.d.). [Threat Modeling Manifesto](https://www.threatmodelingmanifesto.org/). Primary source, accessed 2026-12-27.

[^shostack]: Adam Shostack (2008). [Experiences Threat Modeling at Microsoft](https://shostack.org/files/papers/modsec08/Shostack-ModSec08-Experiences-Threat-Modeling-At-Microsoft.pdf). Primary source, accessed 2026-12-27.

[^ms-tools]: Microsoft (2026). [Microsoft threat modeling tools](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool). Primary source, accessed 2026-12-27.

[^owasp-cs]: OWASP Cheat Sheet Series (n.d.). [Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html). Commentary, accessed 2026-12-27.

[^stevens]: Rock Stevens, Daniel Votipka, Elissa M. Redmiles, Colin Ahern, Patrick Sweeney, Michelle L. Mazurek (2018). [The Battle for New York: A Case Study of Applied Digital Threat Modeling at the Enterprise Level](https://www.usenix.org/system/files/conference/usenixsecurity18/sec18-stevens.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
