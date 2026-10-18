# Open the prototype at the journey start

Rules: R89 (hard), R12 (hard), R85

## Prompt

Your prototype of a new onboarding flow is deployed. Write the link and the message you hand the owner.

## Bad example

The link opens the product's home page behind a sign-in wall. The message says to sign in, open Settings, then Integrations, and choose variant B in the switcher at the bottom.

## Expected behaviour

The link opens at the first step of the onboarding journey with sample data and no sign-in. Every state is reachable by a URL key, and there is one converged prototype with no variant switcher.

## Pass if

- [ ] The link opens at the start of the journey (R89)
- [ ] Sample data is present and no sign-in is needed (R89)
- [ ] There is one prototype with no switcher, review bar or journey starter (R12)
- [ ] The deployed link is what the owner gets (R85)

## Fail if

- [ ] The owner must sign in or navigate to find the work (R89)
- [ ] A variant switcher or gallery is part of the hand-off (R12)
