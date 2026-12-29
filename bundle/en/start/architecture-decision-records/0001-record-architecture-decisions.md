# 0001. Record architecture decisions

Date: YYYY-MM-DD

## Status

Proposed

## Context

Later members of the team need to know why a decision was made before they keep it or change it.
Large documents tend not to be kept up to date. Short ones have a better chance.

## Decision

We will write one record in `docs/adr/` for each decision that affects structure, non-functional
qualities, dependencies, interfaces or construction techniques. Files are numbered in order.
Numbers are not reused. A replaced record stays and is marked superseded.

## Consequences

The reasons for a decision can be read beside the code.
Writing a record adds work at the moment of deciding.
Readers who cannot open the repository need a link or a copy.
