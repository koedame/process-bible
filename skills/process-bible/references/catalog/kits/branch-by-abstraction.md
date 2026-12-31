# Start Branch by Abstraction

Put an abstraction around one component, build the replacement behind a switch and remove the old code.

This page as Markdown: https://process-bible.koeda.me/start/branch-by-abstraction.md

This kit gives you a plan and a pull request checklist for replacing one component behind an abstraction. The [Branch by Abstraction page](../processes/branch-by-abstraction.md) has the reasons and the sources.

## Before you start

- One component or dependency will take more than a few days to replace, and other people keep committing around it.
- Old and new code can live in one codebase. Across languages that do not share a process, look at [strangler fig](../processes/strangler-fig.md).
- Nobody outside the team chooses when to upgrade. Old releases that customers keep do not suit this.
- **Our reading:** the current behavior has tests, or you can write them first.

## Smallest version

An abstraction over the calls that exist today, every caller behind it, a second implementation switched off by default, one commit that switches it on and the old code deleted. The trunk can go live at every commit.

## First day

Paul Hammant's Trunk Based Development site puts the abstraction in first. The preparation, and how far to get on the first day, are our reading.

1. Pick the component and fill in [the replacement plan](branch-by-abstraction.md#file-planmd).
2. List every caller.
3. Write the abstraction with only the calls those callers make now.
4. Move one caller to it and merge that to the trunk.

## First two weeks

1. Move the remaining callers, a few per commit.
2. Add the new implementation behind a switch that defaults to off.
3. Run the same tests against both implementations in the build.
4. Compare the two in a test environment. **Our reading:** decide what counts as the same result before you compare.
5. When they agree, turn the new one on in one small commit.
6. Delete the old code, the switch and any layer that earns nothing.

A large replacement takes longer than two weeks; keep the order and keep merging.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Replacement plan](branch-by-abstraction.md#file-planmd)
- [Pull request checklist](branch-by-abstraction.md#file-pull_request_templatemd)

## Signs it is working, signs it is not

Working:

- The trunk can be released in the middle of the replacement.
- **Our reading:** other work on the same code goes on without waiting.

**Our reading:** not working:

- New callers go around the abstraction to the old code.
- The switch has been off for months and the new implementation no longer builds or passes.
- Both implementations are still there long after the switch.

## What to add next

A [feature toggle](../processes/feature-toggles.md) as the switch, if you want to turn the new code on for some users first. Plan data that both implementations write before the second one writes anything.

## Hand it to your agent

Paste this into a coding agent in your repository, and name the component.

```text
We will replace <component> with <replacement> using Branch by Abstraction. Do only the first two steps now. Do not push.

If <component> is still a placeholder, or the repository has no code for it, do not invent code: create docs/replace-component.md as a plan with these headings (what and why, callers, abstraction, switch, how we compare old and new, data written by both, done when) and say what you need from me.

Otherwise:
1. Write docs/replace-component.md with the same headings, listing every caller you find.
2. Run the existing tests and record the result. If the calls you will move are not tested, add tests for current behavior first.
3. Add an abstraction with only the calls the callers make today, and move callers to it in small commits. Keep behavior unchanged; the tests must pass after each commit.
4. Do not write the replacement yet. Stop and report the callers you could not move and why.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: plan.md

```markdown
# Replace the mail-sending library

## What and why
The current library no longer gets security fixes. Replace it without a long branch.

## Callers
- [ ] Sign-up confirmation
- [ ] Password reset
- [ ] Weekly report

## Abstraction
`Mailer.send(to, subject, body)`: only what the callers use today.

## Switch
Setting `mailer`, values `old` (default) and `new`. Who may change it: the team lead.

## How we compare old and new
The same tests run against both. In the test environment, both build the same message for one day of requests; recipients, subject and body must match.

## Data written by both
The send log. Same columns, plus which implementation sent the message.

## Done when
- [ ] New implementation on everywhere
- [ ] Old implementation and switch deleted
- [ ] Abstraction kept only if tests use it
```

### File: pull_request_template.md

```markdown
## Which step
- [ ] Add or extend the abstraction
- [ ] Move callers
- [ ] Build the new implementation (switch stays off)
- [ ] Switch
- [ ] Delete old code, switch or layer

## Releasable
- [ ] The trunk can go live with this merged
- [ ] No new caller uses the old code directly
- [ ] Tests pass for both implementations
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
