# Start rolling deployments

Make old and new versions safe side by side, add a readiness check, set the capacity limits and practice the way back.

This page as Markdown: https://process-bible.koeda.me/start/rolling-deployment.md

This kit sets up [rolling deployment](../processes/rolling-deployment.md) for one service, using a Kubernetes Deployment as the example. The process page cites the sources.

## Before you start

- More than one instance of the service. **Our reading:** with one, set the limits so that the new instance is ready before the old one stops.
- Old and new versions that can serve at the same time, including what each reads and writes. If they cannot, Kubernetes offers the Recreate strategy, which stops the old pods first.
- A way for each instance to report that it can serve.

## Smallest version

Instances replaced a few at a time, a readiness check that holds the rollout when a new instance cannot serve, and a tried way back to the previous revision.

## First day

**Our reading:** this order makes a bad version stall before it replaces everything.

1. Answer the questions in [the compatibility check](rolling-deployment.md#file-compatibility-checkmd) for the next change.
2. Write a readiness check that exercises what a request needs, not only that the process is up.
3. Add the fields of [the strategy patch](rolling-deployment/strategy.yaml) to your Deployment. Fill in the image path, port and numbers.
4. Decide the spare capacity. In Kubernetes the limits on unavailable and extra pods both default to 25%.
5. In a test environment, deploy an image that cannot become ready and watch the rollout stall.

## First two weeks

Steps 2 and 3 rest on how Kubernetes' documentation says rollouts behave. The actions in all four steps are our reading.

1. Release one small change and watch it to the end.
2. Practice `kubectl rollout undo` on the test environment. By default Kubernetes keeps ten old ReplicaSets to roll back to.
3. Decide who watches a rollout. Kubernetes only reports the status of a stalled one; it does not roll it back.
4. Fill in the compatibility check for every change that alters stored data or an interface.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Strategy patch](rolling-deployment/strategy.yaml): only the fields that control the rollout. It is not a complete manifest.
- [Compatibility check](rolling-deployment.md#file-compatibility-checkmd): what two versions must agree on.

## Signs it is working, signs it is not

**Our reading:** check after several releases.

| Working | Not working |
|---|---|
| Releases need no planned stop | The team still announces downtime |
| A broken build stalls and old instances keep serving | A broken build replaced every instance |
| Someone has rolled back and knows how long it takes | The way back is untried |
| Data written by either version is read by both | Errors appear only while versions are mixed |

## What to add next

- **Ready instances still return wrong results:** compare a part with the rest, as in a [canary release](../processes/canary-release.md).
- **Versions cannot mix at all:** consider [blue-green deployment](../processes/blue-green-deployment.md).

## Hand it to your agent

Save the two templates into `docs/rolling/`, then paste this to your coding agent. Applying anything to a cluster is yours.

```text
Prepare rolling updates for this repository. Templates may be in docs/rolling/:
strategy.yaml and compatibility-check.md. If one is missing, create it. The patch
sets only spec.strategy (type RollingUpdate with maxUnavailable and maxSurge),
spec.revisionHistoryLimit and a readinessProbe on the container. The check asks
whether old and new versions can share the database, interfaces, messages, sessions
and configuration.

1. Read the README, any Kubernetes manifests, the application code and migrations.
2. If there is a Deployment manifest, add the missing strategy fields and a
   readiness probe that uses an existing health endpoint. Do not invent an endpoint,
   port or image. If it has no health endpoint, add no probe and tell me.
3. If there is no Deployment manifest, do not create one and do not edit
   strategy.yaml if it exists: its TODO values are for a person to fill in.
4. Fill in docs/rolling/compatibility-check.md from the code, with the file behind
   each answer. Write "unknown" where you cannot tell.
5. Do not run kubectl against any cluster.
6. Do not ask me questions. End with a list of what a person has to decide or try,
   including a rollback rehearsal.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: compatibility-check.md

```markdown
# Can the old and new versions serve together?

Change:

| Question | Yes, no or unknown | Evidence |
|---|---|---|
| Does the old version still work with the new database schema? | | |
| Can the old version read data the new version writes? | | |
| Can the new version read data the old version wrote? | | |
| Do both accept each other's API calls and messages? | | |
| Can a user's next request go to the other version without losing the session? | | |
| Does each work with the configuration in place during the rollout? | | |

If any answer is no or unknown: split the change into steps, or choose another way to deploy it.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
