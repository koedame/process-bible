# Start the Collective Code Construction Contract

Adopt C4 for one open source repository with a contributing guide, a maintainer checklist and a second maintainer.

This page as Markdown: https://process-bible.koeda.me/start/collective-code-construction-contract.md

This kit adopts the [Collective Code Construction Contract](../processes/collective-code-construction-contract.md) (C4) for one repository. Read revision 2 of the specification first; the page lists it with the other sources. The two templates restate its main rules in short form and do not replace it.

## Before you start

- A share-alike license, which the specification requires. **Our reading:** changing the license of an existing project can need the agreement of earlier contributors, so check that first.
- A second person. The author's guide says a project needs one to be C4-certified, and a maintainer is normally not to merge their own patch.
- A build and self-tests that run on the main target platform.
- **Our reading:** maintainers who accept that they may not turn down a correct patch because they dislike its approach.

## Smallest version

The author warns that the roles work only together with the rest of the process. **Our reading:** so adopt the specification whole: forks, one branch, the patch requirements, two roles and tags for releases.

## First day

**Our reading:** this order makes the rules visible before the first patch arrives.

1. Add the license file, then the [contributing guide](collective-code-construction-contract.md#file-contributingmd). Fill in the build command, the test command, the style guide and the public contracts.
2. Link C4 and the guide from the README.
3. Name the maintainers. Give commit access to them only, and have everyone else work from a fork.
4. In your host's settings, require a pull request and a passing test run for the main branch, and remove other long-lived branches once their work is dealt with.
5. Give the maintainers the [merge checklist](collective-code-construction-contract.md#file-maintainer-checklistmd).

## First two weeks

The practices in these five steps come from revision 2 of the specification, RFC 42. Fitting them into two weeks, with the checklist as a tool, is our reading.

1. Log problems in the tracker before patching them.
2. For each pull request, a maintainer goes through the checklist and merges a correct patch quickly.
3. When someone thinks a merged patch was wrong, ask for another patch.
4. Invite a contributor who sends correct patches and understands the goals and the process to become a maintainer.
5. When a state is worth releasing, tag it on the main branch.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [CONTRIBUTING.md](collective-code-construction-contract.md#file-contributingmd)
- [Maintainer checklist](collective-code-construction-contract.md#file-maintainer-checklistmd)

## Signs it is working, signs it is not

**Our reading:** check after the first ten merged patches.

| Working | Not working |
|---|---|
| A patch from a stranger is merged within days | Correct patches wait while maintainers debate them |
| Disagreement arrives as another patch | Long threads with no patch |
| Someone else merges a maintainer's patch | One person writes and merges |
| The main branch builds and passes | Broken builds stay until someone complains |

## What to add next

**Our reading:** two things to add.

- A test run on the merged result, since the specification does not say how combined patches are tested. A [merge queue](../processes/merge-queue.md) is one way.
- A written rule on contributions produced with AI tools, so that contributors can say where their code came from.

## Hand it to your agent

Copy the two templates into the root of your repository, then paste this to your coding agent.

```text
Adopt the Collective Code Construction Contract (C4, https://rfc.zeromq.org/spec/42/) in this
repository. CONTRIBUTING.md and maintainer-checklist.md should be in the root. If one is
missing, create it from these rules: contributors work from forks and send pull requests; the
project repository has one branch; a patch answers one logged problem, builds, passes the
tests, follows the style guide and says "Problem:" then "Solution:" in its commit message;
maintainers merge correct patches without judging their merit and do not merge their own.

1. Read the README, the license, the build and CI files and the test setup.
2. In CONTRIBUTING.md, write the real build and test commands, the style guide in use and the
   public contracts (APIs, file formats, protocols). Where you cannot find one, write "TODO".
3. Move maintainer-checklist.md to docs/. Link CONTRIBUTING.md from the README, creating a
   README if needed. If you cannot move a file, write the copy, leave the original and tell
   me.
4. Do not add or change the license. Say whether there is one and whether it is share-alike.
5. Do not ask me questions. End with the settings a person has to make on the host (who has
   commit access, branch rules) and anything that does not yet meet C4.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: CONTRIBUTING.md

```markdown
# Contributing

This project follows C4, the Collective Code Construction Contract:
https://rfc.zeromq.org/spec/42/
Where this file and the specification differ, the specification applies.

## Send a change

1. Log the problem in the issue tracker. Describe what happens, and how to reproduce it.
2. Fork the repository and work in your fork. The project repository has one branch.
3. Make the smallest change that solves that one problem.
4. Build and test: `TODO build command` and `TODO test command`.
5. Write the commit message as:

       Problem: what is wrong, in one line

       Solution: what this patch does about it

6. Open a pull request against the main branch.

## A patch is correct when

- it answers exactly one logged problem
- it follows the style guide: TODO
- it does not break a public contract: TODO list the APIs, formats and protocols
- it holds no non-trivial code from another project that you did not write yourself
- it builds cleanly and passes the self-tests
- its commit message has the form above

## If you disagree with a merged patch

Send a patch that changes it.

## Roles

Anyone may contribute. Maintainers merge correct patches and keep the rules.
Maintainers: TODO (at least two)
```

### File: maintainer-checklist.md

```markdown
# Before merging

- [ ] The pull request names one logged problem, and solves only that
- [ ] Style guide followed
- [ ] No public contract broken
- [ ] No non-trivial code from elsewhere that the contributor did not write
- [ ] Builds cleanly and the self-tests pass
- [ ] Commit message has "Problem:" and "Solution:"
- [ ] I did not write this patch

All ticked: merge, without weighing whether you would have solved it this way.
Any unticked: say which one, and what would tick it.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
