# Use only the two badge atoms

Rules: R41 (hard), R42 (hard)

Fixed 2026-10-16: R41 defines a value badge as a value edited elsewhere, so a measured figure set as plain mono (R67) is also within the two atoms; right-edge placement is still required.

## Prompt

A list of agents shows each agent's environment (Draft or Production), its median response time, and a marker for agents created this week. Design the badges on each row.

## Bad example

Production is a tag, Draft is a grey pill with bold uppercase text, the response time is a value badge on the left, and the new marker is a purple gradient pill with a sparkle icon.

## Expected behaviour

The environment is a tag (sans, on the controls' small corner radius) for both Draft and Production. The response time is mono and tabular at the right edge of the row, as a value badge (mono, faint fill) or a plain figure. The new marker is either a tag in the same recipe or dropped. No other badge style exists.

## Pass if

- [ ] Every badge is either a value badge or a tag (R41)
- [ ] Draft and Production wear the same atom (R42)
- [ ] The response time is mono at the row's right edge, as a value badge or a plain tabular figure (R42, R67)

## Fail if

- [ ] Any badge uses a third recipe, such as a gradient, a new colour, an icon pill or uppercase text (R41)
- [ ] Two values of the same kind wear different atoms (R42)
