# Start with feature toggles

One release toggle with a safe off state, a register that names its owner and removal date, and tests for both paths.

This page as Markdown: https://process-bible.koeda.me/start/feature-toggles.md

This kit starts [feature toggles](../processes/feature-toggles.md) with one release toggle for one unfinished feature. The process page cites the sources and describes the other kinds of toggle.

## Before you start

A line below that cites nobody is **Our reading**.

- A feature that will not be finished before the next release, and that cannot be cut into parts that are safe to release. Martin Fowler puts splitting the feature first and release flags last.
- A team that can deploy the shared branch and can change the flag's value where the code runs.
- Tests that can run with the flag set to each value.

If you can build the whole feature and add its entry point last, do that. Fowler prefers it to a flag.

## Smallest version

One flag, checked only at the entry points that lead users to the feature, with "off" meaning the old behavior. A task to delete the flag exists from the day the flag does.

## First day

**Our reading:** this order puts a dormant path on the main line without changing what users see.

1. Pick the feature and write its row in the [toggle register](feature-toggles.md#file-toggle-registermd): name, owner, default and removal date.
2. Open the removal task from [the template](feature-toggles.md#file-remove-togglemd). Pete Hodgson advises creating it, or setting a date, when the flag is created.
3. Keep the value in a file in the repository if it need not change while the system runs. Hodgson says static flags in version control pass through the same pipeline as code.
4. Add the check at each entry point, including every place in the user interface. Fowler warns that a forgotten one exposes the feature.
5. Test the old path with the flag off and the new path with it on.
6. Deploy with the flag off.

## First two weeks

1. Merge the feature into the shared branch in small pieces behind the flag.
2. Make the running system show the current value of each flag, as Hodgson advises.
3. Test the configuration you expect to release, and the fallback with the new flags off.
4. **Our reading:** turn it on for the team first, then for users, and practice turning it off once.
5. When the feature has bedded down, delete the check, the old path and the register row, and close the removal task.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Toggle register](feature-toggles.md#file-toggle-registermd): every live flag, its kind, owner, default and removal date.
- [Removal task](feature-toggles.md#file-remove-togglemd): the steps that take a flag out of the code.

## Signs it is working, signs it is not

**Our reading:** check the register once a week.

| Working | Not working |
|---|---|
| Unfinished code is deployed and users see no change | The team holds back a release until the flagged feature is done |
| Every flag has a named owner and a date | Nobody can say who may delete a flag |
| Both paths run in the pipeline | Only the new path is tested |
| Flags leave the register | The list only grows |

## What to add next

- **A risky path in production:** an ops toggle that turns it off. Hodgson sorts toggles into release, experiment, ops and permissioning kinds, with different life spans.
- **Too many live flags:** a limit on their number, which Hodgson mentions as one option.
- **Exposure by share of users:** see [canary release](../processes/canary-release.md).

## Hand it to your agent

Save the two templates into `docs/toggles/`, then paste this to your coding agent. Choosing the feature and the removal date stays with you.

```text
Set up release toggles for this repository. Templates may be in docs/toggles/:
toggle-register.md and remove-toggle.md. If one is missing, create it. The register
is a table with the columns Name, Kind, What it hides, Owner, Default, Created,
Remove by, Removal task. The removal task is a checklist: set the final value,
delete the checks, delete the old path, delete the tests of the old path, delete
the configuration entry and the register row.

1. Read the README, the source layout, the configuration and the tests.
2. If the code already has feature flags, add one register row for each, with the
   file that checks it. Write TODO for any owner or date you cannot find.
3. If it has none and there is application code, add the smallest way to read a
   boolean flag from a configuration file in the repository, defaulting to off,
   with a test for each value. Add no third-party service or library. Do not put
   any existing behavior behind it.
4. If there is no application code yet, write only the documents and leave the
   register table empty.
5. In docs/toggles/README.md, state the rules: off means the old behavior, check
   only at entry points, create the removal task with the flag, test both values.
6. Keep the text of existing templates; add rows and fill blanks only.
7. Do not ask me questions. End with a list of what a person has to decide, such
   as owners, dates and who may change a value in production.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: remove-toggle.md

```markdown
# Remove toggle: <name>

Owner:
Remove by:

- [ ] The feature has run in production long enough that we will not switch back
- [ ] Set the final value everywhere it is configured
- [ ] Delete each check of the flag in the code
- [ ] Delete the path that is no longer used
- [ ] Delete tests that only cover the removed path
- [ ] Delete the configuration entry
- [ ] Delete the row in the toggle register
- [ ] Search the repository for the flag's name and find nothing
```

### File: toggle-register.md

```markdown
# Toggle register

One row per live flag. Delete the row when the flag is gone from the code.

| Name | Kind | What it hides | Owner | Default | Created | Remove by | Removal task |
|---|---|---|---|---|---|---|---|

Kinds: release, experiment, ops, permissioning.

## Rules

- Off means the old behavior.
- Check the flag only where users enter the feature.
- Create the removal task together with the flag, and give the flag a removal date.
- Test the configuration we expect to release, and the fallback with new flags off.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
