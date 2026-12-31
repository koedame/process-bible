# Start GitOps

One service in one environment, its desired state in a protected repository and an agent that keeps applying it.

This page as Markdown: https://process-bible.koeda.me/start/gitops.md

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

1. Create a repository, or a directory, for desired state. Copy [the store README](gitops.md#file-state-store-readmemd) into it.
2. Write the declaration of one service and commit it.
3. Require review for changes to it, and limit who can write. The glossary says the store should provide access control and auditing of changes.
4. Install the agent with read access to the store and point it at that directory.
5. Change one value by a pull request and watch it arrive.
6. Change the same value by hand in the running system and watch what the agent does. Record it.

## First two weeks

**Our reading:** do these in order.

1. Fill in [the agent decisions](gitops.md#file-agent-decisionsmd): what happens when the state cannot be reached.
2. Make sure a person is told when reconciliation fails.
3. Remove hand write access to the environment, or restrict it to the emergency case.
4. Rehearse [the emergency change](gitops.md#file-emergency-changemd) once.
5. Undo a release by reverting the commit, and time it.
6. Move a second service only when the first has run a week without hand edits.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Store README](gitops.md#file-state-store-readmemd): layout and rules of the desired state.
- [Agent decisions](gitops.md#file-agent-decisionsmd): failure, drift, pause and secrets.
- [Emergency change](gitops.md#file-emergency-changemd): the steps when waiting for review is not possible.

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

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: agent-decisions.md

```markdown
# What the agent does

| Question | Our decision |
|---|---|
| The declared state cannot be reached | keep trying / roll back / alert a person: TODO |
| Who is alerted, and how | TODO |
| Someone changed the live system by hand | the agent applies the declaration again, and tells: TODO |
| Who may pause the agent | TODO |
| How to pause it, and how to resume (exact commands for our agent) | TODO |
| Longest a pause may last before someone is reminded | TODO |
| Where secret values are kept | TODO |
```

### File: emergency-change.md

```markdown
# Emergency change

Use this when users are harmed and the normal review takes too long.

1. Prefer a commit: open the pull request and ask one person to approve it now.
2. If the store or the agent is the thing that is broken, pause the agent with the command in the agent decisions, and say in the team channel that it is paused.
3. Make the change in the live system and write down each command.
4. Put the same change into the declaration and merge it.
5. Resume the agent and check that it reports the system as matching.

| Date | Person | What changed by hand | Commit that records it | Agent resumed at |
|---|---|---|---|---|
```

### File: state-store-readme.md

```markdown
# Desired state

This directory is what the running system should look like. An agent pulls it and applies it.

## Layout

| Directory | Environment | Applied by |
|---|---|---|
| deploy/staging/ | staging | TODO: agent name |

## Who may change it

Write access: TODO
Every change arrives by pull request with one reviewer other than the author.

## How to make a change

1. Edit the declaration on a branch and open a pull request.
2. Merge. The agent applies it; check that it reports the new version as applied.
3. To undo, revert the commit.

## What is not in here

- Secret values. They come from: TODO
- Application data such as database contents. It is backed up by: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
