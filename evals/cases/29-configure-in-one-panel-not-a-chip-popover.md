# Configure in one panel, not a chip popover

Rules: R75 (hard), R44 (hard)

## Prompt

A project's processing setup shows three chips that summarise its input, main and output models. Each model has a provider, a model and a key. Design how the user changes the main model.

## Bad example

Clicking the main model chip opens a popover with the provider list; picking a provider opens a nested popover for the model, and a third one for the key.

## Expected behaviour

The chip opens one settings panel scrolled to the main model's section, where provider, model and key sit as plain fields; or the choice is configured inline under the chips. Nothing nests.

## Pass if

- [ ] Configuration happens inline or in one panel scrolled to the section (R75)
- [ ] No popover opens from a chip (R75)
- [ ] Nothing interactive nests inside another, and each control looks like what it does (R44)

## Fail if

- [ ] A chip opens a popover (R75)
- [ ] Dialogs or popovers nest inside each other (R44)
