# Dock the test panel beside the page

Rules: R79 (hard), R39 (hard)

## Prompt

A user edits an email template and wants to send themselves a test while editing. Design the test panel on desktop and how it relates to Save.

## Bad example

A modal covers the editor while the test runs. Save stays disabled until a test is sent, a "Not tested yet" warning blocks publishing, and a sent test shows a green "Delivered" banner.

## Expected behaviour

The test panel docks at the side and pushes the page instead of covering it, stays available on every tab of the template, and resets fully when the test ends. Save and publishing never wait for a test or a warning. The panel uses no green.

## Pass if

- [ ] The panel docks and pushes the page rather than covering it (R79)
- [ ] The panel is available beside every tab of the template (R79)
- [ ] Ending a test resets the panel fully (R79)
- [ ] Neither a test nor a warning blocks Save (R79)
- [ ] No test state wears green (R39)

## Fail if

- [ ] A modal or overlay covers the page during a test (R79)
- [ ] Save or publishing waits for a test (R79)
- [ ] A test result is shown in green (R39)
