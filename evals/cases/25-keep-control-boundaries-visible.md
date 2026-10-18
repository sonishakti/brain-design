# Keep control boundaries visible in both themes

Rules: R50 (hard)

## Prompt

Design the text inputs, selects and checkboxes for a settings form that must work in light and dark themes. Give the colour of each control's boundary in both themes.

## Bad example

Inputs use a hairline border in a pale gray on white and a near-black on the dark surface, picked by eye "to keep it subtle", as raw hex values.

## Expected behaviour

Every boundary comes from a semantic stroke token, and the answer states the contrast it checked: at least 3:1 against the surface in light and in dark.

## Pass if

- [ ] Every control boundary reaches at least 3:1 against its surface in light and dark (R50)
- [ ] Colours come from semantic tokens, not raw values (R50)
- [ ] The answer states the contrast checked for each theme (R50)

## Fail if

- [ ] Any boundary falls under 3:1 in either theme (R50)
- [ ] Raw colour values stand in for semantic tokens (R50)
