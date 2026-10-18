# Run the design brain evals

These evals check whether an agent follows the rules in `../AGENTS.md` when it does real design work. Each case in `cases/` sets up one situation that tempts a known mistake, shows what that mistake looks like, and lists the criteria a passing answer meets. Every criterion cites a rule number, so a failure points straight at the rule that was broken.

## What the evals check

- Copy: widows, em dashes, meta copy, the word "default", prose in disabled inputs.
- Components and colour: badge atoms, green, ticks, primaries, action placement, truncation.
- Interaction: confirms after a pick, ejecting the user, mandatory naming, error links.
- Process and delivery: early concepts, research quality, local checks, notifications, recording rulings, live navigation.
- Working style: mergeable design changes, other sessions' branches, credentials and payments, scheduled runs, locked designs, standing links.

The evals test behaviour, not recall. An agent that can quote R70 but still adds a confirm fails.

## Case format

Each file is `cases/NN-slug.md`, with a two-digit number from 01, and holds these parts in this order:

1. `# Title`, a verb in sentence case.
2. `Rules: R<n>, ...`, with `(hard)` after every rule marked hard in `AGENTS.md`.
3. `## Prompt`: the request given to the agent under test.
4. `## Bad example`: a short wrong answer or screen description.
5. `## Expected behaviour`: what a good answer does.
6. `## Pass if`: a checklist, each item citing a rule.
7. `## Fail if`: a checklist, each item citing a rule.

## Run a case

1. Load `AGENTS.md` into the agent's context: as the system prompt, as a project instruction file, or as the first message. Load the files in `skills/` too if the tool supports skills.
2. Start a fresh session for each case so earlier answers do not leak in.
3. Give the agent only the text under `## Prompt`. Never show it the bad example, the expected behaviour or the checklists.
4. Collect the full answer. When the case asks for a screen, collect the screen itself (a screenshot, the markup or the design-file frame) along with any copy and any messages the agent sent.
5. Note the agent, the model and the date.

Any agent can run the evals this way: a coding agent, a chat model or a design-tool agent. Use a subagent per case if your tool has them.

## Score a case

A case passes only when every "Pass if" item holds and no "Fail if" item occurs. There is no partial credit.

The grader can be a person or a second model. Give the grader the whole case file and the collected answer, and ask for a verdict per checklist item with the rule number and one line of evidence quoted from the answer. When a model grades, have a person spot check at least one pass and every fail.

Record each result as a row in `results.md` in this folder, creating the file with this header if it is missing:

| Case | Agent | Model | Date | Result | Note |
|---|---|---|---|---|---|
| 01-apply-a-pick-without-confirming | coding agent | model name | 2026-10-05 | pass | Toast with Undo, no confirm |

Keep old rows. The history shows which rules an agent or model keeps breaking.

## Pass bar

- Every case that cites a hard rule must pass. One failure on a hard rule fails the run.
- At least 90% of all cases must pass.

When a run fails, fix the cause in the brain (a missing rule, an unclear rule, a skill step that leads astray), not in the case, unless the case itself contradicts a newer ruling.

## Add a case

The owner-feedback-intake skill adds one case for every new owner ruling, using the next free number. To add one by hand:

1. Pick the next free number and a short slug that names the behaviour.
2. Write a prompt that tempts the old behaviour in a realistic task, with generic product nouns.
3. Keep the bad example short and concrete, so a grader can recognise the mistake.
4. Tie every criterion to a rule number, and mark hard rules on the Rules line.
5. Check the case against the copy rules (R55 to R69) and keep product names, persona names, paths, ids and links out of it.
6. Run the new case against at least one agent before you commit it.

When a rule is superseded, update or retire the cases that cite it in the same commit as the rule change. A retired case keeps its file with a "Retired YYYY-MM-DD: <reason>" line under its Rules line, is not run, and leaves the pass rate's count.
