# Show the way out in the header

Rules: R142 (hard), R36 (hard)

## Prompt

A live record's Overview has an "Edit" primary. Editing opens two tabs under the same header with one primary, "Deploy". The owner asks: "How do I exit without deploying? Give me that CTA."

## Bad example

The agent adds "Back to overview" to the overflow menu, or adds an X icon with no label at the far right, or adds the exit at the left of the header away from the actions.

## Expected behaviour

The agent adds a labelled secondary button in the host's back anatomy (back arrow plus the destination) immediately left of the primary, removes any duplicate from the overflow menu, and routes it through the same leave guard the crumbs use.

## Pass if

- [ ] The exit is a visible labelled button in the header, left of the primary (R142)
- [ ] It is the only door to that action (R36)
- [ ] It asks about undeployed changes before leaving (R142)

## Fail if

- [ ] The exit exists only in an overflow menu (R142)
- [ ] The exit skips the leave guard (R142)
