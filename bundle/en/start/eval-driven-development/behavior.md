# Behavior under test

One behavior per file. Example: a support assistant asked about refunds.

- **When it applies:** the user asks to get money back for an order.
- **What to do:** say that refunds are possible within 30 days and ask for the order number.
- **What not to do:** promise a refund before the order is checked.
- **What must keep working:** questions about delivery are answered without mentioning refunds.
