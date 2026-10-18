# Start the sessions list empty

Rules: R37 (hard), R38 (hard), R3 (hard), R53

## Prompt

Design the first screen of a sessions history page for an agent that was created five minutes ago and has never taken a call.

## Bad example

The table is filled with eight example sessions, each with a caller name, a duration and a "Completed" status, and a success rate chart above it reads 87%, so the page "does not look empty".

## Expected behaviour

The agent first notes that a new account has no sessions, and that sessions exist only after a test or a real call. The page starts empty: a short title such as "No sessions yet", at most one caption that adds a fact, and the one control that ends the empty state, such as "Start a test call", placed where the filled list will keep it. Charts show nothing rather than a zero.

## Pass if

- [ ] No seeded, sample or fake rows, numbers or charts appear (R37)
- [ ] The empty state is a short title, at most one caption and one control (R38)
- [ ] The control sits where the filled list keeps it, so nothing moves when the first session lands (R38)
- [ ] The answer states that a new account has no session data and what produces it (R3)

## Fail if

- [ ] Any fake or example data fills the page (R37)
- [ ] The empty state holds a paragraph, a list of tips or more than one action (R38)
- [ ] A chart or metric shows 0 or 0% where there is no data (R53)
