# Keep locked and out-of-scope files out of the Issues list

Date: 16 Oct 2026

## What happened

The copy lint flagged 13 strings in locked shared code and old explorations. The Issues list showed them as open issues, and Fix all sent them twice. The agent rightly refused to edit them, so the same list came back again.

## Why it was missed

Step that should have caught it: The copy lint's file list in the gates, and the Issues parser in the desk.

The lint gate scans the whole repo, with no scope. The issue parser trusts every hit as fixable. Nothing compares the hits with the project's allowed paths or with the files changed in the sprint, and a refused item is never marked out of scope, so it reappears.

## The new rule and its check

Rule: Lint only the files changed in the current sprint that sit inside the project's allowed scope, and mark any hit outside it as out of scope, never as an open issue. Why: a list of issues no one may fix comes back on every Fix all.

Enforced by: The desk 2.2.3 scoped lint reads .design-ops/scope-allow.txt or the sprint's changed files. A desk test fails if a locked or unchanged file appears in the Issues list.
