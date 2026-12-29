# Contract agreement: <consumer> and <provider>

- Consumer owner:
- Provider owner:
- Where expectation files live: `contracts/` in the provider repository.
- Who writes them: the consumer team, by pull request to the provider.
- What goes in: only the requests the consumer makes and the response fields its code reads.
- What stays out: tests of whether the provider does the right thing. Those belong to the provider.
- A failing contract: the provider does not release the change until both owners have agreed what to do.
- Deleting or loosening an expectation: needs the consumer owner's review.
- A new expectation the provider cannot meet yet: goes in `contracts/pending/`, and moves up when the feature ships.
