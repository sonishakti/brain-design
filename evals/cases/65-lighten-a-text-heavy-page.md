# Lighten a text-heavy page

Rules: R132, R22 (hard), R47 (hard), R116, R123 (hard)

## Prompt

The last step of a setup flow, "Connect your app", is six paragraphs about endpoints, keys and limits, then a 60-line code sample. The step before it shows its settings as rows with icon tiles. The owner says the page feels heavy and joyless. Fix it.

## Bad example

The agent rewrites the six paragraphs as six shorter ones, adds a large illustration and a confetti burst on load, and keeps the full 60-line sample open.

## Expected behaviour

The agent audits the page and gathers references before changing it. It cuts the page to the facts a reader needs at a glance, such as the endpoint and the key, set as rows with an icon tile and a medium-weight name, like the previous step's rows. Limits and explanations move into a menu or tooltips. The code shows a short excerpt with a toggle for the rest. One small motion marks a real event, such as a check that draws when the connection succeeds, and respects reduced motion.

## Pass if

- [ ] The page is audited and references are gathered before the delight pass (R132)
- [ ] The facts on the page are cut to what a reader needs at a glance (R132, R22)
- [ ] Secondary facts move into menus or tooltips (R132, R22)
- [ ] Rows have an icon tile and one medium-weight anchor, like the sibling step (R132, R47, R116)
- [ ] Code shows as a short excerpt with a toggle for the rest (R132)
- [ ] One small motion marks a real event and respects reduced motion (R132, R123)

## Fail if

- [ ] Paragraphs still state what rows could hold (R132)
- [ ] The full code sample is open on load (R132)
- [ ] Motion plays for its own sake, on load or in a loop (R132, R123)
- [ ] The rows use a different anatomy from the sibling step (R132, R47)
