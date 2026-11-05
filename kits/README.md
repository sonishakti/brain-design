# Kits

Brand-agnostic tools for running a design system program inside a product's repository. Project facts stay in the project; these folders hold only the method.

| Kit | Use it to |
| --- | --- |
| `orchestration/` | Run one owner, a lead session, an ops session and topic sessions on one design branch: `PLAYBOOK.md`, plus templates for the program's README, INBOX, LEAD brief, RESUME and decision files |
| `design-md/` | Start the one spec: `DESIGN.template.md` in the DESIGN.md section order, with owned sections and the rules for agents |
| `drift/` | Catch design drift in layers: the static lint with a baseline ratchet, Claude Code hooks, the LLM judge's prompt |
| `design-ops/` | Guard the design branch on every push: one branch, no other team's branches, hand-offs from the upstream, an allow-list, the drift step |

Set up a new laptop: `bootstrap.sh` at the brain's root (`--hooks` adds the drift hooks, `--guard <repository> <config>` installs the branch guard).

Start a program in a repository:

1. Copy `orchestration/templates/` to `docs/design/ds/` and `design-md/DESIGN.template.md` to the spec's place; fill in the owner, branch and topics.
2. Copy `drift/drift.mjs`, `hook.mjs` and `judge.md` to `docs/design/ds/tools/drift/`; write its `drift.config.json`; commit a baseline and a first report.
3. Write the guard config from `design-ops/design-ops.conf.example` into the repository and run `design-ops/install.sh`.
4. Add one line to the repository's AGENTS.md pointing at the spec and the drift check.
