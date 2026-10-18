# Keep a sub-task on the page

Rules: R71 (hard), R24 (hard), R76 (hard)

Fixed 2026-10-16: the pass item asked for a dialog or side panel only, while R24 asks for the input in the key field and R71 bans only leaving the page.

## Prompt

While setting up a project, the user switches on "Bring your own key" for a provider. No key is saved yet. Design how the user adds the key.

## Bad example

A "Manage secrets" link sends the current tab to a separate secrets page. After saving the key there, the user has to find the way back to the setup page, and unsaved edits there are gone.

## Expected behaviour

The key field sits inside the provider's configuration. Its "Add your key" action opens the key input in place in the field, or a dialog or side panel on the same page. After saving, the field shows the key as saved without revealing the value, and the setup page keeps every edit. A full management page, if linked at all, opens in a new tab.

## Pass if

- [ ] Adding the key happens on the setup page: in the key field itself, a dialog or a side panel (R71, R24)
- [ ] The key is asked for in the key field where it is used (R24)
- [ ] The saved key shows as saved and never shows its value (R76)
- [ ] Any link to a full management page opens in a new tab (R71)

## Fail if

- [ ] The current tab navigates away from the setup page for the sub-task (R71)
- [ ] Setup edits are lost on the round trip (R71)
- [ ] The key is requested in a free-standing section away from the field that needs it (R24)
