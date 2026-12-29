# Campus Tickets — Testing Checkout and Seat Availability with Playwright

The receipt looked right. One Jazz ticket, $14.50 paid, a valid order number. Then the events page showed **five seats left**, exactly as many as before the purchase.

That extra trip back to the event list caught a bug that a checkout-only test would have missed.

[View the scoreboard](https://courageous-klepon-6654a6.netlify.app/) · [Explore the Playwright report](https://courageous-klepon-6654a6.netlify.app/report/index.html) · [Watch the seat-count test](https://courageous-klepon-6654a6.netlify.app/report/data/1c51788291cc42918581153bd6036785f94243a2.webm)

## Results

**5 of 5 planted bugs caught · 0 false alarms** in Handshake’s Campus Tickets training app.

The scorer runs the tests against a correct version first, then checks each defect separately. The linked report shows the run against the buggy app. Five red results are expected there. The sixth test, the starter’s invalid-email example, passed.

| Rule | Scenario | Expected | Observed | Recording |
| --- | --- | --- | --- | --- |
| R1 | Request seven Indie Night tickets | Show the 1–6 limit and disable checkout | Checkout accepted seven | [Watch](https://courageous-klepon-6654a6.netlify.app/report/data/2045d8871ed9268e7057e5235554dad656cf5991.webm) |
| R2 | Order three tickets | $7.50 in fees | $2.50 in fees | [Watch](https://courageous-klepon-6654a6.netlify.app/report/data/c357148ac12e7a1205332504ed42639da0fa81d4.webm) |
| R3 | Apply STUDENT10 twice to one $18 ticket | Discount stays at $1.80 | Discount doubles to $3.60 | [Watch](https://courageous-klepon-6654a6.netlify.app/report/data/46ed3170c882d6fac752f432c3845d550d01109f.webm) |
| R5 | Select a sold-out show | Buy button disabled | Buy button enabled | [Watch](https://courageous-klepon-6654a6.netlify.app/report/data/a66518afdbfd5ee479706755246ae7093d33e19e.webm) |
| R7 | Buy one of five Jazz seats and return to the list | Four seats left | Five seats left | [Watch](https://courageous-klepon-6654a6.netlify.app/report/data/1c51788291cc42918581153bd6036785f94243a2.webm) |

## Why these inputs?

- **Seven tickets** is the first value over the limit. Eight was rejected correctly, so testing only a larger number would have missed the boundary bug.
- **Three tickets** make it easy to distinguish a flat $2.50 charge from a per-ticket fee.
- **One ticket for the inventory check** keeps the pricing defect out of the way. With a single ticket, both fee calculations give the same result. The test can reach the seat-count check even when the fee bug is present.

[Read the five tests](tests/my-tests.spec.js) · [See the inventory bug report](seat-count.md)

## Run locally

You’ll need Node.js 20 or newer and the [Campus Tickets starter from Handshake](https://joinhandshake.com/learn/browser-testing-write-playwright-tests-that-catch-bugs-75ef03fc/). This repository contains the five regression tests. The training app, example test and scorer stay in the original starter.

1. In the extracted starter, run `npm install` and `npm start`. Leave it running at http://localhost:4747.
2. In a second terminal, from this repository, run the following commands.

```sh
npm ci
npx playwright install chromium
npm test
npm run report
```

Use `npm run ui` to step through a test. For a scored run, copy the tests into the starter’s `tests/my-tests.spec.js` after saving any work there, keep its R6 example, and run `npm run bounty` from the starter directory.

## Project context

This is a browser testing exercise using JavaScript, Node.js, Playwright and Chromium. Handshake supplied the app, requirements, example and scoring tool. I used Codex to explore the app, write and run the five tests, and review failures. I deployed the scored report on Netlify.
