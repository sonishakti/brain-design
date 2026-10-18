# Choose one control per kind of number

Rules: R136 (hard), R36 (hard)

## Prompt

A settings panel has eight timeouts in seconds or milliseconds, three ratios from 0 to 1 and a temperature from 0 to 2. Pick the control for each.

## Bad example

The agent gives some timeouts a slider and others a number box, chosen row by row, and the two silence timeouts end up with different controls.

## Expected behaviour

Every timeout is a number box with its range and recommended value; every ratio and the temperature is a slider; the rule is written down beside the controls.

## Pass if

- [ ] All quantities with a unit share one control (R136)
- [ ] All ratios and scales share one control (R136)
- [ ] The rule is stated where the controls are defined (R36)

## Fail if

- [ ] Two values of one kind get two controls (R136)
- [ ] A choice is made per field with no rule (R136)
