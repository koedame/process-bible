# Replace the old web shop

## Outcome
Change the checkout in days instead of one release a quarter. Agreed by product and operations.

## Where calls are intercepted
The web server in front of the old application, which routes by URL.

## Parts

| Part | Entry points | Data it writes | Depends on | Status |
|---|---|---|---|---|
| Loyalty account page | `/account/loyalty` | none (reads points) | login session | first |
| Checkout | `/checkout/*` | orders | stock, payment | later |

## Decision date for what is left
30 June. Choose: keep moving, stop here, or retire the rest.
