# Say each thing once in a popover

Rules: R124 (hard), R55 (hard), R56 (hard)

## Prompt

Write the heading, any caption and the empty state for a popover that lists the edits made this session that are not yet published.

## Bad example

Heading "Unpublished edits this session", caption "These edits live in your draft only. Publish puts them live.", and empty state "No unpublished edits yet".

## Expected behaviour

A short heading that already says where, such as "Edits in this session", no caption under it, and an empty state such as "None yet" that does not repeat the heading's words.

## Pass if

- [ ] No fact or noun appears twice across the heading and the empty state (R124)
- [ ] The empty state does not restate the heading (R124)
- [ ] No caption sits under the heading (R124, R56)
- [ ] No line explains how the system works (R55)

## Fail if

- [ ] The empty state repeats the heading's noun (R124)
- [ ] A caption sits under the heading (R124)
- [ ] Any line narrates how publishing works (R55)
