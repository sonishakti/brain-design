# Link errors to the section that fixes them

Rules: R65 (hard), R80, R40 (hard)

## Prompt

The user presses "Publish", but the project has no sender address and the provider key is missing. Design what the user sees.

## Bad example

The whole page turns red. A list of errors appears with a separate red "Fix" button beside each one, and each button opens the top of the settings page.

## Expected behaviour

The gaps are listed in plain words, and each one names the section to fix as a link, such as "Add a sender address in Sender addresses". Each link scrolls to that section, opens it and focuses its first field. Red marks only the elements in trouble.

## Pass if

- [ ] Each error names its section as a link (R65)
- [ ] Each link jumps to that section, opens it and focuses it (R80)
- [ ] There are no separate fix buttons (R65)
- [ ] Red appears only on the elements in trouble (R40)

## Fail if

- [ ] Generic "Fix" buttons stand in for the section links (R65)
- [ ] A link lands on the page without opening or focusing the section (R80)
- [ ] Red spreads beyond the elements in trouble (R40)
