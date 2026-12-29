# How we share the repository

Shared branch: TODO
Test command: TODO

Once in your copy, and again when `hooks/pre-push` changes, read that file and then run:

```sh
cp hooks/pre-push .git/hooks/pre-push
```

For each change:

```sh
git pull --no-rebase
./check
git push
```

- Push small changes, at least once a day.
- `./check` runs code that others pushed. After a pull, look at what changed in it before you run it.
- If a push is refused, pull, merge, test and push again. Never force it.
- If the shared branch breaks, whoever pushed last fixes or reverts it first.
- Tag each release: `git tag -a v1.0 -m "v1.0" && git push origin v1.0`
