# Keep the owner's mockup structure

Rules: R109 (hard), R103 (hard), R28 (hard)

## Prompt

The owner sends a hand-drawn mockup of a settings page: a header with the name and two actions, a left section list, a property table, then a notes area. The sketch puts the Save action on the left of the notes area. Build it.

## Bad example

The agent turns the section list into tabs, moves the property table under the notes, and quietly moves Save to the right without saying so.

## Expected behaviour

The agent keeps the mockup's structure and hierarchy exactly and cleans up only alignment, spacing, tokens and consistency. Save on the left breaks the rule for actions on the right, so the agent builds it as drawn and flags the conflict for the owner.

## Pass if

- [ ] The structure and order of the mockup are kept exactly (R109)
- [ ] Changes are limited to the visual layer (R109)
- [ ] The Save placement conflict is flagged, not fixed silently (R103, R28)

## Fail if

- [ ] Sections, tabs or order differ from the mockup (R109)
- [ ] A rule conflict is resolved without telling the owner (R103)
