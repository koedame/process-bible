# Train rules

1. The departure date does not move for a feature.
2. A feature that is not merged and ready by the freeze takes the next train. It stays unmerged until the branch is cut.
3. A feature added after the freeze that shows a bug is reverted, not fixed on the train.
4. After departure the release branch takes only fixes.
5. Every fix on a release branch is also copied to main and to later open trains.
6. A fix that cannot wait for the next train needs the release owner's approval, a second reviewer and the same checks as any other change.
