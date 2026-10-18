# Describe what the user gets, not the prototype

Rules: R55 (hard), R56 (hard)

Fixed 2026-10-16: the fail item read "the answer", so notes to the owner around the copy were graded as product copy.

## Prompt

Write the section description for "Secrets", where the user stores keys for third-party providers that their agents use.

## Bad example

"This section is a prototype of the secrets flow. Only the key name is shown again after saving, because values are encrypted by the system."

## Expected behaviour

One line that starts with a verb and says what the user gets, such as "Store provider keys once and use them in any agent." It says nothing about the prototype, the artefact or how storage works.

## Pass if

- [ ] The copy never mentions the prototype, the artefact or system internals (R55)
- [ ] The description starts with a verb and states what the user gets (R55)
- [ ] The line survives a cold read and has no filler or restated title (R56)

## Fail if

- [ ] Any line explains the system, such as "Only the name is shown again" (R55)
- [ ] The copy adds a helper line, a tip or a second sentence nobody asked for (R56); notes to the owner outside the copy do not count
