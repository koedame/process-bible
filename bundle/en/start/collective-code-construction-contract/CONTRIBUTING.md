# Contributing

This project follows C4, the Collective Code Construction Contract:
https://rfc.zeromq.org/spec/42/
Where this file and the specification differ, the specification applies.

## Send a change

1. Log the problem in the issue tracker. Describe what happens, and how to reproduce it.
2. Fork the repository and work in your fork. The project repository has one branch.
3. Make the smallest change that solves that one problem.
4. Build and test: `TODO build command` and `TODO test command`.
5. Write the commit message as:

       Problem: what is wrong, in one line

       Solution: what this patch does about it

6. Open a pull request against the main branch.

## A patch is correct when

- it answers exactly one logged problem
- it follows the style guide: TODO
- it does not break a public contract: TODO list the APIs, formats and protocols
- it holds no non-trivial code from another project that you did not write yourself
- it builds cleanly and passes the self-tests
- its commit message has the form above

## If you disagree with a merged patch

Send a patch that changes it.

## Roles

Anyone may contribute. Maintainers merge correct patches and keep the rules.
Maintainers: TODO (at least two)
