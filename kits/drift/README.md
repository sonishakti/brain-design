# Drift kit

Catches design drift in a Tailwind v4 and React codebase in seven layers, cheapest first, and sorts each new finding into a fix or a spec change. Copy `drift.mjs`, `hook.mjs` and `judge.md` into the repository unchanged (the project's copy is what its agents and CI run), then write the project's `drift.config.json` from `drift.config.example.json`.

## Install in a repository

1. Copy the three files to `docs/design/ds/tools/drift/` (or `tools/drift/`, or `.design-drift/`: the dispatcher looks in that order).
2. Write `drift.config.json` beside them: scope, token sources, the primitive palette prefix, provisional scales, the design branch, the baseline path.
3. Run `node <kit>/drift.mjs --write-baseline` and `node <kit>/drift.mjs --report <file>.md`, and commit both: today's drift becomes the baseline, so nothing old blocks anything.
4. Point the project's AGENTS.md at it in one line: run `node <kit>/drift.mjs --changed --ratchet` before a push.

## Install on a machine

`install-claude-hooks.sh` adds two user-level Claude Code hooks through `claude-hook.mjs`, a dispatcher that finds the repository an event touches and runs that repository's own `hook.mjs`. They cover every worktree with no change to a committed settings file. `--remove` takes them out. Tools without hooks (Codex, Cursor) rely on the AGENTS.md line and the git pre-push guard in `../design-ops/`.

## Layers

| Layer | Catches | Runs |
| --- | --- | --- |
| a. Static lint (`drift.mjs`) | Raw colours, default palette, shadows, ad-hoc type, named faces, off-grid spacing, arbitrary values, inline styles | Every edit (hook), every push (hook and git guard), any agent by hand |
| b. Runtime scan | Computed spacing, sizes, type and colour per route and theme | A crawler over the preview build; compare against the locked tokens |
| c. Screenshot baselines | Visual change per route and state | Playwright `toHaveScreenshot`, before a hand-off |
| d. LLM judge (`judge.md`) | Accidental or intentional, with the owner's words | After a or b find something new; advisory |
| e. Upstream check | Drift the engineering branch brings in | `--ref origin/<upstream> --ratchet --baseline-ref worktree --fail-on never` |
| f. Design-file check | Design-tool variables against code tokens; components through code mapping (Code Connect) | When a phase locks its tokens or components |
| g. Accessibility | Contrast of token pairs in both themes, focus rings, 24 px targets, a still form for every animation (rule `reduced-motion`) | Static part on every edit; the rest with the runtime scan |

## Rules of the ratchet

- The baseline is a multiset of rule and value per file, so moved lines never count as new.
- `error` blocks a push only when new; `warn` reports on every edit; `info` is inventory.
- A value kept on purpose carries `// drift-ok: <reason>` on its line or the line above.
- A whole file or a gate's allow-list goes in `allow` in the config, each entry with its reason.
- Accepting drift into the baseline needs the owner's word, quoted in the commit.
- Each phase tightens its own config block when it locks: the scale, then `warn` to `error`, then a new baseline.
