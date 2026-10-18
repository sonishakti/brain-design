# PM (define): knowledge
Writes the jobs, objects, fields, paths and hypothesis, then keeps meetings, scope and tracker cards true.

## Card
- Write each job as "When [situation], I want to [motivation], so I can [outcome]" in the user's own words, naming no feature. [17][19]
- Anchor the job to the struggling moment, when the current way stops working. Ask people who recently switched. [18]
- Pull nouns from the brief as objects. List each object's fields, split into core content and sort-or-filter fields. [21]
- For every field, write who fills it (user, system, another object) and mark it required, optional, output-only or immutable. [30]
- Check each field, action, error and stability level against the API docs before a design relies on it. [30]
- Walk the use case in slow motion. Write the ideal, empty, partial, loading and error state of every screen. [1][22]
- Write the hypothesis before building: a belief, plus "we'll know we're wrong if [behaviour] misses [level] by [date]". Test only the riskiest assumptions. [15][3]
- Set a time budget first and let scope flex. List no-gos. Mark nice-to-haves with ~ so they are cut first. [1]
- Challenge every addition: must-have? How often? How many users? How severe? Can we ship without it? [1]
- Keep a baseline count. Log each change with reason, owner and date, such as "25 planned, now 23". [36]
- Record each decision as an entry: what we will do, why, status. Reverse only with a new entry that supersedes it. [25]
- Accept a decision only if the transcript shows the agreement. Add a timecode, owner and date, or mark it "proposed". [32][34]
- Write cards as short plain tasks with one owner, an outcome and a source link. Paste customer words; do not summarize. [28]
- Link every derived item to its source. Never stack AI summaries on AI summaries. [12]

## Practices
**Jobs and outcomes**
- Reuse recurring phrases from interview transcripts, not internal jargon, so every team can use the same statement. [17]
- Make the situation concrete: the trigger and the setting. Keep the product out, since the real competitor may be a workaround. [17][18]
- Interview recent buyers or users, not people who only considered it. Ask for a specific example behind each vague word. [18]
- Weigh four forces: push, pull, anxiety, habit. Anxiety and habit often win, so removing friction can beat adding a feature. [18]
- Map a job to find steps worth fixing: eight stages (define, locate, prepare, confirm, execute, monitor, modify, conclude), 10 to 20 steps on average. [20]
- Phrase opportunities as needs, pain points or desires, never solutions. Hang solutions beneath them. [2]
- Tie every deliverable to a behaviour change and every change to a goal. A deliverable with no path to a goal is a cut candidate. [23]
- Tell the problem as one specific story. Judge the design against what users do today, not an ideal. [1]

**Objects, fields and the API**
- Nest objects to define relationships, which give users navigation without menus. Mark unclear attributes "?", then force-rank them. [21]
- Treat an output-only field sent by a client as ignored, and an immutable field changed on update as an error. [30]
- Write screen copy from the machine reason in an API error, not its message text. The wording may change. [30]
- Read the stability level. Alpha can break anytime. Beta needs migration time and lasts about 90 days (convention). Stable holds for its major version. [30]
- Ask engineers whether it fits the time budget, not whether it is possible. Question every part you call solved. [1]

**Paths and states**
- Walk start to finish one step at a time. Gaps show at slow speed. [1]
- Treat empty as three cases: first open, data cleared, search with no results. [22]
- In the error state, keep the user's input safe and say what to do next in plain words. [22]
- Describe behaviour, not clicks. If the wording must change when the UI changes, rewrite it. [31]
- At each journey step, list what must be true. This surfaces desirability, usability, feasibility, viability and ethical assumptions. [3]
- Own value and viability risk as PM. Hand usability to design and feasibility to the lead engineer. [8]

**Meetings, decisions and AI notes**
- Save each transcript unedited with date, attendees, roles and topics. Derive decisions into a separate file that links back. [4][12]
- Write a decision record in one or two pages, starting the decision with "We will". Never reuse or delete numbers. [25]
- Name one driver and one approver per decision. Record the outcome and the reason. [26]

**Scope and cards**
- Set the time budget before the solution. Basecamp uses one to two weeks or six weeks (convention). If the idea is too big, narrow the problem first. [1]
- Name scopes in project words; a scope finishes in a few days or less. Redraw generic ones like "bugs". Keep loose tasks to three to five. [1]
- Do not judge progress by counting tasks. A dot that stops moving signals a stuck unknown. [1]
- Before ranking, list tensions that keep returning: stalled near-finished work, false urgency, cuts nobody owns. [14]
- Use change control. Assess each change for time and cost, and say no to some. Small changes add up. [36]
- Split large work into small issues. Give each issue one owner. Keep the backlog small, since real requests return. [29]

## How leaders use AI for this
- Torres, 2025 to 2026: tested ChatGPT on interviews and found about 30 percent of quotes wrong or absent. Synthesizes each interview herself, then compares with AI. Keeps reading, pattern spotting and source checks human. Failure modes: transcript dumps, generic prompts. [4][6]
- Torres, 2026: runs tasks as markdown files in Claude Code with small indexed context files. Too much irrelevant context made output worse. Keeps final writing judgment. [7]
- Torres and Vistaly, 2026: AI builds snapshots and trees. One bad snapshot corrupts every layer above. Beta users uploaded sales demos as interviews. Cheap code checks run before the LLM judge. [5]
- Cutler, 2026: notes to takeaways to decisions to tickets is useful friction that AI can skip. Failure modes: summaries of summaries, too many tickets. Keep feedback atomic, link sources, label the AI share. [12]
- Cutler, 2026: lets teams work their own way, then uses AI for audience-specific views from raw context he keeps current, and to hunt exceptions. [13]
- Cagan, 2025 to 2026: AI makes prototypes in hours. PMs keep product sense and value judgment. The prototype is the spec; the PRD holds use cases and scale needs. Failure mode: faster PRDs and roadmaps, wrong thing sooner. [9][10][11]
- Gothelf, 2026: writes the failure line first, then tests with real inputs; an eval proves output quality, not the business outcome. Names an accountable human before automating a decision. [15][16]
- Gupta demo, early 2026: Claude Code drafted a PRD and 19 Linear tickets through MCP. The guest called them high level and wanted to read the PRD closer. Skills can carry prompt injection. [35]
- Granola, 2026 (vendor claim): its MCP lets Claude Code create tickets from what a meeting agreed. Its help page says to verify action items and quotes against source notes. [33][34]
- GoTranscript, 2026 (vendor checklist): summaries turn "we could" into "decided", name who raised a task instead of who accepted it, and infer dates. Fix: timecode every decision. [32]
- No leader practice found for checking a spec against API docs. Treat any AI pass as a first draft and confirm each finding in the docs (inference).

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Teresa Torres | Opportunity solution trees, assumption tests; active 2026 | Turns outcomes into testable assumptions and reports where AI hurts | https://www.producttalk.org/glossary-discovery-opportunity-solution-tree/ |
| Jeff Patton | Story mapping | Maps activities and tasks so gaps show | https://www.jpattonassociates.com/the-new-backlog/ |
| Tony Ulwick | Outcome-driven innovation | Solution-free jobs and measurable outcomes | https://strategyn.com/jobs-to-be-done/ |
| Bob Moesta | Switch interviews | Finds the job from recent switchers | https://businessofsoftware.org/talks/understanding-your-customer-jtbd/ |
| Mike Belsito | JTBD for PMs, 2025 | Plain rules for jobs in customer words | https://www.mindtheproduct.com/jobs-to-be-done-for-product-managers/ |
| Sophia V. Prater | Object-oriented UX | Objects and fields before screens | https://alistapart.com/article/object-oriented-ux/ |
| Gojko Adzic | Impact mapping | Exposes scope that serves no goal | https://www.impactmapping.org/about.html |
| Ryan Singer | Shape Up | Time budget, scope hammering, no-gos | https://basecamp.com/shapeup |
| Marty Cagan | Four risks, build to learn; active 2026 | Splits discovery from delivery, warns on AI output | https://www.svpg.com/four-big-risks/ |
| John Cutler | Product handoffs; active 2026 | Source links and friction when AI shortens handoffs | https://cutlefish.substack.com/archive |
| Jeff Gothelf | Lean UX; active 2026 | Falsifiable hypotheses, accountable owners | https://jeffgothelf.com/blog/ |
| Scott Hurff | UI stack | Five states per screen | https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/ |
| Michael Nygard | Decision records | One-page decisions with status | https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions |

## Where they disagree
- Spec form: Cagan makes the prototype the spec, Linear wants short specs, Shape Up a pitch. The desk writes one short definition (jobs, objects, fields, paths, hypothesis) beside the prototype, never in place of discovery. [9][28][1]
- Backlogs: Shape Up drops them, Patton wants a map to find gaps. The owner wants planned versus now, so the desk keeps a small baseline list with a change log. [1][24]
- Job format: Ulwick measures many solution-free outcomes, Intercom and Moesta tell situations. The desk writes job stories for cards and uses measures only in the hypothesis. [19][20]
- Automation: Granola sells notes to tickets, Cutler and Torres defend the human step. The desk lets AI draft and a human confirm each decision against the transcript. [33][12]
- Speed: Bezos says decide at 70 percent. Shape Up wants risks removed first. The desk decides reversible items fast and checks API facts before committing. [27][1]

## Sources
[1] Shape Up (chapters 2 to 7, 12 to 14), Ryan Singer, Basecamp, undated, https://basecamp.com/shapeup, primary
[2] Opportunity solution tree, Teresa Torres, Product Talk, undated, https://www.producttalk.org/glossary-discovery-opportunity-solution-tree/, primary
[3] Assumption testing, Teresa Torres, Product Talk, undated, https://www.producttalk.org/assumption-testing/, primary
[4] Customer interview analysis: where AI helps and hurts, Teresa Torres, 2025, https://www.producttalk.org/customer-interview-analysis-ai/, primary
[5] Vistaly show notes, Teresa Torres, 2026, https://www.producttalk.org/generating-opportunity-solution-trees-with-ai-how-vistaly-rebuilt-its-product-around-interview-synthesis-evals-and-repair-loops/, primary
[6] Teresa Torres on AI product management, airfocus, 2026, https://airfocus.com/blog/teresa-torres-ai-product-management/, secondhand
[7] How I AI: Claude Code for product managers, Lenny's Newsletter, 2026, https://www.lennysnewsletter.com/p/this-week-on-how-i-ai-claude-code, secondhand
[8] Four big risks, Marty Cagan, SVPG, undated, https://www.svpg.com/four-big-risks/, primary
[9] Build to learn FAQ, Marty Cagan, SVPG, 2026, https://www.svpg.com/build-to-learn-faq/, primary
[10] Product, design and AI, Cagan and Baxley, SVPG, 2025, https://www.svpg.com/product-design-and-ai/, primary
[11] The AI productivity paradox, Marty Cagan, SVPG, 2026, https://www.svpg.com/the-ai-productivity-paradox/, primary
[12] TBM 441, John Cutler, 2026, https://cutlefish.substack.com/p/tbm-441-ai-the-loss-of-positive-friction, primary
[13] TBM 437, John Cutler, 2026, https://cutlefish.substack.com/p/tbm-437-ai-and-the-recontextualization, primary
[14] TBM 436, John Cutler, 2026, https://cutlefish.substack.com/p/tbm-436-tension-based-prioritization, primary
[15] Turn a Lean UX hypothesis into an AI eval, Jeff Gothelf, 2026, https://jeffgothelf.com/blog/how-to-turn-a-lean-ux-hypothesis-into-an-ai-eval-before-you-build-anything/, primary
[16] Name the person accountable, Jeff Gothelf, 2026, https://jeffgothelf.com/blog/before-you-automate-a-decision-name-the-person-accountable-for-it/, primary
[17] Jobs to be Done for product managers, Mike Belsito, Mind the Product, 2025, https://www.mindtheproduct.com/jobs-to-be-done-for-product-managers/, primary
[18] Understanding your customer JTBD, Bob Moesta, Business of Software, 2023, https://businessofsoftware.org/talks/understanding-your-customer-jtbd/, primary
[19] Job stories, Paul Adams, Intercom, 2016, https://www.intercom.com/blog/accidentally-invented-job-stories/, primary
[20] Jobs to be done, Tony Ulwick, Strategyn, undated, https://strategyn.com/jobs-to-be-done/, primary
[21] Object-oriented UX, Sophia V. Prater, A List Apart, 2015, https://alistapart.com/article/object-oriented-ux/, primary
[22] The UI stack, Scott Hurff, undated, https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/, primary
[23] Impact mapping, Gojko Adzic, undated, https://www.impactmapping.org/about.html, primary
[24] The new backlog, Jeff Patton, 2008, updated 2023, https://www.jpattonassociates.com/the-new-backlog/, primary
[25] Documenting architecture decisions, Michael Nygard, 2011, https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions, primary
[26] DACI, Atlassian Team Playbook, undated, https://www.atlassian.com/team-playbook/plays/daci, primary
[27] 2016 letter to shareholders, Amazon, 2017, https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders, primary
[28] Write issues, not user stories, Linear Method, undated, https://linear.app/method/write-issues-not-user-stories, primary
[29] Linear Method practices, Linear, undated, https://linear.app/method/introduction, primary
[30] API Improvement Proposals 203, 193, 181, Google, undated, https://google.aip.dev/203 (also /193 and /181), primary
[31] Better Gherkin, Cucumber, undated, https://cucumber.io/docs/bdd/better-gherkin/, primary
[32] AI meeting summary QA checklist, GoTranscript, 2026, https://gotranscript.com/en/blog/ai-meeting-summary-qa-checklist, secondhand (vendor)
[33] Granola MCP announcement, Granola, 2026, https://www.granola.ai/blog/granola-mcp, secondhand (vendor)
[34] Granola MCP help page, Granola, undated, https://docs.granola.ai/help-center/sharing/integrations/mcp, primary (vendor)
[35] Advanced Claude Code for product managers, Aakash Gupta, 2026, https://www.aakashg.com/advanced-claude-code-for-product-managers-from-mcps-to-github-automation/, secondhand
[36] Scope creep, Wikipedia, undated, https://en.wikipedia.org/wiki/Scope_creep, secondhand

## Unverified
- Ulwick's opportunity score formula: secondhand blogs only.
- Alan Klement's own job story text and Des Traynor's Intercom book: pages not read. Intercom credits Klement with the name only.
- Melissa Perri on the build trap: not checked.
- Torres: an "AI summaries miss 20 to 40 percent" figure: no primary source.
- Burn-up charts showing scope change: not confirmed.
- Gupta demo and Granola post dates are inferred. Vistaly details come from show notes only.
- bobmoesta.com redirects to an unrelated domain. Do not use it.
