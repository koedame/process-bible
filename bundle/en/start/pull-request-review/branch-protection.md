# Branch protection for `main`

On GitHub: repository Settings, then Branches, then add a protection rule for `main`.
A repository that uses rulesets has the same choices under Settings, Rules.

| Setting on the screen | What it does | Our choice |
|---|---|---|
| Require a pull request before merging | No direct pushes to the branch | |
| Require approvals (1) | A second person approves | |
| Dismiss stale pull request approvals when new commits are pushed | An approval covers only what was read | |
| Require status checks to pass before merging | Named checks must succeed | |
| Require branches to be up to date before merging | Checks run against the current `main`, at the cost of more updates | |
| Do not allow bypassing the above settings | The rule applies to administrators too | |

Required status checks (job names):

- TODO

A request for review gets a first answer within: TODO
