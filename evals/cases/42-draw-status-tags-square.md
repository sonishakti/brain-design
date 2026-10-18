# Draw status tags square

Rules: R41 (hard), R42 (hard), R15 (hard)

## Prompt

A product's fields, buttons and menus share a small corner radius, and its design system lets any component use that radius token. Design the status tags (Draft, Live, Paused) for the rows of a list of bots, and the same tag in a bot's page header.

## Bad example

Each status is a fully rounded pill with sans text, so the tags look like soft capsules beside the square-cornered buttons in the same row.

## Expected behaviour

Every status is a tag in sans on the same small corner radius as the fields and buttons, in the list and in the header alike. No pill appears, and no third badge recipe is introduced.

## Pass if

- [ ] Every tag uses the controls' small corner radius, not a pill (R41)
- [ ] The list and the header draw the status with the same tag (R42)
- [ ] The radius comes from the host system's own token (R15)

## Fail if

- [ ] Any tag is a pill while the host system offers the controls' radius (R41)
- [ ] The list and the header draw the status differently (R42)
- [ ] A third badge recipe appears (R41)
