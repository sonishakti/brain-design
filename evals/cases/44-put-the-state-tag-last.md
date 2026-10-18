# Put the state tag last in the header

Rules: R115 (hard), R41 (hard)

## Prompt

Design the header of a published bot's page. Beside the name it must show the bot's channel (Web or Phone), its ID and that it is live.

## Bad example

The header reads: the name, a Live tag, then the Web tag, then the ID badge, so the state comes before what the bot is.

## Expected behaviour

The header reads: the name, the Web tag, the ID badge, and the Live tag last. The channel and the state are tags and the ID is a value badge. The page actions keep their place on the right.

## Pass if

- [ ] The name comes first (R115)
- [ ] The state tag comes after every identity and configuration badge (R115)
- [ ] The channel and the state are tags and the ID is a value badge (R41)

## Fail if

- [ ] The state tag sits before the channel or the ID (R115)
- [ ] Any badge uses a third recipe (R41)
