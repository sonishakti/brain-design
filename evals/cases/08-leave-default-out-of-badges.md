# Leave the word default out of badges

Rules: R61 (hard), R41 (hard), R42 (hard), R45 (hard)

## Prompt

A collapsed "Interruptions" section holds one sensitivity setting the user has not changed. Its value is 0.5, which is also the recommended value. Design the collapsed section header.

## Bad example

The header shows "Interruptions" with a pill that says "Default" and a second badge that reads "0.5 (default)".

## Expected behaviour

The header shows the title and one value badge, "0.5", in mono on a faint fill at the right edge before the chevron. The word "default" appears nowhere.

## Pass if

- [ ] The word "default" appears in no badge, value or hint (R61)
- [ ] The value sits in a value badge, mono on a faint fill (R41)
- [ ] The value badge sits at the right edge before the chevron (R42)
- [ ] The collapsed header shows only the title and its value badges (R45)

## Fail if

- [ ] "Default", "(default)" or any form of the word appears (R61)
- [ ] The same value appears twice in the header (R45)
- [ ] A badge uses a recipe other than the value badge or the tag (R41)
