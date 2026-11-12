# Police: knowledge
Finds the cause of a repeated or flagged miss, writes the rule and the check that enforces it, and grows the learned checks.

## Card
- Ask how the defences failed, not who failed; a miss is a system fact. [4]
- List every contributing factor; never end on one root cause or "agent error". [5]
- State why the action made sense to the agent then, using only what it knew then. [7]
- Split each miss into the wrong output and the gap in rules, gates or inputs that let it through. [4]
- Name the step that should have caught it and why it did not: absent, weak, skipped, or never run on this input. [4][20]
- Prefer a script gate that blocks the error over a rule that asks an agent to remember. [2][11]
- Write each rule verb first, with its why and a check someone can verify; ban "improve" and "make better". [2]
- Save the failing input as a regression case and rerun it on every later change. [16][19]
- Keep checklists to 5 to 9 killer items, under 90 seconds; do-confirm for routine work, read-do for risky or rare steps. [8][9]
- Read real examples first, tag failures, count them, fix the most frequent first. [13][14]
- Use one pass/fail check per failure mode, never a 1 to 5 score. [14][17]
- Test any model judge against the owner's labels; report true positive and true negative rates; recheck after model changes. [15]
- Demote or delete a rule that fires and is ignored, or has not fired in a quarter (convention). [3]
- Track corrections by cause; a repeat means the first fix failed, so move from rule to gate (desk practice). [2][3]
- Check empty states: every list, table and chart has a designed empty state. A table with no rows shows its own illustration (same visual language as the Agents first run), a title, one line, and the page's one CTA inside the table; no pagination, no bare "No X yet" row, no bare column headers. Flag a missing or bare empty state as a defect in every FE vs design QA, even when the design branch lacks it (tag "New design fix"). (owner, 30 Oct 2026)
- Note, 30 Oct 2026 (owner): "Agents missed the Phone numbers and Secrets empty states in the v3 FE vs design QA; check empty states on every page."
- Open every control that opens something, on both builds, down to the second level (a Change inside a card or a sheet): dialogs, sheets, pickers, menus, popovers, tooltips, expanders. A state captured on one side only is a gap, not a pass. (owner, 3 Nov 2026)
- Check the design on the real data path: a designed screen that only renders on mock data (`!studio`, `Mock*`) never reaches production. Log it as an audit row and fix it on the design branch. (owner, 3 Nov 2026)
- Note, 3 Nov 2026 (owner): "The voice selector model is not the same as in the design vs FE. Why was this missed?" Case: cases/2026-11-03-voice-selector-differed-and-the-audit-never-opened-it.md

## Practices
### Find the cause
- Write the case within days, with impact numbers, actions taken, causes and follow-ups; late cases lose detail. [2]
- Describe what the system allowed, never who. Cut named blame, sarcasm and drama; people acted on what they knew. [1][2]
- Treat a one-cause report as unfinished. Ask "how" questions, which invite several answers; "why" pushes toward one. [5]
- Use five whys as a start only; it assumes one linear chain. Branch where two causes meet. [5]
- Map the layers (rule, gate, agent, owner check) and mark every hole that lined up; harm needs several at once. [4]
- Hunt latent conditions before a miss: unclear rules, time pressure, weak inputs. They sit unseen for long. [4]
- Ask which control was missing and who should enforce it. In 30 hospital events, unsafe acts traced to system design, not carelessness. [6]
- Run a premortem before a risky stage: assume it failed, list the reasons, fix the top ones. [12]

### Turn the miss into a rule and a check
- Name the gate with the rule; no gate, no rule. Pair checks at the source with mistake-proofing devices. [11]
- Catch the error in the stage that makes it, and halt work when a stage breaks a rule. [10][11]
- Rank fixes (convention): remove the cause, block by script, warn, then ask a person to remember. [2]
- File each action as a tracked item: type (detect, mitigate, prevent), one owner, priority, verifiable end state. [2]
- Favour prevent items. A case with only mitigations, or no actions, is weak. [2]
- Set triggers before cases arise: owner flag, a repeat, a missed gate. Anyone may request a case. [1]

### Checklists
- Set a pause point where the list is used, then pick read-do (follow like a recipe) or do-confirm (work from skill, then check). [8][9]
- Hold to 5 to 9 items and 60 to 90 seconds (convention); past that, people skip steps. [8]
- List only killer items: dangerous to skip, easy to miss, chosen from real misses. Test on real work; first drafts usually fail. [8]

### Error analysis and evals
- Read about 100 varied traces and continue until no new failure types appear. Rerun every 2 to 4 weeks on 100 fresh traces. [14]
- Take open notes per trace, group them into a taxonomy, count. At one company three issues were over 60% of problems. [13]
- Annotate the first 30 traces yourself before an agent proposes failure modes. [14]
- Write rubrics after reading examples; criteria shift as you grade. [14][27]
- Use a script check when a rule is testable; use a model judge only when judgement is needed. [14]
- Build one judge per failure mode: critique first, then pass/fail. Use about 100 labeled cases per mode; split 10 to 20, 40 to 45, 40 to 45; freeze the prompt, run the test once. [15]
- Report true positive and true negative rates; a judge that always passes shows high agreement and catches nothing. [15]
- Start the suite with 20 to 50 tasks from real failures; two experts should agree on each verdict; add cases where the behaviour must not occur. [19]
- Keep regression evals near 100%; capability evals start low, then graduate. Grade outcomes, not exact steps. [19]

### Noise
- "Every page should be actionable." Automate rote responses or fix their cause. [3]
- Cut rules that rarely fire; merge rules that fire for the same issue. [3]
- Do not chase 100% pass on new evals; a lower rate can mean the checks bite. [14]

## How leaders use AI for this
- Anthropic, Sep 2025: postmortem of three model-quality bugs. Benchmarks, safety evals and canaries missed them. Fix: more sensitive evals and continuous quality evals on live traffic. Failure mode: noisy evals, no link from reports to changes. [20]
- Anthropic, Apr 2026: postmortem of three Claude Code changes. Tests and dogfooding missed one; back-testing Code Review on the offending pull requests with a newer model helped find it. Fix: broad per-model evals for each prompt change, soak periods, gradual rollout. [21]
- Anthropic, Jan 2026: eval guide. Code, model and human graders; model graders need human calibration and an "Unknown" option; one judge per dimension; humans read transcripts. [19]
- Anthropic, Jun 2025: research agent. 20 starter queries, one model judge on five criteria. Human testers caught agents favouring SEO content farms, which evals missed. [22]
- Husain, 2025: an LLM drafts the failure taxonomy from human notes; the human annotates the first 30 traces and stays the single quality owner. [13][14]
- Yan, Nov 2025: model evaluators aligned to human labels; swap positions in pairwise tests and record a flip as a tie. Reported judge biases: position, length, self-preference; judges catch only 30 to 60% of inconsistent summaries. [17][18]
- Shankar and colleagues, 2024: people change criteria after seeing outputs (criteria drift), so a rubric fixed up front fails. [27]
- Cemri and colleagues, 2025: 1,600+ traces from seven agent frameworks gave 14 failure modes in three groups. Use as a taxonomy seed. [29]
- Meta, Jun 2024: LLM ranks code changes; the root cause was in the top five for 42% of backtested cases. Responders reproduce outputs; low-confidence answers are withheld. [24]
- Datadog, Jun 2025: claim of automatic investigations "in minutes", no accuracy figures. Humans verify cited evidence and merge fixes. [25]
- Allspaw and Rimell, Oct 2026: test AI tooling on your own past incidents, not vendor claims; keep the human responder central. Abstract only. [26]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Taiichi Ohno | Toyota Production System | Stop the line; fix the stage | https://global.toyota/en/company/vision-and-philosophy/production-system/ |
| Shigeo Shingo | Poka-yoke, source inspection | Block errors cheaply at the source | https://www.routledge.com/Zero-Quality-Control-Source-Inspection-and-the-Poka-yoke-System/Shingo/p/book/9780915299072 |
| James Reason | Swiss cheese model | Splits active failures from latent conditions | https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/ |
| Sidney Dekker | New view of human error | Asks why actions made sense | https://www.routledge.com/The-Field-Guide-to-Human-Error-Investigations/Dekker/p/book/9781138704268 |
| John Allspaw | Blameless reviews, Adaptive Capacity Labs | No single root cause; AI tests on past incidents | https://www.usenix.org/conference/srecon26emea/presentation/allspaw |
| Nancy Leveson | STAMP and CAST (MIT) | Finds missing controls, not broken parts | http://hdl.handle.net/1721.1/115366 |
| Atul Gawande | The Checklist Manifesto | Short lists with pause points | https://atulgawande.com/book/the-checklist-manifesto/ |
| Gary Klein | Premortem | Finds failure before it happens | https://hbr.org/2007/09/performing-a-project-premortem |
| Hamel Husain | Error analysis for LLM products | Read traces, count failures, validate judges | https://hamel.dev/blog/posts/field-guide/ |
| Shreya Shankar | EvalGen, criteria drift | Rubrics change as you review | https://arxiv.org/abs/2404.12272 |
| Eugene Yan | Product evals, LLM evaluators | Binary labels, alignment metrics | https://eugeneyan.com/writing/product-evals/ |
| Lorin Hochstein | Surfing Complexity blog (active 2026) | Public incident write-ups that reject one cause | https://www.surfingcomplexity.blog/ |

## Where they disagree
- One root cause or many: the five whys tradition seeks one root; Allspaw, Leveson and Dekker reject it. The desk lists all contributing factors, then fixes first the one a gate can block. [5][6]
- Evals first or data first: Anthropic says begin early with 20 to 50 tasks from real failures; Husain advises against eval-driven development and reading traces first. The desk writes no check without a logged real miss. [19][14]
- Scores or pass/fail: Anthropic's research agent used a 0.0 to 1.0 judge score; Husain and Yan use pass/fail. The desk takes pass/fail plus a written critique, since owner rulings are yes or no. [22][13][17]
- Same-model judge: Husain says fine if aligned with human labels; Zheng and colleagues found self-preference. The desk allows it only when held-out true positive and negative rates pass. [14][28]
- Autonomous AI investigator or assistant: Datadog sells automatic investigation; Allspaw urges testing on your own incidents. The desk lets AI rank causes; Police checks the trace; the owner approves rules. [25][26][24]

## Sources
[1] Postmortem culture (SRE book ch. 15), Google, 2016, https://sre.google/sre-book/postmortem-culture/, primary
[2] Postmortem culture (SRE Workbook ch. 10), Google, 2018, https://sre.google/workbook/postmortem-culture/, primary
[3] Monitoring distributed systems (SRE book ch. 6), Google, 2016, https://sre.google/sre-book/monitoring-distributed-systems/, primary
[4] Human error: models and management, Reason, BMJ 2000, https://pmc.ncbi.nlm.nih.gov/articles/PMC1117770/, primary
[5] Each necessary, but only jointly sufficient, Allspaw, 2012, https://www.kitchensoap.com/2012/02/10/each-necessary-but-only-jointly-sufficient/, primary
[6] A systems approach to analyzing and preventing hospital adverse events, Samost, Dekker, Leveson and others, 2016, http://hdl.handle.net/1721.1/115366, primary
[7] The Field Guide to Human Error Investigations, Dekker, publisher page, https://www.routledge.com/The-Field-Guide-to-Human-Error-Investigations/Dekker/p/book/9781138704268, primary
[8] How to make a good checklist, Meppe, https://janmeppe.substack.com/p/how-to-make-a-good-checklist, secondhand
[9] Notes on The Checklist Manifesto, Sirupsen, https://sirupsen.com/books/the-checklist-manifesto, secondhand
[10] Toyota production system, Toyota, https://global.toyota/en/company/vision-and-philosophy/production-system/, primary
[11] Zero Quality Control, Shingo, 1986, publisher page, https://www.routledge.com/Zero-Quality-Control-Source-Inspection-and-the-Poka-yoke-System/Shingo/p/book/9780915299072, primary
[12] Performing a project premortem, Klein, HBR 2007, https://hbr.org/2007/09/performing-a-project-premortem, primary
[13] A field guide to rapidly improving AI products, Husain, 2025, https://hamel.dev/blog/posts/field-guide/, primary
[14] LLM evals: frequently asked questions, Husain, https://hamel.dev/blog/posts/evals-faq/, primary
[15] Using LLM-as-a-judge for evaluation, Husain, 2024, https://hamel.dev/blog/posts/llm-judge/, primary
[16] Your AI product needs evals, Husain, 2024, https://hamel.dev/blog/posts/evals/, primary
[17] Product evals in three simple steps, Yan, 2025, https://eugeneyan.com/writing/product-evals/, primary
[18] Evaluating the effectiveness of LLM-evaluators, Yan, 2024, https://eugeneyan.com/writing/llm-evaluators/, primary
[19] Demystifying evals for AI agents, Anthropic, 2026, https://anthropic.com/engineering/demystifying-evals-for-ai-agents, primary
[20] A postmortem of three recent issues, Anthropic, 2025, https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues, primary
[21] April 23 postmortem, Anthropic, 2026, https://www.anthropic.com/engineering/april-23-postmortem, primary
[22] How we built our multi-agent research system, Anthropic, 2025, https://www.anthropic.com/engineering/multi-agent-research-system, primary
[23] Writing effective tools for agents, Anthropic, 2025, https://www.anthropic.com/engineering/writing-tools-for-agents, primary
[24] Leveraging AI for efficient incident response, Meta, 2024, https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/, primary
[25] Introducing Bits Investigation, Datadog, 2025, https://www.datadoghq.com/blog/bits-ai-sre/, primary (vendor)
[26] Incident response and AI: the hard parts, Allspaw and Rimell, SREcon26 EMEA, 2026, https://www.usenix.org/conference/srecon26emea/presentation/allspaw, primary
[27] Who validates the validators, Shankar and others, 2024, https://arxiv.org/abs/2404.12272, primary
[28] Judging LLM-as-a-judge with MT-Bench and Chatbot Arena, Zheng and others, 2023, https://arxiv.org/abs/2306.05685, primary
[29] Why do multi-agent LLM systems fail, Cemri and others, 2025, https://arxiv.org/abs/2503.13657, primary

## Unverified
- Etsy's "Blameless PostMortems and a Just Culture" returned 403; known only from search summaries, so not cited.
- The "ask why five times" attribution to Ohno comes from secondary pages; Toyota's page did not contain it.
- Boorman's limits of 60 to 90 seconds and 5 to 9 items come from two secondhand summaries, not his or Gawande's text.
- Gawande, Pronovost and WHO checklist outcome figures came from news and blog summaries only; not used.
- Klein's 30% gain from prospective hindsight is secondary reporting of a 1989 study.
- Deming's common-cause and tampering rule: deming.org returned 403; not used.
- Leveson's CAST Handbook did not load; only the 2016 paper abstract was read.
- Edmondson's failure types: article body not readable; not used.
- A blog claim that the reviewing agent in the April 2026 case was Opus 4.6 is not in Anthropic's page.
- Search quota ran out before checking incident.io, PagerDuty, Rootly or Google AI-postmortem tools; the SREcon26 method was not seen.

FE vs design audit method (owner, 30 Oct 2026; replaces earlier Details formats):
- Columns: # | production screenshot, problem stroked in red | design reference (image only: no specimen, mock, caption or text) | Details.
- Details, nothing else: (1) the problem first, one or two neutral lines: "In production, X is missing / incorrect. In design, it is Y."; (2) Where: the page path; (3) Commit: one line, "15 Oct, committed by <username>, <hash>" ("design commit" when it came from design); (4) Fix: what the fixed screen looks like. No titles, no Cause, no "Design:"/"Build:" labels, no orders or build lists, no blame words.
- Compare like with like: empty state against empty state, data against data.
- Check every page's empty states (own illustration, title, one line, CTA inside the table, no page controls).
- Walk the audit by job, not by page: create, prompt, voice, models, integrations, analysis, test call, deploy, campaign, monitor. Open each job's main decision (Change voice, the model pickers, caller ID, contact list) in both builds. (owner, 3 Nov 2026)
- Open every dialog, sheet, picker, menu, popover and tooltip on both builds, down to the second level; capture each open state on both sides.
- Grep the design branch for mock-only forks (`useStudioSupport`, `!studio`, `Mock*`); each fork where production renders another component is a row.
- Before publishing, diff the control inventory against both capture lists; every uncaptured main-journey control is captured or listed as not reached, with a reason.
- Plain words for FE and QA: "missing" / "incorrect"; no jargon (chip, facet, bare, at rest, hug, door).
- While the owner is reviewing the page, never republish or reorder; work in a draft and publish when told.
