# Start InnerSource

Open one shared component to another team, with a contributing guide, a named trusted committer and one change agreed in advance.

This page as Markdown: https://process-bible.koeda.me/start/innersource.md

This kit starts [InnerSource](../processes/innersource.md) between two teams, on one component. It draws on the InnerSource Commons introduction and patterns, cited on that page. The team that sends a change is the guest team, and the team that owns the code is the host team.

## Before you start

**Our reading:** use it when these hold.

- Another team has asked for a change in this component, and the owners cannot do it in time.
- The guest team can read the code, and can spend time outside its own backlog.
- The host team's product owner will say what the team is willing to accept.
- Someone on the host team has time to help an outsider.

## Smallest version

**Our reading:** one component, one guest team, a contributing guide, a named trusted committer, a change agreed before it is written and a review by the host team. A portal, a program with rewards and many repositories can wait.

## First day

**Our reading:** this order ends the day with a change both teams have agreed on.

1. Pick the component and one requested change that is small enough to finish within two weeks.
2. Agree on it with the host team's product owner, and record it in the [contribution agreement](innersource.md#file-contribution-agreementmd). The InnerSource Commons introduction puts this decision before the work.
3. Name a trusted committer and write down the role, starting from [the role page](innersource.md#file-trusted-committermd).
4. Add `CONTRIBUTING.md` at the root of the repository, starting from [the template](innersource.md#file-contributingmd). Check that `README.md` there says what the component is and how to build it. The introduction suggests both files.
5. Give the guest team read access, and a branch or fork to work in.

## First two weeks

1. The guest contributor follows the guide from a clean checkout. Fix each step that fails.
2. The trusted committer answers questions and looks at a draft early.
3. The change arrives as a pull request. The host team reviews it and decides.
4. Before merging, agree the warranty: for how long the guest team fixes bugs in what it sent. The warranty pattern uses periods such as 30 days.
5. **Our reading:** ask both teams what slowed them down, change the guide and then agree the next change.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [CONTRIBUTING.md](innersource.md#file-contributingmd)
- [Trusted committer](innersource.md#file-trusted-committermd)
- [Contribution agreement](innersource.md#file-contribution-agreementmd): the change, who does what and the warranty.

## Signs it is working, signs it is not

**Our reading:** look after the third contribution.

| Working | Not working |
|---|---|
| A guest builds and tests the component from the guide alone | Every guest needs a meeting to start |
| Outside pull requests get a first answer within the time you set | They sit unanswered |
| Guests answer questions about the component | All questions still go to the host team |
| A refused change was refused before it was written | Finished work is rejected at review |

## What to add next

- **Our reading:** a second component, once the first has taken a few changes.
- Formal time for contributors if managers discourage the work. The Contracted Contributor pattern is one, and [the InnerSource page](../processes/innersource.md) says what it is for.
- An [RFC process](../processes/rfc-process.md) for decisions that cross teams.

## Hand it to your agent

Copy the three templates into the root of the shared component's repository, then paste this to your coding agent.

```text
Prepare this repository for InnerSource contributions from other teams in the same company.
CONTRIBUTING.md, trusted-committer.md and contribution-agreement.md should be in the root. If
one is missing, create it: how to set up, test and send a change; the duties of the trusted
committer; the change agreed, who does what and a warranty period.

1. Read the README, the build and CI files, the test setup and CODEOWNERS.
2. In CONTRIBUTING.md, write the real setup and test commands. Run them if you can, and say
   which you did not run. Write "TODO" for anything you cannot find.
3. If the README does not say what the component is and how to build it, add that.
4. Move trusted-committer.md and contribution-agreement.md to docs/innersource/ and link them
   from CONTRIBUTING.md. If you cannot move a file, write the copy and list the original for
   me to delete.
5. Do not invent names, response times or warranty periods: leave TODO. Do not change the
   license or who may access the repository.
6. Do not ask me questions. End with what people have to decide or set up, such as naming the
   trusted committer and giving guest teams access.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: CONTRIBUTING.md

````markdown
# Contributing from another team

You are welcome to change this component. We own it: we review what you send and decide
whether it goes in.

## Before you write code

1. Open an issue that says what you need and why, or find the existing one.
2. Agree the change with our product owner. We record it in a contribution agreement.
3. Ask the trusted committer anything you like: TODO name and channel.

## Set up and test

```sh
TODO setup command
TODO test command
```

## Send the change

1. Work on a branch or a fork.
2. Keep the pull request to the change we agreed. Include tests and documentation.
3. Open a draft early if you want a first look.
4. We answer a new pull request within TODO working days.

## After it merges

You fix bugs in what you sent for TODO days. After that we maintain it.

## If we say no

We say why, and what would change the answer.
````

### File: contribution-agreement.md

```markdown
# <change>

Date:
Component:
Guest team and contributor:
Host team, product owner and trusted committer:

## The change

What it does, and what is left out.

## Accepted when

- [ ]
- [ ] Tests and documentation included

## Time

Expected pull request by:
First answer from the host team within: working days

## Warranty

The guest team fixes bugs in this change until: (for example, 30 days after release)
After that the host team maintains it.
```

### File: trusted-committer.md

```markdown
# Trusted committer for <component>

Who: TODO
Backup: TODO
Time set aside: TODO hours a week
Term: TODO, then reviewed

## Does

- Answers contributors' questions, or finds who can
- Looks at a proposed design before the code is written
- Reviews pull requests from other teams and gets a first answer out within the agreed time
- Explains what the host team will and will not accept, and why
- Keeps CONTRIBUTING.md true

## Does not

- Write the contribution for the guest
- Set the host team's priorities: the product owner does
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
