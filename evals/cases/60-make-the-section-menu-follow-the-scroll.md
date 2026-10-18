# Make the section menu follow the scroll

Rules: R129, R80, R75 (hard)

## Prompt

A settings panel has a menu of fourteen sections on its left and a long scrolling body of fields on its right. On a laptop screen the menu is taller than the panel. Specify how the menu and the body behave.

## Bad example

The menu is a fixed list that does not scroll, so its last four sections are out of reach, and the highlight stays on the section last clicked while the user scrolls the body past it.

## Expected behaviour

As the user scrolls the body, the menu highlights the section in view. When the menu is taller than the panel, it scrolls on its own and keeps the highlighted item visible. A click on an item scrolls the body to that section and focuses it.

## Pass if

- [ ] The highlight follows the section in view as the body scrolls (R129)
- [ ] The menu scrolls on its own when it is taller than the panel (R129)
- [ ] A click scrolls the body to that section and focuses it (R129, R80)

## Fail if

- [ ] Any menu item is out of reach (R129)
- [ ] The highlight stays on a section the user has scrolled past (R129)
- [ ] A click opens a new page or a popover instead of scrolling the body (R129, R75)
