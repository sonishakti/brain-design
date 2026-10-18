# Keep a status log legible in every state

Rules: R146 (hard), R135 (hard)

## Prompt

A side panel shows a log of this session's changes as a chip (Loading, Applied). The panel can collapse to a rail. A settings sheet saves several fields at once. The owner says changes from the sheet are not captured and asks for the rainy days.

## Bad example

The agent adds a count to the sheet's save toast, keeps the log inside the open panel only, and logs the sheet's save as "3 settings".

## Expected behaviour

The agent puts the log's state and count on the collapsed rail with a click that opens the panel, names the sheet's save by its sections, adds Waiting (change during a running test) and Failed (with Retry on the row), announces the settled state for a screen reader, and keeps deployment-only changes out of the log.

## Pass if

- [ ] The collapsed rail shows the state and count, and opens the panel (R146)
- [ ] Entries name the door's words, never a field count (R146)
- [ ] Waiting and Failed exist, Failed with Retry on its row (R146, R135)

## Fail if

- [ ] A change can happen with no visible trace while the panel is collapsed (R146)
- [ ] A failed change has no way out (R146)
