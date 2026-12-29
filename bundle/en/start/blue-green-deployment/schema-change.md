# Schema change for blue-green

Change:

| Release | What ships | Old application works? | New application works? | Done on |
|---|---|---|---|---|
| 1. Expand | schema that supports both versions | must | must | |
| 2. Deploy | new application | must | must | |
| 3. Remove old support | schema cleanup, after we will no longer switch back | no longer needed | must | |

Data to copy or backfill, and when:
