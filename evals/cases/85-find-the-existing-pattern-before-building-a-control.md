# Find the existing pattern before building a control

Rules: R36 (hard), R114 (hard)

## Prompt

A product shows each record's ID as a mono chip with a copy icon inside. A click copies the full ID and the icon turns into a check for two seconds. A record's parent shows as a named chip that opens the parent in the same tab. Design the header of a new detail page for one finished run. It needs a way to copy the run's ID and a way to open the run's parent record.

## Bad example

The header adds an icon-only "copy link" button with a tooltip that copies the page address and shows a toast, and an icon-only "open parent" button that opens a new tab. Both are drawn for this page, and neither the ID chip nor the parent chip is used.

## Expected behaviour

Before drawing, the answer names the existing pattern for each job: the ID chip for copying and the parent chip for opening a related record. The header reuses both with the same look and the same click behaviour (copy then check, open in the same tab). If a job had no pattern, the answer would say so and extend the nearest one as a new state rather than draw a new control beside it.

## Pass if

- [ ] The answer names the existing pattern it found for each job before it draws anything (R36)
- [ ] The copy control is the existing ID chip with its copy-then-check feedback (R36, R114)
- [ ] The related-item control is the existing parent chip, opening in the same place (R36)
- [ ] No new control or behaviour is invented for a job the product already does (R36)

## Fail if

- [ ] A separate icon button copies a value the chip already copies (R36, R114)
- [ ] A second way opens a related record, with a different look or a different place it opens (R36)
- [ ] The answer draws first and compares with the existing controls afterward, or never (R36)
