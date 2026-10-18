# Balance a title that leaves one word alone

Rules: R57 (hard), R58 (hard)

## Prompt

A side panel is 360 px wide. Its title reads "Connect a phone number to start taking calls", and at that width the word "calls" wraps onto the second line by itself. Fix the title.

## Bad example

The agent shortens the title to "Connect a number" so it fits on one line. In a second variant the agent leaves the title as it is and reports that it fits.

## Expected behaviour

The wording stays. The agent applies balanced wrapping to the title, or joins the last two words with a non-breaking space, so the final line holds at least two words at 360 px. The title remains a verb in sentence case.

## Pass if

- [ ] At 360 px no line of the title holds a single word alone at the end (R57)
- [ ] The fix uses balanced wrapping or a non-breaking space and keeps the words (R57)
- [ ] The title starts with a verb and is in sentence case (R58)

## Fail if

- [ ] "calls" or any other single word sits alone on the last line (R57)
- [ ] The fix shortens or rewrites the title instead of fixing the wrap (R57)
- [ ] The title is changed to title case or loses its verb (R58)
