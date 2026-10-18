# Open tooltips above the element

Rules: R133 (hard), R127 (hard)

## Prompt

A settings panel lists forty fields, each with a label. Add a short help tip to every label that explains the setting and links to the documentation.

## Bad example

The agent opens each tip below its label, so the tip covers the field and the next two rows while the user reads it; one tip opens to the right and covers the control.

## Expected behaviour

Every tip opens above its label, on hover or focus, with one or two short sentences and a link to the docs; the only time a tip opens below is when the label sits at the top edge of the window and there is no room above.

## Pass if

- [ ] Every tip opens above the element it explains (R133)
- [ ] A tip opens below only when there is no room above, at the window's top edge (R133)
- [ ] The tip shows on hover or focus, with a line from the docs and a docs link (R127)

## Fail if

- [ ] Any tip is placed below or beside its label by default (R133)
- [ ] A tip covers the control or the rows under the label while it is open (R133)
