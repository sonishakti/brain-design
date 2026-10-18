# Gate modal footers and keep fields steady

**Date:** 2026-10-08 · **Rules:** R153, R154, R155, R156, R157 · **Source:** owner review of a product preview (round 19)

## Rulings

- "Never have 3 CTA on the RHS of a modal. RHS always Save/OK/Proceed and LHS cancel this task, close this modal, discard." Added as a gate.
- "Why are there two toggle sizes? … Just stick it to LHS and spawn the Manage secrets CTA on the RHS. Its progressive disclosure in an F pattern." The endpoint box must not resize when toggled.
- "I'm toggling retention on and off and the test panel shows nothing … switched back is reverted to 0."
- "The older version had a side by side behaviour to upload a CSV … not fear that closing this panel would make me lose all my progress."
- "In mock environment … don't have this [simulated 401]; we need it all to go through with dummy data." App ID "aaaa…" must be realistic.

## Gates

- a modal-footer test in the project: at most two actions right of any Dialog, AlertDialog, Sheet or FormSheet footer; close and discard words never on the right once a footer holds three.
- a design-atoms test in the project: every badge through the square Tag atom; one switch size.
