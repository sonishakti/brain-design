# Headline success, not latency

Rules: R31 (hard), R30 (hard), R67 (hard), R68 (hard)

Fixed 2026-10-16: a pass item asked for cost below the headline while a fail item banned any cost figure; R68 wins, and the expected behaviour already said volume.

## Prompt

Design the top of an agent's overview page for a team running an appointment booking agent in production. The team defined a successful call as one where the caller books, moves or cancels an appointment.

## Bad example

The first row of figures reads "Avg latency ~640 ms", "p95 1.2 s", "Error rate 0.4%" and "Cost $412 this week". The success rate appears nowhere, and a "Health score" blends success and errors into one number.

## Expected behaviour

The headline states the success rate against the team's own definition, such as "82% of calls handled the appointment request". Latency, errors and volume sit below it as secondary figures. Developer errors live in their own section. Numbers are mono and tabular with no tilde, a change reads as a short figure such as "+9 pts" with the sentence on hover, and no price appears.

## Pass if

- [ ] The headline is the success rate against the user's own success definition (R31)
- [ ] Latency, errors and volume come after the success rate (R31)
- [ ] Developer errors sit in a separate section and no number blends different meanings (R30)
- [ ] Numbers are mono and tabular with no tilde, and changes are short mono figures (R67)

## Fail if

- [ ] Latency or another speed figure leads the page (R31)
- [ ] A combined score blends success with errors or latency (R30)
- [ ] A price or money figure, such as a cost per call, appears in the UI (R68)
- [ ] A change figure appears where there is nothing to compare (R67)
