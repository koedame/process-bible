---
type: Starter Kit
title: Start GitOps
description: One service in one environment, its desired state in a protected repository and an agent that keeps applying it.
x-pb-id: gitops
x-pb-process: gitops
x-pb-reviewed: 2026-12-27
---
This kit moves one service in one environment to [GitOps](../processes/gitops.md). The four principles of OpenGitOps are the measure: declarative, versioned and immutable, pulled automatically, continuously reconciled.

## Before you start

The last three conditions are our reading.

- A system whose wanted state can be written as a declaration. **Our reading:** a Kubernetes cluster is the usual first case.
- An agent for your platform that pulls and reconciles, such as Flux for Kubernetes. Follow its own documentation for installation.
- A team that agrees to stop changing that environment by hand.
- A plan for secrets and for data. OpenGitOps' glossary says the desired state generally does not include persistent application data.

## Smallest version

One service, one environment, one store, one agent. A pipeline that pushes and never checks again does not meet the third and fourth principles.

## First day

**Our reading:** use an environment where a mistake costs little.

1. Create a repository, or a directory, for desired state. Copy [the store README](gitops/state-store-readme.md) into it.
2. Write the declaration of one service and commit it.
3. Require review for changes to it, and limit who can write. The glossary says the store should provide access control and auditing of changes.
4. Install the agent with read access to the store and point it at that directory.
5. Change one value by a pull request and watch it arrive.
6. Change the same value by hand in the running system and watch what the agent does. Record it.

## First two weeks

**Our reading:** do these in order.

1. Fill in [the agent decisions](gitops/agent-decisions.md): what happens when the state cannot be reached.
2. Make sure a person is told when reconciliation fails.
3. Remove hand write access to the environment, or restrict it to the emergency case.
4. Rehearse [the emergency change](gitops/emergency-change.md) once.
5. Undo a release by reverting the commit, and time it.
6. Move a second service only when the first has run a week without hand edits.

## Templates

- [Store README](gitops/state-store-readme.md): layout and rules of the desired state.
- [Agent decisions](gitops/agent-decisions.md): failure, drift, pause and secrets.
- [Emergency change](gitops/emergency-change.md): the steps when waiting for review is not possible.

## Signs it is working, signs it is not

**Our reading:** look after two weeks.

| Working | Not working |
|---|---|
| The history of the store answers "what changed" | People look in the running system to find out |
| A hand edit disappears and someone notices why | The same hand edit is made again and again |
| A failed apply reaches a person | Failures sit in the agent's log |
| Reverting a commit restores the service | The agent is switched off "for now" |

## What to add next

**Our reading:** a second environment with its own directory, then checks on pull requests that validate the declarations before merge. If the machines under the cluster are still built by hand, see the [infrastructure as code kit](infrastructure-as-code.md).

## Hand it to your agent

Save the three templates into `docs/gitops/`, then paste this to your coding agent. Installing the agent and protecting the branch are yours to do.

```text
Prepare this repository to hold the desired state of one service for GitOps. Work only on files; do not push, do not change repository settings and do not run commands against any cluster or server.

1. Read the README, the deployment scripts, the CI configuration and any manifests.
2. Create deploy/staging/ with the declarative files for one service, built only from what the repository shows (image, ports, settings). Where a value is unknown write TODO. Do not put secrets or secret values in any file.
3. Create deploy/README.md from docs/gitops/state-store-readme.md, or, if it is missing, with: what is in here, who may change it, how a change is made, what is not in here.
4. List in docs/gitops/adoption-gaps.md each step in the current deployment that pushes changes or runs commands by hand, with the file it comes from.
5. Do not ask me questions. End with what I must do myself: choose and install the reconciling agent, protect the branch and remove hand access.
```
