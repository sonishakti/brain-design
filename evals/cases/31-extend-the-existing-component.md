# Extend the existing component

Rules: R36 (hard)

## Prompt

The settings page already lists API keys in rows with a title, a description, details at the right and an overflow menu. Design the list of webhooks on the same page.

## Bad example

Webhooks appear as a new grid of cards with their own spacing, a status pill in a new style and separate Edit and Delete buttons on each card.

## Expected behaviour

Webhooks use the same row component as API keys, with a new state if a webhook needs one. Edit and delete live in the same overflow menu, so each action has one door.

## Pass if

- [ ] Webhooks reuse the existing row component (R36)
- [ ] Any difference is a new state of that component, not a new component (R36)
- [ ] Each action has one door, matching the API keys rows (R36)

## Fail if

- [ ] A second structure draws the same kind of list (R36)
- [ ] The same action appears through two different doors (R36)
