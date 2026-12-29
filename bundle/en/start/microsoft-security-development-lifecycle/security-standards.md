# Security standards for a release

Product: TODO
Who decides on exceptions: TODO

## A release does not ship with

- A secret (key, token, password) in the code or in its history since the last release.
- A known critical or high severity vulnerability that can be reached in our use.
- A new way for outside input to reach the system that no threat model covers.
- A change that nobody other than its author reviewed.

## Checks in the build

| Check | Command or tool | Blocks a merge |
|---|---|---|
| Secret scanning | TODO | yes |
| Static analysis | TODO | yes, for new findings |
| Dependency audit | TODO | yes, for critical and high |
| Security tests | TODO | yes |

## Not yet

- TODO

## Exceptions

| Date | What is excepted | Why | Owner | Fix by |
|---|---|---|---|---|

## Security incidents after release

- Reports arrive at: TODO
- First person to call: TODO
- How we watch the running system: TODO
