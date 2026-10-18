# Order the overview by the user's questions

**Date:** 2026-10-08 · **Rule:** R152 · **Source:** owner, round 18 of an agent page

## Ruling

"It should be logical like I'm in an agent: it is currently running XYZ campaign. If not, how does this agent perform? Which campaigns did it run in the past, with what success rate? What data have I collected, and what is the evaluation of that data?" Move the campaigns widget under the "83% successful at keeping payment promises" headline.

## What changed

The Overview of an outbound agent now reads: the KPI headline (the result), Running now (campaigns still calling, with Start a campaign at its right), the chart beside Outcomes (performance), Past campaigns (each with its success rate), Data collection beside Evaluation (each criterion with how many calls met it). Round 17 had the Campaigns block lead the page.

## Why it matters

The order of the user's questions is the order of the blocks. Any list placed before the result, or any running work pushed under charts, makes the reader hunt.

## Guard

`explorations/live/campaigns-block.test.tsx` and `monitoring/overview.test.tsx` assert the block order and the two parts of the one Campaigns component.
