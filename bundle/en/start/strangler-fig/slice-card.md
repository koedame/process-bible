# Slice: loyalty account page

## Route
`/account/loyalty` goes to the new application. Everything else goes to the old one.

## Shared between old and new
- Cookie: the old system's session cookie; the new one reads it
- Data: points table, written only by the old system
- Deploy: both sides released together while they share the cookie

## Behavior to keep
- A visitor who is not signed in is sent to the sign-in page
- The balance equals the old page's balance
- Expired points are not counted

## Way back
Point the route at the old application again. Tried before launch: yes / no

## Delete afterwards
The old page, its template and its queries.
