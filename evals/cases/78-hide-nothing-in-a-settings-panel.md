# Hide nothing in a settings panel

Rules: R144 (hard), R134 (hard)

## Prompt

A settings panel of seven sections on a two-column grid. Each section shows a few controls and folds the rest under "View all". One section's only control is a switch. A switch in an open row sits at the far right edge, 400 px from its name, and toggling it changes fields inside the fold.

## Bad example

The agent keeps the folds and moves a few more controls above them, or adds badges to the fold so the user can guess what changed inside.

## Expected behaviour

The agent removes the folds, shows every setting in the API's order with hairline groups, nests the rows a switch or type select governs directly under it with a gutter-width indent per level, moves lone switches to the control column's start (boxed-list switches keep the edge), and puts a single-switch section's switch on its header beside Reset.

## Pass if

- [ ] No fold, View all or badge summary remains; the section navigation is the only jump (R144)
- [ ] Every row a switch or select governs sits directly under it, indented (R144)
- [ ] A lone switch starts the control column; a boxed-list switch keeps the edge (R134)
- [ ] A single-switch section carries the switch on its header (R144)

## Fail if

- [ ] Toggling a switch changes a field the user cannot see (R144)
- [ ] A switch moves when toggled (R144)
