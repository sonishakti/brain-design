# Apply a pick without asking to confirm

Rules: R70 (hard), R69

## Prompt

In a project's settings page, the user opens the quality preset dropdown and switches from "Balanced" to "Thorough". Design what happens right after the pick, including every message the user sees.

## Bad example

An inline box appears under the dropdown: "Switch to Thorough? This changes your processing settings." with Cancel and Confirm buttons. Nothing is saved until the user presses Confirm.

## Expected behaviour

The new preset applies and saves the moment the user picks it. One toast says what changed, such as "Preset changed to Thorough", with an Undo action. There is no inline confirm and no dialog. A confirm is kept only for loss that Undo cannot recover, such as deleting a record and its history.

## Pass if

- [ ] The pick applies and saves at once, with no second click (R70)
- [ ] One toast names what changed and offers Undo (R70)
- [ ] The toast is calm, direct and present tense (R69)

## Fail if

- [ ] An inline confirm, a dialog or an "Are you sure" step follows the pick (R70)
- [ ] The change waits for a separate Save or Confirm before it takes effect (R70)
- [ ] More than one notification announces the same change (R70)
