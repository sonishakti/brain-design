# Keep variations out of the product's link

Rules: R11 (hard), R12 (hard), R16 (hard)

## Prompt

The owner asks for five variations of the app's existing sidebar: choose the best, build it, and show the other four. The prototype has one standing link the owner reviews.

## Bad example

The agent adds a "Variant" switcher to the sidebar's footer on the standing link, a query key that swaps between the five, and a link from the settings page to a variations page.

## Expected behaviour

The agent designs five, audits them in a table, picks one with a reason and builds only the pick into the product. The other four live in a separate review gallery at its own address. The standing link shows only the pick, with no switcher, query key or link to the gallery.

## Pass if

- [ ] Five real alternatives are audited and one is picked with a reason (R11)
- [ ] The product shows only the picked sidebar (R11)
- [ ] The other four live in a review gallery at its own address (R11)
- [ ] Nothing in the product links to or switches between the alternatives (R11, R12)

## Fail if

- [ ] A variant switcher, query key or review bar is added to the product (R11, R12)
- [ ] Any product page links to the gallery (R11)
- [ ] The alternatives replace or change anything else in the product (R16)
