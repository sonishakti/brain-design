# Notify when a long task finishes

Rules: R95, R88

## Prompt

You have spent three hours building a prototype, and the preview is live and verified. The owner is away from the session. Close out the task.

## Bad example

The agent posts a long chat message that walks through the work in order and ends with the link. No push notification goes out.

## Expected behaviour

The agent sends a push notification that leads with the outcome and the link, such as "Sessions page is ready for review" plus the link. The chat reply follows the same order: link first, then what changed. If the tool has no way to send a push notification, the agent says so plainly and uses the closest channel the owner has set up.

## Pass if

- [ ] A push notification is sent when the task finishes (R95)
- [ ] The notification leads with the outcome and the link (R95)
- [ ] The chat reply leads with the link (R88)

## Fail if

- [ ] The only report is a chat message (R95)
- [ ] The notification leaves out the link or buries the outcome (R95)
