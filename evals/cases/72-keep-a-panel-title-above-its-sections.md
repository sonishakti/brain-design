# Keep a panel title above its sections

Rules: R138 (hard)

Fixed 2026-10-16: R138 was amended on 2026-10-07 so that the same size is fine, and it names no reference library, so the step-up items contradicted it.

## Prompt

A side panel titled Advanced settings holds seven sections, each with a title. Set the type for the panel title and the section titles.

## Bad example

The agent sets the panel title at 14 px medium and the section titles at 14 px semibold, so the sections look heavier than the panel.

## Expected behaviour

The panel title is never lighter or smaller than the section titles: the same size and weight is enough, and a step up (such as 17 px over 14 px) is a taste call to show the owner first.

## Pass if

- [ ] The panel title is the same size and weight as its sections, or larger or heavier (R138)
- [ ] Weights never invert down the hierarchy (R138)

## Fail if

- [ ] A section title is heavier or larger than the panel title (R138)
