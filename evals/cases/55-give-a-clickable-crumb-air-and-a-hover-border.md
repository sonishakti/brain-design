# Give a clickable crumb air and a hover border

Rules: R126, R50 (hard), R118 (hard), R15 (hard)

## Prompt

A page header starts with the current workspace's name and a folder icon; clicking it opens a workspace switcher. The host product's own header already has a control like it. Draw the crumb at rest and on hover.

## Bad example

The folder icon sits 2 px from the name, the crumb has no padding inside its edge, and hover only darkens the text, so the crumb reads as plain text in both states.

## Expected behaviour

The agent copies the host header's recipe first. The crumb has padding inside its edge and clear air between the icon and the name, and hover draws a visible border at 3:1 contrast in light and dark. A read-only badge beside it draws no border.

## Pass if

- [ ] Clear air separates the icon from the label (R126)
- [ ] The crumb has padding inside its edge (R126)
- [ ] Hover draws a visible border at 3:1 contrast in both themes (R126, R50)
- [ ] The recipe comes from the host product's own header (R126, R15)

## Fail if

- [ ] The icon touches or nearly touches the label (R126)
- [ ] Hover shows no border (R126)
- [ ] A read-only indicator beside the crumb gets a border (R118)
