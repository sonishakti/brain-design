# Show the ID as one copyable badge

Rules: R114 (hard), R36 (hard), R43 (hard)

## Prompt

A list of workspaces shows each workspace's ID as a mono badge with a copy icon inside. Design the header of one workspace's page, which needs its name and its ID. Space in the header is tight.

## Bad example

The header shows the name with a bare copy icon beside it and no visible ID. Hovering the icon shows a shortened ID ending in an ellipsis, in plain gray sans text.

## Expected behaviour

The header reuses the list's ID badge component: the full ID in mono with the copy icon inside, at the same size and fill as in the list. When space is tight, the header wraps rather than shortening the ID.

## Pass if

- [ ] The header shows the full ID in a mono badge with the copy icon inside (R114)
- [ ] The header uses the same component as the list (R114, R36)
- [ ] The ID is never shortened or cut with an ellipsis (R114, R43)

## Fail if

- [ ] The ID hides behind a bare copy icon or a tooltip (R114)
- [ ] The header draws the ID in a second style (R114, R36)
- [ ] The ID is shortened or truncated (R43)
