# Microsoft Security Development Lifecycle

`microsoft-security-development-lifecycle` · framework · Delivery and operations · also called SDL, Microsoft SDL, Trustworthy Computing SDL

Microsoft's way of building security work and checks into each stage of developing software.

* This page as Markdown: https://process-bible.koeda.me/processes/microsoft-security-development-lifecycle.md
* Origin: Microsoft, 2004
* Starter kit: [Start the Security Development Lifecycle](../kits/microsoft-security-development-lifecycle.md)
* With AI (changed): In 2026 Microsoft announced SDL for AI, which extends the lifecycle to AI-specific security concerns.[^ms-ai-2026]

## Words used here

| Word | What it means here |
|---|---|
| Security push | A concentrated period of security work, such as threat modeling, code reviews and security testing.[^lipner-howard-2005] |
| Final Security Review | A check before release by a team independent of the developers. For a major release it includes penetration testing.[^lipner-howard-2005] |
| Threat model | **Our reading:** a description of how a design could be attacked and what counters each attack. |
| Static analysis | **Our reading:** tools that check code for flaws without running it. |

## What it solves

- **Security checked only at the end.** Activities and deliverables are added to each phase, such as threat models in design and static analysis in implementation.[^lipner-howard-2005]
- **No second look before shipping.** The Final Security Review gives the product team and top management a picture of the software's security posture before customers get it.[^lipner-howard-2005]
- **Flaws that come back.** When the review finds a pattern of remaining vulnerabilities, the paper says to revisit the earlier phase and address root causes, for example through training or tools.[^lipner-howard-2005]

## What it does not solve

- **It does not find every flaw.** The paper says finding all remaining vulnerabilities in a review would clearly be infeasible.[^lipner-howard-2005]
- **Tools are not enough.** The 2005 paper says the static analysis tools of its time did not find all errors, and the SDL still required manual code review.[^lipner-howard-2005]
- **Penetration testing is not a substitute.** The authors write that it is not the way to achieve security.[^lipner-howard-2005]
- **Our reading:** it does not tell a team outside Microsoft how much of this it can afford.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Software that processes personal or sensitive information | fits | The 2005 paper says the SDL was becoming mandatory for such software at Microsoft.[^lipner-howard-2005] |
| An organization that can give the work management backing | fits | The authors report that the security pushes would have been much more difficult without active support from top management.[^lipner-howard-2005] |
| **Our reading:** a team with no one to play the independent reviewer | strains | The review loses its point if developers approve their own work. |

## Strengths and weaknesses

- **Strength:** Microsoft reports that Windows Server 2003, built with most SDL processes, had fewer critical and important security bulletins in its first year than Windows 2000.[^lipner-howard-2005] The authors say the samples were still small, the time periods limited and firm conclusions premature.[^lipner-howard-2005]
- **Strength:** outside Microsoft, NIST's SSDF lists the SDL among its references for many tasks.[^nist-800-218] The listing does not say how many teams follow the SDL.
- **Our reading:** the evidence comes from the vendor. The bulletin counts above are Microsoft's, about its own products.
- **Our reading:** a weakness is its cost. Training, tools, reviews and an independent final review need people and management backing that a small team may not have.

## How to adopt it

1. Set the security standards a release must meet, and who decides.[^ms-practices]
2. Train the people who design and write the code.[^ms-practices]
3. Model threats while the design can still change.[^lipner-howard-2005]
4. Add static analysis, secret scanning and security testing to the build. Microsoft's compliance page names these among its checks.[^ms-assurance]
5. Require review by someone other than the author, and plan how to monitor for and respond to security incidents after release.[^ms-assurance]

## How it goes wrong

- **A review treated as pass or fail.** The paper says the Final Security Review is not simply that.[^lipner-howard-2005]
- **Our reading:** the gate is kept and the phase work is dropped. The sign is a long list of findings that arrives just before release.
- **Our reading:** training happens once at hiring. Microsoft's 2005 account required annual security education.[^lipner-howard-2005]

## Problems it addresses

* `security-late`: Security activities and deliverables are attached to each phase instead of being left to a test before release. (the proposer's own material)[^lipner-howard-2005]
* `design-flaws-found-in-code`: Threat models are made during design. (the proposer's own material)[^lipner-howard-2005]

## Problems it is named as not solving

* `defects-found-late`: The 2005 paper says static tools do not find all errors and manual review is still required. (the proposer's own material)[^lipner-howard-2005]

## The rows the chooser weighs

* Fits `audit=traceability-required`: Microsoft's compliance page describes mandatory checks and approvals in each core phase. (the proposer's own material)[^ms-assurance]
* Strains `team-count=one`: **Our reading:** The 2005 account relies on a central security team and independent reviewers, which a single small team does not have.[^lipner-howard-2005]

## Relations

* this used-with [DevSecOps](devsecops.md): Microsoft describes the SDL as its way to build security into DevOps, sometimes called a DevSecOps approach.
* this used-with [Threat modeling](threat-modeling.md): Security design review with threat modeling is one of its ten practices.
* [Secure Software Development Framework](secure-software-development-framework.md) used-with this: The SSDF maps many of its tasks to the Microsoft SDL as a reference.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^ms-practices]: Microsoft (n.d.). [Security Development Lifecycle (SDL) Practices](https://www.microsoft.com/en-us/securityengineering/sdl/practices). Primary source, accessed 2026-12-27.

[^ms-assurance]: Microsoft (2025). [Microsoft Security Development Lifecycle (compliance assurance)](https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-security-development-lifecycle). Primary source, accessed 2026-12-27.

[^lipner-howard-2005]: Steve Lipner, Michael Howard (2005). [The Trustworthy Computing Security Development Lifecycle](https://learn.microsoft.com/en-us/previous-versions/ms995349(v=msdn.10)). Primary source, accessed 2026-12-27.

[^nist-800-218]: Murugiah Souppaya, Karen Scarfone, Donna Dodson (2022). [Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf). Commentary, accessed 2026-12-27.

[^ms-ai-2026]: Yonatan Zunger (2026). [Microsoft SDL: Evolving security practices for an AI-powered world](https://www.microsoft.com/en-us/security/blog/2026/02/03/microsoft-sdl-evolving-security-practices-for-an-ai-powered-world/). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
