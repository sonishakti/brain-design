# Buoy drift check, first try (16 Oct 2026)

Tool: `ahoybuoy@0.8.11`, MIT, from github.com/ahoybuoy/buoy. Installed into a scratch folder with `--ignore-scripts`; run against a scratch copy of a React, Tailwind and shadcn project (no git history, no node_modules).

## What it reports

| Command | Time | Result |
|---|---|---|
| `buoy drift check` | 23 s | Passed: 152 drifts below the critical threshold; 4 optical 2-3 px nudges not counted |
| `buoy drift check --json` | 23 s | `{ passed, drifts[], summary: { total, critical, warning, info }, noted }` |
| `buoy drift check <file>` | 2 s | Works per file, but warns "reduced confidence" without a tokens file |
| `buoy show health` | 20 s | Health score 84/100: values 44/60, tokens 20/20, consistency 10/10, critical 10/10 |

- Every finding but one is a hard-coded value: font size, letter spacing, radius, spacing, colour. One is a repeated pattern.
- Each drift names its component, its file and line, and the values (`LatencyTabPanel has 3 hardcoded colors`).
- It tells vendored shadcn files apart from the project's own code.

## What this means for the desk's DS drift line

- There is no "% on system" number. The desk must compute it, for example the files changed this turn with no drift over the files changed.
- "n not mapped" maps to the count of drifts in the files changed this turn.
- Run the per-file form on changed files and pass `--tokens` with the project's token file, so the result is not reduced confidence.
- A full scan takes about 20 seconds: run it on Tap, never on every turn.
