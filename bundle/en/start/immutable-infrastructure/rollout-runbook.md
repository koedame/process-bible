# Rollout runbook

Image build command: TODO
Where images are stored: TODO
Current image version: TODO
Previous image version: TODO

## Build and test

1. Build the image from the commit to be released. Tag it with the commit id.
2. Start one instance outside the live traffic.
3. Run the tests against it. Stop here if one fails.

## Replace

1. Replace a few instances with the new image.
2. Watch error rate and latency for TODO minutes.
3. Replace the rest and remove the old instances.
4. Write the new and previous versions at the top of this page.

## Roll back

1. Start instances from the previous image.
2. Move traffic to them and remove the new ones.
3. Record why in the table below.

## Emergency access

Who may log in: TODO
An instance that someone logged in to is replaced afterwards.

| Date | Person | Why | Fix added to the build in commit | Instance replaced |
|---|---|---|---|---|
