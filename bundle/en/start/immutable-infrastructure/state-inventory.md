# State inventory

Everything on the instance that is not in the image.

| What | Path or setting | Kind (data, log, setting, secret) | Lost if the instance is removed? | Where it lives from now on |
|---|---|---|---|---|

Before the first replacement:

- [ ] No row marked "data" is lost with the instance.
- [ ] Logs and metrics leave the instance.
- [ ] Settings that differ between instances come from outside the image.
- [ ] No secret is baked into the image.
