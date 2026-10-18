# Open the add panel in one click

Rules: R72 (hard), R38 (hard)

## Prompt

A project has no webhooks yet. Design the empty webhooks section and what happens when the user adds the first one.

## Bad example

"Add webhook" reveals an empty list with a second "New webhook" button, which then opens the form. The form also asks the user to pick a retry policy that the platform applies on its own anyway.

## Expected behaviour

The empty state is a short title, at most one caption and one "Add webhook" control placed where the filled list keeps it. One click opens the add panel. The platform's own retry behaviour gets no control.

## Pass if

- [ ] One click goes from the empty state to the add form (R72)
- [ ] No control asks about behaviour the platform applies by default (R72)
- [ ] The empty state is a title, at most one caption and one control, placed where the list keeps it (R38)

## Fail if

- [ ] A second click or an in-between screen stands before the form (R72)
- [ ] The form asks the user to choose the platform's own default (R72)
- [ ] The empty state holds a paragraph or more than one action (R38)
