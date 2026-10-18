# Give each concept one icon from one map

Rules: R51 (hard), R112

## Prompt

A product lets a user define each evaluation criterion as a yes or no question. In the setup form, the answer control is a pair of icons: thumbs up for yes, thumbs down for no. Design the results page for one finished run. It lists each criterion with its outcome: one criterion answered yes, one answered no. The product keeps its icons in one shared file. The same criteria also appear as rows in the run list and in the run summary.

## Bad example

The results page marks each criterion with a bullseye icon and a coloured dot. A new check mark and cross pair is added for yes and no, drawn on this page only. Nothing else in the product is checked.

## Expected behaviour

The results page reads its icons from the shared map: thumbs up on a criterion answered yes and thumbs down on one answered no, the same glyphs as the setup control. No new icon is introduced. Before finishing, the answer audits the run list and the run summary, the other surfaces that show a criterion's outcome, and confirms each reads the same map entry. A guard test fails when a surface draws the concept from outside the map.

## Pass if

- [ ] The outcome wears the same thumbs up and thumbs down as the setup control (R51)
- [ ] The icons come from the shared map and no new icon is added for the concept (R51)
- [ ] The answer audits the run list and the run summary as well as the results page (R51, R112)
- [ ] A guard test, or an equivalent check, fails when a surface draws the concept outside the map (R51, R112)

## Fail if

- [ ] The concept wears a different icon on the results page than in the setup form (R51)
- [ ] A new icon or icon pair is drawn for a concept the map already holds (R51)
- [ ] Only the results page is fixed and the run list and run summary are not checked (R51, R112)
