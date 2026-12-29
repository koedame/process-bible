---
type: Process
title: Infrastructure as code
description: Servers and networks are defined in source files that are versioned, tested and applied like any software.
x-pb-id: infrastructure-as-code
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [IaC]
x-pb-origin:
  by: [Martin Fowler (described it, drawing on Kief Morris)]
  year: 2016
  source: fowler-iac
x-pb-relations:
  - to: immutable-infrastructure
    type: used-with
    note: Fowler calls the approach a good fit with immutable servers.
  - to: devops
    type: used-with
    note: Definitions kept as code give developers and operators one artifact to work on.
x-pb-solves:
  - problem: environments-drift
    how: Servers are built from definition files, and every change to them is recorded in source control.
    evidence: origin
    source: fowler-iac
  - problem: compliance-evidence
    how: Each configuration change can be logged from version control.
    evidence: origin
    source: fowler-iac
  - problem: manual-chores-crowd-out-work
    how: New servers are created by running the script again.
    evidence: reading
    source: fowler-iac
x-pb-does-not-solve:
  - problem: security-late
    how: A study of Ansible and Chef scripts found many security smells, including hard-coded passwords.
    evidence: field
    source: rahman-2020
x-pb-fit:
  - when: { audit: traceability-required }
    effect: fits
    why: Version-controlled definitions aid compliance and audit.
    evidence: origin
    source: fowler-iac
  - when: { release-cadence: single-delivery }
    effect: strains
    why: Writing and testing definitions costs time that a system built once may not repay.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 study of pull requests compares infrastructure code from AI agents and people.
  source: barrak-2026
x-pb-sources:
  - key: fowler-iac
    title: Infrastructure As Code
    author: Martin Fowler
    year: 2016
    url: https://martinfowler.com/bliki/InfrastructureAsCode.html
    kind: primary
    accessed: 2026-12-27
  - key: rahman-2020
    title: "Security Smells in Ansible and Chef Scripts: A Replication Study"
    author: [Akond Rahman, Md Rayhanur Rahman, Chris Parnin, Laurie Williams]
    year: 2020
    url: https://arxiv.org/abs/1907.07159
    kind: field
    accessed: 2026-12-27
  - key: barrak-2026
    title: "Do AI Coding Agents Write Infrastructure as Code Like Humans? (abstract)"
    author: [Amine Barrak, Emna Ksontini, Charles Wehbe]
    year: 2026
    url: https://arxiv.org/abs/2610.34613
    kind: field
    accessed: 2026-12-27
x-pb-kit: infrastructure-as-code
x-pb-reviewed: 2026-12-27
---
Infrastructure as code defines computing and network infrastructure through source code, which is then treated like any other software.[^fowler-iac] It can be kept in source control, tested and delivered through a pipeline.[^fowler-iac]

## At a glance

![Three servers edited by hand drift further apart over time; three servers built from one tested definition stay alike as the definition changes](infrastructure-as-code.svg)

Nobody should log in to adjust a server on the fly; Fowler allows such tinkering only while developing the code that will act as the lasting definition.[^fowler-iac] A change goes into that definition, is tested and is applied from there.[^fowler-iac] Tinkering by hand risks creating what Fowler calls snowflake servers.[^fowler-iac]

## Words used here

| Word | What it means here |
|---|---|
| Definition | The code that states how the infrastructure should be set up. A change goes into it and is applied from there.[^fowler-iac] |
| Configuration | **Our reading:** the settings and installed software that make a machine or network behave as it does. |
| Snowflake server | **Our reading:** a server so altered by hand that it is unlike any other and hard to reproduce. |
| Security smell | A recurring coding pattern that indicates a security weakness and needs a closer look.[^rahman-2020] |

## Where it comes from

The year above dates Martin Fowler's description, not the practice, and no inventor is named here. Fowler wrote in 2016 that the approach had been used over the previous decade to deal with growing cloud platforms.[^fowler-iac] He based the post on writing by and conversations with Kief Morris, and took its list of practices from Morris's book.[^fowler-iac]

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

## How it goes wrong

- **Fixes made by hand "just this once".** Such tinkering risks creating snowflake servers.[^fowler-iac]
- **Passwords written into scripts.** Hard-coded passwords were among the smells the study counted.[^rahman-2020]
- **Our reading:** definitions are applied rarely, so nobody trusts them. The sign is fear of running the pipeline on an old system.

## How to adopt it

Step 5 is our reading, prompted by the hard-coded passwords that the study above counted.[^rahman-2020]

1. Put the configuration of one service in definition files.[^fowler-iac]
2. Keep them in source control with the rest of the code.[^fowler-iac]
3. Test them, and apply them through a pipeline.[^fowler-iac]
4. Make changes small and frequent.[^fowler-iac]
5. Keep secrets out of the files, and scan for them.

## How it relates

Fowler calls it a good fit with servers that are replaced rather than edited, the idea behind [immutable infrastructure](immutable-infrastructure.md).[^fowler-iac] **Our reading:** it supports [DevOps](devops.md) work by giving both sides the same artifact to review.

## What changes with AI

A 2026 study of 349,156 infrastructure-as-code pull requests found that agent pull requests were about four times larger than human ones.[^barrak-2026] In 2,645 matched Terraform pairs, agents and people introduced sustainability smells at similar rates, 10.4% and 10.3%.[^barrak-2026] Within the same repositories and change type, pull requests from disclosed agents were less likely to be merged than human ones.[^barrak-2026]

**Our reading:** review what an agent changes in shared modules and permissions as closely as you would a person's change.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^fowler-iac]: Martin Fowler (2016). [Infrastructure As Code](https://martinfowler.com/bliki/InfrastructureAsCode.html). Primary source, accessed 2026-12-27.

[^rahman-2020]: Akond Rahman, Md Rayhanur Rahman, Chris Parnin, Laurie Williams (2020). [Security Smells in Ansible and Chef Scripts: A Replication Study](https://arxiv.org/abs/1907.07159). Field study or report, accessed 2026-12-27.

[^barrak-2026]: Amine Barrak, Emna Ksontini, Charles Wehbe (2026). [Do AI Coding Agents Write Infrastructure as Code Like Humans? (abstract)](https://arxiv.org/abs/2610.34613). Field study or report, accessed 2026-12-27.
