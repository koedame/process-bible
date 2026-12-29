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
