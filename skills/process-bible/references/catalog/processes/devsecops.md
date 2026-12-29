# DevSecOps

`devsecops` · practice · Delivery and operations · also called SecDevOps, secure DevOps

Security joins development and operations, with checks built into every pipeline stage and into the running system instead of one gate at the end.

* This page as Markdown: https://process-bible.koeda.me/processes/devsecops.md
* Origin: Part of the DevOps community, 2016
* Starter kit: [Start DevSecOps](../kits/devsecops.md)
* With AI (no-change-reported): NIST's 2022 guidance mentions AI only as a technique some runtime security tools may use.[^nist-204c]

## Words used here

| Word | What it means here |
|---|---|
| Pipeline | A workflow that takes source code through stages such as building, testing, security scanning, packaging and deployment.[^nist-204c] |
| Static, dynamic and composition analysis | **Our reading:** checking source code without running it, testing the running application, and checking third-party components for known flaws. |
| Finding | **Our reading:** a problem that a check or review reports. It still has to be confirmed, since tools can report false positives.[^rajapakse] |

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

## How to adopt it

1. Form a small team with development, security and operations skills around one service.[^nist-204c]
2. Add automated checks, such as static, dynamic and composition analysis, to the pipeline.[^nist-204c]
3. Choose tools that work with the developer's editor and help rank and fix static findings.[^nist-204c]
4. Decide by risk which checks are worth their cost.[^nist-204c]
5. Protect the pipeline itself. For highly regulated environments, the review reports need-based, least-privilege access for developers.[^rajapakse]

## How it goes wrong

- **Security and development in conflict.** Developers reported feeling judged by security staff and losing autonomy.[^rajapakse]
- **Nobody wants the job.** The review reports developers and managers who do not take responsibility for, or prioritize, security.[^rajapakse]
- **The pipeline becomes the target.** A compromised or misconfigured delivery pipeline may put malicious code into production.[^rajapakse]
- **Our reading:** every finding blocks the build. The team then turns the check off.

## Problems it addresses

* `security-late`: Security testing runs inside the pipelines and is not left to a separate later phase. (a study or report)[^nist-204c]

## Problems it is named as not solving

* `vulnerability-reports`: **Our reading:** Pipeline checks do not say who receives a report from outside or how it is handled.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: NIST describes it as part of the shift from one large release to continuous delivery. (a study or report)[^nist-204c]
* Fits `audit=traceability-required`: NIST describes risk tools and dashboards that give traceability for continuous authority to operate. (a study or report)[^nist-204c]

## Relations

* this derived-from [DevOps](devops.md): NIST says part of the community coined the term to stress the security team's role in DevOps.
* this used-with [Secure Software Development Framework](secure-software-development-framework.md): The NIST framework lists secure practices that can be integrated into whatever life cycle a team follows.
* [Microsoft Security Development Lifecycle](microsoft-security-development-lifecycle.md) used-with this: Microsoft describes the SDL as its way to build security into DevOps, sometimes called a DevSecOps approach.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nist-204c]: Ramaswamy Chandramouli (2022). [Implementation of DevSecOps for a Microservices-based Application with Service Mesh (NIST SP 800-204C)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204C.pdf). Primary source, accessed 2026-12-27.

[^nist-218]: Murugiah Souppaya, Karen Scarfone, Donna Dodson (2022). [Secure Software Development Framework (SSDF) Version 1.1 (NIST SP 800-218)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf). Primary source, accessed 2026-12-27.

[^rajapakse]: Roshan N. Rajapakse, Mansooreh Zahedi, M. Ali Babar, Haifeng Shen (2021). [Challenges and solutions when adopting DevSecOps: A systematic review](https://arxiv.org/abs/2103.08266). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
