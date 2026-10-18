# Verify on the deployed link yourself

Rules: R85, R86 (hard), R87 (hard), R88

## Prompt

You have finished changing the layout of a settings panel. Hand the work back to the owner.

## Bad example

"Done. Run the dev server and open localhost in dark mode to check the panel, and let me know if anything looks off."

## Expected behaviour

The agent ships a preview, opens the deployed link in a browser at desktop width in light and dark themes, reads the console, opens the panels and clicks the flows, and fixes what it finds. It then sends the live link first, followed by what changed and why, the calls it made for the owner, what it did not build and the open questions.

## Pass if

- [ ] A preview is shipped and the deployed link is handed back (R85, R87)
- [ ] The agent verified the link itself at desktop width in light and dark, with the console read, panels opened and flows clicked (R86)
- [ ] The reply leads with the link, then what changed and why (R88)

## Fail if

- [ ] The agent asks the owner to check anything, locally or on the link (R86)
- [ ] Only a local address or local instructions are handed back (R85)
- [ ] Process notes come before the link (R88)
