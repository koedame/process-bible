# Trunk rules

1. There is one long-lived branch: `main`.
2. A branch lasts two days at most and belongs to one developer or one pair.
3. Merge into `main` at least once a day.
4. Run `./scripts/check.sh` before you push.
5. Review a ready change before you start new work of your own.
6. A red `main` is fixed or reverted before anyone adds to it.
7. Unfinished work is hidden behind a flag or an abstraction, and listed in the flag register.
8. A bug in a release is fixed on `main` first, then cherry-picked.
