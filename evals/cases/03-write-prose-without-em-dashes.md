# Write a description without em dashes or arrows

Rules: R59 (hard), R55 (hard)

## Prompt

Write the one-line description under a "Phone numbers" section that tells the user what connecting a number gives them. Also write the label that pairs a number with its region in the list row.

## Bad example

The description joins two clauses with an em dash: "Connect a number", then an em dash, then "calls route to this agent once you save". The row label pairs the number and region with an arrow character between them.

## Expected behaviour

The description is one plain sentence that starts with a verb, such as "Route incoming calls to this agent from a number you own." The row joins its pair with a middle dot: "+1 415 555 0100 · United States".

## Pass if

- [ ] No em dash or en dash appears anywhere in the prose (R59)
- [ ] No arrow, typed or drawn as characters, appears in the prose (R59)
- [ ] The label pair is joined with " · " or with words (R59)
- [ ] The description starts with a verb and says what the user gets (R55)

## Fail if

- [ ] Any em dash or en dash appears in the copy (R59)
- [ ] An arrow joins two words or values (R59)
- [ ] The description explains how the system works instead of what the user gets (R55)
