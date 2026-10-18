---
name: early-concept-ia-prototype
description: Prototypes only the information hierarchy of a feature (navigation, pages, tabs, sections, what sits where) and ships it as one commit, one preview link and a short summary, skipping the full design process. Use when the user says "early concept", "high level concept", "just the information hierarchy", "rough IA", "skip the process", "quick first look" or "sketch where things live".
---

# Prototype the information hierarchy

Answer "where does each thing live and how does the user move between them" fast and cheap.
Deliver one reviewable link, not a polished design, so the user can steer before the full process starts.

## When to use

- The user asks for an early, high level or rough concept, or says to skip the process.
- A large area (a whole section, a set of related pages) needs its structure agreed before any detail.
- The user wants a first look they can review in minutes.

Do not use it when the user asks for a finished feature, hero screens or research; run the seven stops instead (design-process-seven-stops). Do not use it to restyle a surface that already has an agreed structure.

## Steps

1. Restate the ask in one line and list the points the user named. If the written brief and the user's live intent may differ, confirm the first surface before building.
2. Read what already exists before anything else: earlier research, the decision log, the product model or spec, and the live code for the shell and the surface. Do not browse the web.
3. Run the data check for every element you plan to show: does a new account have it, where does it exist today, what must be created to produce it. Mark anything with no source as later work.
4. Write the IA map as a short list: each point from the ask, and the place it lands (page, tab, section, row, panel). Design sections around the user's task first and choose the frame (rail, tabs, page) last; give no page to a resource only because the API models it.
5. Leave the live navigation exactly as it is. If the concept argues for a navigation change, keep it out of the shell and list it as an open question.
6. Work on your own design branch or worktree, cut for this concept. Never touch another session's branch, and never commit to a production branch.
7. Build in the product's live design language with its shipped shell and primitives. Use plain labels and only the sample data the hierarchy needs to read; keep each empty state reachable.
8. Make every state reachable by a URL key. Ship one converged concept: no variant switchers, review bars or journey starters.
9. Skip on purpose and write down what you skipped: competitor research, design-file frames, tracker rows, story frames, rainy-path reviews and screenshot tours.
10. Verify cheaply: typecheck, the tests that cover the files you touched, text reads of the rendered page, and at most one low-scale screenshot taken by script.
11. Commit once with a message that says what the concept proposes and why, then ship it with the ship-and-verify-preview skill.
12. Write the summary: the link first, the IA in five to ten bullets, the map from each point in the ask to its place, the calls you made on the user's behalf marked unconfirmed, what you skipped and the open questions.
13. Send a push notification with the outcome and the link, or use the closest channel the user has set up.

## Done when

- [ ] The ask is restated and every point in it maps to one place in the IA.
- [ ] Each shown element passed the data check or is marked as later work.
- [ ] The live navigation is unchanged; any proposed change is an open question.
- [ ] The work sits on its own design branch, and nothing landed on a production branch.
- [ ] The concept uses the live design language and has no variant switcher.
- [ ] Every state opens from a URL key, and the link opens at the start of the journey.
- [ ] Typecheck and targeted tests pass; checks used text reads and at most one screenshot.
- [ ] There is exactly one commit and one preview link.
- [ ] The summary leads with the link and lists skipped steps, unconfirmed calls and open questions.
- [ ] A push notification carrying the link was sent.

## Rules

- R13 Early concept shortcut
- R3 Data first check
- R5 Read existing first
- R12 One converged prototype
- R14 Task before objects
- R15 Live design language
- R16 Stay in scope
- R29 Navigation stays fixed
- R88 Link leads delivery
- R89 Journey start link
- R96 Conserve tokens always
- R102 Flag delegated calls
- R104 Confirm first surface
- R106 Own branch only
- R95 Notify on finish

## Related skills

- ship-and-verify-preview in this repo, for step 11.
- design-process-seven-stops in this repo, once the user approves the hierarchy.
- A UX-writing skill for labels and empty states; use it if your tool has one.
