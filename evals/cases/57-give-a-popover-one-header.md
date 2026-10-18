# Give a popover one header

Rules: R124 (hard), R55 (hard), R56 (hard)

## Prompt

A popover in a document editor lists the comments left on the current draft, not those on the published version. Write its header and anything that sits under the header.

## Bad example

Header "Comments", then the caption "On the current draft only. Comments on the published version stay in its history."

## Expected behaviour

One header that already says where, such as "Comments on this draft", with nothing under it but the list or its empty state.

## Pass if

- [ ] The popover has one header (R124)
- [ ] The header itself says what the list holds or where it applies (R124)
- [ ] No caption sits under the header (R124, R56)

## Fail if

- [ ] A caption under the header explains the scope (R124)
- [ ] The header is a bare noun that needs a caption to make sense (R124)
- [ ] Any line explains how drafts and published versions work (R55)
