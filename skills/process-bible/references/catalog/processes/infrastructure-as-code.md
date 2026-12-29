# Infrastructure as code

`infrastructure-as-code` · practice · Delivery and operations · also called IaC

Servers and networks are defined in source files that are versioned, tested and applied like any software.

* This page as Markdown: https://process-bible.koeda.me/processes/infrastructure-as-code.md
* Origin: Martin Fowler (described it, drawing on Kief Morris), 2016
* Starter kit: [Start infrastructure as code](../kits/infrastructure-as-code.md)
* With AI (re-evaluated): A 2026 study of pull requests compares infrastructure code from AI agents and people.[^barrak-2026]

## Words used here

| Word | What it means here |
|---|---|
| Definition | The code that states how the infrastructure should be set up. A change goes into it and is applied from there.[^fowler-iac] |
| Configuration | **Our reading:** the settings and installed software that make a machine or network behave as it does. |
| Snowflake server | **Our reading:** a server so altered by hand that it is unlike any other and hard to reproduce. |
| Security smell | A recurring coding pattern that indicates a security weakness and needs a closer look.[^rahman-2020] |

## What it solves

- **Servers that differ for no known reason.** Code gives greater consistency than manual work from imprecise instructions.[^fowler-iac]
- **Risky changes.** Finding and repairing a fault takes less time, and if all else fails the last configuration that worked can be put back.[^fowler-iac]
- **Missing records.** Every configuration change can be logged and is not open to faulty record keeping.[^fowler-iac]

## What it does not solve

- **Insecure code is still insecure.** A study of 50,323 Ansible and Chef scripts found 46,600 occurrences of security smells, among them 7,849 hard-coded passwords.[^rahman-2020]
- **Our reading:** it does not move data. Databases and files need their own backup and migration plans.
- **Our reading:** someone can still log in and change things. Stopping that takes access rules or a tool that reconciles.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many servers to handle | fits | Fowler says its importance grows with the number of servers.[^fowler-iac] |
| Services that cannot stop for upgrades | fits | Small updates with techniques such as blue-green deployment can keep them available.[^fowler-iac] |
| **Our reading:** a single machine that rarely changes | strains | A written checklist may cost less than code with tests. |

## Strengths and weaknesses

- **Strength:** the code is a form of documentation that is executed consistently.[^fowler-iac]
- **Strength:** small changes are easier to check and to revert than large batches.[^fowler-iac]
- **Our reading:** a mistake in a definition reaches every server built from it, which is why the tests matter.
- **Weakness:** infrastructure code can carry security smells, patterns that point to weaknesses.[^rahman-2020]

## How to adopt it

Step 5 is our reading, prompted by the hard-coded passwords that the study above counted.[^rahman-2020]

1. Put the configuration of one service in definition files.[^fowler-iac]
2. Keep them in source control with the rest of the code.[^fowler-iac]
3. Test them, and apply them through a pipeline.[^fowler-iac]
4. Make changes small and frequent.[^fowler-iac]
5. Keep secrets out of the files, and scan for them.

## How it goes wrong

- **Fixes made by hand "just this once".** Such tinkering risks creating snowflake servers.[^fowler-iac]
- **Passwords written into scripts.** Hard-coded passwords were among the smells the study counted.[^rahman-2020]
- **Our reading:** definitions are applied rarely, so nobody trusts them. The sign is fear of running the pipeline on an old system.

## Problems it addresses

* `environments-drift`: Servers are built from definition files, and every change to them is recorded in source control. (the proposer's own material)[^fowler-iac]
* `compliance-evidence`: Each configuration change can be logged from version control. (the proposer's own material)[^fowler-iac]
* `manual-chores-crowd-out-work`: **Our reading:** New servers are created by running the script again.[^fowler-iac]

## Problems it is named as not solving

* `security-late`: A study of Ansible and Chef scripts found many security smells, including hard-coded passwords. (a study or report)[^rahman-2020]

## The rows the chooser weighs

* Fits `audit=traceability-required`: Version-controlled definitions aid compliance and audit. (the proposer's own material)[^fowler-iac]
* Strains `release-cadence=single-delivery`: **Our reading:** Writing and testing definitions costs time that a system built once may not repay.

## Relations

* this used-with [Immutable infrastructure](immutable-infrastructure.md): Fowler calls the approach a good fit with immutable servers.
* this used-with [DevOps](devops.md): Definitions kept as code give developers and operators one artifact to work on.
* [GitOps](gitops.md) derived-from this: A guest post on the CNCF blog says many GitOps concepts and benefits are rooted in infrastructure as code.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^fowler-iac]: Martin Fowler (2016). [Infrastructure As Code](https://martinfowler.com/bliki/InfrastructureAsCode.html). Primary source, accessed 2026-12-27.

[^rahman-2020]: Akond Rahman, Md Rayhanur Rahman, Chris Parnin, Laurie Williams (2020). [Security Smells in Ansible and Chef Scripts: A Replication Study](https://arxiv.org/abs/1907.07159). Field study or report, accessed 2026-12-27.

[^barrak-2026]: Amine Barrak, Emna Ksontini, Charles Wehbe (2026). [Do AI Coding Agents Write Infrastructure as Code Like Humans? (abstract)](https://arxiv.org/abs/2610.34613). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
