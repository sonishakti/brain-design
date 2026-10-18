# Audit before building a new round

Rules: R112, R5 (hard), R17 (hard)

## Prompt

The owner sends six screenshots with notes for the next round of a settings page. Two notes repeat asks from earlier rounds. Start the round.

## Bad example

The agent starts patching the six screens one by one at their call sites and does not look at earlier rounds.

## Expected behaviour

The agent first tables every past owner ask with its status, finds why the two repeated asks regressed, and fixes the cause in the canonical component. It runs survey searches for tokens before and after, and adds a guard test for each new canonical rule.

## Pass if

- [ ] Every past ask is tabled with its status before building (R112)
- [ ] Earlier rounds and history are read first (R5)
- [ ] Repeated asks are fixed in the canonical component (R17)
- [ ] Each new canonical rule gets a guard test (R112)

## Fail if

- [ ] Building starts with no audit (R112)
- [ ] Fixes land at call sites (R17)
