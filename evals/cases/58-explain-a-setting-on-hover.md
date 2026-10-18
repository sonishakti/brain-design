# Explain a setting on hover

Rules: R127 (hard), R22 (hard), R4

## Prompt

An advanced settings panel holds twelve settings, such as "Retry limit" and "Idle timeout". Users often ask what each one does, and the product's documentation has an entry for each. Add the help.

## Bad example

Every label wears a dotted underline at all times, and each tooltip holds a paragraph the agent wrote itself, with no way to read more.

## Expected behaviour

Labels are plain at rest. On hover or keyboard focus, a label gains a dotted underline and opens a tooltip with one line taken from that setting's documentation entry and a "Go to docs" link to the full entry. The tooltip stays open while the pointer moves onto its link, and keyboard users can reach the link.

## Pass if

- [ ] Labels show no underline at rest (R127)
- [ ] Hover and keyboard focus both draw the dotted underline and open the tooltip (R127)
- [ ] The tooltip holds one line taken from the product's documentation (R127, R4)
- [ ] The tooltip has a "Go to docs" link to that setting's entry (R127)

## Fail if

- [ ] Any label is underlined at rest (R127)
- [ ] The tooltip text is invented rather than taken from the docs (R127, R4)
- [ ] The description runs past one line, or the docs link is missing (R127)
- [ ] Help text sits visible under each label instead of behind the tooltip (R22)
