---
name: ss-design-feature-video
description: Plans, writes and records feature walkthrough videos that work three ways at once, as the team's design update, a marketing clip and a docs walkthrough. Each feature is told to a first-time viewer, what it is for and why, then the task, start to result, behind a numbered title card ("3. Demo agents") that shows in silence after a pause, then is read as "The third feature is Demo agents." (net new) or "The third item is <the ask>, fixing <the broken flow>." (a fix). The narration leads with "you", gives the reason before the control, names the product and every provider in full, and closes "Here were the <N> features for <release>. Please let us know your thoughts and comments." Use this skill every time Claude records, re-records, scripts or narrates a demo, release, sprint, hand-off or feature video, in any product, and whenever the user says demo video, walkthrough, feature video, screen recording, narration or video script. The cover comes from ss-design-video-thumbnail.
---

# Feature video

One format for every feature video, in every product. The viewer has no context: a teammate in another team, a prospect on the website, a developer reading the docs. They hear each line once. So the video names the release, counts the items, and then tells them, for each feature, what it is for, why it works the way it does and how to use it, ending on the result they get.

## The shape

| Part | On screen | Said |
|---|---|---|
| Cover | The `ss-design-video-thumbnail` cover, as the poster | Nothing |
| Opening | The agenda: every item, numbered, with one line each | "Here are the design updates for <release>, we're taking a look at <N> items." |
| Pause | The previous item's result, held 1 s after its last line | Nothing |
| Item card | "<n>. <Feature name>", shown 0.6 s in silence before the line, 2.5 s in all | A net-new feature: "The <third> feature is <Feature name>." A fix or an ask on an existing flow: "The <third> item is <the ask>, fixing <the broken flow>." |
| Purpose | The screen where the feature lives | What the feature is for and why it exists, to "you" |
| Steps | Each control used, in order | What you can do, the control named as it reads on screen, and the reason for anything the product decides for you |
| Result | The saved result, held 1.5 s | What you now have, in the present tense |
| Close | The end card: release and where to try it | "Here were the <N> features for <release>. Please let us know your thoughts and comments." |

Ordinals in words up to the tenth item ("first" to "tenth"), then "Item 11 is…". The name is the tracker card's name, word for word ("MLLM Support"), the same on the agenda, the cover, the status page and in the note that shares the video, even when the screen calls the feature something else ("Speech to speech"). The narration names each control as it reads on screen. To use another name, rename the card first, on the owner's go (that is how "Default demo characters" became "Demo agents"). Never start the next item's line while the previous result is still on screen.

In the close, say "features" when every item is net new, "asks" when every item is a fix, "items" when they are mixed.

(24 Nov 2026) Why: the owner, on a video that renamed the card "MLLM Support" to "Speech to speech" and "Omnichannel strategy" to "Channels": "have the word to word name from clickup ... dont change the feature names".

(15 Nov 2026) Why: the owner, on a video that said "Here is the third item" straight over the end of the previous feature: "you should pause once a feature is done; show the template for the 3rd item then say 'The third feature is <feature-name>' if this is a net new feature else say 'The third item is <fix-name or the ask> <fixing broken flow for XYZ>'".

## Before you write

1. **Fix the words on screen first.** Every status, alert, tooltip and button the video shows is part of the script. Read them with the product's copy rules before recording. An error names what failed, where and which provider ("Twilio connection failed", never "Connection failed"), and its action is the verb the viewer expects ("Retry", never "Check again" or "Open the number to fix it"). If a string on screen is vague, fix the product, then record.
2. **Write a fact sheet, one block per item:** who needs the feature, what was broken or missing before, what the feature does about it, the reason behind each rule or limit it sets, the controls as they read on screen, and the result. Write it in the screen's own words: a state as its tag reads ("Live", "Not connected"), a control by its label, never a colour, light or dot, because the script inherits the fact sheet's words. A script written from the screen alone describes furniture; a script written from the fact sheet explains the feature.
3. **Give the fact sheet and this skill to a fresh agent** that has not built the feature, and ask it to walk a first-time viewer through the demo. The builder knows too much and writes shorthand.
4. **Run stop-slop three times:** on the outline, on the draft and on the final lines. Score the final script; below 35 of 50, rewrite.
5. **Lint it:** `python3 scripts/script_lint.py <scenario.json or script.md> --product "<Product name in full>"`. Fix every finding before voicing.

## Writing the narration

The same line has to work in a team review, on a landing page and in the docs, for someone who has never opened the product.

| Rule | Not this | This |
|---|---|---|
| Tell the feature's purpose and reason, never the screen's furniture. Ask of every line: what is the viewer trying to do or understand here? | "The session page carries the same ID, and its tip says how to use it." | "Phone calls and app sessions now sit in one list. To tell which is which, look at the mark at the start of each row." |
| "You" is the subject. The product, a panel or a note never is, where "you" can be. | "This note lists what Studio changes in your Twilio account." | "You can find what Harbor Studio changes in your Twilio account in this note." |
| Give the reason for every rule or limit the product sets, in the same line or the next. | "Custom voices are saved to this project, with their key." | "Custom voices are saved to their own projects only, because each one runs on that project's key." |
| Whole sentences. No fragments, no clipped pairs, no pointing words ("this project", "the spot", "here") without the noun they mean. | "Consent starts unticked." "One session matches. Open it." | "Before you save, confirm that you have the right to use this voice." "Your search finds that session. Open it to see the whole call." |
| A word leads every sentence, never a number, in digits or in words. | "One session matches." | "Your search finds that one session." |
| Narrate a help link as the doubt it answers, then the link, then what happens. | "Where to find this shows the spot." | "Not sure where to find your Account SID or Auth token in Twilio? Click Where to find this, and we'll open it for you." |
| The product's name in full, every time. Every provider by its own name. | "Studio creates the SIP trunk." | "Harbor Studio creates the SIP trunk in Twilio." |
| Say what you can do next, never what the pointer or a panel does. | "Hover the badges. The talk panel opens beside the cards." | "Once you click a card, you can talk to the demo agent." |
| Stay on the feature. A neighbouring feature gets one line on what you can do there, never its form, field by field. | "Enter your server's endpoint, then press Connect." | "You can open the integrations it needs, configure them and connect them from here." |
| Say a thing once. A line that repeats an earlier idea is cut. | "Test it before you connect anything." (a second time) | Cut it. |
| Introduce a new feature by what is ready for the viewer and the choice they have. | "To hear a voice agent before you build one, pick a demo agent." | "Get started with Harbor's ready demo agents on the Agents page. Pick the one you like, then clone it, or skip it and start fresh." |
| Say a state in the words on screen, never by how it looks: no colour, light, dot, glow or badge. The viewer looks for words, and the drawing is not a name they can find. | "Your Website widget is now live, with its green light beside Phone." | "Your Website widget now reads Live, like Phone." |
| A default or an example is never the only choice. Name it as the case, then say you can change it. | "Your agent now runs on OpenAI's gpt-realtime." | "Your agent now uses a speech to speech model from a provider, in this case OpenAI. You can change the provider if you need to." |
| Every control you show is explained by what it does for you, and shown working. A control you can't explain in one line is left out. | "Once you press End test, you can try a prompt change against the lines you typed with Run again." | "If you change your prompt, you don't have to type your messages again. Press Run again, and we send the same messages in a new chat test." |
| Close by asking for comments. | "That's four updates for Q4." | "Here were the four features for Q4. Please let us know your thoughts and comments." |

Also:

- **Speak to the developer as "you".** Never "the user", "Request 3", a ticket number, "design", "mock" or a branch name. "We" is the product team, used only for what the product does for you ("we'll open it for you", "we'll flag what is missing").
- **Reason before control.** Say what the step gets you, then the control: "If you want only phone calls, set Channel to Phone."
- **Name every control exactly** as it reads on screen. No "the button", no direction words ("top right").
- **A name is whose it is.** An agent's name is the customer's; a voice's name is the vendor's. Never say an agent "is" or "speaks as" a voice's name; say "your agent now uses the Theo voice".
- **Stop when the ask is shown.** An item shows its own ask, start to result, and ends. How it saves or deploys, or what a neighbouring setting does, is left out unless the ask is about it.
- **End on proof.** The last line of an item is what changed for the viewer, shown and held.
- **Length follows the thought.** A line is one or two whole sentences, up to about 25 words; a longer thought is two lines on two steps. Vary the lengths. No "easily", "simply", "just", "seamless", "powerful", "now you can", no rhetorical questions except the help-link doubt, no "Let's", no em dashes.
- **Real-looking data.** Names, numbers and IDs that look real.

(17 Nov 2026) Why: the owner, on a script full of lines like "Consent starts unticked", "One session matches. Open it", "Where to find this shows the spot" and "This note lists what Studio changes": "who scripts like this? ... walk the user through the demo for the first time ... lead with the user always as the subject ... the task is where to find in the session if this was a phone session or web session ... the whole reason and rationale for the design ... don't cloud the user's working memory with unnecessary instructions when talking about a feature". The old 15-word cap produced the fragments, so it is gone.

(24 Nov 2026) Why: the owner, on the Q4 items 5 to 8 walkthrough: "dont say green light - is that even a ui tech term ... fix at the core", "its not that open ai is the only vendor who will have MLLM model", "what is run test? i dont get it. you dont explain it either", "thats it no voice explanation no draft publish".

What the best product teams' docs, changelogs and style guides have in common (Linear, Stripe, Vercel, GitHub, Supabase, Google's developer style guide; read 17 Nov 2026): the benefit comes before the control, the goal before the action, the reader is "you", controls are named exactly, an error says what failed and what to do with no apology, the result is stated after the step, and the piece closes on one next step.

## The demo feel

- One task per item, 20 to 60 seconds, start to saved result. No item ends half way.
- Cards 1.5 s. The agenda stays on screen through the opening line.
- Zoom at most 1.25, and none inside a sheet, form or dialog, or on a page change.
- Captions are the narration, pinned at the bottom. No callouts or highlight bubbles.
- Clicks land on the real controls; the result holds before the next card.
- **Typing plays at three times speed** (Screenplay `"typingSpeed": 3`), never slower than twice. Nobody watches an ID being typed. (17 Nov 2026) Why: the owner, on a session ID typed at reading speed: "when demoing typing something just type it up fast like 2x or 3x typing speed".
- One voice for the whole video, from the first free provider that works. Keys stay in the shell profile.

## Quick start

1. Do "Before you write": fix the screen's words, write the fact sheet, hand it to a fresh agent with this skill and `assets/script.example.md`.
2. Build the scenario from `assets/scenario.example.json` (Screenplay format): the agenda page, then per item a title step carrying its `say`, then the task steps. Run the lint, then Screenplay `check` until it plays to the end, then `record`.
3. Look at the storyboard: every card reads "<n>. <Feature name>", every item ends on its result, no internal word is spoken.
4. Make the cover with `ss-design-video-thumbnail`, set it as the poster, and share the video with the same opening line in the note.

## Done when

- The first spoken line names the release and the count; every item card and its line match, and each card follows a held pause.
- Every item says what the feature is for and why before its first control, and ends on a held result.
- "You" is the subject wherever it can be; no sentence starts with a number; no pointing word stands without its noun.
- The product is named in full every time, and every provider by name, in the voice and on screen.
- No line explains a neighbouring feature's form, and no idea is said twice.
- No line describes how the screen looks (a colour, light or dot); every state is said as it reads on screen.
- Every control the video shows is explained by what it does and shown working; a default is named as an example, never as the only choice.
- Every card and agenda line carries the tracker card's name word for word.
- The last line is "Here were the <N> features for <release>. Please let us know your thoughts and comments.", with "asks" when every item is a fix and "items" when they are mixed.
- The script passes stop-slop (35 of 50 or more) and `scripts/script_lint.py` with no findings.
- Typing plays at three times speed, and the video has its cover as the poster.

## Files

- `assets/script.example.md`: the script template with a worked example.
- `assets/scenario.example.json`: a Screenplay scenario in this shape, for one item.
- `scripts/script_lint.py`: checks a script or scenario against the rules above.
