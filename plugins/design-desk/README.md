# Design desk 3.20

A quiet desk. It adds nothing to a prompt until you tap. What you add sits in your message box as one tag, such as `[Desk: Scope, Fix · This build]`: type your own words after it (a link, a question) and press Enter once. The agent gets your words, with the full checklist beside them. Each tap shows above the prompt box with a × to remove it, rides on your next prompt once, or goes alone with Send now. The Desk On button, top right, switches the whole desk off.

## What it shows, top to bottom

Open with every new chat at the top, then four filled cards: North stars, Build or Fix, Ready for engineers, and Police pinned to the bottom. North stars (strategy, objective and the two north stars, then the launch when there is one), Build or Fix (two tabs, then the steps), Ready for engineers (a simple card: its title and switch, nothing else) and Police (Flag it). One look first, detail on tap. Every checklist starts collapsed; tap a step to open it. The north stars are set once per project, in `work/northstars.md`, so every chat and teammate reads the same ones: once they exist, step 1 leaves the Build list and Edit north stars, in the North stars card, opens its checklist there. Each step has a mark on its right: a faint ring, an ink ring for the next one, and a green tick with Done once the agent reports every check in it done. A skipped check takes the tick back off. Fix checks sit in three groups (Flows and words, Visual, Quality) that open on tap. Strategy and Objective always show, as Not set yet until step 1 writes them. Scores appear after the agent's first report. Tags such as B2.4 and F3 go to the agent but are never shown to you.

| Part | Reads | You can |
|---|---|---|
| North stars (L1) | `work/northstars.md` | See the two goals side by side. Check current numbers asks for PostHog in chat. |
| Launch (L2) | `work/registry.yaml` and every `work/**/F*.md` | See the next release date and the Done, WIP, In review and Blocked shares of its tasks. |
| Followed | the agent's last report, per mode | See one row for the mode in use: Checklist is the share of its tags reported done, System the share of the changed screens built from this project's own library. `--` until measured. |
| Build | the six steps below | Open a step, tick its checklist, Add it. |
| Fix | the fifteen checks below | Pick This build or a feature, tick what to check, Check. |
| Skipped | the agent's last reply | See which tags it left out or skipped. Send back, or Dismiss. |
| Police | | Flag the agent by hand. It audits the last turn and writes a case. |

## Build or Fix picks itself

The Build and Fix tabs head their card as one wide switch, the one in use filled. As you type, the desk reads your words and moves the tab: "fix the header", "audit the calls page" or "polish the empty state" open Fix; "build a new settings page" or "explore an onboarding idea" open Build. A fixing word counts double, so "fix the new page" is a fix. "From your message" shows when your words picked it. Tap a tab yourself and it holds until that message goes; the next message is read again.

## Open with every new chat

The last row, "Open with every new chat here", turns the desk on for this project folder: every new chat in it opens the desk beside the chat, without taking the keyboard. The list of folders lives in the desk's own store on your machine, never in the project, so nothing is added to a team repo. Turn it off on the same row.

## QA deliverable template
`templates/qa-deliverable.html` is the blank FE versus design audit page: the title line, the four columns (#, Issue with FE marked in red, Design reference, Details), the Details fields (problem, Where, Commit, Fix), the "New design fix" tag and every style, with `{{...}}` placeholders. When the desk is on and a message asks for QA or an audit, the prompt carries a line telling the agent to copy this file, add one row per issue and keep the format exactly.

## Feature video and cover
When the desk is on and a message records, scripts, publishes or shares a video (video, screen recording, re-record, thumbnail, poster, cover image), the prompt carries a line telling the agent to make it a feature walkthrough with the design brain's `ss-design-feature-video` skill: "Here are the design updates for <release>, we're taking a look at <N> items." over the agenda, a "1. <Feature name>" card read as "The first feature is <Feature name>.", then what the feature is for and why, told to "you" with each control named as it reads on screen, ending on the result and the close "Here were the <N> features for <release>. Please let us know your thoughts and comments.", with the skill's narration rules and script lint. It also tells the agent to make the cover with the `ss-design-video-thumbnail` skill in the organisation's preset, set it as the poster and send it with the video.

## Ready for engineers

One switch under Build and Fix, Off by default.

- **Off, the design phase:** pixel-perfect UI, fast and lean. With Build or Fix work, the prompt says: push, deploy the review link, check the screen once, and skip the shared-branch merge, typecheck and tests.
- **On, the hand-off:** merge the shared branch, typecheck, run and fix the tests, screenshot every state against the approved review link, record the demo video with [agent-screenplay](https://github.com/gmpetrov/agent-screenplay), then push to the final branch and update the pull request. The reply ends with what still needs an engineer.
- **Desk closed:** the word "hand-off" turns it on; a push that names neither phase gets one question, "Design push or hand-off?"
- **The rules file decides the steps.** The desk reads `CLAUDE.local.md`, then `CLAUDE.md`, then `AGENTS.md` for two lists and adds them to the prompt word for word. It never adds a step of its own:

```md
## Design phase
- <each step the design phase runs>

## Hand-off
- <each step the hand-off runs>
```

## Tags and the cross-check

Every item the desk sends carries a tag: `B2.4` for Build step 2, item 4, or `F3` for a Fix check. The prompt ends with a table the agent fills in: Tag, Step, Check, Status and Note, with the step and the check written out, so you read the result without decoding tags. The desk also still reads the older one-line form, `B2.4 · done`. When the turn ends, the desk lists every tag that is missing or skipped. It never blocks, retries or detects anything by itself.

| Tag | Build step | Role |
|---|---|---|
| B1 | North stars | CPO on Opus |
| B2 | Scope | PM on Opus |
| B3 | Stories and plan | PM on Opus |
| B4 | UX: read what exists, list everything the live screen has, map every path, reuse patterns | UX designer on Opus |
| B5 | UI: library components, colour tokens, type and spacing steps, every state, contrast, carry every B4.3 item over, copy, animations with the stageshow skill | UI designer on Opus |
| B6 | Measure | QA on Sonnet |

Fix: F1 Carried over from production (every filter, menu item, option, column, action and state), F2 Information architecture, F3 Flows, F4 Buttons, F5 Colour tokens, F6 Type scale, F7 Spacing, F8 States, F9 Light and dark, F10 Copy, F11 Design system drift (runs Buoy), F12 Target sizes, F13 Long strings and a second language, F14 Dark patterns, F15 Personal data.

Build also asks for a guardrail metric (B1.6), a time budget and kill criteria (B3.6), first run and permission denied (B4.6), a dark-patterns check (B4.7), long strings and a second language (B5.8), no personal data in logs (B5.9), and animations with the stageshow skill (B5.10).

## Followed: Checklist and System

Each mode keeps its own two scores from its last report. Checklist counts that mode's tags (B for Build, F for Fix) reported done. When a prompt carries a design-system tag (B5.1, B5.2, B5.3, F5, F6, F7 or F11), it also asks for one line, `System · <n>%`, and the desk reads it. Green from 90, plain from 70, amber below.

System is measured against the project's own library, never a generic one. The desk reads it from a `## Design system` list in the rules file (`CLAUDE.local.md`, `CLAUDE.md` or `AGENTS.md`), else from a shadcn `components.json` (its `ui` folder and tokens file). F11 names that library too.

```md
## Design system
- Acme UI in packages/ui, tokens in packages/ui/tokens.css
```

## The files it reads

```md
<!-- work/northstars.md: a strategy, an objective, two north stars at most -->
Strategy: Win the self-serve builder
Objective: Make the first real call easy
- < 2 min · Time to first value · p80 of new users
- 90% · Task success rate · all active users
```

`work/registry.yaml` holds `releases:` with `name` and `date: YYYY-MM-DD`; the desk shows the first one on or after today. Each feature file's frontmatter has `name:` and a `tasks:` list whose items carry `stage:`. Stages follow a ten-stage work system: Done is Done; Review is In review; Blocked is Blocked; Research, UX, UI, Build and QA are WIP; Open is to do; Descoped is left out.

## Checks

```sh
claude plugin validate .
claude plugin test .
```
