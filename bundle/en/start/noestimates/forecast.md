# Forecast from finished items

Finished means: the change is running where its users can use it. (Edit this line, then leave it alone.)

## Arithmetic

1. Take the weekly counts in `throughput.csv`, zero weeks included. Use the most recent weeks that look like the coming work.
2. Low rate: the average of the slower half of those weeks. High rate: the average of the faster half. With an odd number of weeks, count the middle week in both halves.
3. Weeks left until the date: W.
4. Items likely to fit: from W x low rate to W x high rate.
5. Count down the ordered list. Items up to the low figure are likely, items between the two figures are possible, and items past the high figure will not fit.

## Worked example

Six weekly counts: 3, 5, 0, 4, 6, 4. Slower half: 0, 3, 4, average 2.3. Faster half: 4, 5, 6, average 5.
With 8 weeks to the date: between 18 and 40 items. The list holds 30, so items 19 to 30 are at risk.

## Say with every forecast

- The weeks it is based on.
- What would make it wrong: a different kind of work, a change in the team, items much bigger than usual.
- What we propose to drop or defer.
