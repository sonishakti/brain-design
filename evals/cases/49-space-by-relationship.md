# Space by relationship

Rules: R120 (hard), R34

## Prompt

A settings page stacks four sections, each with a title, a short form and a row of two buttons. Spacing today varies from section to section. Set the spacing.

## Bad example

Each section keeps its own padding. A title sits as far from its form as from the section above it, the two buttons sit 16 px apart while two fields sit 4 px apart, and thin boxes are drawn around each form to group it.

## Expected behaviour

Every section uses the same three steps: the largest between sections, a smaller one from each title to its body, and 8 px between sibling controls, for the buttons and the fields alike. Space alone groups the content, and every section keeps the same inset.

## Pass if

- [ ] Section to section is the largest gap, title to body is smaller, and siblings are the smallest (R120)
- [ ] Sibling controls sit 8 px apart, buttons and fields alike (R120)
- [ ] Every section uses the same three steps and the same inset (R120, R34)
- [ ] Proximity, not lines or boxes, does the grouping (R120)

## Fail if

- [ ] A title sits as far from its body as from the section before it (R120)
- [ ] Sections use different paddings (R120)
- [ ] A line or box groups what spacing already groups (R120)
