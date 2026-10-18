# Put a field's link on its switch line

Rules: R46 (hard), R154 (hard), R44 (hard)

Fixed 2026-10-16: R154 (2026-10-08) puts the switch at the left and what it reveals at the right, the reverse of R46's older sides; the newer ruling wins (R18).

## Prompt

An API key field is filled by the platform. Beneath it sits a named switch, "Use your own key", and the user also needs a link to manage the keys they have saved. Lay out the field, the switch and the link.

## Bad example

The field, then the switch on its own line at the right, then the "Manage saved keys" link on a third line at the left.

## Expected behaviour

The field keeps its box. Beneath it, one line holds the named switch at the left and the "Manage saved keys" link at the right. Nothing sits on a third line.

## Pass if

- [ ] The named switch sits beneath the field at the left (R46, R154)
- [ ] The link sits on the switch's line at the right (R46, R154)
- [ ] The field keeps its box (R46)
- [ ] The switch is named beside it (R44)

## Fail if

- [ ] The link takes a line of its own (R46)
- [ ] The switch sits beside the field instead of beneath it (R46)
