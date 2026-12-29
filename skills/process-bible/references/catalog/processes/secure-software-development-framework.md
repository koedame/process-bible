# Secure Software Development Framework

`secure-software-development-framework` · framework · Delivery and operations · also called SSDF, NIST SP 800-218

A NIST set of high-level secure development practices, meant to be added to whatever life cycle a team already uses.

* This page as Markdown: https://process-bible.koeda.me/processes/secure-software-development-framework.md
* Origin: NIST, 2020
* Starter kit: [Start with the SSDF](../kits/secure-software-development-framework.md)
* With AI (changed): In 2024 NIST published a community profile that adds practices and tasks specific to AI model development.[^nist-800-218a]

## Words used here

| Word | What it means here |
|---|---|
| Practice | One of the high-level secure development activities in the four groups.[^nist-800-218] |
| Task | An action that may be needed to perform a practice.[^nist-800-218] |
| Producer | An organization that makes software, such as a product vendor or an in-house team.[^nist-800-218] |
| Acquirer | An organization that obtains software, such as a federal agency.[^nist-800-218] |
| Root cause | **Our reading:** the underlying reason a flaw got in. Fixing it aims to prevent others like it.[^nist-800-218] |
| Attestation | **Our reading:** a formal statement by a producer that it follows certain practices. |

## What it solves

- **Security left to the end.** The document argues that, in general, dealing with security earlier in the life cycle means less effort and cost in the end for the same level of security.[^nist-800-218]
- **No shared words between buyer and supplier.** It offers a common language that can be used by software producers and acquirers, including in acquisition processes.[^nist-800-218]
- **Response without prevention.** The RV group asks to respond to vulnerabilities and also to prevent similar ones in the future.[^nist-800-218]

## What it does not solve

- **It does not say how.** The document identifies practices but does not prescribe how to implement them, and focuses on outcomes.[^nist-800-218]
- **It does not choose for you.** Not all practices apply to every software effort, and the degree of implementation is expected to vary with the producer's security assumptions.[^nist-800-218]
- **It leaves terms open.** Words such as "sensitive data" and "well-secured" are not defined; each organization is asked to define them.[^nist-800-218]
- **Our reading:** following it does not show that a product is secure. It describes activities, not a measured result.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A buyer asks how you develop securely | fits | The document supports describing a producer's practices to customers.[^nist-800-218] |
| Cloud or platform services carry part of the work | strains | Responsibility is likely shared, and the document says tenants should establish an agreement with providers on who performs each practice and task.[^nist-800-218] |
| **Our reading:** one small team with no security specialist | strains | Choosing and tailoring the practices takes judgment the document leaves to the team. |

## Strengths and weaknesses

- **Strength:** it can be integrated into an existing workflow and is not tied to a particular technology or life cycle model.[^nist-800-218]
- Interviews with 61 practitioners at nine organizations studied a set of supply chain security tasks that includes the SSDF's. The most widely adopted ones had been in place before the recent focus on the supply chain.[^williams-migues-2025] **Our reading:** a mature team may already do part of this.
- In the same interviews, which concern supply chain tasks in general and do not test the SSDF, attestation, provenance and software bill of materials adoption were low, although they were becoming mandatory in the United States.[^williams-migues-2025] The authors note their sample was stronger than average and self-reported.[^williams-migues-2025]
- **Our reading:** a weakness is that the hard part is left to you. It names practices and outcomes without saying how, so two organizations can both claim to follow it and do very different work.

## How to adopt it

**Our reading:** step 1 is where a team could start, and step 4 is how it could act on what it finds. The other steps cite the document.

1. Write down how you develop now, using the four groups as headings.
2. Note which practices apply, weighing risk, cost, feasibility and applicability.[^nist-800-218]
3. Define the terms the document leaves open, and list your environments.[^nist-800-218]
4. Pick the few gaps with the highest risk and add them to the work you already plan.
5. Agree who owns each practice where a provider does part of the work.[^nist-800-218]

## How it goes wrong

- **Used as a checklist.** The document says it is not meant as a checklist but as a basis for a risk-based approach.[^nist-800-218]
- **Our reading:** every task is marked done once and never revisited. The sign is a spreadsheet that changes only before an audit.
- **Our reading:** the response group is left out, so the same class of flaw keeps returning.

## Problems it addresses

* `security-late`: Security practices are placed across preparation, production and response, and the document says that, in general, addressing security earlier takes less effort and cost for the same level of security. (the proposer's own material)[^nist-800-218]
* `compliance-evidence`: It gives producers and acquirers a common vocabulary for describing secure development practices. (the proposer's own material)[^nist-800-218]

## Problems it is named as not solving

* `process-inconsistent`: It states outcomes and leaves open how to implement each practice, so teams still have to choose tools and steps. (the proposer's own material)[^nist-800-218]

## The rows the chooser weighs

* Fits `audit=traceability-required`: The document maps its tasks to Executive Order 14028 and to established references, and supports describing practices to acquirers. (the proposer's own material)[^nist-800-218]
* Strains `team-count=one`: **Our reading:** A small producer has to select and tailor the practices itself, since not all of them apply to every case.[^nist-800-218]

## Relations

* this used-with [Microsoft Security Development Lifecycle](microsoft-security-development-lifecycle.md): The SSDF maps many of its tasks to the Microsoft SDL as a reference.
* this used-with [Coordinated vulnerability disclosure](coordinated-vulnerability-disclosure.md): The SSDF asks producers to have a policy for vulnerability disclosure and remediation.
* this used-with [Threat modeling](threat-modeling.md): Risk modeling of the design, such as threat modeling, is one of the SSDF's tasks.
* [DevSecOps](devsecops.md) used-with this: The NIST framework lists secure practices that can be integrated into whatever life cycle a team follows.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nist-800-218]: Murugiah Souppaya, Karen Scarfone, Donna Dodson (2022). [Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf). Primary source, accessed 2026-12-27.

[^nist-800-218a]: Harold Booth, Murugiah Souppaya, Apostol Vassilev, Michael Ogata, Martin Stanley, Karen Scarfone (2024). [NIST SP 800-218A, SSDF Community Profile for Generative AI and Dual-Use Foundation Models (abstract page)](https://csrc.nist.gov/pubs/sp/800/218/a/final). Primary source, accessed 2026-12-27.

[^williams-migues-2025]: Laurie Williams, Sammy Migues (2025). [Establishing a Baseline of Software Supply Chain Security Task Adoption by Software Organizations](https://arxiv.org/abs/2509.08083). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
