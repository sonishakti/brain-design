# Design system program

Started <date> by <owner>. Everything the program knows lives in this folder on `<design branch>`, so any agent on any laptop can pick it up without the chat.

## Goals

1. <What "world-class" means for this product, before against after.>
2. The system keeps working: drift is caught fast and sorted into a fix or a spec change.
3. The work lives in files and resumes in any agent on a new laptop.

## Phases

| Phase | Covers | State |
| --- | --- | --- |
| 1 | Spacing and layout (ghost layout first) | Open |
| 2 | Type | Research only |
| 3 | Colour, themes and gradients | Research only |
| 4 | Expressive layer | Research only |

## Where things are

| Need | File |
| --- | --- |
| The spec | `DESIGN.md` |
| Routed asks | `INBOX.md` |
| Decisions | `decisions/` |
| Lead brief | `LEAD.md` |
| Topic state | `<topic>/RESUME.md` |
| Drift catcher | `tools/drift/README.md` |

## Owners and sessions

| Topic | Owns | Session | Worktree |
| --- | --- | --- | --- |
| Lead | Talks to the owner, routes asks | | main checkout (never commits) |
| ops | Spec frame, program files, inbox, drift | | |
| <topic> | <area> | | |

## Rules every session follows

- <The one design branch, the allowed paths, where new tokens go.>
- <How to publish and confirm the preview.>
- Ask the owner only for a pick or before anything outward or irreversible.
- Keep your `RESUME.md` current.

## Resume on a new laptop or another agent

1. Clone the repository; check out `<design branch>`.
2. Clone the brain; run `bootstrap.sh --hooks`.
3. Read this file, then `LEAD.md` or `<topic>/RESUME.md`.
