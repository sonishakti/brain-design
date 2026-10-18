# Reveal fields in place

Rules: R130 (hard), R46 (hard)

## Prompt

In a long settings panel, one setting offers three options as radio cards: Fast, Balanced and Custom. Choosing Custom shows four more fields. Specify what happens when the user clicks Custom.

## Bad example

The panel scrolls down to the four new fields and focuses the first one, so the radio cards leave the view.

## Expected behaviour

The four fields appear directly under the Custom card. Neither the panel nor the page scrolls, so the cards stay where the user clicked them. Focus moves to the first new field without scrolling the view.

## Pass if

- [ ] The new fields appear directly under the choice (R130)
- [ ] Neither the page nor the panel scrolls (R130)
- [ ] Focus moves without scrolling the view (R130)
- [ ] The choice and everything above it keep their place (R46)

## Fail if

- [ ] The panel or the page scrolls after the click (R130)
- [ ] The fields appear anywhere but under the choice (R130)
- [ ] Moving focus scrolls the view (R130)
