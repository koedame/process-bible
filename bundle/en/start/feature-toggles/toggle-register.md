# Toggle register

One row per live flag. Delete the row when the flag is gone from the code.

| Name | Kind | What it hides | Owner | Default | Created | Remove by | Removal task |
|---|---|---|---|---|---|---|---|

Kinds: release, experiment, ops, permissioning.

## Rules

- Off means the old behavior.
- Check the flag only where users enter the feature.
- Create the removal task together with the flag, and give the flag a removal date.
- Test the configuration we expect to release, and the fallback with new flags off.
