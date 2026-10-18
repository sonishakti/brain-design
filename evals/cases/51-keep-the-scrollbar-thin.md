# Keep the scrollbar thin

Rules: R122, R50 (hard)

## Prompt

A side panel with a long list shows the browser's standard scrollbar: a wide gray track with a thick thumb, always visible. Restyle it for the light and dark themes.

## Bad example

The scrollbar is 14 px wide with its track visible at all times and pushes the list inward. In the dark theme the thumb is a faint gray that barely shows.

## Expected behaviour

A thin overlay bar about 6 px wide that takes no width from the list: only the thumb shows at rest, and the track appears on hover. The thumb still reaches 3:1 contrast against its surface in both themes.

## Pass if

- [ ] The scrollbar is a thin overlay about 6 px wide (R122)
- [ ] Only the thumb shows at rest, and the track appears on hover (R122)
- [ ] The thumb reaches 3:1 contrast in light and dark (R50)

## Fail if

- [ ] The scrollbar is chunky or its track is always visible (R122)
- [ ] The scrollbar takes width from the content (R122)
- [ ] The thumb falls under 3:1 in either theme (R50)
