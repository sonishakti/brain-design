# Keep green for what is live

Rules: R39 (hard), R40 (hard)

## Prompt

Design the status area of a test panel where the user talks to a draft agent before publishing it. Cover four states: idle, connecting, in a test call, and a test that went well.

## Bad example

During the test call a pulsing green dot sits beside a green "Connected" label. When the test ends well, a green banner reads "All checks passed".

## Expected behaviour

Every test state is drawn in ink and neutral tones: a neutral dot, a plain "In test call" label and a running timer. A good test ends quietly, with no banner. Green appears only where the agent is published to real users, such as a "Live" tag on the published agent elsewhere in the product.

## Pass if

- [ ] No state in the test panel uses green (R39)
- [ ] Green is used only for something live or published to real users (R39)
- [ ] A good outcome gets no verdict banner (R40)

## Fail if

- [ ] A green dot, label, border or banner marks a test, a preview, a draft or good news (R39)
- [ ] A success banner announces the end of a test (R40)
