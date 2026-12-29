# How we share the repository

Shared branch: TODO
Test command: TODO

Once, in your copy:

```sh
git config core.hooksPath hooks
```

For each change:

```sh
git pull --no-rebase
./check
git push
```

- Push small changes, at least once a day.
- If a push is refused, pull, merge, test and push again. Never force it.
- If the shared branch breaks, whoever pushed last fixes or reverts it first.
- Tag each release: `git tag -a v1.0 -m "v1.0" && git push origin v1.0`
