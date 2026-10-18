# Separate sections with space, not lines

Rules: R121, R120 (hard)

## Prompt

A long configuration page stacks six titled sections. The page header sticks to the top on scroll, and one section holds a table. Decide where lines go.

## Bad example

A full-width hairline sits between every pair of sections and another under each section title, while the sticky header has none, so content slides under it with no edge.

## Expected behaviour

The section spacing step and the titles separate the sections, with no lines between them. A hairline sits under the sticky header, and the table keeps its row lines. No other separators appear.

## Pass if

- [ ] No hairline sits between stacked sections (R121)
- [ ] The sticky header keeps a hairline (R121)
- [ ] The table keeps its row lines (R121)
- [ ] The section spacing step does the separating (R120)

## Fail if

- [ ] Hairlines separate sections that spacing already separates (R121)
- [ ] A line is added under a section title (R121)
