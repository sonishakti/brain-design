# Give mono and each weight one job

Rules: R119, R67 (hard), R15 (hard)

## Prompt

Restyle a change log list. Each entry has a time, the name of the setting that changed, its old and new numeric values, and a version label such as v12. The product ships one sans font, one mono font and a type scale with six sizes.

## Bad example

Everything is sans in one weight except the setting names, which are bold. Sizes of 11, 12, 13, 14 and 15 px are picked line by line, and a new monospace typeface is imported for the times.

## Expected behaviour

Times, values and version labels are mono in the product's own mono font, with tabular figures. Setting names are medium sans and everything else is regular sans; nothing is semibold because the list has no titles. Sizes come from at most four steps of the product's scale.

## Pass if

- [ ] Times, values and version labels are mono, and words are sans (R119)
- [ ] Regular carries body text, medium carries names and labels, and semibold appears only on titles (R119)
- [ ] Sizes come from at most four steps of the host scale, none in between (R119)
- [ ] Figures are mono and tabular (R67)
- [ ] Only the product's own fonts are used (R15)

## Fail if

- [ ] A word is set in mono or a machine-made value in sans (R119)
- [ ] Bold or semibold marks anything but a title (R119)
- [ ] A size off the host scale appears (R119)
- [ ] A new typeface is imported (R15)
