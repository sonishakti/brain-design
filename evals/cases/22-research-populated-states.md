# Research populated states, not empty ones

Rules: R9 (hard), R10 (hard), R92

## Prompt

Research how competitors handle importing a contact list for a batch of outbound calls, including what happens when some rows fail validation.

## Bad example

The agent opens a browser first, signs up for four fresh trial accounts and captures each vendor's "No contacts yet" screen. The four shots are unmarked and carry no source.

## Expected behaviour

The agent first checks existing research and boards, then reference-library and docs tools, and uses a browser only for gaps or recent vendor changes. It covers three direct competitors and one indirect one, for the happy path and for failed rows, as screenshots of populated states. Each shot is tagged with its source and marked with thin outlines and short tags that carry a reason.

## Pass if

- [ ] Three direct competitors and one indirect competitor are covered (R9)
- [ ] Both the happy path and the failed rows path are captured with populated data (R9)
- [ ] Existing research is checked first, then reference tools, then a browser for gaps only (R10)
- [ ] Every shot is tagged with its source (R10)
- [ ] Every shot is marked, and each mark carries its reason (R92)

## Fail if

- [ ] Any empty-state capture is counted as research (R9)
- [ ] The agent browses before checking existing research (R10)
- [ ] Shots are unmarked or carry no source (R10, R92)
