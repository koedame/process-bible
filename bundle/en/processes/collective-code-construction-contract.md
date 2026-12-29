---
type: Process
title: Collective Code Construction Contract
description: A written contract for open source work in which anyone may send a pull request from a fork, and maintainers enforce rules.
x-pb-id: collective-code-construction-contract
x-pb-kind: workflow
x-pb-layer: code-flow
x-pb-aliases: [C4]
x-pb-origin:
  by: [Pieter Hintjens]
  year: 2012
  source: zeromq-guide
x-pb-relations:
  - to: forking-workflow
    type: derived-from
    note: The specification calls itself an evolution of GitHub's fork and pull model.
  - to: git-flow
    type: alternative-to
    note: C4 bans topic branches in the project repository and releases by tagging main.
x-pb-solves:
  - problem: outside-contributions
    how: Anyone may send a patch, and a maintainer is bound to merge a correct one rapidly without judging its value.
    evidence: origin
    source: rfc-42
  - problem: knowledge-silos
    how: Writing patches and enforcing the process are separate roles, meant to widen the pool of people able to do each.
    evidence: origin
    source: rfc-42
  - problem: review-queues
    how: A maintainer checks a patch against written requirements instead of debating its merit.
    evidence: origin
    source: rfc-42
x-pb-does-not-solve:
  - problem: main-branch-breaks
    how: The requirements are checked patch by patch, and the text asks for no test of patches combined.
    evidence: reading
  - problem: code-health-declines
    how: A maintainer may not reject a correct patch over its design, and the specification's answer to a poor design is a later patch.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: The author writes that the project dropped road maps and expects change to emerge over time, from problems solved by minimal patches.
    evidence: origin
    source: zeromq-guide
  - when: { requirements: fixed-upfront }
    effect: strains
    why: Users may not log feature requests or ideas for problems that are not documented and provable.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The specification does not mention AI agents.
  source: rfc-42
x-pb-sources:
  - key: rfc-42
    title: 42/C4, Collective Code Construction Contract
    author: Pieter Hintjens (editor)
    year: 2016
    url: https://rfc.zeromq.org/spec/42/
    kind: primary
    accessed: 2026-12-27
  - key: rfc-44
    title: 44/C4, Collective Code Construction Contract (draft)
    author: ZeroMQ developers
    year: 2018
    url: https://rfc.zeromq.org/spec/44/
    kind: primary
    accessed: 2026-12-27
  - key: zeromq-guide
    title: "ZeroMQ Guide, chapter 6: The ZeroMQ Community"
    author: Pieter Hintjens
    year: n.d.
    url: https://zguide.zeromq.org/docs/chapter6/
    kind: primary
    accessed: 2026-12-27
  - key: libzmq-readme
    title: libzmq README
    author: ZeroMQ project
    year: n.d.
    url: https://raw.githubusercontent.com/zeromq/libzmq/master/README.md
    kind: field
    accessed: 2026-12-26
  - key: machinekit-readme
    title: Machinekit-HAL README
    author: Machinekit project
    year: n.d.
    url: https://raw.githubusercontent.com/machinekit/machinekit-hal/master/README.md
    kind: field
    accessed: 2026-12-26
x-pb-kit: collective-code-construction-contract
x-pb-reviewed: 2026-12-27
---
The Collective Code Construction Contract, or C4, is a specification of how people contribute to a free software project. It builds on forks and pull requests, and it is written in the "shall" and "should" language of a protocol.[^rfc-42]

## At a glance

![One contributor's fix passes a check and is merged and tagged, and a later disagreeing patch from another contributor passes the same check](collective-code-construction-contract.svg)

Time runs from left to right. A user logs a problem. A contributor works on a fork and sends back a patch. A maintainer checks it against the written requirements and merges it into the one branch. A stable release is a tag on that branch. Someone who thinks the patch was wrong sends another patch, which goes through the same check.[^rfc-42]

## Words used here

| Word | What it means here |
|---|---|
| Contributor | Someone who wishes to provide a patch. Everyone has an equal right to become one.[^rfc-42] |
| Maintainer | Someone with commit access who merges patches. The role enforces the process and is not defined as writing the code.[^rfc-42] **Our reading:** in other projects a maintainer often also decides what the software should become. |
| Correct patch | A patch that meets the listed requirements.[^rfc-42] Maintainers are not to make value judgments on a correct patch.[^rfc-42] |
| Public contracts | The APIs and protocols that others build on. The specification says they are to be documented.[^rfc-42] |
| Share-alike license | A license such as the MPLv2 or a GPLv3 variant.[^rfc-42] **Our reading:** it asks that changed versions be shared under the same terms. |

## Where it comes from

C4 came out of the libzmq library of the ZeroMQ project. Pieter Hintjens, who edits the specification, writes that in early 2012 the project turned its libzmq process into a formal protocol.[^rfc-42][^zeromq-guide] The short-term reason, he says, was to end arguments over how to contribute.[^zeromq-guide] The specification calls itself an evolution of GitHub's fork and pull model. This page follows the second revision, which is marked stable.[^rfc-42] A third revision is published as a draft.[^rfc-44]

Its stated goals include reducing friction for new contributors, relieving dependence on key individuals and enforcing collective ownership of the project.[^rfc-42]

## What it solves

- **An agreed way in for outsiders.** Everyone has an equal right to become a contributor, and a maintainer is to merge a correct patch rapidly, without value judgment.[^rfc-42]
- **Less dependence on a few experts.** The role of a maintainer is defined as enforcing the process, not writing the code. The specification aims at a larger pool of competence in each area.[^rfc-42]
- **Less debate before a merge.** A patch is correct when it meets listed requirements. They include the style guide, the rules on public contracts, no non-trivial code from other projects that the contributor did not write, a clean build with passing self-tests and a set form of commit message. It should also answer exactly one problem.[^rfc-42]
- **Disagreement in code.** A contributor who disagrees with a patch is to say so with a patch of their own.[^rfc-42] The author's guide describes this as trying patches instead of arguing, since any patch can be reverted by another.[^zeromq-guide]

## What it does not solve

- **Our reading:** it does not check patches in combination. Each patch must build and pass the tests, and the branch should always build, but nothing in the specification says how a merged result is tested.[^rfc-42]
- **Our reading:** design has no gatekeeper. Maintainers may not turn down a correct patch because they dislike its approach.[^rfc-42]
- **Planned features.** Users may not log feature requests or proposed solutions for problems that are not documented and provable.[^rfc-42]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Needs show up as problems users hit | fits | The process is built on identifying a problem and applying a minimal solution to it.[^rfc-42] |
| A project that wants people it does not know to contribute | fits | Its first goal is a larger and more diverse community, by reducing friction for new contributors.[^rfc-42] |
| A fixed list of features to deliver | strains | **Our reading:** a feature without an observed problem has no way in.[^rfc-42] |
| A project under a permissive or closed license | strains | The specification requires a share-alike license. The author's guide says the process was adapted for closed source projects with good success, which is the author's own report.[^rfc-42][^zeromq-guide] |

## Strengths and weaknesses

- **Strength:** the rules of the process are in one short document that another project can point to.[^rfc-42]
- **Strength:** contributors keep ownership of their patches, and there is no copyright assignment.[^rfc-42]
- **Weakness:** the author says the branching rule, which forbids topic branches, was the one part that drew real criticism.[^zeromq-guide]
- **Weakness:** a maintainer is to leave their own patch for someone else to merge, unless something unusual happens, such as the other maintainers staying silent for more than a day or two.[^rfc-42] The author's guide quotes a stricter form of the rule, with no exception, and says a project that wants to be C4-certified needs at least one other person to help.[^zeromq-guide]

The libzmq README says the project uses C4, and the Machinekit-HAL README says the projects of its organization are governed by it.[^libzmq-readme][^machinekit-readme] The Machinekit-HAL README links to RFC 22, which revision 2 deprecates.[^machinekit-readme][^rfc-42] The specification also names OSSEC as a user.[^rfc-42] Neither README nor the specification reports what changed after adoption.[^libzmq-readme][^machinekit-readme][^rfc-42]

The author credits the rules for a correct patch, and the maintainer's check, with leaving libzmq's main branch "practically production quality, practically all the time".[^zeromq-guide] That is the proposer's own account, with no comparison.

## How it goes wrong

- **Only some rules are taken.** The author warns that the roles work only together with the rest of the process.[^zeromq-guide]
- **Our reading:** watch for a change that breaks applications built on a stable public contract. The specification says a patch should not do so without overriding consensus, and that new features should use new names.[^rfc-42]
- **Our reading:** a lone maintainer merges their own patches as a habit, so no second person checks anything.
- **Our reading:** maintainers start to argue the merit of correct patches, and the waiting the rules were meant to remove comes back.

## How to adopt it

1. Choose a share-alike license, then link C4 from the README, find a second person and start accepting pull requests.[^rfc-42][^zeromq-guide]
2. Keep one branch, have contributors fork, and give commit access only to maintainers.[^rfc-42]
3. Document a code style and the public contracts, and run self-tests on the main target platform.[^rfc-42]
4. Ask for one problem per patch, with a commit message that states the problem and then the solution.[^rfc-42]
5. Invite contributors who send correct patches and understand the project goals and the process to become maintainers, and tag stable releases from the main branch.[^rfc-42]

The guide explains the earlier RFC 22, so some of its rules differ from revision 2, for example how a stable release is made.[^zeromq-guide][^rfc-42]

**Our reading:** where the two differ, follow revision 2.

## How it relates

The specification calls itself an evolution of GitHub's fork and pull model, the model behind the [forking workflow](forking-workflow.md).[^rfc-42] **Our reading:** what it adds are roles, patch requirements and rules for project administration. [Git Flow](git-flow.md) uses base, feature, release, hotfix and support branches.[^zeromq-guide] C4 allows the project repository one branch. A [feature branch](feature-branch-workflow.md) may still be used inside a contributor's own fork.[^rfc-42]

## What changes with AI

Neither the specification nor chapter 6 of the guide mentions AI agents.[^rfc-42][^zeromq-guide]

**Our reading:** a rule to merge correct patches rapidly assumes that writing one costs real effort. If agents produce many patches that build and pass tests, maintainers will have to use the other requirements, such as one agreed problem per patch, to turn weak ones away. A contributor may also find it harder to vouch that model-written code holds no non-trivial code from other projects.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^rfc-42]: Pieter Hintjens (editor) (2016). [42/C4, Collective Code Construction Contract](https://rfc.zeromq.org/spec/42/). Primary source, accessed 2026-12-27.

[^rfc-44]: ZeroMQ developers (2018). [44/C4, Collective Code Construction Contract (draft)](https://rfc.zeromq.org/spec/44/). Primary source, accessed 2026-12-27.

[^zeromq-guide]: Pieter Hintjens (n.d.). [ZeroMQ Guide, chapter 6: The ZeroMQ Community](https://zguide.zeromq.org/docs/chapter6/). Primary source, accessed 2026-12-27.

[^libzmq-readme]: ZeroMQ project (n.d.). [libzmq README](https://raw.githubusercontent.com/zeromq/libzmq/master/README.md). Field study or report, accessed 2026-12-26.

[^machinekit-readme]: Machinekit project (n.d.). [Machinekit-HAL README](https://raw.githubusercontent.com/machinekit/machinekit-hal/master/README.md). Field study or report, accessed 2026-12-26.
