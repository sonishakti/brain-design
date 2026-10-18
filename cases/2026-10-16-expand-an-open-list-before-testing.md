# Expand an open list before testing

Date: 16 Oct 2026

## What happened

The designer asked to test campaign creation, deletion, duplication, pausing "etc". The three QA agents got the four named flows plus stop, redial and start now. Nobody wrote out the journeys "etc" stood for. Of 25 campaign journeys, 7 went untested in round 1 and 3 were only partly tested: start from the deploy dialog, start from the first-run Overview, Edit agent then Back to campaign, open a campaign, open its sessions, find a campaign in the list, and a campaign completing on its own.

## Why it was missed

Step that should have caught it: Plan: Restate each ask as one outcome (switched off for this sprint), then Test: Walk the built journeys, which ran with no journey list.

The desk's word reader (intentOf in intent.ts) had no reading for "etc", so the block gave no instruction to expand the list. Plan was off for this sprint, so nobody restated the ask as outcomes. The Test stage's "Walk the built journeys" check assumes a journey list exists and never asks for one, and the orchestrator split the named items without listing the rest.

## The new rule and its check

Rule: Write out every item an open list ("etc", "and so on") stands for, from the product's routes, menus and actions, before any work starts. Why: the designer wrote "etc", and 10 of 25 campaign journeys went untested or only partly tested.

Enforced by: intentOf reads "etc", "ect" and "and so on" as an open list. The block then asks for the full list before any work, and the band shows a "Full list first" pill. The desk.test.ts test "words: a list ending in etc" enforces it.
