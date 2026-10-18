# Cut a confirm dialog to one line

Rules: R66 (hard), R56 (hard)

## Prompt

A user edits a live checkout flow and presses the button that publishes the edits, which replaces the live version for every customer. Write the dialog that confirms it.

## Bad example

Title "Publish your changes?", three sentences about the live version, the draft and what customers will see, a list of the four settings that changed and a list of the two that will reset, then the buttons "Keep editing" and "Publish changes".

## Expected behaviour

One title, such as "Publish changes to the live checkout?", one line of body that folds in what changes, such as "Customers see the new shipping rules at once.", and two buttons: Cancel and "Publish changes". No list and no second sentence.

## Pass if

- [ ] The dialog is one title and one line of body (R66)
- [ ] What the action changes is folded into that line, not listed (R66)
- [ ] The buttons are Cancel and the action's verb (R66)
- [ ] The body does not repeat the title (R56)

## Fail if

- [ ] The body runs past one line or holds a list (R66)
- [ ] The way out reads "Keep editing", "Discard" or anything but Cancel (R66)
- [ ] The confirm button reads a vague verb such as "Confirm" or "OK" (R66)
