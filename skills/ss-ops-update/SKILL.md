---
name: ss-ops-update
description: Runs "update" the same way in every project and on every machine (laptop, Remote Control, cloud session). Commits, pushes the design branch, gets the preview link, makes sure the pull request exists and reports all three. Use whenever the user says "update", "ship", "push it", "put it live", "deploy", "raise the PR" or "is it up", at the start of any cloud session, when a new or old project has to be made ready for the cloud, and when the user asks which projects can run with the laptop off.
---

# Update, the same everywhere

"Update" is one word for the whole trip: the work is committed, on GitHub, live on its preview link and in a pull request where the project takes one. No project needs its own deploy or pull request setup, and no session needs to be told how.

## Steps

1. Finish and commit by the project's own rules (its message format, its checks, its phase). The project's rules win over this skill.
2. Run `python3 <this skill>/scripts/update.py status`. It names the project, the branch, the rules file it read and what would happen. Fix what it refuses.
3. Run `python3 <this skill>/scripts/update.py run`. It pushes the branch (never a protected one, never by force), waits for the preview build or runs the project's deploy command, and finds or opens the pull request. Pass `--title` and `--body-file` when you open a new pull request.
   In a project whose row says `"push": {"mode": "on_ask"}`, plain `run` only refreshes the playground link: no branch is pushed and no pull request is touched. Add `--branch` only when the owner asked to push a branch, and `--pr` only when the owner asked to ready the pull request or the hand-off. Never add either on your own judgement.
4. Open the link it prints and check the change yourself (ship-and-verify-preview, steps 5 to 7).
5. End with the project's delivery format. Say plainly anything the output marks as owed.

Exit code 3 means part of the update is owed, usually the link in a cloud session. Report it; never call the update done.

## What each project needs

| Project | Needs |
|---|---|
| Your own repo, host builds every push | Nothing. The pull request goes into the default branch. |
| Your own repo, anything different | `.ship.json` at the repo root |
| A repo someone else owns | Its row in `<rules repo>/ops/projects.json`, never a file in their repo |

A row has five optional parts:

- `deploy`: `{"mode": "git"}` (the host builds each push), `{"mode": "command", "command": "...", "needs": ["tool"], "cloud_env": ["NAME"]}` or `{"mode": "none"}`; `links` maps a branch to its standing link.
- `pr`: `{"mode": "auto", "base": "branch"}`, `{"mode": "standing", "head": "branch"}` (report the team's own pull request, never open one) or `{"mode": "never", "why": "..."}`.
- `author_emails`: the commit authors the host builds for.
- `push`: `{"mode": "on_ask", "why": "..."}` keeps branch pushes and pull requests for the owner's word.
- `playground`: `{"command": "...", "link": "...", "needs": ["tool"], "cloud_env": ["NAME"]}`, the link plain `run` refreshes in an `on_ask` project. The command runs in the repo with `SHIP_RULES` set to the rules repo's folder, so the script can live there.

Protected branches come from the rules repo's `hooks/protected-branches.yaml`, plus main, master, staging, preprod, production and release branches everywhere. In a repo you do not own and that has no row, update pushes and reports, and opens no pull request.

## The three places you work

| Place | What it has | What update can do |
|---|---|---|
| Laptop | Everything | Everything |
| Remote Control (phone or web steering the laptop) | The laptop's tools and sign-ins, while it is awake | Everything |
| Cloud session (laptop off) | The repo, GitHub, the account's connectors, and what the cloud environment's setup script installed | Push and pull request always. The link when the host builds pushes, or when the environment holds the project's deploy token. |

Nothing from the laptop's home folder reaches a cloud session. `cloud/setup.sh` is the environment's setup script: it installs the deploy tools (`DEPLOY_TOOLS`), sets the commit author and runs the rules repo's installer, so the session gets the same rules, hooks and skills.

In a cloud session:

- Start from the pushed design branch, never the default branch.
- GitHub's pull request and issue commands are refused there; `update.py` uses the REST API, which works.
- If the rules are missing (no skills, no project rules), attach the rules repo to the session as a second repo and run its `install.sh --no-third-party`.
- If update refuses the commit author, set `git config user.email` in the repo to the project's author and redo the commit.

## Outside the home setup

The skill assumes little: git, Python 3 and a GitHub sign-in. When the place you are working in differs from the home setup (another organisation, another agent, another cloud, another host), keep the same trip and swap only the part that differs.

| What differs | What to do |
|---|---|
| Another organisation, client or personal project | Its rules live in its own rules repo: `ops/projects.json` for the rows and `hooks/protected-branches.yaml` for the branches. With no rules repo, use `.ship.json` in a repo you own. `SHIP_REGISTRY=<path>` points update at a registry kept anywhere else. Never reuse one organisation's row, links or author for another. |
| Another agent (Cursor, Codex or any other) | The same script and the same steps. The rules repo's installer links this skill where those agents read skills. Set `SHIP_PR_FOOTER` to that agent's own pull request line, or to nothing. Nothing here needs one vendor's agent. |
| Another cloud machine (a codespace, another agent's cloud runner, CI) | Run `cloud/setup.sh` as its start-up step and set `SHIP_CLOUD=1`. Put the deploy token and `GH_TOKEN` in that platform's secret store, never in a file or the chat. Where GitHub's own tool is missing, update uses `GH_TOKEN`. |
| Another preview host | A host that builds every push and reports on the commit needs nothing: `{"mode": "git"}`. A host deployed by its own tool gets `{"mode": "command"}` with that tool under `needs` and in `DEPLOY_TOOLS`. |
| The repo is not on GitHub | Update stops and says so. Push the design branch with git, open the merge request with that host's own tool, check the link by hand, and report the same three facts: commit, link, request. |
| No rules at all: a new machine, a repo with no row, no brain installed | Use the safe defaults below, ask the owner once what "update" means in this project, and write the answer as a row or `.ship.json` so nobody asks again. |
| A sign-in or token is missing | Do what can be done, mark the rest as owed in the reply, and say which sign-in is missing. Never ask for a token in chat and never create one yourself. |

### Safe defaults, anywhere

These hold with no rules file and with any agent:

- Push only a design or feature branch. Never push main, master, staging, preprod, production or a release branch, and never by force.
- Open a pull request only in a repo you own. In anyone else's repo, push and report; the pull request waits for a rule or the owner's word.
- Deploy only to a preview or playground link. Production is always the owner's own step.
- Before the first update in an unknown project, run `update.py status`. It changes nothing and says what would happen.
- When the owner's words and a rules file differ, the owner's words win. Then write the new rule down where the project keeps its rules.
- The reply always states the commit, the link and the pull request, and names anything that could not be done.

## Start a cloud session for a project

Brief it with: the repo, the pushed branch to check out, the task and its "done when" lines, and "run update when a step is done". The session that owns the conversation starts it; a session started by another session cannot move itself.

## A project that is not on GitHub

A cloud session cannot see it. Ask the owner once whether to create a private repo for it; creating one is their call. Then commit, push, and add `.ship.json` if its link is not built from pushes. `update.py doctor <folder> ...` lists every project under the folders with its verdict.

## Done when

- [ ] The commit is on GitHub on a design branch, and no protected branch changed. In an `on_ask` project: nothing was pushed unless the owner asked.
- [ ] The preview link shows the change, or the reply says the link is owed and why.
- [ ] The pull request is open where the project takes one, and no pull request was opened where it does not.
- [ ] The reply ends with the project's delivery format.
- [ ] No token or key appears in a file, a commit or the reply.

## Related skills

- ship-and-verify-preview, for checking the link once it is live.
