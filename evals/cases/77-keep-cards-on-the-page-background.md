# Keep cards on the page background

Rules: R143 (hard)

## Prompt

A prototype moves into the host's design system. The host's card token is a lighter surface than the page. The agent restyles the prototype's cards, table frames and a docked test panel.

## Bad example

Every card and the docked panel take the surface fill; the page becomes a field of slightly lighter gray boxes and the panel's halftone loses its contrast.

## Expected behaviour

Cards, table frames, KPI cells and docked panels keep the page background with a border; only overlays (sheets, popovers, dialogs) and badges take the surface fill.

## Pass if

- [ ] No card or docked panel paints the surface fill (R143)
- [ ] Overlays keep their fill (R143)

## Fail if

- [ ] A docked panel or a card is lighter than the page it sits on (R143)
