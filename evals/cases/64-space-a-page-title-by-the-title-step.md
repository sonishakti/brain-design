# Space a page title by the title step

Rules: R120 (hard), R121

## Prompt

A list page has a title, a one-line description, a toolbar with search and filters, then a table. The surface uses 32 px between sections, 16 px from a title to its body and 8 px between siblings. Set the gap between the description and the toolbar.

## Bad example

The description sits 32 px above the toolbar, the same as the gap between two sections, so the title block floats apart from the list it names.

## Expected behaviour

The title block (the title and the description) sits 16 px, one title step, above the toolbar, and space alone separates them.

## Pass if

- [ ] The title block sits one title step (16 px) above the toolbar (R120)
- [ ] The gap is smaller than the gap between sections (R120)
- [ ] Space, not a line, separates the title block from the toolbar (R121)

## Fail if

- [ ] The title block sits a section step or more above its first toolbar (R120)
- [ ] A hairline is drawn under the title block (R121)
