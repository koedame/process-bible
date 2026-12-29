# Stacking rules

1. Stack only changes that depend on each other.
2. A layer does one thing, has its own tests and leaves the system working once merged.
3. About 100 changed lines is a reasonable size. Split a change that nears 1,000.
4. At most 3 open layers per author.
5. Reviewers take the bottom layer first. Merge from the bottom.
6. After a lower layer changes, the author rebases the layers above with a tool and pushes with `--force-with-lease`.
7. If the bottom layer's direction changes, pause work on the layers above.
