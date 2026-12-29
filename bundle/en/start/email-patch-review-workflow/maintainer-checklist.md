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
