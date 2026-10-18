---
name: design-process-seven-stops
description: Takes one feature from jobs to tracker through the seven stops (jobs, research, learnings, before and after, directions, prototype, hero screens) and records it in the tracker. Use when the user says "design this feature", "build the flow for", "take this through the process", "do the full design for", or picks the next tracker row; not for an early concept or a copy-only fix.
---

# Take a feature through the seven stops

Turns one feature request into jobs, evidence, a chosen direction, a prototype and editable hero screens.
Nothing is done until every stop exists and the tracker row links them. The tracker is your task or issue tracker, with one row per feature.

## When to use

- The user asks to design or build a feature, a flow or a surface end to end.
- The next row on the design tracker is up and nothing else is running (R97).
- Not for an early concept: use early-concept-ia-prototype and prototype only the hierarchy (R13).
- Not for a copy pass or an anatomy audit on its own: use ux-copy-rules or ui-anatomy-review.

## Steps

1. **Intake.** Read the tracker row and the user's own words. Read what exists before anything else: learnings, the decision log, earlier research and boards, the surface's history (R5). List decisions already made and do not reopen them. If the brief and the user's live intent may differ, confirm the first surface (R104).
2. **Check the data.** For any surface that shows data, answer on the row: will a new account have this data, where does it exist today, and what must be created to produce it (R3). Read the current API spec and map every label to a field; flag anything with no source as later work (R4).
3. **Write the jobs.** One umbrella job per feature, then job steps. Every job reads Job · Situation · the persona wants to · So that, persona first and solution agnostic (R7). Write the happy path first, then each rainy path as "When X happens, the user can resolve it by ...", never blaming the user (R8). Empty states, limits hit, a vendor down and missing permissions are rainy paths. Name the persona's own consumers as a separate stakeholder when a job is about them.
4. **Research.** Run the competitor-research skill for the happy path and every rainy path: three direct competitors and one indirect, marked screenshots of populated states, every shot tagged with its source (R9, R10).
5. **Write the learnings.** Three to five sentences on what the research changes in this design: patterns to adopt, patterns to avoid, the gap nobody fills. Each sentence names its evidence shot.
6. **Show before and after.** If a design exists (the live product, a colleague's branch, the state before this change), capture it as the before and list what is wrong, each point tied to a job or a learning. Then describe the after with its rationale. If nothing exists, say so and show the after only.
7. **Diverge, then pick.** Draft three to five real directions, not one direction with variants. Audit them in a table against the jobs and the learnings, then pick one with a stated reason (R11). When the user must choose, give ten native directions and a verdict, then build the pick the same day.
8. **Prototype the pick.** Build one prototype in the product's live design language (R15), within scope only (R16). No variant switchers, review bars or journey starters; every state reachable by a URL key (R12). The link opens at the start of the user's journey with sample data and no sign-in wall (R89). Verify it yourself in a browser at desktop width in light and dark before handing it over (R86).
9. **Build hero screens.** Rebuild the happy path's key screens as native, editable frames in the design file, with real text layers, and three to five short rationale lines under each (R90). Tell each flow as dark, quiet story frames: one frame per step, the persona's photo, one present-tense line, happy path first, at most five sections per page (R91). Use the design-file connector, never a driven browser (R100).
10. **Explore.** For each delivered row, take one hero screen and make three to five static high-fidelity variations beside it, at least three within the design system: build three, critique and score them, fix them and add two more, then a final craft pass (R107). If the user drew a mockup, keep its structure and hierarchy and polish only the visual layer (R109).
11. **Update the tracker.** One row per feature, in the user's order, linking the tracker task, the design-file section, the prototype, a status (Planned, WIP, Review or Done), a design date and a lock date (R94, R108). Done means locked: freeze the design-file section and name the commit as the lock. The task reads as a brief; agent notes go in one footnote at the end (R93). Only the user moves a task past in progress.
12. **Deliver.** Ship a snapshot as soon as checks pass (R87). Lead with the link, then what changed and why, the calls you made on the user's behalf flagged as unconfirmed (R102), what was not built and open questions (R88). Send a push notification with the outcome and the link, or use the closest channel the user has set up (R95). Print the project's standing links (R111), then start the next row.

## Done when

- [ ] Existing research, decisions and history were read and cited in the brief.
- [ ] The data questions are answered on the row for every data surface.
- [ ] One umbrella job plus job steps exist, each as Job · Situation · the persona wants to · So that.
- [ ] Every rainy path reads "When X happens, the user can resolve it by ..." and none blames the user.
- [ ] Research covers happy and rainy paths from three direct and one indirect competitor, all populated, marked and source tagged.
- [ ] Three to five learnings each name an evidence shot.
- [ ] Before and after exists, or the brief states that no design existed.
- [ ] Three to five directions sit in an audit table with one verdict and its reason.
- [ ] One prototype link opens at the journey start, with no switchers or sign-in, verified in light and dark.
- [ ] Native hero frames with rationale and story frames exist in the design file, at most five sections per page.
- [ ] UI explorations sit beside the hero screen, at least three within the design system.
- [ ] The tracker row links task, design file, prototype, status and both dates, in the user's order.
- [ ] The delivery message leads with the link, ends with the standing links, and a push notification was sent.

## Rules

- R3 · Data comes first
- R4 · Match the spec
- R5 · Read before building
- R6 · All seven stops
- R7 · Persona first jobs
- R8 · Rainy, never blame
- R9 · Populated competitor shots
- R10 · Research source order
- R11 · Diverge then pick
- R12 · One converged prototype
- R13 · Early concepts skip
- R15 · Live design language
- R16 · Stay in scope
- R86 · Verify it yourself
- R87 · Ship snapshots early
- R88 · Link leads delivery
- R89 · Open at start
- R90 · Native hero frames
- R91 · Dark story frames
- R93 · Tracker for humans
- R94 · Keep tracker order
- R95 · Notify on finish
- R97 · Never wait idle
- R100 · Connectors, not browsers
- R102 · Record delegated calls
- R104 · Confirm first surface
- R107 · Explore beside heroes
- R108 · Status, dates, locks
- R109 · Mockups are UX
- R111 · Standing links list

## Related skills

Use if your tool has them: a UX-writing skill for every string in the prototype and hero frames, your design tool's own skill before any design-file write, a multi-agent orchestration skill when the stops run as a multi-agent workflow. In this repo: competitor-research, figma-story-frames, ship-and-verify-preview, ux-copy-rules, ui-anatomy-review.
