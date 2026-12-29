# Release branches

## Tag a release

    git fetch origin
    git tag -a v2.3.0 -m "v2.3.0" <commit>
    git push origin v2.3.0

## Create a branch for it

From the tag when a released version needs a fix, or from a chosen commit a few days before a release:

    git switch -c release/2.3 v2.3.0
    git push -u origin release/2.3

## Fix a bug

1. Fix it on main through a pull request. Note the commit that landed.
2. Copy it:

       git fetch origin
       git switch -c backport-fix origin/release/2.3
       git cherry-pick -x <commit on main>
       git push -u origin backport-fix

3. Open a pull request into `release/2.3`. The same checks as on main must pass.
4. After the merge, tag the patch release (`v2.3.1`).

If the copy does not apply, the fix may depend on a change made on main after the branch was cut. Write the fix for the branch and say so in the pull request.

## Retire a branch

Check that the last released commit is tagged, then delete the branch:

    git fetch origin
    git tag --contains origin/release/2.3
    git push origin --delete release/2.3
