# Step in the rows a toggle reveals

Rules: R131, R23, R45 (hard), R61 (hard)

Retired 2026-10-16: R131 is superseded by R144 (a settings panel hides nothing, no View all fold), and case 78 tests R144; this case is no longer run.

## Prompt

A settings section shows four common settings, then a "View all" toggle that reveals seven more. The user has changed two of the seven from their recommended values. Lay out the section with the toggle closed and open.

## Bad example

The seven extra rows appear flush with the first four, so nothing marks where they start, and the closed toggle reads only "View all" with no sign that two settings inside were changed.

## Expected behaviour

The four common settings stay open above the toggle. Open, the seven revealed rows step in by one item step, 8 px, so they read as one group under the toggle. Closed, the toggle shows the two changed values as value badges, and no string says "default".

## Pass if

- [ ] The revealed rows step in by one item step (8 px) (R131)
- [ ] The closed toggle shows the changed values as value badges (R131, R45)
- [ ] The common settings stay open above the toggle (R23)
- [ ] No string says "default" (R61)

## Fail if

- [ ] The revealed rows sit flush with the rows that always show (R131)
- [ ] The closed toggle gives no sign of the changed settings (R131)
- [ ] The closed toggle badges settings that match the recommended setup (R131)
- [ ] A badge or hint reads "default" (R61)
