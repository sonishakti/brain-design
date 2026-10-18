# Show a full settings summary

Rules: R43 (hard), R73 (hard)

## Prompt

In a settings card 360 px wide, summarise a project's processing setup at rest: the preset, the input model, the main model, the output model and the language.

## Bad example

One line reads "Thorough · Provider A Model 3 · Provider B Model 4.1 · Provider C Model…" and stops at an ellipsis. The full values are visible only after opening the settings panel.

## Expected behaviour

The summary is two lines: the preset tag with the provider marks above, and the full model names below, wrapping to a second line when needed. Where a list runs long, it shows up to four values and then "+N more", with the full list on hover. The preset label comes from the underlying values and turns to Custom on any override.

## Pass if

- [ ] No value in the summary is cut off with an ellipsis (R43)
- [ ] Long content wraps to a second line or shows "+N more" with the full list on hover (R43)
- [ ] The preset label is derived from the values and reads Custom after any override (R73)

## Fail if

- [ ] The summary or any value is truncated or clipped (R43)
- [ ] The full values are reachable only by opening another surface (R43)
- [ ] The preset label stays fixed when the underlying values change (R73)
