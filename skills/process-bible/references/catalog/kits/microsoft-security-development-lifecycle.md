# Start the Security Development Lifecycle

A written release bar, one threat model, three checks in the build and a release review by someone other than the author.

This page as Markdown: https://process-bible.koeda.me/start/microsoft-security-development-lifecycle.md

This kit puts a small part of the [Microsoft Security Development Lifecycle](../processes/microsoft-security-development-lifecycle.md) (SDL) on one product. The process page has the sources. **Our reading:** the smaller version here is a starting point for a team, not Microsoft's full set of practices.

## Before you start

**Our reading:** check these first.

- One product with a release you can name, and a person who can hold a release back.
- A second person who can review work they did not write.
- A build that runs on every change, so that a check has somewhere to go.
- Time for fixes. A check that reports findings nobody may work on changes nothing.

## Smallest version

**Our reading:** drop any of these and security is back to a test at the end.

- Written security standards for a release, with a named decider.
- A threat model made while the design can still change.
- Automated checks in the build.
- A review before release by someone other than the author.
- A way to hear about and respond to security incidents after release.

## First day

**Our reading:** this order fits one day.

1. Fill in [the security standards](microsoft-security-development-lifecycle.md#file-security-standardsmd) and name who decides on exceptions.
2. Pick the next feature being designed and hold a first threat modeling session. The [threat modeling kit](threat-modeling.md) has the agenda and the sheet.
3. Turn on the secret scanning and static analysis that your code host offers, or add a tool to the build. Run it and count the findings.
4. Choose who reviews the next release. Put the date of the review in the calendar.

## First two weeks

**Our reading:** do these in order.

1. Give the people who design and write the code a session on the flaws your product is exposed to. Use the threat model as the material. Microsoft's 2005 account required security education every year.
2. Sort the first findings into fix now, fix later with a date, and accept with a reason.
3. Make the build fail on a new finding of the kind your standards block.
4. Add security tests for the mitigations the threat model chose.
5. Write down who is paged for a security incident and where reports arrive. The [disclosure kit](coordinated-vulnerability-disclosure.md) covers outside reports.
6. Run the first [release review](microsoft-security-development-lifecycle.md#file-release-reviewmd) before the next release.

The 2005 paper says the Final Security Review is not simply pass or fail. **Our reading:** end yours with a list of open risks and a name against each one.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Security standards for a release](microsoft-security-development-lifecycle.md#file-security-standardsmd): what blocks a release and who decides.
- [Release review](microsoft-security-development-lifecycle.md#file-release-reviewmd): the sheet the reviewer fills in.
- [Threat model sheet](threat-modeling.md#file-threat-modelmd): shared with the threat modeling kit.

## Signs it is working, signs it is not

**Our reading:** look at these after the second release.

| Working | Not working |
|---|---|
| A design changed because of a threat model | The model is written after the code |
| The review finds little that the build had not found | A long list of findings arrives just before release |
| Exceptions have a name and a date | Findings are muted without a reason |
| The same kind of flaw stops coming back | Each review reports the flaw the last one did |

## What to add next

Microsoft's practices page lists ten practices, from security standards and governance to training. **Our reading:** when the loop above runs, compare your list with it and take one practice at a time. If you build with AI models, read what Microsoft announced in 2026 about SDL for AI, described on the [process page](../processes/microsoft-security-development-lifecycle.md), and check its detailed guidance.

## Hand it to your agent

Save the two templates into `docs/security/`, then paste this to your coding agent. If other people can read the repository, keep the filled release review in a private place, because it lists flaws that are still open.

```text
Set up security release files for this repository. Work only on files; do not push and do not change repository settings.

1. Read the README, the build and CI configuration and the dependency files.
2. In docs/security/security-standards.md, keep the headings. Fill in the product name and list the checks that already run, with their real commands. Under "Not yet", list secret scanning, static analysis and security tests that are missing. If the file is missing, create it with: release bar, checks in the build, exceptions, who decides, incidents.
3. In docs/security/release-review.md, keep the checklist. If the file is missing, create it with: reviewer, version, threat model checked, findings, open risks with owners.
4. Create docs/security/threat-model-notes.md listing the parts of the system that take input from outside, each with the file it came from. Do not rate risks.
5. Do not invent people, dates or findings; write TODO. Do not ask me questions. End with a list of what I must do outside the repository.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: release-review.md

```markdown
# Release security review

Version:
Date:
Reviewer (did not write the changes):

## Check

- [ ] The threat model matches what is being released.
- [ ] Each chosen mitigation is in the code and has a test, or has an owner and a date.
- [ ] The checks in the build passed on the commit being released.
- [ ] Every muted or accepted finding has a reason and an owner.
- [ ] We know who responds if a flaw is reported tomorrow.

## Open risks

| Risk | Owner | Fix by | Accepted by |
|---|---|---|---|

## Decision

Release / hold, and why:

## For the phase that let it through

Patterns seen in the findings, and the training or tool that would prevent them:
```

### File: security-standards.md

```markdown
# Security standards for a release

Product: TODO
Who decides on exceptions: TODO

## A release does not ship with

- A secret (key, token, password) in the code or in its history since the last release.
- A known critical or high severity vulnerability that can be reached in our use.
- A new way for outside input to reach the system that no threat model covers.
- A change that nobody other than its author reviewed.

## Checks in the build

| Check | Command or tool | Blocks a merge |
|---|---|---|
| Secret scanning | TODO | yes |
| Static analysis | TODO | yes, for new findings |
| Dependency audit | TODO | yes, for critical and high |
| Security tests | TODO | yes |

## Not yet

- TODO

## Exceptions

| Date | What is excepted | Why | Owner | Fix by |
|---|---|---|---|---|

## Security incidents after release

- Reports arrive at: TODO
- First person to call: TODO
- How we watch the running system: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
