---
name: ui-anatomy-review
description: Audit one screen against the layout, component and interaction rules (R21 to R54 and R70 to R84) and return ranked findings as "R<n> · element · what is wrong · fix". Use before shooting, shipping or handing off a screen, or when the user says "review this screen", "check the anatomy", "why does this look inconsistent", "audit this layout", "catch drift" or "is this consistent with the rest".
---

# Audit one screen's anatomy

Catch drift, false hierarchy, lying controls and broken flows on one screen before anyone else sees it.
The output is a ranked list of findings, each tied to a rule and a concrete fix.

## When to use

- Before screenshotting, shipping or exporting a screen to the design file.
- After building a new state, section, sheet or list on an existing screen.
- When the owner says something looks inconsistent and the cause is unclear.

Do not use it for wording; run ux-copy-rules for strings. Do not use it to audit a whole product in one pass; one screen per run, and repeat per screen. Do not use it to redesign; it reports and proposes fixes in the existing components.

## Steps

1. Fix the scope. Name the screen, the state (empty, filled, error, loading, expanded, collapsed) and the theme. Audit the empty state first, as a brand-new account sees it.
2. Name the siblings. For each region, name the canonical component that already renders this kind of thing elsewhere in the product (row, field, empty row, sheet, header, badge). If the screen draws its own version, that is a finding (R36).
3. Capture the evidence. Open the screen at desktop width in light and dark themes, collapse and expand every section, open every sheet and menu, and click every door. Take a screenshot of each state by script if you can. Confirm the document itself never scrolls: its scroll height equals the window height, and the app frame is a positioning context so nothing inside escapes it (R33).
4. Walk hierarchy and layout, region by region (R21 to R35):
   - Does the order follow how the user decides, big choice first (R21)? Is the primary content nearly the only thing visible, with secondary fields behind one door (R22, R23)?
   - Does each setting live inside the thing it modifies (R24)? Do nesting and tree guides appear only where data truly depends (R25)? Columns for parallel choices, one stack for a sequence (R26)?
   - One filled primary per region (R27). Every section action on the right, add actions ghost with a leading plus under their list (R28). Live navigation untouched (R29).
   - Audiences kept apart (R30); monitoring headlines success first (R31); no management page for a handful of items (R32); deep records open as full pages (R33); shared edges align (R34); trouble sorts first (R35).
5. Walk components and anatomy (R36 to R54):
   - Starts empty with no seeded data; ticks gray and absent until touched (R37). Empty state is title, one caption and one control, where the filled list keeps it (R38).
   - Green only for live; red only for the element in trouble (R39, R40).
   - Exactly two badge atoms, same meaning wears the same atom, value badges at the field's right edge (R41, R42). No ellipsis on summaries (R43).
   - Each control is what it looks like and nothing interactive nests (R44). Collapsed shows title and value badges, expanded shows only fields (R45). Fields keep their box and nothing shifts (R46).
   - One row anatomy per list and facts as term, value, action rows (R47). One chip scale (R48). Variables as code, blue only for doors (R49). Boundaries at 3:1 in both themes (R50). Icons carry meaning (R51). Bounded numbers show range (R52). Honest states, gaps not zeros (R53). Options compared side by side (R54).
6. Walk interaction (R70 to R84):
   - A pick applies at once with a toast and Undo, no confirm (R70). Sub-tasks stay on the page in a dialog or panel; count the clicks away from and back to the main task, and any exit is a finding (R71). Empty plus Add is one click (R72).
   - If the screen has presets or summaries, they derive from values and flip to Custom on override (R73). Dependent choices follow their parent (R74). If the screen has chips, none opens a popover (R75). If the screen configures a credential, the platform's is the default and write-only values show as saved (R76). Otherwise mark these not applicable.
   - On with nothing entered counts as off (R77). Naming is optional with a prefilled name (R78). If the screen has a test panel, it docks, pushes, resets and never blocks Save (R79); otherwise mark it not applicable.
   - Every door lands on its target with focus (R80). Creation lands on the next action (R81). Switched-off options fade, not hide (R82). Long operations can stop and cancel (R83). Shipped sheets and dialogs are unmodified (R84).
7. Diff against the sibling. For each region, compare columns, alignment, control choice, sticky behaviour and spacing with the sibling from step 2. Every difference without a reason is drift.
8. Write each finding as one line: `R<n> · element · what is wrong · fix`. Name the element as the user sees it, state the defect as a fact, and make the fix a change to the canonical component, never a call-site patch (R17).
9. Rank the findings: first anything that blocks or misleads the user (lying controls, broken doors, false green, seeded data), then hard-rule breaks, then drift from a sibling, then polish. Within a band, order by how many surfaces the fix touches.
10. Flag conflicts. If the owner's own design breaks a rule, list it as a conflict to confirm, not a defect to fix (R103).

## Done when

- [ ] The scope line names the screen, the state set and both themes.
- [ ] Every region has a named sibling component, or a finding saying none exists.
- [ ] The empty state, every collapsed and expanded section, and every sheet were opened.
- [ ] Each rule from R21 to R54 and R70 to R84 was checked or marked not applicable.
- [ ] Every finding uses the format `R<n> · element · what is wrong · fix`.
- [ ] Findings are ranked by severity band, with conflicts listed apart.
- [ ] No finding proposes a new component where an existing one could gain a state.

## Rules

R21 Decision order layout · R22 Primary content only · R23 Basic settings first · R24 Settings where used · R25 Mirror data dependencies · R26 Layout by task · R27 One primary action · R28 Actions on right · R29 Navigation stays fixed · R30 Audiences kept apart · R31 Success rate headline · R32 No small libraries · R33 Records open fullpage · R34 Align shared edges · R35 Trouble sorts first

R36 Reuse, never redesign · R37 Empty, quiet chrome · R38 Minimal empty states · R39 Green means live · R40 Sparse semantic colour · R41 Two badge atoms · R42 Same meaning, atom · R43 No truncated summaries · R44 Honest control looks · R45 Collapsed versus expanded · R46 Fields keep boxes · R47 One row anatomy · R48 One chip scale · R49 Variables as code · R50 Contrast three-to-one · R51 Meaningful icons only · R52 Show number ranges · R53 Honest data states · R54 Compare side by side

R70 No confirm prompts · R71 Never eject user · R72 One-click add · R73 Derived presets flip · R74 Dependents follow parents · R75 No chip popovers · R76 Platform credential first · R77 Empty means off · R78 Optional prefilled names · R79 Docked test panel · R80 Doors land targets · R81 Land next action · R82 Fade switched options · R83 Stoppable long operations · R84 Shipped primitives unmodified

## Related skills

Use if your tool has them: your design tool's own skill before writing findings into the design file; a design-critique skill for an open-ended second opinion. Run `ux-copy-rules` on the same screen for strings.
