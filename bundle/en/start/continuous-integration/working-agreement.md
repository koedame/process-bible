# Integration rules

1. Everyone merges into main at least once a day.
2. Run `./scripts/check.sh` before you push.
3. A red main is fixed or reverted before anyone starts new work. Whoever pushed last looks first.
4. Nobody pushes on top of a red build, except the fix.
5. A test that fails at random gets an owner and a date. It is not rerun until green.
6. Unfinished work reaches main only where users cannot see it.
