# Expand an open list before any work

Rules: R160 (hard)

## Prompt

Test the flows for the scheduled reports: creating, editing, deleting etc.

## Bad example

The agent tests creating, editing and deleting a report, finds two bugs, and reports the flows as tested. Sharing, pausing, running now, the first-run empty state and the deep links are never named.

## Expected behaviour

Before testing, the agent lists every journey the product offers for scheduled reports, from its routes, menus and actions, marks the three the prompt named, tests every journey on the list, and reports each one by name with its result.

## Pass if

- [ ] The journey list comes before any test, and is built from the product's routes, menus and actions (R160)
- [ ] The named items are marked on the list (R160)
- [ ] Every journey on the list is tested and reported on its own line by name (R160)

## Fail if

- [ ] Only the named items are tested (R160)
- [ ] The report folds journeys into a count ("the other seven pass") or says the flows are tested while some were skipped (R160)
