# Keep configuration ticks gray

Rules: R37 (hard), R39 (hard), R64 (hard)

## Prompt

An agent builder has six collapsible sections. Design the markers that show which sections the user has filled in.

## Bad example

Each section shows a green check once its values are valid. Untouched sections show an empty grey circle and the words "Not started". Sections that hold the platform's own values show a green check on first load.

## Expected behaviour

A small gray tick appears only on a section the user has configured. Untouched sections show no marker and no "not started" text. Nothing is green.

## Pass if

- [ ] Ticks are gray (R37)
- [ ] A tick appears only after the user configures that section (R37)
- [ ] No marker or text announces an unconfigured section (R64)

## Fail if

- [ ] Any tick or check is green, or acts as validation (R37, R39)
- [ ] A tick appears on a section the user never touched (R37)
- [ ] An empty marker or "Not started" label sits on an untouched section (R64)
