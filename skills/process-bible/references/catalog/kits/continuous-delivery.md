# Start Continuous Delivery

Keep every passing build releasable, release a chosen one with a button, and test that claim.

This page as Markdown: https://process-bible.koeda.me/start/continuous-delivery.md

This kit gives you a releasability checklist, a workflow that releases a build which already passed and a release log. The [Continuous Delivery page](../processes/continuous-delivery.md) has the reasons and the sources. The templates use GitHub Actions.

## Before you start

- The team integrates into one main branch daily. Jez Humble calls [Continuous Integration](../processes/continuous-integration.md) the first priority.
- A pipeline that builds a package once and deploys it to a production-like environment. If you have none, start with the [deployment pipeline kit](deployment-pipeline.md).
- Someone on the business side who decides when to release.

## Smallest version

Every change is built, tested and deployed to a production-like environment, and any version that passed can be released to production by an automated step when the business chooses.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Go through [the releasability checklist](continuous-delivery.md#file-releasabilitymd) and note each "no".
2. Make production deployment use the same script as staging.
3. Add [the release workflow](continuous-delivery/release.yml) as `.github/workflows/release.yml`. It takes the run number of a pipeline run and deploys that run's package. It expects the artifact name `package`, as in the pipeline kit.
4. Give the `production` environment its secrets in the repository settings. Under the deployment branches of that environment, allow `main` only, or a changed copy of the workflow on another branch could read them. Limit who can start the workflow.
5. Release one version that passed, with the person who decides watching, and record it in [the release log](continuous-delivery.md#file-release-logmd).

## First two weeks

Step 3 is Martin Fowler's test. The other steps are our reading.

1. When the main branch or a deployment breaks, fix it before new features.
2. Release small changes. Note each manual step you still needed and automate the most frequent.
3. Run Fowler's test: ask a sponsor to request the current version in production at a moment's notice. See who is alarmed and why.
4. Keep unfinished features out of users' sight with flags.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Releasability checklist](continuous-delivery.md#file-releasabilitymd)
- [Release workflow](continuous-delivery/release.yml): a person picks a passed build.
- [Release log](continuous-delivery.md#file-release-logmd)

## Signs it is working, signs it is not

**Our reading:** look at the last month of releases.

| Working | Not working |
|---|---|
| Releasing is a business decision, taken on any day | A release needs a stabilization week |
| Each release holds few changes | Releases are saved up |
| The package released is one that passed earlier | Someone rebuilds or patches it for production |
| A failed deployment is fixed before new work | Features win over a broken pipeline |

## What to add next

Releasing to a subset of users first, so that feedback arrives sooner. If nobody needs to choose releases any more, look at [continuous deployment](../processes/continuous-deployment.md).

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Prepare this repository for Continuous Delivery. Work only on files; do not push, deploy or change repository settings.

1. Read the README, the workflows under .github/workflows/ and the deploy scripts.
2. Create docs/releasability.md: a checklist answering yes, no or unknown, with the file that proves each answer, for these: a change is built once; the same script deploys every environment; a production-like environment exists; any passing version can be deployed by one action; a broken pipeline is visible to the team.
3. If a workflow already uploads a build as an artifact, create .github/workflows/release.yml with workflow_dispatch and an input "run_id". It must check that the run is a successful run of that workflow for a push to main, and that its commit is in the history of the main branch, because a tag named main also shows as "main" in the run. Then it must download that run's artifact, and run the existing deploy and smoke test commands for production. Give it only the permissions contents: read and actions: read. It must not build. If there is no such artifact or deploy command, do not create the workflow; say what is missing.
4. Create docs/release-log.md with the columns date, version or commit, who decided, result and notes.
5. Do not ask me questions. End with the "no" and "unknown" answers, most urgent first, and the settings I must change myself, including letting only main deploy to the production environment.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: releasability.md

```markdown
# Can we release today?

Answer yes or no. A "no" is work to plan.

- [ ] The software stays deployable through its life, and the team puts that ahead of new features.
- [ ] Anyone can see quickly whether the latest change is fit for production.
- [ ] Any version can be deployed to any environment by pushing a button.
- [ ] Every environment is deployed to by the same script.
- [ ] One environment is close enough to production to trust its result.
- [ ] The person who decides about releases knows how to ask for one.
- [ ] We know how to go back to the previous version, and have tried it.
```

### File: release-log.md

```markdown
# Release log

| Date | Run or version | Who decided | Changes since the last release | Result | Notes |
|---|---|---|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
