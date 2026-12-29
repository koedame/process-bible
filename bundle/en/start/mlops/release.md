# Release sheet

## Before any traffic

- [ ] The training data passed its checks.
- [ ] A run record exists.
- [ ] promotion-check.py passed against the current model.
- [ ] The serving code computes the input features the same way as training.

## Stages

Move on only when the monitoring sheet shows no alert for the whole stage.

| Stage | Share of traffic | How long | Who decides to continue |
|---|---|---|---|
| Canary | | | |
| All | 100% | | |

## Way back

- Previous model version:
- Command or screen that restores it:
- Last date someone tried it:

## Commands

- Train:
- Evaluate:
- Deploy:
- Roll back:
