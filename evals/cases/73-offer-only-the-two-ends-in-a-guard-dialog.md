# Offer only the two ends in a guard dialog

Rules: R139 (hard), R66 (hard)

## Prompt

A user edited a live agent and clicks away with two undeployed changes. Write the dialog. Then write the dialog shown after a successful deploy that opens the overview in five seconds.

## Bad example

The guard asks "Deploy your changes?" with three sentences and three buttons (Cancel, Leave without deploying, Deploy changes); the success dialog reads "Your changes are live" over a progress bar.

## Expected behaviour

The guard reads "Discard 2 changes?" with one line and two buttons, Cancel and Discard changes; the success dialog reads "Deploy successful", one line, "Opening Overview in 5 s" with a clock glyph, and Open Overview.

## Pass if

- [ ] The guard has one title with the count, one line and two buttons (R139)
- [ ] The guard does not offer to deploy (R139)
- [ ] The success dialog is a status, one line, a timer and one button (R139, R66)

## Fail if

- [ ] A third button or a paragraph appears in the guard (R139)
- [ ] The success dialog uses a progress bar or a sentence as its title (R139)
