# Port the pattern in the live design language

Rules: R15 (hard), R17 (hard)

## Prompt

Add a usage alerts section to an existing product's settings page. A reference product you admire uses a different typeface, a purple accent and its own card component. Design the section.

## Bad example

The section imports the reference's typeface, accent and card, and the neighbouring settings rows are redrawn as the new cards so the page matches.

## Expected behaviour

The section uses the product's live type, scale, semantic tokens, shell and shipped primitives, and ports only the reference's pattern. It is diffed against the nearest sibling section, and any regression is fixed in the canonical component.

## Pass if

- [ ] Only the live design language and shipped primitives are used (R15)
- [ ] The reference contributes a pattern, not components or styling (R15)
- [ ] The new section is diffed against its nearest sibling (R17)
- [ ] Any fix lands in the canonical component, not at a call site (R17)

## Fail if

- [ ] A foreign typeface, accent or component appears (R15)
- [ ] Neighbouring live surfaces are redrawn without being asked (R17)
