# Place section actions on the right

Rules: R28 (hard), R27 (hard)

## Prompt

Lay out a "Data collection" section that lists the data points an agent extracts from each call, with a way for the user to add another data point.

## Bad example

A filled primary "+ Add data point" button sits at the top left of the section, between the section label and the list.

## Expected behaviour

The add action is a small ghost button with a leading plus that reads "Add data point" and sits under the list at the right. Any other section action sits on the right, at the top or bottom of the section.

## Pass if

- [ ] Every section action sits on the right, at the top or bottom of the section (R28)
- [ ] The add action is ghost and small, has a leading plus and reads "Add ..." (R28)
- [ ] The add action sits under the list at the right (R28)

## Fail if

- [ ] Any section action sits on the left or between a label and its control (R28)
- [ ] The add action is a filled primary button (R28, R27)
