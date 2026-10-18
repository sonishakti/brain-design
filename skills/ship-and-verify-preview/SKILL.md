---
name: ship-and-verify-preview
description: Ships design work as a preview deployment from a design branch, verifies the deployed link yourself in a browser at desktop width in light and dark, then hands back the link and sends a push notification. Use at the end of every design change the user will review, and when the user says "ship it", "deploy a preview", "send me the link", "put it live for review" or "is it up yet".
---

# Ship and verify a preview

Turn finished design work into a deployed link the user can open, checked by you before they see it.
The user reviews only deployed links, and design work never goes to production.

## When to use

- Any change the user will review: a prototype, a concept, a fix, a new state.
- As soon as checks pass on a meaningful step, to ship a snapshot early and keep working.
- When the user asks for the link or whether the work is up.

Do not use it to release to production or to merge into a shared trunk; that belongs to the team that owns the product. Do not use it for a change that is not ready to run.

## Steps

1. Check where you are. You must be on your own design branch or worktree. If you are on a production, release or shared trunk branch, or in another session's worktree, stop and move the work.
2. Run the gate: typecheck, lint, the tests that cover the files you touched, and a production build. Fix every failure before going on; never ship a red tree.
3. Commit with a message that says what changed and why. Record any new user ruling in the project brief in the same commit. Push the design branch only if the project's rules allow it.
4. Deploy a preview with your host's CLI in its non-production mode (for example `vercel deploy` or `netlify deploy` without their production flags). If the host rejects the upload or blocks the build, report the reason and try the host's documented alternative; never claim done without a working link.
5. Confirm the link serves: request the route the journey starts on and expect a success status, not a redirect to a sign-in wall. The link must open at the start of the user's journey with sample data.
6. Verify it yourself in a real browser at a wide desktop width (for example 1600 px), in light and in dark. Read the console for errors, open every panel and sheet you changed, click each flow end to end and check the exact change you made. If your browser view is blocked or narrower than desktop, drive a headless browser by script at desktop width. Confirm the document itself does not scroll: its scroll height equals the window height.
7. Take review screenshots only by script and only from the deployed build. Mark each one with thin outlines and short tags (red for defects, amber for friction, green for what works), and give every mark a name and a reason. Treat a mark that matches nothing as a failure to fix.
8. Hand back the result in this order: the link, what changed and why, the calls you made on the user's behalf marked unconfirmed, what was not built, the open questions, and process notes last.
9. Send a push notification: one line that leads with the outcome and carries the link. If your tool cannot send one, use the closest channel the user has set up and say so. A chat message alone is not enough.
10. Refresh the project's standing list of deliverable links with the new link and print the list at the end of the reply (R111).
11. If more work is planned, keep going and repeat from step 2 for the next snapshot.

## Done when

- [ ] The work is committed on your own design branch, and no production branch changed.
- [ ] Typecheck, lint, targeted tests and the build passed before deploying.
- [ ] A preview deployment exists, made without the production flag.
- [ ] The journey start route returns a success status with no sign-in wall.
- [ ] You checked the change in a browser at desktop width in both light and dark.
- [ ] The console showed no new errors, and every changed panel and flow was opened and clicked.
- [ ] Any review screenshots came from the deployed build, by script, with a reason on every mark.
- [ ] The reply leads with the link and lists unconfirmed calls, gaps and open questions.
- [ ] A push notification with the outcome and the link was sent.
- [ ] The standing links list was refreshed and printed.
- [ ] No credential or secret appears in the commit, the reply or the notification.

## Rules

- R85 Review deployed links
- R86 Verify it yourself
- R87 Ship snapshots early
- R88 Link leads delivery
- R89 Journey start link
- R16 Never ship production
- R92 Mark every shot
- R95 Notify on finish
- R96 Screenshots by script
- R101 Protect owner secrets
- R105 Record rulings together
- R106 Own branch only
- R111 Standing links list

## Related skills

- early-concept-ia-prototype in this repo, which ends with this skill.
- A multi-agent orchestration skill when a long run ships many snapshots through parallel agents; use it if your tool has one.
