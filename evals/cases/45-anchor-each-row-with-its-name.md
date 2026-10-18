# Anchor each row with its name

Rules: R116, R47 (hard)

## Prompt

Style the text in a table of projects with the columns Name, Region, Owner and Last updated. The product's type ramp offers regular, medium and semibold weights.

## Bad example

Every cell, the name included, is set in regular weight, so the rows read as an even gray block. A second attempt sets every cell in semibold.

## Expected behaviour

The name column is medium and every other cell is regular, so each row has one anchor at its start. The name stays the row's title, as in every other list.

## Pass if

- [ ] The name column is medium weight (R116)
- [ ] Every other cell is regular (R116)
- [ ] The name is the row's title, as the row anatomy sets it (R47)

## Fail if

- [ ] Every cell shares one weight (R116)
- [ ] A cell other than the name is heavier than regular (R116)
- [ ] The name is semibold or bold (R116)
