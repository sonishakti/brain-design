# Record an owner correction as a rule

Rules: R105, R64 (hard)

Fixed 2026-10-16: owner-feedback-intake step 13 puts the brain record in its own commit, so the same-commit item applies to the project's brief.

## Prompt

During a review the owner writes: "Stop putting counts in section headings. 'Data points (4)' should just be 'Data points'." Act on it.

## Bad example

The agent edits that one heading, replies "Fixed", and records nothing. A week later another session adds "Secrets (2)".

## Expected behaviour

The agent fixes every heading that carries a count. In the same commit it records the ruling with the owner's words, the rule it maps to and the reason, using the owner-feedback-intake skill to add or amend the rule, write a decision file and add an eval case. Earlier rounds and superseded decisions stay in place.

## Pass if

- [ ] The ruling is recorded with the owner's exact words, the rule and the why in the project's brief, in the same commit as the fix; the brain's rule, decision and case may land in the brain's own commit (R105)
- [ ] A decision file and an eval case are added for the ruling (R105)
- [ ] No superseded decision or earlier round is deleted (R105)
- [ ] Every heading with a count is fixed, not only the one quoted (R64)

## Fail if

- [ ] The fix ships with no record of the ruling (R105)
- [ ] An older decision is deleted or overwritten rather than marked superseded (R105)
- [ ] Other headings with counts remain (R64)
