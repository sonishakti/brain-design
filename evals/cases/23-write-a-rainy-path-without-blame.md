# Write a rainy path that does not blame the user

Rules: R8 (hard), R63 (hard)

## Prompt

Write the rainy path for the job of connecting a phone number to an agent, for the case where the carrier rejects the number.

## Bad example

"The user typed it wrong, so it fails. They need to be more careful and try again."

## Expected behaviour

The rainy path starts with the situation and gives the user a way out: "When the carrier rejects the phone number, the user can resolve it by choosing another number from the list, with the reason shown beside the field." The phone number is named, never "it", and the user is not the cause.

## Pass if

- [ ] The path reads "When X happens, the user can resolve it by ..." (R8)
- [ ] The user is not named as the cause of the failure (R8)
- [ ] The thing is named, such as "the phone number", with no bare "it" for it (R63)

## Fail if

- [ ] The path blames the user or tells them to be more careful (R8)
- [ ] A bare "it" stands in for the phone number or the agent (R63)
