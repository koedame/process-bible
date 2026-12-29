---
type: Process
title: GitOps
description: The wanted state of a system is declared in a versioned store, and software agents keep pulling it and applying it.
x-pb-id: gitops
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-origin:
  by: [Alexis Richardson, Weaveworks]
  year: 2017
  source: cncf-flux-2023
x-pb-relations:
  - to: infrastructure-as-code
    type: derived-from
    note: A guest post on the CNCF blog says many GitOps concepts and benefits are rooted in infrastructure as code.
  - to: continuous-delivery
    type: used-with
    note: The glossary contrasts its reconciliation with the triggers of traditional CI/CD.
x-pb-solves:
  - problem: environments-drift
    how: Agents observe the actual state and keep trying to apply the declared one, and every version of the declaration is kept.
    evidence: origin
    source: opengitops-principles
  - problem: dev-ops-wall
    how: A change to the system is proposed as a change to a versioned declaration that both sides can read.
    evidence: reading
x-pb-does-not-solve:
  - problem: recovery-untested
    how: The glossary says the desired state generally does not include persistent application data such as database contents.
    evidence: reading
    source: opengitops-glossary
x-pb-fit:
  - when: { release-cadence: continuous }
    effect: fits
    why: Reconciliation runs all the time and applies new declared versions as they arrive.
    evidence: reading
    source: opengitops-glossary
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: It pays off over a long life of changes, which a one-off delivery may not have.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: No source read for this page reports a change to the principles because of AI.
x-pb-sources:
  - key: opengitops-principles
    title: OpenGitOps Principles v1.0.0
    author: OpenGitOps
    year: n.d.
    url: https://raw.githubusercontent.com/open-gitops/documents/main/PRINCIPLES.md
    kind: primary
    accessed: 2026-12-27
  - key: opengitops-glossary
    title: GitOps Glossary
    author: OpenGitOps
    year: n.d.
    url: https://raw.githubusercontent.com/open-gitops/documents/main/GLOSSARY.md
    kind: primary
    accessed: 2026-12-27
  - key: opengitops-site
    title: OpenGitOps
    author: OpenGitOps
    year: n.d.
    url: https://opengitops.dev/
    kind: primary
    accessed: 2026-12-27
  - key: cncf-101
    title: "GitOps 101: What's it all about?"
    author: Andrew Zola
    year: 2021
    url: https://www.cncf.io/blog/2021/09/28/gitops-101-whats-it-all-about/
    kind: commentary
    accessed: 2026-12-27
  - key: cncf-flux-2023
    title: Flux January 2023 update
    author: Daniel Holbach
    year: 2023
    url: https://www.cncf.io/blog/2023/02/06/flux-january-2023-update/
    kind: commentary
    accessed: 2026-12-27
  - key: cncf-flux-graduation
    title: Flux graduation announcement
    author: Cloud Native Computing Foundation
    year: 2022
    url: https://www.cncf.io/announcements/2022/11/30/flux-graduates-from-cncf-incubator/
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: gitops
x-pb-reviewed: 2026-12-27
---
GitOps manages a system from a declaration of the state it should be in. Software agents pull that declaration from a versioned store and keep the running system matching it.[^opengitops-principles]

## At a glance

![A versioned store holds version 1 and then version 2 of the desired state; an agent pulls each into the running system, and when someone edits the system by hand the agent applies the declared state again](gitops.svg)

The OpenGitOps project states four principles: the desired state is declarative; it is stored so that it is immutable, versioned and keeps its full history; agents pull it automatically; and agents continuously observe the actual state and try to apply the desired one.[^opengitops-principles]

## Words used here

| Word | What it means here |
|---|---|
| Desired state | All the configuration data needed to recreate the system. It generally leaves out database contents.[^opengitops-glossary] |
| Declarative | Describing the state wanted without the procedure for reaching it.[^opengitops-glossary] |
| State store | A system that keeps immutable versions of the desired state, with access control and auditing. Git is the usual example, but not the only one.[^opengitops-glossary] |
| Reconciliation | Making the actual state match the desired state, whenever the two diverge.[^opengitops-glossary] |
| Drift | The actual state has moved, or is moving, away from the desired state.[^opengitops-glossary] |
| Pull | Agents fetch the desired state from the store themselves. They can do so at any time, not only when a change triggers a push.[^opengitops-glossary] |

## Where it comes from

Weaveworks coined the term in 2017, according to two guest posts on the Cloud Native Computing Foundation (CNCF) blog.[^cncf-flux-2023][^cncf-101] One of them credits its CEO, Alexis Richardson.[^cncf-flux-2023]

OpenGitOps, overseen by the GitOps Working Group, publishes the principles.[^opengitops-site] The principles themselves say they are rooted in existing and widely adopted practices.[^opengitops-principles]

Git gives the name and is the usual example of a store, but the glossary says any system that meets the criteria may be used.[^opengitops-glossary] Traditional CI/CD is generally driven by pre-set triggers; GitOps reconciliation is triggered whenever there is a divergence.[^opengitops-glossary]

## What it solves

- **Drift nobody notices.** Agents observe the actual state and act when it moves away from the declared one.[^opengitops-glossary]
- **No record of how the system got here.** The store keeps immutable versions and a complete history.[^opengitops-principles] It should also provide access control and auditing of changes.[^opengitops-glossary]
- **Changes that only happen when pushed.** Because agents pull, they can access the declared state at any time, not only when a change triggers a push.[^opengitops-glossary]

## What it does not solve

- **Data.** The declared state generally does not include persistent application data, so databases need their own care.[^opengitops-glossary]
- **Infrastructure under the cluster.** A 2021 guest post on the CNCF blog says GitOps processes are not aware of the infrastructure, though it adds this has not become a significant issue, since most adopters have infrastructure as code skills.[^cncf-101]
- **Our reading:** it applies a wrong declaration as faithfully as a right one. Review and testing have to happen before the merge.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Systems that can be described declaratively, such as Kubernetes clusters | fits | A guest post on the CNCF blog says Kubernetes was the ecosystem of choice for GitOps projects.[^cncf-101] |
| **Our reading:** steps that can only be written as commands | strains | The declaration describes a state without the procedure for reaching it.[^opengitops-glossary] |
| **Our reading:** a team that fixes production by hand during incidents | strains | The agent undoes the fix unless the team changes the declaration or pauses it. |

## Strengths and weaknesses

- A 2022 CNCF announcement names Volvo, SAP and RingCentral among the companies that rely on Flux, a GitOps tool.[^cncf-flux-graduation] It reports use, not results.
- **Our reading:** the record that drives the system also documents it.
- **Our reading:** one cost is setup. The glossary says state stores must be properly configured to meet the principles.[^opengitops-glossary]
- **Our reading:** secrets need a separate answer. The desired state often includes credentials for reaching application data,[^opengitops-glossary] and many people can read a shared store.

## How it goes wrong

- **A pipeline called GitOps.** If a job pushes changes and nothing reconciles afterwards, principles three and four are not met.[^opengitops-principles]
- **Our reading:** people keep editing the live system. The sign is changes that vanish minutes later and are made again.
- **Our reading:** the agent is switched off "for now" and drift returns unseen.

## How to adopt it

Step 5, on emergency changes, is our reading.

1. Describe one service's desired state declaratively and put it in a versioned store.[^opengitops-principles]
2. Restrict and audit who can change the store.[^opengitops-glossary]
3. Run an agent that pulls and reconciles.[^opengitops-principles] Start with one environment.
4. Decide what the agent does when it cannot reach the state: keep trying, roll back or send an alert to a person.[^opengitops-glossary]
5. Make emergency changes through the store, or write down how to pause the agent.

## How it relates

A guest post on the CNCF blog says many of its ideas are rooted in [infrastructure as code](infrastructure-as-code.md).[^cncf-101] It differs from a trigger-driven [continuous delivery](continuous-delivery.md) pipeline in reconciling whenever state diverges.[^opengitops-glossary]

## What changes with AI

**Our reading:** an agent that writes changes can propose them to the store like anyone else, which keeps the review and the history. Giving it direct access to the running system would bypass both, and the reconciler would then undo its work.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^opengitops-principles]: OpenGitOps (n.d.). [OpenGitOps Principles v1.0.0](https://raw.githubusercontent.com/open-gitops/documents/main/PRINCIPLES.md). Primary source, accessed 2026-12-27.

[^opengitops-glossary]: OpenGitOps (n.d.). [GitOps Glossary](https://raw.githubusercontent.com/open-gitops/documents/main/GLOSSARY.md). Primary source, accessed 2026-12-27.

[^opengitops-site]: OpenGitOps (n.d.). [OpenGitOps](https://opengitops.dev/). Primary source, accessed 2026-12-27.

[^cncf-101]: Andrew Zola (2021). [GitOps 101: What's it all about?](https://www.cncf.io/blog/2021/09/28/gitops-101-whats-it-all-about/). Commentary, accessed 2026-12-27.

[^cncf-flux-2023]: Daniel Holbach (2023). [Flux January 2023 update](https://www.cncf.io/blog/2023/02/06/flux-january-2023-update/). Commentary, accessed 2026-12-27.

[^cncf-flux-graduation]: Cloud Native Computing Foundation (2022). [Flux graduation announcement](https://www.cncf.io/announcements/2022/11/30/flux-graduates-from-cncf-incubator/). Commentary, accessed 2026-12-27.
