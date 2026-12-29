---
type: Process
title: Microsoft Security Development Lifecycle
description: Microsoft's way of building security work and checks into each stage of developing software.
x-pb-id: microsoft-security-development-lifecycle
x-pb-kind: framework
x-pb-layer: delivery-operations
x-pb-aliases: [SDL, Microsoft SDL, Trustworthy Computing SDL]
x-pb-origin:
  by: [Microsoft]
  year: 2004
  source: ms-about
x-pb-relations:
  - to: devsecops
    type: used-with
    note: Microsoft describes the SDL as its way to build security into DevOps, sometimes called a DevSecOps approach.
  - to: threat-modeling
    type: used-with
    note: Security design review with threat modeling is one of its ten practices.
x-pb-solves:
  - problem: security-late
    how: Security activities and deliverables are attached to each phase instead of being left to a test before release.
    evidence: origin
    source: lipner-howard-2005
  - problem: design-flaws-found-in-code
    how: Threat models are made during design.
    evidence: origin
    source: lipner-howard-2005
x-pb-does-not-solve:
  - problem: defects-found-late
    how: The 2005 paper says static tools do not find all errors and manual review is still required.
    evidence: origin
    source: lipner-howard-2005
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Microsoft's compliance page describes mandatory checks and approvals in each core phase.
    evidence: origin
    source: ms-assurance
  - when: { team-count: one }
    effect: strains
    why: The 2005 account relies on a central security team and independent reviewers, which a single small team does not have.
    evidence: reading
    source: lipner-howard-2005
x-pb-ai-era:
  status: changed
  summary: In 2026 Microsoft announced SDL for AI, which extends the lifecycle to AI-specific security concerns.
  source: ms-ai-2026
x-pb-sources:
  - key: ms-sdl
    title: Microsoft Security Development Lifecycle (SDL)
    author: Microsoft
    year: n.d.
    url: https://www.microsoft.com/en-us/securityengineering/sdl
    kind: primary
    accessed: 2026-12-27
  - key: ms-practices
    title: Security Development Lifecycle (SDL) Practices
    author: Microsoft
    year: n.d.
    url: https://www.microsoft.com/en-us/securityengineering/sdl/practices
    kind: primary
    accessed: 2026-12-27
  - key: ms-about
    title: About the Microsoft SDL
    author: Microsoft
    year: n.d.
    url: https://www.microsoft.com/en-us/securityengineering/sdl/about
    kind: primary
    accessed: 2026-12-27
  - key: ms-assurance
    title: Microsoft Security Development Lifecycle (compliance assurance)
    author: Microsoft
    year: 2025
    url: https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-security-development-lifecycle
    kind: primary
    accessed: 2026-12-27
  - key: lipner-howard-2005
    title: The Trustworthy Computing Security Development Lifecycle
    author: [Steve Lipner, Michael Howard]
    year: 2005
    url: https://learn.microsoft.com/en-us/previous-versions/ms995349(v=msdn.10)
    kind: primary
    accessed: 2026-12-27
  - key: nist-800-218
    title: "Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)"
    author: [Murugiah Souppaya, Karen Scarfone, Donna Dodson]
    year: 2022
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: ms-ai-2026
    title: "Microsoft SDL: Evolving security practices for an AI-powered world"
    author: Yonatan Zunger
    year: 2026
    url: https://www.microsoft.com/en-us/security/blog/2026/02/03/microsoft-sdl-evolving-security-practices-for-an-ai-powered-world/
    kind: primary
    accessed: 2026-12-27
x-pb-kit: microsoft-security-development-lifecycle
x-pb-reviewed: 2026-12-27
---
Microsoft describes its Security Development Lifecycle (SDL) as its way of building security into software development.[^ms-sdl] **Our reading:** records of how it fares outside Microsoft are few, so read the results below as the proposer's own.

## At a glance

![The 2005 form of the lifecycle: a security advisor, threat models, static analysis and a security push across the phases, then a Final Security Review by an independent team two to six months before completion](microsoft-security-development-lifecycle.svg)

The figure shows the form Microsoft described in 2005. Each phase gets security work, and a team independent of the developers runs a Final Security Review before release.[^lipner-howard-2005] Microsoft's current pages differ: the SDL page presents ten practices,[^ms-sdl] while a compliance page updated in 2025 describes five core phases, with training before them and response after.[^ms-assurance]

## Words used here

| Word | What it means here |
|---|---|
| Security push | A concentrated period of security work, such as threat modeling, code reviews and security testing.[^lipner-howard-2005] |
| Final Security Review | A check before release by a team independent of the developers. For a major release it includes penetration testing.[^lipner-howard-2005] |
| Threat model | **Our reading:** a description of how a design could be attacked and what counters each attack. |
| Static analysis | **Our reading:** tools that check code for flaws without running it. |

## Where it comes from

Microsoft started its Trustworthy Computing initiative in January 2002, and the SDL became an integral part of development there in 2004.[^ms-about] Steve Lipner and Michael Howard published an account in March 2005, an updated version of a paper presented in December 2004.[^lipner-howard-2005]

That account says security pushes began early in 2002. To reach products already far into development, these short periods compressed work that should have been spread across the phases.[^lipner-howard-2005] Microsoft then formalized the process as the SDL. Its figure of the baseline process, to which the SDL was added, looks like a waterfall. The authors say that process is in fact a spiral, with requirements and design often revisited.[^lipner-howard-2005]

Microsoft's practices page lists ten practices, from setting security standards and governance to security training. It discusses risks at the design, code, build and deploy, and run stages.[^ms-practices] Microsoft's SDL page says the practices can be applied to all types of software development, from classic waterfall to DevOps.[^ms-sdl]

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

## How it goes wrong

- **A review treated as pass or fail.** The paper says the Final Security Review is not simply that.[^lipner-howard-2005]
- **Our reading:** the gate is kept and the phase work is dropped. The sign is a long list of findings that arrives just before release.
- **Our reading:** training happens once at hiring. Microsoft's 2005 account required annual security education.[^lipner-howard-2005]

## How to adopt it

1. Set the security standards a release must meet, and who decides.[^ms-practices]
2. Train the people who design and write the code.[^ms-practices]
3. Model threats while the design can still change.[^lipner-howard-2005]
4. Add static analysis, secret scanning and security testing to the build. Microsoft's compliance page names these among its checks.[^ms-assurance]
5. Require review by someone other than the author, and plan how to monitor for and respond to security incidents after release.[^ms-assurance]

## How it relates

Microsoft describes the SDL as its approach to integrating security into DevOps, "sometimes called a [DevSecOps](devsecops.md) approach".[^ms-sdl] [Threat modeling](threat-modeling.md) is part of one of its practices.[^ms-practices]

## What changes with AI

In February 2026 Microsoft said the SDL is expanding to cover AI-specific concerns alongside traditional software security.[^ms-ai-2026] The areas it names include threat modeling for AI, AI system observability, memory protections, agent identity and access control, model publishing and shutdown mechanisms.[^ms-ai-2026] It also says AI speeds development up beyond SDL norms, so that model updates and new tools outpace traditional review.[^ms-ai-2026]

**Our reading:** this is an announcement of scope. Check the detailed guidance before planning work around it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^ms-sdl]: Microsoft (n.d.). [Microsoft Security Development Lifecycle (SDL)](https://www.microsoft.com/en-us/securityengineering/sdl). Primary source, accessed 2026-12-27.

[^ms-practices]: Microsoft (n.d.). [Security Development Lifecycle (SDL) Practices](https://www.microsoft.com/en-us/securityengineering/sdl/practices). Primary source, accessed 2026-12-27.

[^ms-about]: Microsoft (n.d.). [About the Microsoft SDL](https://www.microsoft.com/en-us/securityengineering/sdl/about). Primary source, accessed 2026-12-27.

[^ms-assurance]: Microsoft (2025). [Microsoft Security Development Lifecycle (compliance assurance)](https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-security-development-lifecycle). Primary source, accessed 2026-12-27.

[^lipner-howard-2005]: Steve Lipner, Michael Howard (2005). [The Trustworthy Computing Security Development Lifecycle](https://learn.microsoft.com/en-us/previous-versions/ms995349(v=msdn.10)). Primary source, accessed 2026-12-27.

[^nist-800-218]: Murugiah Souppaya, Karen Scarfone, Donna Dodson (2022). [Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf). Commentary, accessed 2026-12-27.

[^ms-ai-2026]: Yonatan Zunger (2026). [Microsoft SDL: Evolving security practices for an AI-powered world](https://www.microsoft.com/en-us/security/blog/2026/02/03/microsoft-sdl-evolving-security-practices-for-an-ai-powered-world/). Primary source, accessed 2026-12-27.
