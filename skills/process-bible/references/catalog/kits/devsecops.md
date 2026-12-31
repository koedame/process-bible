# Start DevSecOps

One service, one mixed team, security checks in the pipeline and in production, and a written rule for findings.

This page as Markdown: https://process-bible.koeda.me/start/devsecops.md

This kit starts [DevSecOps](../processes/devsecops.md) on one service. The process page cites NIST SP 800-204C and a review of studies.

## Before you start

- A service that is already delivered through a pipeline.
- People with development, security and operations skills who can work on it. NIST calls that mix a critical success factor.
- **Our reading:** agreement from whoever plans the work that fixing findings takes time from features.

## Smallest version

Automated security checks in the pipeline, monitoring of the running service and a shared rule for who handles a finding. A scanner that only the security team reads is not this.

## First day

**Our reading:** this order shows the gaps before any tool can block a build.

1. Form the small team around the service.
2. Fill in the [pipeline check map](devsecops.md#file-check-mapmd): what runs today at each stage and in production.
3. Turn on one check that is missing, such as composition analysis of dependencies. Let it report without blocking.
4. Agree the [finding rules](devsecops.md#file-finding-rulesmd): who triages, how fast, and how an exception expires.
5. List who and what can change the pipeline itself.

## First two weeks

The three kinds of analysis in step 3 are NIST's. Steps 4 and 5 draw on a 2021 research review by Rajapakse and others. The order of work and everything else here are our reading.

1. Triage the first results and remove false positives in the tool's configuration, with a reason.
2. Make the build fail for one narrow class of finding that the team agrees is worth stopping for.
3. Add static analysis next, then dynamic analysis of a running test copy. NIST names static, dynamic and composition analysis.
4. Move long scans off the path of each small change. The review reports that long static scans might make scanning every change impractical.
5. Cut the access to the pipeline to what each person needs.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Pipeline check map](devsecops.md#file-check-mapmd): each stage, its check and who reads it.
- [Finding rules](devsecops.md#file-finding-rulesmd): severity, deadlines and exceptions.

## Signs it is working, signs it is not

**Our reading:** review these after a month.

| Working | Not working |
|---|---|
| Developers fix findings from their own change | A list arrives from security before release |
| Exceptions expire | The ignore list only grows |
| A failed check is rare enough to be read | Every build fails and the check gets turned off |
| Production alerts reach someone who acts | Monitoring exists and nobody owns it |

The review also reports developers who felt judged by security staff. Ask about that in your retrospective.

## What to add next

- **Design flaws pass every scan:** [threat modeling](../processes/threat-modeling.md).
- **Reports from outside have no owner:** [coordinated vulnerability disclosure](../processes/coordinated-vulnerability-disclosure.md).
- **A wider list of practices:** the [Secure Software Development Framework](../processes/secure-software-development-framework.md).

## Hand it to your agent

Save the two templates into `docs/devsecops/`, then paste this to your coding agent. Blocking rules and access rights stay with people. If other people can read the repository, keep the filled exceptions table and check map in a private place, because they show which weaknesses are still open and who can change the pipeline.

```text
Prepare DevSecOps working files for this repository. Templates may be in
docs/devsecops/: check-map.md and finding-rules.md. If one is missing, create it.
The map has a row for each stage (editor, pull request, build, test environment,
release, production) with check, tool, blocks or reports, and who reads it. The
rules give, by severity, who triages, a fix deadline, and how exceptions expire.

1. Read the README, CI configuration, dependency manifests, infrastructure files
   and any security or monitoring configuration.
2. Fill the map with what really runs today, naming the file. Write "none" where
   nothing runs. Do not list a tool as present unless the repository configures it.
3. Under "Next", name one missing check to add first, report-only, and why.
4. Do not add or change CI workflows, install tools or change settings. Leave
   deadlines and names as TODO.
5. Do not ask me questions. End with a list of what a person has to decide or set
   up, including who can change the pipeline.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: check-map.md

```markdown
# Pipeline check map

Service:

| Stage | Check | Tool and configuration file | Blocks or reports | Who reads the result |
|---|---|---|---|---|
| Editor | static analysis while writing | | | |
| Pull request | composition analysis of dependencies | | | |
| Build | static analysis | | | |
| Test environment | dynamic analysis | | | |
| Release | who may release, and what is recorded | | | |
| Production | monitoring and alerts | | | |

Who can change the pipeline definition and its secrets:

## Next

One check to add, report-only first:
```

### File: finding-rules.md

```markdown
# Rules for security findings

| Severity | Who triages | Fix or decide within | Blocks release? |
|---|---|---|---|
| Critical | | | |
| High | | | |
| Lower | | | |

## Exceptions

| Finding | Why we accept it | Approved by | Expires |
|---|---|---|---|
| | | | |

- An exception without an expiry date is not accepted.
- A false positive is recorded with its reason in the tool's configuration.
- A new blocking rule starts as report-only until the team has read its results.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
