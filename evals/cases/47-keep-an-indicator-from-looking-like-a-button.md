# Keep an indicator from looking like a button

Rules: R118 (hard), R44 (hard)

## Prompt

A test panel's header shows how many changes the user has made this session. Hovering it shows a tooltip that lists them, and clicking it does nothing. Design the indicator at rest, beside the panel's Reset and Close buttons.

## Bad example

The indicator is an outline button reading "3 changes", with a border, a fill on hover and a pointer cursor, the same as Reset beside it.

## Expected behaviour

The indicator is plain text with a small icon and no border or button fill, so it reads as information next to the real buttons. The tooltip still appears on hover. If a part of it opened a panel, only that part would look pressable.

## Pass if

- [ ] The indicator wears no button border or fill (R118)
- [ ] It looks clearly different from the buttons beside it (R118, R44)
- [ ] The tooltip alone does not make it look pressable (R118)

## Fail if

- [ ] The indicator matches the look of a button (R118)
- [ ] A chip that opens nothing draws a border (R118)
- [ ] Its look promises a click that does nothing (R44)
