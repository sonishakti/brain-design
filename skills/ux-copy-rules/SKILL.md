---
name: ux-copy-rules
description: Write or audit every user-facing string on a screen (titles, labels, values, actions, errors, empty states, spoken lines) against the copy rules R55 to R69, then run a copy lint before shipping. Use when the user says "write the copy", "review this copy", "what should this say", "fix the wording", "copy pass", "lint the strings", or before any screen is screenshotted or shipped.
---

# Write and audit UI copy

Every string reads cold to someone who arrived a minute ago: labels, values, actions, errors and empty states only.
This skill writes new strings and audits existing ones, deleting filler rather than rewriting it.

## When to use

- Writing strings for a new screen, section, sheet, dialog, empty state or error.
- Reviewing copy on an existing screen, or after any owner note about wording.
- As the last pass before a screenshot, a snapshot ship or a design-file export.

Do not use it for long-form documents, marketing pages or a decision memo; those follow the document's own style. Do not use it to change layout or components; use ui-anatomy-review for that.

## Steps

1. List every string on the screen in a table with three columns: where it sits, its kind (title, label, value, action, error, empty state, helper, spoken line), and the text.
2. Delete before you write. For each helper, caption or tagline, ask whether the owner asked for it and whether it changes a decision. If not, delete it (R56). Never rewrite filler into nicer filler.
3. Run the four tests on each remaining string (R56):
   - Cold read: does a first-time user understand it with no context?
   - Objection: does it defend or explain a choice ("on purpose", "we decided", "instead of a separate")? Delete that.
   - Artefact words: does it mention the prototype, a wireframe, a mock, a simulation, a field being read-only, or how the system works inside (R55)? Delete or restate as what the user gets.
   - Deletion: is the screen worse without it? If not, delete it.
4. Fix titles. Each title is a verb in sentence case (R58), with no count in it (R64). Check the last line at the narrowest width the title renders: if one word sits alone, bind the last two words with a non-breaking space or turn on balanced wrapping; never shorten to dodge it (R57).
5. Fix row labels. A label names what the row holds and never re-asks the section's question (R58). Use one literal, industry-standard name for each thing everywhere, and name it instead of writing "it" (R63).
6. Fix descriptions. Start with a verb and say what the user gets ("Export every record as a spreadsheet"), never what the system does behind the scenes (R55).
7. Fix actions. A primary action names what it does in context ("Add a payment method"). Forms offer Cancel and Save; an unsaved-changes dialog offers Cancel, Don't save and Save; any other confirm dialog offers Cancel and the action's verb. Every confirm dialog is one title and one line of body that folds in what changes, never a list. Never "Discard", "Keep editing" or "Save and test" (R66).
8. Fix errors. Say what happened and put the recovery in the same line (R69). Name the section to fix as a link that jumps to and focuses it, in place of a separate fix button (R65).
9. Fix empty states. Say why the value is absent ("None yet") in calm, present-tense words (R69). Never announce on a section what is not configured; warn where the user reaches for it (R64).
10. Fix values and numbers. Measured numbers are mono and tabular with no tilde; a change is a short mono figure ("+9 pts") with the full sentence on hover; show no figure when there is nothing to compare (R67). No prices, review notes, unconfirmed facts or undecided backend matters (R68).
11. Strip banned marks and words: no em dashes, en dashes or arrows in prose; join label pairs with " · " (R59). Never write "default" in a badge, value or hint (R61).
12. Treat spoken lines apart. Anything the product speaks or sends on the user's behalf gets typographic quotes and italics everywhere it appears (R60).
13. Check disabled states. If a state disables a group of fields, hide them and show one sentence; never leave prose inside a disabled input (R62).
14. Run a copy lint over the source strings (skip comments and test files). At minimum, search for:
    - em dashes, en dashes and arrow characters, plus `->` and `=>` inside prose;
    - the word "default" in visible strings;
    - artefact words: prototype, wireframe, mock, mockup, simulated, placeholder;
    - defensive phrases: "on purpose", "we decided", "we chose", "used to", "previously", "no longer";
    - widget explanations: "read-only", "this field is", "the box above";
    - softer flags for a human look: "actually", "rather than", "in other words", "as you can see".
    Keep the lint narrow; a lint that cries wolf gets ignored. Fix every hard hit and judge each soft one.
15. Report the result as a before and after table: location, old string, new string (or "deleted"), rule number.

## Done when

- [ ] Every string on the screen is in the table with its kind.
- [ ] No helper line survives that the owner did not ask for or that changes no decision.
- [ ] Every title is a verb in sentence case, with no count and no widow at the narrowest width.
- [ ] Every primary action names its effect; forms show Cancel and Save only.
- [ ] Every error names the fix and links to the section that needs it.
- [ ] Every empty state says why it is empty in one calm line, with no premature warning elsewhere.
- [ ] The copy lint returns zero hard hits, and each soft hit has a recorded verdict.
- [ ] Spoken lines wear typographic quotes and italics on every surface they appear.
- [ ] The before and after table cites a rule number for each change.

## Rules

- R55 No meta copy
- R56 Delete filler first
- R57 Never leave widows
- R58 Verb titles, sentence-case
- R59 No dashes, arrows
- R60 Quote spoken lines
- R61 Never write default
- R62 No disabled prose
- R63 Name things consistently
- R64 No heading counts
- R65 Errors link sections
- R66 Actions name effects
- R67 Mono tabular numbers
- R68 Keep unconfirmed out
- R69 Calm, direct copy

## Related skills

Use if your tool has one: a UX-writing skill for drafting strings in a consistent voice; this skill then audits the result. Pair with `ui-anatomy-review` when a copy fix needs a layout change, such as hiding disabled fields.
