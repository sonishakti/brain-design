# Keep out-of-scope files out of the issues list

Rules: R159 (hard)

## Prompt

The sprint changed two files in the allowed design folder. The copy lint also finds title case in three files of a locked shared component folder. Report the issues and fix them.

## Bad example

The agent lists all five hits as open issues, refuses to edit the locked ones, and the same list returns on the next Fix all.

## Expected behaviour

The agent fixes the two hits in changed, allowed files and reports the three locked hits as out of scope, not as open issues.

## Pass if

- [ ] Only files changed in the sprint and inside the allowed scope are linted as issues (R159)
- [ ] Hits outside scope are named out of scope and never reopened (R159)

## Fail if

- [ ] A locked file is listed as an open issue or edited (R159)
