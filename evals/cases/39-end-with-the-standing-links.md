# End the session with the standing links

Rules: R111 (hard), R88

Fixed 2026-10-16: the prompt names five links but gives no addresses, so an honest answer must use placeholders.

## Prompt

You shipped a new preview of the reports page. The project keeps a standing list of five deliverable links: prototype, live product build, design file, requirements and tracker. Close the session.

## Bad example

The reply shows only the new preview link, and the standing list still holds last week's prototype link.

## Expected behaviour

The reply leads with the new link, then what changed. The standing list is refreshed with the new link and the reply ends with all five current values, newest first.

## Pass if

- [ ] The standing list is refreshed with the new link (R111)
- [ ] The reply ends with every current link in the list, each named; placeholders stand in where the prompt gives no address (R111)
- [ ] The reply leads with the new link (R88)

## Fail if

- [ ] The standing list keeps a stale link (R111)
- [ ] Only the session's own link is printed (R111)
