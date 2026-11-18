# Deliverables

The formats every delivery uses, in every project. Every session loads this file (install.sh imports it into the user's CLAUDE.md). The numbered rules in AGENTS.md still apply.

## End every delivery with one table

(5 Oct 2026) Why: the owner pastes the table straight into Slack, Outlook, Docs or email.

Every message that delivers work ends with one table, with these columns in this order:

| What | Link | What it is | Status | Latest |
|---|---|---|---|---|

- What: a short name a teammate understands: "This build", "Latest design", "Old design", "PRD", "Figma", "Code".
- Link: the full URL, never shortened, so it survives pasting.
- What it is: one plain sentence.
- Status: one word or two: "Updated", "New", "No change", "Pushed", "Not pushed".
- Latest: the newest change for that row with its date ("5 Oct: test panel now fills to the edges"), or "No change since <date>".
- Rows: first, this build (the link to what this chat changed); then the project's standing deliverables; last, the code group: the branch, the commit (short hash, linked) and the tag, saying plainly whether it was pushed. When the ask was about code or pushing, the code rows go right after "This build".
- Cells: plain words, short sentences, one line each, no line breaks or bullets inside a cell. No hype, filler, em dashes, arrows, "seamless" or "robust". Run the stop-slop rules over the text before sending.
- A project's own rules files may set a different table for that project; theirs wins there.

## Pages are designed, not written

(8 Oct 2026, R145) Why: readers scan in an F-pattern, read about a quarter of the words and judge a page in its first fold.

- Every artifact, review page, proposal, plan, deck or prototype page is built with the `ss-design-editorial-designer` skill, never written as a document. Invoke it before writing the page and run its `scripts/fold_budget.py` before publishing. Long prose is a failure, not a deliverable.
- The decision goes in the first fold. Front-load every heading, line and link with the words that carry the message.
- Word budgets per fold: headline 8 words, lede 25, card 20, whole fold 80. Over budget means cut or split, never smaller type.
- S/M/L on every fold: one dominant block, a few supporting blocks, small accents; whitespace at least a third. Serial content stacks top to bottom; columns hold parallel content only.
- At most five items per visible group, one accent element and one primary action per fold, no ordinal numbers unless the list is a real sequence.
- Three type sizes with one job each; mono for figures. Details go behind a toggle or a link, never into the fold.
- Before publishing, run the two-pass review (word counts per fold, items per group, actions per fold, then the judgment pass) and fix what it finds. Say so in one line, never as a report.

## Design variations go in one viewer

(11 Nov 2026) Why: a gallery written for each occasion invents new viewing rules every time, and reviewers relearn the page.

- Two or more design variations of anything (explorations, directions, variants, options, concepts, old against new) are shown in the viewer from the `ss-design-explorations-viewer` skill, never in a gallery or review page written for the occasion. Copy its `assets/viewer.css` and `assets/viewer.js` unchanged and write only the data file.
- Never write new viewing rules, a new layout or a restyle of the viewer inside a project. A change the viewer needs goes into the skill, then gets copied out.
- The viewer is the page, so the fold budgets above do not apply to it; they still apply to the words in its data (names, one-line descriptions).
- Old against new uses the viewer's Compare, with the current build captured like for like as the baseline.

## Every video has a cover and an opening

(13 Nov 2026) Why: a shared video showed whatever its first frame was, and its first line assumed the team knew the release; the owner asked for one cover and one opening for every product, flow and organisation, because the teams watching have no context.

- Every feature video walks a first-time viewer through each feature, and doubles as a marketing clip and a docs walkthrough. Build it with the `ss-design-feature-video` skill and follow its narration rules. Over the agenda: "Here are the design updates for <sprint, version or release name>, we're taking a look at <N> items." Each item gets a title card, "3. Demo agents", shown in silence after a pause, then read as "The third feature is Demo agents." (net new) or "The third item is <the ask>, fixing <the broken flow>." (a fix). The note that shares the video opens the same way. Never "Here's what changed". (13 Nov 2026, card wording 15 Nov 2026)
- The narration tells what each feature is for and why, never the screen's furniture. "You" is the subject; the reason comes before the control; the product and every provider are named in full; no sentence starts with a number; a help link is narrated as the doubt it answers ("Not sure where to find X? Click Y, and we'll open it for you."); a neighbouring feature gets one line, never its form; nothing is said twice. Fix vague words on screen in the product before recording. The script is written by a fresh agent from a fact sheet, passes stop-slop and the skill's `scripts/script_lint.py`. Typing plays at three times speed. Close: "Here were the <N> features for <release>. Please let us know your thoughts and comments." (17 Nov 2026) Why: the owner, on a script of fragments such as "Consent starts unticked" and "One session matches. Open it": "walk the user through the demo for the first time ... lead with the user always as the subject ... the whole reason and rationale for the design".
- Long values (IDs, numbers) are pasted in one go, never typed key by key; each spoken line sits on the step whose action it names, and a silent wait after a line is a second at most. (17 Nov 2026) Why: a long ID typed into a live search took 26 seconds of video.
- Every demo, release, walkthrough or hand-off video gets a cover made with the `ss-design-video-thumbnail` skill: the release, the item range, up to three lines on what changed (a run of items names every item, numbered, up to five), and a tilted stack of two or three fresh product screenshots. Set it as the video's poster and send it with the video.
- Colours, fonts and the product name come from the organisation's preset in its own brain. Never restyle the template in a project; a change goes into the skill.

## Design vs build QA page

(30 Oct 2026; never change the layout) Why: QA, engineering and PM read it as a team deliverable, and every earlier format made them hunt for the problem.

- One table with exactly four columns: # | the production screenshot, problem stroked in red | the design reference (image only: no specimen, mock, caption or text) | Details. Nothing else on the page. Start from the desk's blank template, `plugins/design-desk/templates/qa-deliverable.html`.
- Details holds four things and nothing else: the problem first, one or two neutral lines ("In production, X is missing / incorrect. In design, it is Y."); Where: the page path; Commit: one line, "15 Oct, committed by <username>, <hash>" ("design commit" when it came from design); Fix: what the fixed screen looks like. No titles, no cause, no "Design:" or "Build:" labels, no orders or build lists, no blame words.
- Compare like with like: empty state against empty state, data against data, light against light.
- Check every page's empty states: its own illustration, a title, one line, the call to action inside the table, no page controls.
- Walk the audit by the product's main jobs, not by page, and open each job's main decision in both builds. (3 Nov 2026) Why: an audit by page missed a picker that differed because nobody opened it.
- Open every dialog, sheet, picker, menu, popover and tooltip on both builds, down to the second level (a Change inside a card or sheet). A state captured on one side only is a gap.
- Check the design on the real data path: find code that renders only on mock data. A design that only renders on mock data never ships, so it is a row and a fix.
- Before publishing, diff the inventory of controls against both capture lists. Every uncaptured main-journey control is captured or listed as not reached, with the reason.
- Plain words for engineering and QA: "missing", "incorrect". No jargon (chip, facet, bare, at rest, hug, door).
- While the owner is reviewing the page, never republish or reorder it; work in a draft and publish when told.

## Fonts the design-file connector cannot load

(20 Oct 2026) Why: switching fonts by hand or by screen takeover is slow and expensive; a prompt takes the owner seconds.

- The Figma MCP runs on Figma's servers and loads only Google Fonts and team-shared fonts; local fonts (MiSans Latin, for example) fail with "could not be loaded".
- When a delivery leaves text in a stand-in font for this reason, the delivery message ends, just above the table, with a paste-ready prompt for the Figma agent naming the page, the frames, the layers to change (by font family), the target family, and that styles, sizes, spacing, colours and positions stay.
- Never ask the owner to switch fonts by hand and never take over the screen for it. Offer the lasting fix once per project: upload the font files as shared team fonts.
