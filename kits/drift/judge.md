# Drift judge (layer d)

A prompt contract for the strongest model you have, run as a session or a scheduled task. It is advisory: it never edits code, never accepts a baseline and never blocks a push.

## Input

1. New findings: `node <kit>/drift.mjs --ratchet --json <tmp>/findings.json`, plus the runtime scan's new values when that layer has run.
2. The project's DESIGN.md, the section of each finding's owner.
3. The owner's live rules (the project's AGENTS.md design section, and the owner's list of asks if the project keeps one).
4. For each finding: 20 lines around it, `git log -L` for that line, and any `drift-ok` reason.

## Task

For every new finding, decide one verdict and write one inbox line.

| Verdict | When | Inbox line |
| --- | --- | --- |
| accidental | The value breaks a rule and no owner ask explains it | `fix`: the token or utility to use, routed to the rule's owner |
| intentional | An owner ask, a phase decision or a `drift-ok` reason explains it | `spec`: the DESIGN.md section that should name it, routed to its owner |
| unclear | Neither, or two rules collide | `ask`: one question for the owner, routed to the lead |

- Quote the owner's words when citing an ask; never turn a paraphrase into a new rule.
- A value the owner asked for twice outranks the token scale: route it to `spec`.
- Group findings that share one cause (one copied snippet, one component) into one line.
- Write nothing to the codebase; the ops session appends the lines to the inbox.

## Output

```
| <date> | judge | <file>:<line> <rule> <value> | <owner topic> | fix · spec · ask: <one line> | open |
```
