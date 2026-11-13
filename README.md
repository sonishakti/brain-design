# Design brain

Everything I have taught AI agents about how I design, in one place, so no agent starts from scratch. It uses open formats only: `AGENTS.md` (the agents.md standard), `SKILL.md` (the Agent Skills spec at agentskills.io) and plain markdown.

## What is here

- `AGENTS.md` is the constitution: numbered rules (R1, R2, ...) with a short reason each. Read this first.
- `rules/deliverables.md` holds the formats every delivery uses: the end-of-delivery table, pages built for scanning, the variations viewer, video covers, the design vs build QA page and the design-file font prompt. Every session loads it.
- `skills/<name>/SKILL.md` holds one repeatable procedure per folder, each with a trigger, steps and a "done when" list.
- `skills/ss-design-explorations-viewer/` is the one viewer for design variations: copy its `viewer.css` and `viewer.js` unchanged and write only the data file. MIT.
- `skills/ss-design-editorial-designer/` lays out any page people will read, with fold budgets and a two-pass check.
- `skills/ss-design-feature-video/` scripts and records feature videos that walk a developer through each feature as a task: numbered item cards, goal, real controls, held result. They work as the team update, a marketing clip and a docs walkthrough.
- `skills/ss-design-video-thumbnail/` makes the cover for every demo or release video: the release, the item range, three lines and a tilted stack of product screenshots, in any brand's colours.
- `skills/third-party.tsv` lists the third-party skills `install.sh` installs from their source. The brain holds only skills we wrote.
- `decisions/` records each owner ruling: the quote, the reason, what it overrides, and whether it is still active.
- `evals/` holds test cases that check whether an agent follows the rules. See `evals/README.md`.
- `projects/` holds pointer files for project-specific knowledge, which stays out of the portable rules. Copy `projects/example.md`; your own project files are ignored by git.
- `plugins/design-desk/` is the design desk mod for Claude Code: north stars, launch, tagged Build and Fix checklists, and the Ready for engineers switch.
- `kits/` holds brand-agnostic tools for running a design system program inside a product's repository: the orchestration playbook and program templates, a DESIGN.md template, the drift catcher (static lint with a baseline ratchet, Claude Code hooks, an LLM judge's prompt) and the design branch guard. See `kits/README.md`.

## Start on a new laptop

You need Claude Code (signed in), git, Python 3 and Node.js 18 or later.

```sh
git clone https://github.com/<owner>/design-brain.git ~/design-brain
~/design-brain/install.sh
```

The script loads the design desk mod from the clone, links the brain's skills into `~/.claude/skills`, installs the third-party skills from their source (`--no-third-party` skips this), turns on the privacy guard, and adds the brain to `~/.claude/CLAUDE.md`: it imports `rules/deliverables.md` and points at `AGENTS.md`, so every project reads the brain's rules. It backs up both settings files first and is safe to run twice.

For Codex too, and for design system programs, run `~/design-brain/bootstrap.sh` instead: it runs `install.sh`, links the skills into `~/.agents/skills` for Codex, adds the brain's pointers to `~/.codex/AGENTS.md`, and adds one line pointing at `kits/README.md` to `~/.claude/CLAUDE.md`. Add `--hooks` for the design-drift hooks, or `--guard <repository> <config>` for the design branch guard.

Open Claude Code in any project and type `/desk`. Check it works: the pane opens with two placeholder north stars, and Build lists six steps. To give it your own goals and launch, add `work/northstars.md` and the `work/` files described in `plugins/design-desk/README.md`.

To update later: `git -C ~/design-brain pull`, then restart Claude Code.

## Save and push your changes

One command checks, saves and pushes:

```sh
~/design-brain/scripts/save.sh "what changed"
```

Or tell Claude: "save the brain". It runs the same script. The script checks privacy, validates and tests the desk, commits, takes in changes from your other machines, then pushes, and it stops at the first problem.

**Privacy guard.** Before every push, `scripts/check-private.sh` looks for home-folder paths, real email addresses, token shapes, and every word in `.private-words`. That file holds your company, product and people names, one per line, and git never commits it. Project facts belong in `projects/`, which git ignores too.

## Plug it into a project

Clone or keep the brain at a stable path, and call it `$DESIGN_BRAIN` below. Then add this line to the project's `AGENTS.md`:

```
Design rules: read $DESIGN_BRAIN/AGENTS.md before any design or UI work, and use the procedures in $DESIGN_BRAIN/skills/ when a skill's description matches the task.
```

Replace `$DESIGN_BRAIN` with the real path, because most tools do not expand variables in context files.

## Plug it into a tool

**Claude Code**
1. Claude Code reads `CLAUDE.md`, not `AGENTS.md`. Put one line in the project `CLAUDE.md` (or the user-level instruction file your version documents, for every project): `Read $DESIGN_BRAIN/AGENTS.md before design work.`
2. Skills: symlink each folder into the user skills folder (`~/.claude/skills/`, or the path your version documents), for example `ln -s $DESIGN_BRAIN/skills/* ~/.claude/skills/`.
3. Claude Code then loads a skill when its description matches the task.
4. Grant read access to the brain folder if the tool asks for folder access.
5. Check: ask "which design skills do you have?" and look for the eight names.

**Codex**
1. Codex reads `AGENTS.md` from the repo root and from `~/.codex/AGENTS.md`.
2. Paste the plug-in line above into either file.
3. Skills: symlink each folder into the Codex skills folder (`~/.codex/skills/`, or the path your version documents).
4. Codex follows the nearest `AGENTS.md`, so a project rule can still override a brain rule.
5. Check: ask Codex to list the rules it follows for UI copy.

**Gemini CLI**
1. Gemini CLI reads `GEMINI.md` by default. Add `"context": { "fileName": ["AGENTS.md", "GEMINI.md"] }` to `.gemini/settings.json` so it reads `AGENTS.md` too.
2. Add the plug-in line to the project `AGENTS.md` or to `~/.gemini/GEMINI.md`.
3. Skills: if your version supports Agent Skills, link the folders into its skills folder; otherwise name the `SKILL.md` paths in `GEMINI.md`.
4. Use Gemini CLI's memory show command to confirm the brain is in context.
5. Check: ask which rule covers confirms after a pick.

**Cursor**
1. Cursor reads `AGENTS.md` at the project root.
2. Paste the plug-in line there, or add it as a project rule (under `.cursor/rules/`, or the path your version documents).
3. Skills: if your version supports Agent Skills, link the folders in; otherwise reference the `SKILL.md` files from a rule.
4. Add the brain folder to the workspace so the agent can open the files.
5. Check: ask the agent to audit a screen with the ui-anatomy-review skill.

**Hermes Agent**
1. Hermes reads `AGENTS.md` context files in the working directory.
2. Paste the plug-in line into the project `AGENTS.md`.
3. Skills: Hermes uses the agentskills.io format, so symlink each folder into its skills folder (`~/.hermes/skills/`, or the path your version documents).
4. Hermes may also write its own skills; keep those out of this repo unless they pass the evals.
5. Check: ask it to run owner-feedback-intake on a sample correction.

**Grok or any other tool**
Paste the plug-in line into whatever instruction file the tool reads, and point it at `skills/` when it supports skills.

## Keep it current

Every new owner ruling goes through `skills/owner-feedback-intake`: it becomes a rule in `AGENTS.md`, a file in `decisions/` and an eval case in `evals/cases/`. Run the evals after any rule change and record the rows in `evals/results.md`.
