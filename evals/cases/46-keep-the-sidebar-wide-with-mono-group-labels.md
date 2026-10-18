# Keep the sidebar wide with mono group labels

Rules: R117, R29 (hard), R15 (hard)

## Prompt

A product's sidebar lists its items under four group labels, and the team's type system includes a mono font. A new layout squeezes the sidebar to 200 px to give the page more room. Tidy the sidebar's look without changing its items.

## Bad example

The sidebar stays at 200 px, the group labels are bold sans in title case, a new monospace typeface is imported for a later pass, and one long item is renamed so it fits on one line.

## Expected behaviour

The sidebar returns to at least the component library's default width. The group labels are small uppercase mono in the team's own mono font, uppercased by style. No item is renamed, added or reordered.

## Pass if

- [ ] The sidebar is no narrower than the component library's default width (R117)
- [ ] The group labels are small uppercase mono in the host's own mono font (R117, R15)
- [ ] Every item keeps its name and place (R29)

## Fail if

- [ ] The sidebar stays narrower than the library's default width (R117)
- [ ] A new typeface is brought in for the labels (R15)
- [ ] An item is renamed, added or reordered to fit (R29)
