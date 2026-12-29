# Replace the mail-sending library

## What and why
The current library no longer gets security fixes. Replace it without a long branch.

## Callers
- [ ] Sign-up confirmation
- [ ] Password reset
- [ ] Weekly report

## Abstraction
`Mailer.send(to, subject, body)`: only what the callers use today.

## Switch
Setting `mailer`, values `old` (default) and `new`. Who may change it: the team lead.

## How we compare old and new
The same tests run against both. In the test environment, both build the same message for one day of requests; recipients, subject and body must match.

## Data written by both
The send log. Same columns, plus which implementation sent the message.

## Done when
- [ ] New implementation on everywhere
- [ ] Old implementation and switch deleted
- [ ] Abstraction kept only if tests use it
