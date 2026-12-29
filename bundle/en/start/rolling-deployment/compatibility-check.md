# Can the old and new versions serve together?

Change:

| Question | Yes, no or unknown | Evidence |
|---|---|---|
| Does the old version still work with the new database schema? | | |
| Can the old version read data the new version writes? | | |
| Can the new version read data the old version wrote? | | |
| Do both accept each other's API calls and messages? | | |
| Can a user's next request go to the other version without losing the session? | | |
| Does each work with the configuration in place during the rollout? | | |

If any answer is no or unknown: split the change into steps, or choose another way to deploy it.
