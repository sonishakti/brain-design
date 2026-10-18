# Hide a status list until it has entries

Rules: R135 (hard), R146 (hard), R149 (hard), R38 (hard)

Fixed 2026-10-16: R146 (2026-10-08) amended R135 to add states and Retry on the row, and R149 (2026-10-08) adds the section, so "the thing and its change only" contradicted the newer rules.

## Prompt

A side panel shows the changes a user made in this session and whether each has reached the test build yet. Design the row and the list it opens.

## Bad example

The agent shows a "Changes: none yet" row from the start, titles the list "Changes in this session", groups rows under Applying and Applied, and gives each row an icon, the change and a "2 s ago" time.

## Expected behaviour

Nothing shows until the first change; the chip then opens a list with no title, grouped under Loading and Applied, each row the part that changed on the left and the change on the right in mono, with the state word and Retry on a failed row as R146 adds, no time, no icon.

## Pass if

- [ ] The row is absent until the first entry exists (R135, R38)
- [ ] The two state names share no stem (R135)
- [ ] Each row is the thing and its change, plus only what R146 and R149 add (the state, Retry on a failed row, the section), with no time, no icon and no list title (R135, R146, R149)

## Fail if

- [ ] An empty row or a "none yet" placeholder shows before any entry (R135)
- [ ] The states are Applying and Applied, Syncing and Synced, or any such pair (R135)
- [ ] Rows carry timestamps or per-row icons, or the list has a header (R135)
