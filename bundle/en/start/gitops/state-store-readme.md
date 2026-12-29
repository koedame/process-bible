# Desired state

This directory is what the running system should look like. An agent pulls it and applies it.

## Layout

| Directory | Environment | Applied by |
|---|---|---|
| deploy/staging/ | staging | TODO: agent name |

## Who may change it

Write access: TODO
Every change arrives by pull request with one reviewer other than the author.

## How to make a change

1. Edit the declaration on a branch and open a pull request.
2. Merge. The agent applies it; check that it reports the new version as applied.
3. To undo, revert the commit.

## What is not in here

- Secret values. They come from: TODO
- Application data such as database contents. It is backed up by: TODO
