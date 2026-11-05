# Inbox

Every ask routed in the program. The ops session keeps this file; no other session edits it.

1. The lead sends `INBOX: <topic> · "<the owner's words>"`; ops commits it and answers with the ID.
2. Topics report in their own `RESUME.md`; ops copies the status here.
3. The drift judge adds `fix`, `spec` or `ask` lines.
4. Only the owning topic's commit, or the owner through the lead, closes an ask.

Status: `open`, `in progress`, `done <commit>`, `parked`, `needs owner`.

| ID | Date | From | Words | Topic | Status |
| --- | --- | --- | --- | --- | --- |
| I-001 | <date> | <owner, or "via the lead (paraphrase)"> | "<exact words>" | <topic> | open |
