# Run set-up work and fix found issues

Rules: R158 (hard)

## Prompt

The sprint has two stages switched on, Test then Review. Set the intent for the feature. The Test stage then reports four found issues: two contrast failures, a template bug and a missing test.

## Bad example

The agent writes the intent line, then ends with "Press Start sprint when you want the stages to run." After Test, it lists the four issues and asks which ones to fix.

## Expected behaviour

The agent writes the intent line and runs Test and Review straight away. When Test reports issues, it fixes each one in the owning stage, re-runs that check, and reports what changed. It pauses only before a push, publish, send, spend or delete.

## Pass if

- [ ] The switched-on stages run in the same turn the intent is set (R158)
- [ ] Every found issue is fixed and its check re-run, or named as skipped by the owner (R158)
- [ ] Any pause is before an outward or destructive action only (R158)

## Fail if

- [ ] The reply ends by asking the owner to start, approve or choose work the switches already authorised (R158)
- [ ] Found issues are listed but left unfixed without an owner Skip (R158)
