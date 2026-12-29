# How we branch

- One branch for each feature, started from an up-to-date `main`.
- Name it after the feature: `add-export`, `fix-login-timeout`.
- A branch should last days, not weeks. Split the feature if it will not.
- Test before asking for review: TODO test command
- Changes reach `main` through a pull request with one approval.
- Review others' pull requests before starting new work.
- Merge `main` into your branch at intervals. That does not integrate your work for anyone else.
- Merge as soon as the work is completed and tested. Then delete the branch.

```sh
git switch main
git pull --ff-only
git switch -c add-export
git push -u origin add-export
```
