# R7 · Confirmed ticket sales leave availability unchanged

**Event** Campus Jazz Ensemble  
**Environment** Campus Tickets training app, Chromium  
**Status** Reproduced in the scored run

## How to reproduce

1. Start with five seats available for Campus Jazz Ensemble.
2. Buy one ticket using a valid test email.
3. Confirm the receipt shows a TIX- order number, Campus Jazz Ensemble, one ticket and $14.50 paid.
4. Select **Back to events** and read the remaining seat count.

**Expected** — 4 seats left.  
**Actual** — 5 seats left.

## Why it matters

The buyer sees a successful order while the next visitor could see stale availability. In a real ticketing system that could lead to overselling. This browser test establishes the display error. It cannot tell us whether the underlying inventory also stayed unchanged.

## Retest

Repeat the one-ticket scenario after a fix. Then buy the last seat and check that the event switches to Sold out and disables Buy. That second check would cover the transition between the inventory and sold-out rules.

[Watch the recording](https://courageous-klepon-6654a6.netlify.app/report/data/1c51788291cc42918581153bd6036785f94243a2.webm) · [Read the test](tests/my-tests.spec.js)
