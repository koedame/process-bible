---
type: Process
title: DevSecOps
description: Security joins development and operations, with checks built into every pipeline stage and into the running system instead of one gate at the end.
x-pb-id: devsecops
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [SecDevOps, secure DevOps]
x-pb-origin:
  by: [Part of the DevOps community]
  year: 2016
  source: rajapakse
x-pb-relations:
  - to: devops
    type: derived-from
    note: NIST says part of the community coined the term to stress the security team's role in DevOps.
  - to: secure-software-development-framework
    type: used-with
    note: The NIST framework lists secure practices that can be integrated into whatever life cycle a team follows.
x-pb-solves:
  - problem: security-late
    how: Security testing runs inside the pipelines and is not left to a separate later phase.
    evidence: field
    source: nist-204c
x-pb-does-not-solve:
  - problem: vulnerability-reports
    how: Pipeline checks do not say who receives a report from outside or how it is handled.
    evidence: reading
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: NIST describes it as part of the shift from one large release to continuous delivery.
    evidence: field
    source: nist-204c
  - when: { audit: traceability-required }
    effect: fits
    why: NIST describes risk tools and dashboards that give traceability for continuous authority to operate.
    evidence: field
    source: nist-204c
x-pb-ai-era:
  status: no-change-reported
  summary: NIST's 2022 guidance mentions AI only as a technique some runtime security tools may use.
  source: nist-204c
x-pb-sources:
  - key: nist-204c
    title: "Implementation of DevSecOps for a Microservices-based Application with Service Mesh (NIST SP 800-204C)"
    author: [Ramaswamy Chandramouli]
    year: 2022
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204C.pdf
    kind: primary
    accessed: 2026-12-27
  - key: nist-218
    title: "Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)"
    author: [Murugiah Souppaya, Karen Scarfone, Donna Dodson]
    year: 2022
    url: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
    kind: primary
    accessed: 2026-12-27
  - key: rajapakse
    title: "Challenges and solutions when adopting DevSecOps: A systematic review"
    author: [Roshan N. Rajapakse, Mansooreh Zahedi, M. Ali Babar, Haifeng Shen]
    year: 2021
    url: https://arxiv.org/abs/2103.08266
    kind: field
    accessed: 2026-12-27
x-pb-kit: devsecops
x-pb-reviewed: 2026-12-27
---
DevSecOps is a culture and set of practices, supported by automation, that drives shared responsibility across development, security and operations for delivering software.[^nist-204c]

## At a glance

![Two time lines with the same flaws. With one security review before release, each finding travels far back and nothing checks the running system. With DevSecOps, a check follows each stage and monitoring watches the running system, and each finding travels a short way](devsecops.svg)

The figure is schematic. In the upper line, one review before release sends every finding back a long way. In the lower one, each stage and the running system have their own checks.[^nist-204c] **Our reading:** findings then return soon after the change.

## Words used here

| Word | What it means here |
|---|---|
| Pipeline | A workflow that takes source code through stages such as building, testing, security scanning, packaging and deployment.[^nist-204c] |
| Static, dynamic and composition analysis | **Our reading:** checking source code without running it, testing the running application, and checking third-party components for known flaws. |
| Finding | **Our reading:** a problem that a check or review reports. It still has to be confirmed, since tools can report false positives.[^rajapakse] |

## Where it comes from

NIST says the way of working that removes silos between development and operations was first called DevOps. Part of the community later coined DevSecOps to stress the security team's role.[^nist-204c] NIST does not name the people who coined it.[^nist-204c] A 2021 review cites a 2016 mapping study that asked whether DevSecOps or SecDevOps was just a buzzword. The year shown for this page is that of the study, not of the first use of the word.[^rajapakse]

NIST's 2022 guidance describes pipelines for applications and for infrastructure, policy and observability written as code.[^nist-204c]

## What it solves

- **Security left to the end.** NIST lists as a deliverable that security is built into the pipelines and is not relegated to a separate task or phase.[^nist-204c]
- **Watching the running system.** A platform gives assurance in production too, through continuous monitoring with alerts and correction.[^nist-204c]
- **Keeping an approval current.** Monitoring and dashboards can support continuous authority to operate, an authorization that keeps pace with frequent deployments.[^nist-204c]

## What it does not solve

- **It does not remove every manual security task.** The review found the inability to fully automate traditionally manual practices to be a challenge.[^rajapakse]
- **It does not give developers security skills.** A knowledge gap is reported as a challenge.[^rajapakse]
- **Our reading:** a scanner does not judge the design. A flawed trust decision can pass every check.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Teams already deliver through pipelines | fits | NIST places testing tools in the phases of a pipeline.[^nist-204c] |
| A team with developers, security and operations skills | fits | NIST calls that mix a critical success factor.[^nist-204c] |
| Releases many times a day with slow scanners | strains | Long static analysis scans might make scanning every small change impractical.[^rajapakse] |
| Highly regulated or air-gapped production | strains | Adopting some continuous practices can be hard there.[^rajapakse] |

## Strengths and weaknesses

- **Strength:** the earlier security is addressed in the life cycle, the less effort and cost is ultimately required to reach the same level. NIST calls this shifting left.[^nist-218]
- **Weakness:** static analysis tools can report many false positives, and checking them takes time and knowledge.[^rajapakse]
- **Weakness:** security tools are hard to integrate and configure, and they carry costs that NIST says to weigh by risk.[^nist-204c][^rajapakse]

The review covers 54 peer-reviewed studies and reports 21 challenges and 31 proposed solutions. It reports what studies describe and does not measure whether DevSecOps reduces vulnerabilities.[^rajapakse]

## How it goes wrong

- **Security and development in conflict.** Developers reported feeling judged by security staff and losing autonomy.[^rajapakse]
- **Nobody wants the job.** The review reports developers and managers who do not take responsibility for, or prioritize, security.[^rajapakse]
- **The pipeline becomes the target.** A compromised or misconfigured delivery pipeline may put malicious code into production.[^rajapakse]
- **Our reading:** every finding blocks the build. The team then turns the check off.

## How to adopt it

1. Form a small team with development, security and operations skills around one service.[^nist-204c]
2. Add automated checks, such as static, dynamic and composition analysis, to the pipeline.[^nist-204c]
3. Choose tools that work with the developer's editor and help rank and fix static findings.[^nist-204c]
4. Decide by risk which checks are worth their cost.[^nist-204c]
5. Protect the pipeline itself. For highly regulated environments, the review reports need-based, least-privilege access for developers.[^rajapakse]

## How it relates

[DevOps](devops.md) is what it extends.[^nist-204c] The [Secure Software Development Framework](secure-software-development-framework.md) lists such practices. NIST says each life cycle model usually has to have them added and built in.[^nist-218]

**Our reading:** [platform engineering](platform-engineering.md) can carry the checks as defaults.

## What changes with AI

NIST's guidance mentions AI only as a technique that some runtime detection tools may use.[^nist-204c]

**Our reading:** agents can produce code, and also dependencies and configuration, faster than a person reviews them. Automated checks in the pipeline then carry more of the load, and they need to be kept out of the agent's reach.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^nist-204c]: Ramaswamy Chandramouli (2022). [Implementation of DevSecOps for a Microservices-based Application with Service Mesh (NIST SP 800-204C)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204C.pdf). Primary source, accessed 2026-12-27.

[^nist-218]: Murugiah Souppaya, Karen Scarfone, Donna Dodson (2022). [Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf). Primary source, accessed 2026-12-27.

[^rajapakse]: Roshan N. Rajapakse, Mansooreh Zahedi, M. Ali Babar, Haifeng Shen (2021). [Challenges and solutions when adopting DevSecOps: A systematic review](https://arxiv.org/abs/2103.08266). Field study or report, accessed 2026-12-27.
