# Start a deployment pipeline

Build once, test in a fast stage and a slower one, and deploy the same package to a staging environment.

This page as Markdown: https://process-bible.koeda.me/start/deployment-pipeline.md

This kit takes one repository to a two-stage pipeline that builds a package once and deploys it to staging. The workflow uses GitHub Actions. The [deployment pipeline page](../processes/deployment-pipeline.md) has the reasons and the sources.

## Before you start

- A repository that builds with one command and has some fast tests.
- A way to deploy by script, or the will to write one.
- One environment besides production that you may overwrite.

## Smallest version

Two stages. The first compiles and runs fast tests, with slow services replaced by test doubles. The second tests against a real database. Both use one package, built once.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Fill in [the stage map](deployment-pipeline.md#file-stage-mapmd) with what happens to a change today, including manual steps.
2. Add five scripts under `scripts/`: `commit-stage.sh` (compile and fast tests), `package.sh` (writes `dist/`), `acceptance-stage.sh` (slow tests against `dist/`), `deploy.sh <environment>` and `smoke.sh <environment>`. Make them executable.
3. Add [the workflow](deployment-pipeline/pipeline.yml) as `.github/workflows/pipeline.yml`, with the setup steps your language needs.
4. Give the `staging` environment in your repository settings the secrets `deploy.sh` reads, and pass them to the step with `env`. Under the deployment branches of that environment, allow `main` only, or a changed copy of the workflow on another branch could read them.
5. Push and follow one change to staging.

## First two weeks

Steps 1 and 3 follow Martin Fowler. Step 2, and the matching versions in step 4, follow Jez Humble. Configuring the environments from version control is our reading.

1. Keep the first stage short. Fowler says the commit build has to be done quickly and be stable enough for others to work on.
2. Fix a broken first stage before anything else.
3. When a later stage finds a bug, add a test for it to the first stage where possible.
4. Make environments alike, with the same operating system and middleware versions, and configure them from files in version control.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Pipeline workflow](deployment-pipeline/pipeline.yml): commit stage, acceptance stage, staging.
- [Stage map](deployment-pipeline.md#file-stage-mapmd)

## Signs it is working, signs it is not

**Our reading:** check these against the last ten changes that went through.

| Working | Not working |
|---|---|
| Anyone can see which stage a change is in | People deploy from their own machine |
| What runs in staging is the package from the first stage | Each environment builds its own |
| The first answer comes in minutes | People stop waiting for the first stage |
| A failed stage stops the change | Failed stages are rerun until green |

## What to add next

A way to release the same package to production when a person decides: the [continuous delivery](../processes/continuous-delivery.md) kit. Manual checks can be a stage that waits for approval.

## Hand it to your agent

Paste this into a coding agent in your repository.

```text
Set up a deployment pipeline for this repository with GitHub Actions. Work only on files; do not push, deploy or change repository settings.

1. Read the README, build files and tests.
2. Create executable scripts with "set -eu": scripts/commit-stage.sh (compile and fast tests), scripts/package.sh (put the deployable files in dist/), scripts/acceptance-stage.sh (slower tests run against dist/), scripts/deploy.sh <environment> and scripts/smoke.sh <environment>. Use real commands where the repository has them. Where it has none, the script must print what is missing and exit 1. Never write a script that succeeds without doing its job. If you cannot make a file executable, leave it as it is and tell me the command to run.
3. Create .github/workflows/pipeline.yml: on push to main, job "commit" runs commit-stage.sh and package.sh and uploads dist/ as an artifact; job "acceptance" needs commit and downloads that artifact; job "staging" needs acceptance, uses the environment "staging", downloads the same artifact, runs deploy.sh staging and smoke.sh staging. No later job builds again. Give the workflow only the permission contents: read. An artifact drops file permissions, so restore them if dist/ holds executables.
4. Create docs/pipeline.md with a table of stage, what it checks, how long it may take and who fixes it.
5. Do not ask me questions. End by listing the scripts that still fail on purpose and the secrets and settings I must add, including letting only main deploy to the staging environment.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: stage-map.md

```markdown
# Stage map

One row for each step a change goes through today, in order.

| Step | Automatic or by hand | Time | What it can catch | What stops the change | Owner |
|---|---|---|---|---|---|
| Compile and fast tests | automatic | | | | |
| Slow tests with a real database | | | | | |
| Deploy to staging and smoke test | | | | | |
| Manual check | by hand | | | | |
| Release to production | | | | | |

Mark the slowest step and the step done by hand most often. Work on one of them first.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
