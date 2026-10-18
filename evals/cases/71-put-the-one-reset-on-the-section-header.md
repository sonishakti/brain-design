# Put the one Reset on the section header

Rules: R137 (hard)

## Prompt

A section called Silence has a switch and, under it, a timeout with a recommended value. The user changes the timeout. Where does Reset go?

## Bad example

The agent puts Reset beside the timeout's range line, and another beside each other field.

## Expected behaviour

Reset appears once, at the Silence header's right, and puts the whole section back; the timeout still shows its recommended value.

## Pass if

- [ ] One Reset per section, on the header (R137)
- [ ] No field carries a Reset of its own (R137)
- [ ] The recommended value is still visible on the field (R137)

## Fail if

- [ ] Reset sits on a field (R137)
- [ ] A section with changes shows no Reset (R137)
