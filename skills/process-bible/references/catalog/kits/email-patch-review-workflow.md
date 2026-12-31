# Start reviewing patches by email

Publish a list address and a patch guide, then send with git send-email and apply with git am.

This page as Markdown: https://process-bible.koeda.me/start/email-patch-review-workflow.md

This kit is for a maintainer who wants patches on a mailing list. The [email patch review page](../processes/email-patch-review-workflow.md) has the reasons and the sources.

## Before you start

- A mailing list with a public archive. **Our reading:** without the archive, a new reviewer cannot read earlier versions.
- Contributors who can use Git and send plain-text mail.
- A named maintainer who will apply patches.
- **Our reading:** if one team shares a repository, use pull requests or shared branches instead. Turning commits into mail and back adds work there.

## Smallest version

A list address, one logical change per patch, patches sent inline with `git send-email`, replies in the thread, new versions marked `[PATCH v2]`, and a maintainer who applies with `git am`.

## First day

In step 2, `git send-email` and `git am` follow the Git project's documentation, and mailing yourself first is the Linux kernel's advice when in doubt about a mail setup. Git and the kernel both require the line that step 3 asks about. The choice and order of these steps are our reading.

1. Add [CONTRIBUTING.md](email-patch-review-workflow.md#file-contributingmd) with your list address.
2. Set up `git send-email` and mail a patch to yourself. Apply what arrives with `git am` on a clean branch.
3. Decide whether you require a `Signed-off-by` line, and what it certifies.
4. Give the maintainer [the apply checklist](email-patch-review-workflow.md#file-maintainer-checklistmd).

## First two weeks

1. Take one real change through the list from first version to applied commit.
2. Reply under the code you are commenting on, and trim the rest.
3. Ask each new version to say what changed since the last one.
4. **Our reading:** once a week, post which series are waiting for review, waiting for the author or applied.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [CONTRIBUTING.md](email-patch-review-workflow.md#file-contributingmd)
- [Cover letter](email-patch-review-workflow/cover-letter.txt) for a series of two or more patches
- [Maintainer checklist](email-patch-review-workflow.md#file-maintainer-checklistmd)

## Signs it is working, signs it is not

**Our reading:** working:

- Patches apply with `git am` without hand repairs.
- A new version answers each comment on the previous one.

Not working:

- Patches arrive with broken lines and do not apply.
- Reposts ignore earlier comments.
- **Our reading:** nobody can say which version of a series is current.

## What to add next

Subsystem maintainers who pull from one another, when one person can no longer apply everything. For the review itself, see [code review](../processes/code-review.md).

## Hand it to your agent

Paste this into a coding agent in your repository. Setting up the list and your mail credentials is yours; do not give the agent a mail password.

```text
Set this repository up for patch review by email. Work only on files; do not send any mail, do not push, and do not change git configuration outside this repository.

1. Create CONTRIBUTING.md (or extend the existing one) with: the list address (<list address> if unknown); one logical change per patch; how to create patches with git format-patch and send them with git send-email; how to mail a patch to yourself first to check that it arrives intact; how to send a second version with -v2 and a note on what changed; that replies go inline under the quoted code; who applies patches (<maintainers> if unknown).
2. Create docs/maintainer-checklist.md: check the thread for unanswered comments, save the mails, read the whole patch including tests, build files and scripts before running anything from it, apply on a clean branch with git am, run the tests, abort with git am --abort if it fails, reply to the thread with the result.
3. Do not add a Signed-off-by requirement unless the repository already uses one; ask me in your final report.
4. If the repository has a test command, write it in both files. Do not invent one.
5. Finish by listing the placeholders and the decisions left to me.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: CONTRIBUTING.md

````markdown
# Contributing by email

Send patches to `dev@lists.example.org`. The list has a public archive. You need no permission before you start.

## Make and send a patch

One logical change per patch. The commit message says why.

```sh
git format-patch origin/main -o outgoing/
git send-email --to=dev@lists.example.org outgoing/*.patch
```

For a series of two or more patches, add `--cover-letter` to `git format-patch` and write the cover letter.

The first time, send to your own address instead, and check that `git am` applies what arrived.

## Review

Replies come on the list. Answer under the lines they are about, and cut what you do not answer. Answer every comment, either with a change or with a reason.

## Send a new version

Send at most one new version a day.

```sh
git format-patch -v2 origin/main -o outgoing/
```

Under the `---` line of each changed patch, write what changed since the last version. Text there does not go into the commit.

## After

A maintainer applies accepted patches with `git am`. A patch on a testing branch is not yet accepted.
````

### File: maintainer-checklist.md

````markdown
# Applying a series

- [ ] This is the latest version of the series
- [ ] Every review comment has an answer
- [ ] You have read the whole patch, including changes to tests, build files and scripts. Anyone can send mail to the list, and running the tests runs the code in the patch
- [ ] Apply on a clean branch:

```sh
git switch -c apply-series origin/main
git am series.mbox
```

- [ ] If it does not apply, run `git am --abort` and ask the author to rebase
- [ ] Tests pass
- [ ] Merge into `main` and push
- [ ] Reply to the thread: applied, or what is still needed
````

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
