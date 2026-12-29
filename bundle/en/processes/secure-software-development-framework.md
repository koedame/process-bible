---
type: Process
title: Secure Software Development Framework
description: A NIST set of high-level secure development practices, meant to be added to whatever life cycle a team already uses.
x-pb-id: secure-software-development-framework
x-pb-kind: framework
x-pb-layer: delivery-operations
x-pb-aliases: [SSDF, NIST SP 800-218]
x-pb-origin:
  by: [NIST]
  year: 2020
  source: nist-800-218
x-pb-relations:
  - to: microsoft-security-development-lifecycle
    type: used-with
    note: The SSDF maps many of its tasks to the Microsoft SDL as a reference.
  - to: coordinated-vulnerability-disclosure
    type: used-with
    note: The SSDF asks producers to have a policy for vulnerability disclosure and remediation.
  - to: threat-modeling
    type: used-with
    note: Risk modeling of the design, such as threat modeling, is one of the SSDF's tasks.
x-pb-solves:
  - problem: security-late
    how: Security practices are placed across preparation, production and response, and the document says that, in general, addressing security earlier takes less effort and cost for the same level of security.
    evidence: origin
    source: nist-800-218
  - problem: compliance-evidence
    how: It gives producers and acquirers a common vocabulary for describing secure development practices.
    evidence: origin
    source: nist-800-218
x-pb-does-not-solve:
  - problem: process-inconsistent
    how: It states outcomes and leaves open how to implement each practice, so teams still have to choose tools and steps.
    evidence: origin
    source: nist-800-218
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: The document maps its tasks to Executive Order 14028 and to established references, and supports describing practices to acquirers.
    evidence: origin
    source: nist-800-218
  - when: { team-count: one }
    effect: strains
    why: A small producer has to select and tailor the practices itself, since not all of them apply to every case.
    evidence: reading
    source: nist-800-218
x-pb-ai-era:
  status: changed
  summary: In 2024 NIST published a community profile that adds practices and tasks specific to AI model development.
  source: nist-800-218a
x-pb-sources:
  - key: nist-800-218
    title: "Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)"
    author: [Murugiah Souppaya, Karen Scarfone, Donna Dodson]
    year: 2022
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
    kind: primary
    accessed: 2026-12-27
  - key: nist-800-218a
    title: "NIST SP 800-218A, SSDF Community Profile for Generative AI and Dual-Use Foundation Models (abstract page)"
    author: [Harold Booth, Murugiah Souppaya, Apostol Vassilev, Michael Ogata, Martin Stanley, Karen Scarfone]
    year: 2024
    url: https://csrc.nist.gov/pubs/sp/800/218/a/final
    kind: primary
    accessed: 2026-12-27
  - key: williams-migues-2025
    title: Establishing a Baseline of Software Supply Chain Security Task Adoption by Software Organizations
    author: [Laurie Williams, Sammy Migues]
    year: 2025
    url: https://arxiv.org/abs/2509.08083
    kind: field
    accessed: 2026-12-27
x-pb-kit: secure-software-development-framework
x-pb-reviewed: 2026-12-27
---
The Secure Software Development Framework (SSDF) is a core set of high-level secure development practices published by NIST.[^nist-800-218] It does not replace a life cycle model. A team adds it to the one it already follows.[^nist-800-218]

## At a glance

![The four groups of practices beside a release cycle. Producing secure software runs up to each release, responding to a flaw in the first release carries its root cause into the work on the second, and protecting code and preparing the organization run throughout](secure-software-development-framework.svg)

The practices fall into four groups: prepare the organization (PO), protect the software (PS), produce well-secured software (PW) and respond to vulnerabilities (RV).[^nist-800-218] The figure places them beside a team's own release cycle as one reading of their purposes, with the root cause of a flaw in one release feeding the work on the next. The document says the order of its practices is not meant to imply a sequence.[^nist-800-218]

## Words used here

| Word | What it means here |
|---|---|
| Practice | One of the high-level secure development activities in the four groups.[^nist-800-218] |
| Task | An action that may be needed to perform a practice.[^nist-800-218] |
| Producer | An organization that makes software, such as a product vendor or an in-house team.[^nist-800-218] |
| Acquirer | An organization that obtains software, such as a federal agency.[^nist-800-218] |
| Root cause | **Our reading:** the underlying reason a flaw got in. Fixing it aims to prevent others like it.[^nist-800-218] |
| Attestation | **Our reading:** a formal statement by a producer that it follows certain practices. |

## Where it comes from

NIST published version 1.1 as Special Publication 800-218 in February 2022, written by Murugiah Souppaya, Karen Scarfone and Donna Dodson.[^nist-800-218] It revises the framework that NIST first published as a white paper in April 2020.[^nist-800-218]

The stated reason is that few life cycle models address software security in detail, so secure practices usually need to be added to each of them.[^nist-800-218] The document says it introduces no new practices or terminology. It describes practices based on established standards, guidance and secure development documents.[^nist-800-218]

It states three aims: fewer vulnerabilities in released software, less potential harm when one that was missed or left open is exploited, and fixing root causes so they do not recur.[^nist-800-218]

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

## How it goes wrong

- **Used as a checklist.** The document says it is not meant as a checklist but as a basis for a risk-based approach.[^nist-800-218]
- **Our reading:** every task is marked done once and never revisited. The sign is a spreadsheet that changes only before an audit.
- **Our reading:** the response group is left out, so the same class of flaw keeps returning.

## How to adopt it

**Our reading:** step 1 is where a team could start, and step 4 is how it could act on what it finds. The other steps cite the document.

1. Write down how you develop now, using the four groups as headings.
2. Note which practices apply, weighing risk, cost, feasibility and applicability.[^nist-800-218]
3. Define the terms the document leaves open, and list your environments.[^nist-800-218]
4. Pick the few gaps with the highest risk and add them to the work you already plan.
5. Agree who owns each practice where a provider does part of the work.[^nist-800-218]

## How it relates

The document maps tasks to references that include the [Microsoft SDL](microsoft-security-development-lifecycle.md).[^nist-800-218] One of its response tasks calls for a policy on vulnerability disclosure, which is where [coordinated vulnerability disclosure](coordinated-vulnerability-disclosure.md) fits.[^nist-800-218]

## What changes with AI

NIST's community profile of July 2024 adds practices, tasks and references specific to AI model development, and is to be used with version 1.1.[^nist-800-218a] It was written for producers of AI models, producers of systems that use them, and acquirers of those systems.[^nist-800-218a]

**Our reading:** the profile is about building AI. A team that only writes code with AI assistants still needs the base practices for the code it ships.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^nist-800-218]: Murugiah Souppaya, Karen Scarfone, Donna Dodson (2022). [Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf). Primary source, accessed 2026-12-27.

[^nist-800-218a]: Harold Booth, Murugiah Souppaya, Apostol Vassilev, Michael Ogata, Martin Stanley, Karen Scarfone (2024). [NIST SP 800-218A, SSDF Community Profile for Generative AI and Dual-Use Foundation Models (abstract page)](https://csrc.nist.gov/pubs/sp/800/218/a/final). Primary source, accessed 2026-12-27.

[^williams-migues-2025]: Laurie Williams, Sammy Migues (2025). [Establishing a Baseline of Software Supply Chain Security Task Adoption by Software Organizations](https://arxiv.org/abs/2509.08083). Field study or report, accessed 2026-12-27.
