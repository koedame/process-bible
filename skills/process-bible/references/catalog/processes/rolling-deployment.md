# Rolling deployment

`rolling-deployment` · practice · Delivery and operations · also called rolling update, rolling upgrade

Instances of a running service are replaced a few at a time, so the old and new versions serve side by side until the last one is changed.

* This page as Markdown: https://process-bible.koeda.me/processes/rolling-deployment.md
* Origin: E. A. Brewer (describer), 2001
* Starter kit: [Start rolling deployments](../kits/rolling-deployment.md)
* With AI (no-change-reported): The Kubernetes page on Deployments describes rolling updates without reference to AI agents.[^k8s-deploy]

## Words used here

| Word | What it means here |
|---|---|
| Instance | **Our reading:** one running copy of the service. |
| Pod | **Our reading:** the unit in which Kubernetes runs an instance. |
| Rollout | **Our reading:** the run of one update, from the first replaced instance to the last. |
| Readiness check | A test that keeps a rollout from counting an instance that cannot serve.[^k8s-deploy] |
| Stalled | Said of a rollout that has stopped making progress. Kubernetes takes no action except to report it.[^k8s-deploy] |
| ReplicaSet | **Our reading:** the set of pods for one revision. Old ones are what a rollback returns to.[^k8s-deploy] |

## What it solves

- **Upgrading without stopping the whole service.** Upgrading node by node is recommended for keeping a service highly available when the versions are compatible.[^nabi]
- **Controlling spare capacity.** Kubernetes lets you set how many pods may be unavailable and how many extra may run during the update. Both default to 25%.[^k8s-deploy]
- **Holding a broken rollout.** When new pods cannot start, the Deployment controller stops scaling them up, within the limit on unavailable pods.[^k8s-deploy]

## What it does not solve

- **Our reading:** it does not tell you whether the new version behaves well. Instances that start and report ready can still return wrong results.
- **It does not remove the mixed-version period.** Incompatible versions running together can cause inconsistencies during the upgrade.[^nabi]
- **It does not undo a stalled rollout by itself.** Kubernetes takes no action on a stalled Deployment except to report its status.[^k8s-deploy]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Old and new versions can run side by side | fits | A rolling update runs several versions of the application at once.[^k8s-deploy] |
| Two versions cannot run together | strains | Kubernetes offers Recreate, which stops the old pods before new ones start.[^k8s-deploy] |
| The new version writes data in a changed format | strains | Format incompatibility between versions is a significant cause of incidents during upgrades of distributed systems.[^upfuzz] |
| The system is very large | strains | A rolling upgrade of a large system may take a very long time.[^nabi] |

## Strengths and weaknesses

- **Strength:** it replaces instances gradually, within the extra capacity you allow.[^k8s-deploy]
- **Weakness:** callers meet two versions for as long as the update lasts.[^nabi]
- **Weakness:** some applications cannot have different versions running in parallel. The Argo Rollouts documentation raises this for canaries, especially with legacy applications, and a rolling update also mixes versions.[^argo][^k8s-deploy]

## How to adopt it

1. Check that the old and new versions can serve side by side.[^k8s-deploy][^nabi]
2. Give each instance a readiness check, so that a rollout does not count an instance that cannot serve.[^k8s-deploy]
3. Set the limits on unavailable and extra instances to match the capacity you can spare.[^k8s-deploy]
4. Practice going back to the previous revision before you need it. By default Kubernetes keeps ten old ReplicaSets to roll back to.[^k8s-deploy]

## How it goes wrong

- **The rollout stalls.** Failing readiness probes, image pull errors and short quotas are among the listed causes.[^k8s-deploy]
- **Data written by one version breaks the other.** The authors of UpFuzz cite earlier work that found format incompatibility behind almost two thirds of upgrade failures in distributed systems.[^upfuzz]
- **Our reading:** if the readiness check only asks whether the process is up, a faulty version replaces every instance and nobody stops it.

## Problems it addresses

* `rollback-hard`: **Our reading:** Going back is another rolling update, to the earlier revision, so the service can stay up if the two versions are compatible.

## Problems it is named as not solving

* `bad-release-hits-everyone`: **Our reading:** A rollout whose new instances start and report ready goes on to replace all the old ones.

## The rows the chooser weighs

* Fits `release-cadence=continuous`: **Our reading:** An update needs no planned stop, so it can be repeated often.
* Strains `release-cadence=single-delivery`: **Our reading:** With one delivery there is no running service whose instances need replacing.

## Relations

* this confused-with [Canary release](canary-release.md): Both change a service in parts. A canary holds a part back to compare it with the rest before going on.
* this alternative-to [Blue-green deployment](blue-green-deployment.md): Blue-green keeps a full second copy and switches traffic to it instead of replacing instances in place.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nabi]: Mina Nabi, Ferhat Khendek, Maria Toeroe (2021). [An Approach for the Automation of IaaS Cloud Upgrade](https://arxiv.org/abs/2103.12837). Field study or report, accessed 2026-12-27.

[^k8s-deploy]: Kubernetes documentation (n.d.). [Deployments](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/). Primary source, accessed 2026-12-27.

[^argo]: Argo Rollouts documentation (n.d.). [Concepts](https://argo-rollouts.readthedocs.io/en/stable/concepts/). Primary source, accessed 2026-12-27.

[^upfuzz]: Ke Han, Sruthi P C, Yayu Wang, Yaoxu Song, Bishal Basak Papan, Junwen Yang, Pedro Fonseca, Yongle Zhang (2026). [UpFuzz: Detecting Data Format Incompatibility Bugs during Distributed Storage System Upgrade](https://www.usenix.org/system/files/nsdi26-han.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
