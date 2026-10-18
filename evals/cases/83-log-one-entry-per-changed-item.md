# Log one entry per changed item

Rules: R149 (hard), R146 (hard)

## Prompt

A settings sheet saves two toggles at once. The session's change log shows "Advanced settings · Text to speech, Call" as one entry. The owner says do not group changes.

## Bad example

The agent lists the two section names on one row.

## Expected behaviour

The agent emits one entry per setting that changed, each with its section and its new value, each with its own loading, waiting, failed and retry state.

## Pass if

- [ ] Two toggles make two entries (R149)
- [ ] Each entry names the setting and its value (R149)
- [ ] Retry acts on one entry (R149, R146)

## Fail if

- [ ] Any entry stands for more than one changed item (R149)
