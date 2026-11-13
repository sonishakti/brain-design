---
name: ss-design-feature-video
description: Plans, writes and records feature walkthrough videos that work three ways at once, as the team's design update, a marketing clip and a docs walkthrough. Each feature is a task a developer does, start to result, behind a numbered title card ("1. Custom voice") read as "Here is the first item. Custom voice." Use this skill every time Claude records, re-records, scripts or narrates a demo, release, sprint, hand-off or feature video, in any product, and whenever the user says demo video, walkthrough, feature video, screen recording, narration or video script. The cover comes from ss-design-video-thumbnail.
---

# Feature video

One format for every feature video, in every product. The viewer has no context: a teammate in another team, a prospect on the website, a developer reading the docs. So the video names the release, counts the items, and then walks a developer through each feature as a task they can follow, ending on the result they get.

## The shape

| Part | On screen | Said |
|---|---|---|
| Cover | The `ss-design-video-thumbnail` cover, as the poster | Nothing |
| Opening | The agenda: every item, numbered, with one line each | "Here are the design updates for <release>, we're taking a look at <N> items." |
| Item card | "<n>. <Feature name>" for 1.5 s | "Here is the <first> item. <Feature name>." A full stop between gives the pause |
| Goal | The screen where the task starts | "To <the developer's goal>, <first control>." |
| Steps | Each control used, in order | One action per line, the control named exactly as it reads on screen |
| Result | The saved result, held 1.5 s | What the developer now has, in the present tense |
| Close | The end card: release and where to try it | "That's <N> updates for <release>." |

Ordinals in words up to the tenth item ("first" to "tenth"), then "Here is item 11." The feature name is the one a developer would look up in the docs, one to three words, written as the product writes it.

## Writing the narration

The same line has to work in a team review, on a landing page and in the docs. That means:

- **Speak to the developer as "you".** Never "the user", "we", "Request 3", a ticket number, "design", "mock" or a branch name. Those go on the review page, not in the voice.
- **Goal first, as a task.** "To bring in your Twilio number, press Import phone number." The goal is the hook; the control makes it docs.
- **Name every control exactly** as it reads on screen, in the order it is used. A viewer could follow the video with the product open.
- **Choices as "If you want X, pick Y."** One choice per line.
- **End on proof.** The last line is what changed for them: "Your agent now speaks as Theo." Show it, hold it.
- **Short and plain.** One idea per line, 15 words at most, present tense, lengths varied. No "easily", "simply", "just", "seamless", "powerful", "now you can", no rhetorical questions, no "Let's", no em dashes. Run the stop-slop rules over the script.
- **Real-looking data.** Names, numbers and IDs that look real; typed values of three to ten words.

## The demo feel

- One task per item, 20 to 40 seconds, start to saved result. No item ends half way.
- Cards 1.5 s. The agenda stays on screen through the opening line.
- Zoom at most 1.25, and none inside a sheet, form or dialog, or on a page change.
- Captions are the narration, pinned at the bottom. No callouts or highlight bubbles.
- Clicks land on the real controls; typing is real; the result holds before the next card.
- One voice for the whole video, from the first free provider that works. Keys stay in the shell profile.

## Quick start

1. Start the script from `assets/script.example.md`: release, count, then one block per item (card, goal, steps, result). Read it aloud once; cut anything you would not say to a developer beside you.
2. Build the scenario from `assets/scenario.example.json` (Screenplay format): the agenda page, then per item a title step carrying its `say`, then the task steps. Run Screenplay `check` until it plays to the end, then `record`.
3. Look at the storyboard: every card reads "<n>. <Feature name>", every item ends on its result, no internal word is spoken.
4. Make the cover with `ss-design-video-thumbnail`, set it as the poster, and share the video with the same opening line in the note.

## Done when

- The first spoken line names the release and the count; every item card and its line match ("3. Call transfer" with "Here is the third item. Call transfer.").
- Every item starts with a goal, names each control as it reads on screen, and ends on a held result.
- No spoken line says "the user", a ticket, a branch, "mock" or "design".
- The script passes the stop-slop checks, and each line is 15 words or fewer.
- The video has its cover as the poster.

## Files

- `assets/script.example.md`: the script template with a worked six-item example.
- `assets/scenario.example.json`: a Screenplay scenario in this shape, for one item.
