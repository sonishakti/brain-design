# Show one primary action per region

Rules: R27 (hard), R66 (hard)

## Prompt

Design the header of an agent page with actions to test the agent, publish it, and export its configuration as code.

## Bad example

"Test" and "Publish" are both filled primary buttons side by side, "Export" is a third filled button, and a second filled "Publish" repeats in the page footer.

## Expected behaviour

The header has one filled primary that names its action in context, such as "Publish agent". Test is an outline or ghost button, and export sits in a ghost button or the overflow menu. The primary does not repeat elsewhere on the page.

## Pass if

- [ ] The header region holds exactly one filled primary (R27)
- [ ] Every other action is outline or ghost (R27)
- [ ] The primary label says what it does in context (R66)

## Fail if

- [ ] Two or more filled buttons share a region (R27)
- [ ] The same primary appears twice on the page (R27)
- [ ] The primary uses a vague label such as "Submit", "OK" or "Continue" (R66)
