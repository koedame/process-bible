# Start infrastructure as code

One service's configuration in version control, checked on each pull request and applied from a pipeline.

This page as Markdown: https://process-bible.koeda.me/start/infrastructure-as-code.md

This kit puts the configuration of one service under [infrastructure as code](../processes/infrastructure-as-code.md). It names no tool. **Our reading:** use the one your platform or your team already knows.

## Before you start

**Our reading:** check these first.

- One service whose servers, network or settings you are allowed to change.
- A tool that can show what it would change before it changes it.
- A test environment, or a part of the system that can be rebuilt without harm.
- A place for secrets that is not the repository.

## Smallest version

Definition files for one service in source control, tested and applied from there. Fowler warns that changes made by hand on a server risk creating snowflake servers.

## First day

**Our reading:** describe what exists before you change anything.

1. Make an `infra/` directory and copy in [the check script](infrastructure-as-code/check.sh).
2. Write down one resource as a definition, or import it with your tool.
3. Run the preview against the real environment and edit the definition until it reports no change.
4. Put your tool's format, validate and test commands into `infra/check.sh`.
5. Add [the workflow](infrastructure-as-code/check.yml) as `.github/workflows/infra-check.yml`, and install your tool in it before the check step.

## First two weeks

**Our reading:** do these in order.

1. Cover the rest of the service, a small change at a time.
2. Apply only from the pipeline, with credentials that people do not hold.
3. Require review, with [the pull request template](infrastructure-as-code.md#file-pull_request_templatemd).
4. Scan the definitions for secrets and insecure settings in the check.
5. Rebuild the service in a test environment from the files alone, and write down what was missing.
6. Compare the preview with the live system on a schedule, so that hand changes show.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Check script](infrastructure-as-code/check.sh): fails until you put your commands in it.
- [GitHub Actions workflow](infrastructure-as-code/check.yml): runs the script on each pull request.
- [Pull request template](infrastructure-as-code.md#file-pull_request_templatemd)

## Signs it is working, signs it is not

**Our reading:** look after two weeks.

| Working | Not working |
|---|---|
| The preview of an unchanged system is empty | Each preview lists surprises |
| Changes are small and applied often | The pipeline runs rarely and people fear it |
| A second environment can be built from the files | Building one needs a person who remembers |
| Hand changes are rare and recorded | "Just this once" fixes are normal |

## What to add next

**Our reading:** shared modules once two services repeat themselves, then replacing servers instead of editing them with the [immutable infrastructure kit](immutable-infrastructure.md). For a Kubernetes service, the [GitOps kit](gitops.md) adds an agent that keeps applying the definition.

## Hand it to your agent

Copy the three templates into your repository as `infra/check.sh`, `.github/workflows/infra-check.yml` and `.github/pull_request_template.md`, then paste this to your coding agent.

```text
Put this repository's infrastructure under infrastructure as code. Work only on files; do not push, do not apply anything and do not call any cloud or server.

1. Read the README, the deployment and setup scripts, the CI configuration and any existing definition files. Name the tool already in use. If there is none, choose the one the scripts fit best, say why in infra/README.md and mark it as a proposal.
2. Write definitions under infra/ only for what the repository shows. Write TODO for unknown values. No secrets in any file.
3. In infra/check.sh, put the tool's format check and validate commands, and a secret scan if one is available. The script must fail when a command is missing, not skip it.
4. Make sure .github/workflows/infra-check.yml runs infra/check.sh on pull requests, installing the tool first. Create it if it is missing, with only the permission contents: read.
5. Make sure .github/pull_request_template.md asks for the preview output and how to undo. Create it if it is missing.
6. Do not ask me questions. End with what exists in the live system that the files do not yet describe, as far as the scripts show, and what I must do myself.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: pull_request_template.md

````markdown
## What changes and why

## Preview

Output of the tool's preview against the target environment:

```text

```

## Check

- [ ] The preview shows only what I meant to change.
- [ ] Nothing that holds data is replaced or deleted, or the backup is named here:
- [ ] No secret is written in these files.
- [ ] How to undo this:
````

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
