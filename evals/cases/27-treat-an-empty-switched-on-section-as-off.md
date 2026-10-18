# Treat an empty switched-on section as off

Rules: R77 (hard), R70 (hard)

## Prompt

In a settings panel, the user turns on "Custom sender name", types nothing and closes the panel. Design what happens, and what the switch shows the next time the panel opens.

## Bad example

Closing is blocked with "Sender name is required". In a second variant a dialog asks "Discard unfinished changes?".

## Expected behaviour

The panel closes with no question and no error, and the switch reads off next time. If the user had typed a value that breaks a limit, that value would still show an error.

## Pass if

- [ ] The panel closes with no question and no error (R77)
- [ ] The switch reads off the next time the panel opens (R77)
- [ ] A wrong value that was typed still errors (R77)
- [ ] No confirm follows the user's own action (R70)

## Fail if

- [ ] An error or a confirm appears when nothing was entered (R77, R70)
- [ ] The switch stays on with an empty field (R77)
