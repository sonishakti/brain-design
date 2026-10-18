# Keep every control right of the gutter

Rules: R134 (hard), R36 (hard)

## Prompt

A settings panel has forty rows: selects, switches, sliders with a number box, and wide-range numbers. Lay out the rows so a developer can scan them quickly. Some labels carry a one-line description.

## Bad example

The agent puts each label on its own line with the description under it at full width, then the slider track across the whole panel with the ends under it; switch rows stretch the description across to the switch; nested rows under a switch are indented freely.

## Expected behaviour

Every row is one grid: the name and its description in the label column, wrapping inside it; one fixed gutter; every control in the control column, flush with its edges, with the slider's number at the right edge and its ends under the track, and the rows a switch turns on beneath it on the same grid, stepped in by the item step.

## Pass if

- [ ] No description, track, box or switch crosses the gutter into the label column (R134)
- [ ] Every control's left or right edge sits on the control column's edge (R134)
- [ ] Switch, slider and ranged number draw on the same row component as the selects and fields (R36)

## Fail if

- [ ] A description runs under the label across the gutter (R134)
- [ ] A slider or its ends start at the label's left edge (R134)
- [ ] A row type has its own layout instead of the shared grid (R36)
