# Design system program playbook

How one owner and a group of agent sessions build a design system for a live product without losing the thread, across years, agents and laptops. Every state lives in files in the product's repository; no chat is needed to resume.

## Roles

| Role | Does | Never |
| --- | --- | --- |
| Owner | Picks between variations; rules on conflicts | Hand-holds a session |
| Lead session | Talks to the owner; opens phases; routes each ask to its topic; reviews what topics publish | Commits (its checkout may hold the owner's own work) |
| Ops session | Keeps the spec's frame, the program files, the inbox and the drift catcher | Designs a foundation |
| Topic sessions, one per foundation (spacing, type, colour, surface, motion, icons, illustration, data viz, components, AI patterns) | Research, 12 to 20 variations, the pick's tokens, their own spec section | Write outside their own folder and section |

Route models by job: small models scrape and capture; the strongest model synthesises, judges and builds.

## Files (in the product repository)

```
DESIGN.md                      the one spec (docs/design/DESIGN.md if the root is off limits)
docs/design/ds/README.md       goals, phases, owners, session registry, how to resume
docs/design/ds/INBOX.md        every routed ask: date, the owner's words, topic, status
docs/design/ds/LEAD.md         a fresh lead's brief
docs/design/ds/decisions/      one file per decision (locked, proposed, superseded)
docs/design/ds/<topic>/RESUME.md   each topic's state, decisions, open questions, next step
docs/design/ds/tools/drift/    the drift kit and its config
docs/design/ds/CHANGELOG.md    one version line for the whole system, dated entries by type
```

Phase order that worked: 1 spacing and layout; 2 type and icons; 3 colour, themes and gradients, with shape and depth; 4 components, AI and voice patterns, data viz; 5 illustration, halftones, motion. Topics that share a pipeline (icons and illustrations share one SVG set) record who owns it as a decision on day one.

Templates for each are in `templates/`; the spec template is `../design-md/DESIGN.template.md`.

## The inbox

1. The lead never commits: it sends each ask to ops (`INBOX: <topic> · "<the owner's words>"`) and ops commits it with an ID.
2. Topics never edit the inbox: they write progress in their own RESUME (`I-006 done in <commit>`); ops copies statuses.
3. The drift judge adds `fix`, `spec` or `ask` lines.
4. Only the owning topic's commit, or the owner through the lead, closes an ask. Quote the owner exactly; mark a paraphrase as one.

## Phases

Open them in order, one at a time; research for any phase may run early.

1. Spacing and layout, shown first as a ghost layout (boxes, no content), so rhythm is judged before style.
2. Type.
3. Colour, themes and gradients.
4. The expressive layer: halftones, illustrations, motion.

A round inside a phase:

| Step | Who | Output |
| --- | --- | --- |
| Open | Lead | One brief to the topic |
| Vary | Topic | 12 to 20 coherent variations on the real screens, today's product as option 0, each behind a URL key on the one preview link |
| Review | Topic, then the owner | A scannable review page that rings the spot and says what to click; design-file copies plus a real-placement mock with Option buttons; latest round on top |
| Lock | Topic, then ops | One commit: the decision file, the spec section, the tokens, the drift config tightened and the baseline rewritten |

## Publishing

- One design branch and one preview link. Fetch, merge the design branch, commit with the topic first in the subject, push fast-forward only, then confirm the preview build is ready.
- The guard (`../design-ops/`) refuses other branches, out-of-scope files and new drift errors.
- Engineering takes work only through hand-offs of the features it pulls.

## Reporting

- The lead often sees only the first lines of a report: open with the result or the one decision the owner must make.
- Ask the owner only for a pick, or before anything outward or irreversible (a push outside the design branch, a send, a spend, a delete). Everything else runs without waiting.
- When a phase ends, each topic names three to five skills that would raise quality in its area.

## Resume anywhere

1. Clone the product repository and check out the design branch.
2. Clone the brain and run `bootstrap.sh` (`--hooks` for the drift hooks, `--guard` for the branch guard).
3. Read `docs/design/ds/README.md`, then `LEAD.md` or your topic's `RESUME.md`.
4. Private inputs that never enter git (the owner's personal workflow file, local agent memory) must be copied from the old machine; the program files carry everything the system needs.
