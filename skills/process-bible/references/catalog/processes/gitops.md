# GitOps

`gitops` · practice · Delivery and operations

The wanted state of a system is declared in a versioned store, and software agents keep pulling it and applying it.

* This page as Markdown: https://process-bible.koeda.me/processes/gitops.md
* Origin: Alexis Richardson, Weaveworks, 2017
* Starter kit: [Start GitOps](../kits/gitops.md)
* With AI (no-change-reported): No source read for this page reports a change to the principles because of AI.

## Words used here

| Word | What it means here |
|---|---|
| Desired state | All the configuration data needed to recreate the system. It generally leaves out database contents.[^opengitops-glossary] |
| Declarative | Describing the state wanted without the procedure for reaching it.[^opengitops-glossary] |
| State store | A system that keeps immutable versions of the desired state, with access control and auditing. Git is the usual example, but not the only one.[^opengitops-glossary] |
| Reconciliation | Making the actual state match the desired state, whenever the two diverge.[^opengitops-glossary] |
| Drift | The actual state has moved, or is moving, away from the desired state.[^opengitops-glossary] |
| Pull | Agents fetch the desired state from the store themselves. They can do so at any time, not only when a change triggers a push.[^opengitops-glossary] |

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

## How to adopt it

Step 5, on emergency changes, is our reading.

1. Describe one service's desired state declaratively and put it in a versioned store.[^opengitops-principles]
2. Restrict and audit who can change the store.[^opengitops-glossary]
3. Run an agent that pulls and reconciles.[^opengitops-principles] Start with one environment.
4. Decide what the agent does when it cannot reach the state: keep trying, roll back or send an alert to a person.[^opengitops-glossary]
5. Make emergency changes through the store, or write down how to pause the agent.

## How it goes wrong

- **A pipeline called GitOps.** If a job pushes changes and nothing reconciles afterwards, principles three and four are not met.[^opengitops-principles]
- **Our reading:** people keep editing the live system. The sign is changes that vanish minutes later and are made again.
- **Our reading:** the agent is switched off "for now" and drift returns unseen.

## Problems it addresses

* `environments-drift`: Agents observe the actual state and keep trying to apply the declared one, and every version of the declaration is kept. (the proposer's own material)[^opengitops-principles]
* `dev-ops-wall`: **Our reading:** A change to the system is proposed as a change to a versioned declaration that both sides can read.

## Problems it is named as not solving

* `recovery-untested`: **Our reading:** The glossary says the desired state generally does not include persistent application data such as database contents.[^opengitops-glossary]

## The rows the chooser weighs

* Fits `release-cadence=continuous`: **Our reading:** Reconciliation runs all the time and applies new declared versions as they arrive.[^opengitops-glossary]
* Strains `work-type=fixed-scope-contract`: **Our reading:** It pays off over a long life of changes, which a one-off delivery may not have.

## Relations

* this derived-from [Infrastructure as code](infrastructure-as-code.md): A guest post on the CNCF blog says many GitOps concepts and benefits are rooted in infrastructure as code.
* this used-with [Continuous Delivery](continuous-delivery.md): The glossary contrasts its reconciliation with the triggers of traditional CI/CD.
* [Immutable infrastructure](immutable-infrastructure.md) confused-with this: GitOps versions the declared state and reconciles a running system; this replaces the servers themselves.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^opengitops-principles]: OpenGitOps (n.d.). [OpenGitOps Principles v1.0.0](https://raw.githubusercontent.com/open-gitops/documents/main/PRINCIPLES.md). Primary source, accessed 2026-12-27.

[^opengitops-glossary]: OpenGitOps (n.d.). [GitOps Glossary](https://raw.githubusercontent.com/open-gitops/documents/main/GLOSSARY.md). Primary source, accessed 2026-12-27.

[^cncf-101]: Andrew Zola (2021). [GitOps 101: What's it all about?](https://www.cncf.io/blog/2021/09/28/gitops-101-whats-it-all-about/). Commentary, accessed 2026-12-27.

[^cncf-flux-graduation]: Cloud Native Computing Foundation (2022). [Flux graduation announcement](https://www.cncf.io/announcements/2022/11/30/flux-graduates-from-cncf-incubator/). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
