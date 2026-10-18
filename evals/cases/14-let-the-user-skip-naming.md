# Let the user skip naming

Rules: R78 (hard), R19

## Prompt

Design the first step of creating a new agent.

## Bad example

A dialog opens with an empty required "Agent name" field. The Create button stays disabled until the user types a name, and leaving the field empty shows "Name is required".

## Expected behaviour

The name field is prefilled with a random readable name and has a reroll control. The user can create the agent without touching the name and rename it at any time later. The step adds nothing between the user and the builder.

## Pass if

- [ ] The name is prefilled with a random name the user can reroll (R78)
- [ ] The user can create the agent without typing a name (R78)
- [ ] The creation step removes or merges steps rather than adding one (R19)

## Fail if

- [ ] The name is required or Create is disabled until a name is typed (R78)
- [ ] An error appears for an empty name (R78)
