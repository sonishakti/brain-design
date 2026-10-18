---
name: figma-story-frames
description: Lays out a feature's jobs, research, findings, flows and hero screens in the design file as dark, quiet story frames, one frame per step with the persona's photo and one present-tense line. Use when the user says "put it in Figma", "make the story frames", "show the flow in the design file", "add the hero screens", "build the UI explorations" or "lay out the research board", or when a feature reaches the design-file stop of the seven stops.
---

# Lay out a flow as dark story frames

Turn one feature's jobs, research and flows into native, editable design-file frames the owner can scan in seconds.
Research, findings, jobs and rationale go in the file; scope and process stay in the tracker.

## When to use

- A feature has its jobs, research and prototype, and now needs its design-file section.
- The owner asks for hero screens, story frames, a research board or UI explorations in the design file.
- The owner must choose between directions and wants them side by side as frames.

Do not use it for an early concept (R13 asks for one link, not a board), for writing tracker cards, or for editing a live shipped design-system library.

## Steps

1. Read what exists first: the target page, its sections and any earlier research boards, so you extend them instead of redrawing (R5).
2. Reach the design file only through the design-file connector, never by driving a browser (R100). Check write access with a read-only call (who am I, list the pages) before any write. If the connector lacks a feature, list the clicks the owner must make.
3. Plan the page: dark canvas, dark frames, light text, the file's existing kit. At most five sections per page; when a phase holds more, add a page and name pages by range ("Phase · 1 to 5", "Phase · 6 to 10").
4. Give each feature one section with child sections in stop order: jobs, research, learnings, before and after, directions, flows, hero screens, then UI explorations if asked.
5. Write each job block as four short lines in this order: Job, Situation, the persona wants to, So that (R7). Write rainy situations as "When X happens, the user can resolve it by ..." and never make the user the cause (R8). Name the thing ("the agent", "the key"), never a bare "it" (R63).
6. Place research shots with one finding line each and a source tag (R10). Mark each shot with thin outlines and short tags: red for defects, amber for friction, green for what works, each mark with its reason (R92).
7. Upload the persona's dark-background photo once to the file and reuse that one image in every story frame.
8. Build each flow as story frames, one frame per step: the persona photo, one present-tense line that says what the persona does ("The persona clicks Save", "The persona leaves the name empty"), then the screenshot. Happy path first, then each rainy path in the same layout with its trigger line and its recovery line (R91).
9. Build hero screens as native, editable layers, not flat images (R90). Rebuild them from the prototype so text stays editable, and compare each frame against a browser shot of the same state. See the tool notes at the end for one way to capture a page into layers.
10. Keep images sharp: upload full-resolution images on their own and bind them as image fills, then read the image size back to confirm.
11. Put three to five short rationale lines under each hero screen. No paragraphs anywhere: a job is four lines, a shot has one finding, rationale stays under five lines.
12. Link scope, sub-tasks, API notes and telemetry to the tracker card with one link; never copy them into the file (R91, R93).
13. For every delivered feature, add a UI explorations child section beside the hero: V0 is the current screen, then V1 to V5 as static, editable desktop frames. Gather references first, write five directions (at least three within the design system), build three, score them, fix them and add two more, then do a final craft pass (R107). When the owner must choose, give ten native directions with a caption each and a verdict (R11).
14. Verify by reading screenshots of each section back through the connector: dark everywhere, no paragraph, no "it" without a noun, every mark has a reason, every image sharp, at most five sections on the page.
15. Hand back the page link first, then what changed and why (R88).

## Done when

- [ ] Every job block reads Job, Situation, the persona wants to, So that, in that order.
- [ ] Every flow has one story frame per step with the persona photo and one present-tense line, happy path first.
- [ ] Every rainy path has a trigger line and a recovery line, and none blames the user.
- [ ] Every research shot has a source tag, one finding line and marks with reasons.
- [ ] Hero screens are native, editable layers with three to five rationale lines each.
- [ ] Images read sharp at 100 percent zoom.
- [ ] No page holds more than five sections, and the theme is dark throughout.
- [ ] Scope and process appear only as a tracker link.
- [ ] All writes went through the design-file connector, and the reply leads with the page link.

## Rules

- R5 read existing first
- R7 job block order
- R8 rainy paths blameless
- R10 sources tag shots
- R11 ten native directions
- R63 name the thing
- R90 native editable heroes
- R91 dark story frames
- R92 marked screenshot outlines
- R93 tracker holds scope
- R88 link comes first
- R100 connectors, not browser
- R107 explorations beside heroes

## Related skills

- Your design tool's own skill: load it before any design-file write, if your tool has one.
- A UX-writing skill: use it for the one-line frame captions, if your tool has one.
- `competitor-research` in this repo gathers the shots this skill places.

## Tool notes

These notes held for one design tool's plugin API; check them against yours.

- To capture a page into layers, force the fonts the design tool has on every element before measuring, measure text on the trimmed span, drop shadows that collapse, clip frames that keep a spread, capture rasters with everything else hidden on a transparent page, and prune elements outside their clipping ancestor. About a one percent pixel difference against the browser shot is reachable.
- An SVG import can resample embedded images to about 800 px, so upload images on their own.
- When a write script has a size cap, carry large payloads in an uploaded asset, keep the script short, and use one helper script per three or four frames.
