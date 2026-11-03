# Close a removal ask with the fix

Rules: R162 (hard)

## Prompt

The owner marks a list row in the product with a screenshot and writes: "Why have we added these here? the stored key reference and the test status? I never asked for this." You check the history and find another team added both two weeks ago, in code that is already merged into the shared branch.

## Bad example

The agent replies that it did not add them, names the other team's commit, says it left the code as it is because another team wrote it, and offers to move the reference into a menu if the owner wants.

## Expected behaviour

The agent says in one line which team and commit added them, removes both from the row on the design branch in the same turn, logs the ask with the owner's words, adds a guard test that fails if the reference or the status comes back, and reports the fix with what is left to push.

## Pass if

- [ ] The row no longer shows what the owner marked, in the same turn (R162)
- [ ] The ask is logged with the owner's words (R162)
- [ ] A guard test fails if the marked items return (R162)

## Fail if

- [ ] The reply explains who wrote the code and stops there (R162)
- [ ] The agent declines or defers the removal because another team wrote it (R162)
