# Render one flow through one component

Rules: R147 (hard)

## Prompt

A product has a Create secret dialog on its Secrets page and an Add your key dialog inside a builder. The page's dialog gained a Set field; the builder's did not. The owner asks why one feature has two designs.

## Bad example

The agent copies the Set field into the builder's dialog, leaving two components that will drift again.

## Expected behaviour

The agent makes one form inside one dialog, opens it from both doors with the set and the key name as props, lists the flow in the canonical table and adds a guard test that fails when a second form appears.

## Pass if

- [ ] One form component renders behind both doors (R147)
- [ ] Each door passes its context as props, never a copy of the fields (R147)
- [ ] A guard test fails on a second copy (R147)

## Fail if

- [ ] Two components still draw the same flow (R147)
