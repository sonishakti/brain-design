# QA agent: knowledge
Measures the design hypothesis in steps and time, checks every built screen, walks every journey, and sends work back to UX when the target is missed.

## Card
- Estimate task time before build with the keystroke-level model: K 0.28 s, P 1.1 s, click 0.2 s, home 0.4 s, M 1.2 s. [1]
- Use one operator set for baseline and target, so only the difference counts. [1]
- Tag every number "estimated" (model, script) or "measured" (a timed person). Never mix tags in one comparison. [3]
- Call a win only when the gap beats model error (about 21%). Treat under 25% as a tie (desk convention). [2]
- Report measured times as the geometric mean when n is under 25, and show n. [4]
- Test 5 users per round, run several rounds, fix between rounds. [5]
- Write one charter per area: explore a target, with named resources, to discover one kind of information. [10]
- Name the oracle behind every fail (history, claims, purpose, standards, user desires). No oracle, no fail. [11]
- A passing check proves only what it asked. Explore beyond the script on every journey. [12]
- Check layout at fixed viewports in light and dark. Read every pixel diff by eye before accepting a baseline. [24]
- Run axe on every screen, then test by hand: automation fully covers about 57% of issues. [28]
- Fail text under 4.5:1 (3:1 large), UI parts under 3:1, and targets under 24 by 24 CSS px. [29][30]
- Tab through every flow: logical order, visible focus, Esc closes, no traps. [31]
- On a missed target, stop and send it to UX. Do not patch a structural miss. [38]
- Treat AI-run results as claims: open the trace, confirm the assertion checks the outcome, never count a skipped or healed test as green. [16]
- Check empty states: every list, table and chart has a designed empty state. A table with no rows shows its own illustration (same visual language as the Agents first run), a title, one line, and the page's one CTA inside the table; no pagination, no bare "No X yet" row, no bare column headers. Flag a missing or bare empty state as a defect in every FE vs design QA, even when the design branch lacks it (tag "New design fix"). (owner, 30 Oct 2026)
- Note, 30 Oct 2026 (owner): "Agents missed the Phone numbers and Secrets empty states in the v3 FE vs design QA; check empty states on every page."
- Open every control that opens something, on both builds, down to the second level (a Change inside a card or a sheet): dialogs, sheets, pickers, menus, popovers, tooltips, expanders. A state captured on one side only is a gap, not a pass. (owner, 3 Nov 2026)
- Check the design on the real data path: a designed screen that only renders on mock data (`!studio`, `Mock*`) never reaches production. Log it as an audit row and fix it on the design branch. (owner, 3 Nov 2026)
- Note, 3 Nov 2026 (owner): "The voice selector model is not the same as in the design vs FE. Why was this missed?" Case: cases/2026-11-03-voice-selector-differed-and-the-audit-never-opened-it.md

## Practices
### Estimate before build
- List the task as operators: M to start, then P, click, K, H. Add waits only when designs differ. Relative times hold better than absolute ones. [1]
- Use K 0.28 s (0.12 s expert), P 1.1 s, click 0.2 s, home 0.4 s, M 1.2 s. Wikipedia lists M at 1.35 s. Pick one set. [1][2]
- Place an M at each start and each unclear choice. Drop it when the prior step makes the next obvious. [1]
- Use the model for expert, error-free, routine tasks only. It leaves out learning and errors. [2]
- Model error is about 21% RMS (Sauro says 10 to 20%). Treat under 25% as a tie (desk convention). [2][3]
- Count steps from a scripted run, then add M operators. Script time has no thinking in it, so never call it user time. [1]

### Measure with people
- Run 5 users per round: one finds about 31% of problems, five about 85%. Three rounds of 5 beat one of 15. Use 20 or more for quantitative numbers. [5][6]
- Average task time with the geometric mean under 25 users, the median above. Times skew long, so skip the arithmetic mean. [4]
- Wait limits: under 0.1 s feels instant, over 1 s needs feedback, over 10 s needs progress and cancel. [8]

### Explore and judge
- A charter is a prompt, not a script. If you cannot say when you are done, split it. If it reads like a test case, widen it. [10]
- Time-box a session (convention: 1 to 2 hours, uninterrupted). Debrief on past, results, obstacles, outlook, feelings. [13]
- Name the oracle with FEW HICCUPPS: familiar problems, explainability, world, history, image, comparable products, claims, user desires, product, purpose, standards. A mismatch signals a possible problem, not proof. [11]
- Add Nielsen's 10 heuristics as a UX oracle, such as error prevention and user control. [9]
- Keep testing and checking apart. A check is a closed pass or fail question. A person asks whether there is a problem here. [12]

### Layout, visual and accessibility
- Emulate viewport and device, and set colorScheme to light and dark, for every screen. [27]
- Use toHaveScreenshot. Commit baselines (names carry browser and platform) and run where they were made, since rendering varies. Defaults: threshold 0.2, animations off, viewport only. Set fullPage and mask live data. [24][25]
- Update baselines only for intended change. A diff flags change, not meaning. [24]
- Run @axe-core/playwright with wcag2a and wcag2aa tags once the UI is in the state under test. Manual tests cover the rest. [26][28]
- Contrast: 4.5:1 normal text, 3:1 large text (18 pt, or 14 pt bold) and UI components. Targets: 24 by 24 CSS px minimum (WCAG 2.2 AA) unless spacing exempts; 44 by 44 is AAA. [29][30]
- Keyboard: Tab, Shift+Tab, Enter, Space, arrows, Esc. Focus order follows the visual order. [31]

### Journeys and sending back
- Walk each journey end to end on built screens, rainy, empty and error paths too. Keep scripted end-to-end tests for the most valuable journeys; they run slow and flaky. [33]
- When a journey fails, reproduce it lower first, then fix. Lower tests localize the cause. [33]
- Locate by role, text or test id. Use retrying web-first assertions. Isolate each test. [23]
- Stop the line on a missed target and fix at the source. Do not pass a defect on. [38]
- Plan at least 2 iterations. Merging the best ideas of 3 to 5 parallel designs beats picking one winner. [7]

## How leaders use AI for this
- Maaret Pyhäjärvi, 2026: scored testers on one to-do app built 20 to 30 ways (73 bugs the most anyone found). Solo human 45 (62%), guided AI session 40 (55%), Playwright agents alone 12 (16%), unguided prompt 4 (5%). She keeps judgment and pairing human, and asks AI for bug reports, not test cases. [18]
- Pyhäjärvi, 2025: shows ChatGPT a screenshot or UI element list, asks what looks off, then compares with her own notes. She keeps intent: what is worth testing. [20]
- Pyhäjärvi, 2026: Bombadil explores a web UI at random against properties she writes. Default properties passed buggy and fixed builds; domain properties found the bugs. Humans review mostly green runs. [19]
- James Bach, 2026: uses AI for risk ideas, test data and small tools; keeps testing, review and responsibility human. His failure modes: hallucination, trusting an AI's claim it tested, omissions in long lists, anchoring on its list, automation bias. [14][16]
- Bach, Oct 2025: tests an LLM by asking for one list 10 to 25 times and checking each item against the text. One run took 1,420 API calls. Self-disagreement is the signal. [15]
- Angie Jones, Jan 2026: tests Block's AI agent in layers: mocked and replayed runs in CI, benchmarks run several times, LLM judges run three times with a majority vote. Live LLM tests stay out of CI. [21]
- Playwright docs, 2025: Planner writes a Markdown plan, Generator writes tests, Healer repairs failures. Generated tests may start with errors, and the healer may skip a test it judges broken. [22]
- Michael Bolton, Jul 2026: chatbots give plausible, not correct, answers. Repeat one prompt, look for misleading patterns, and use an LLM to write many phrasings. [17]
- NN/g, 2024: synthetic users flatter ideas and over-report success. Use them for hypotheses and interview pilots, never as evidence. [34]
- Vendor claims, unverified: Applitools says Visual AI is 3.8x more stable (2022). QA Wolf says silent healing can hide bugs (2026). Antithesis says AI adds flaky tests faster than humans review them (2025). [35][36][37]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| David Kieras | KLM tutorial | Operator times, M rules | https://www.cs.umd.edu/~golbeck/INST631/KSM.pdf |
| Jeff Sauro | MeasuringU | Task-time stats, KLM limits | https://measuringu.com/ |
| Jakob Nielsen | NN/g, 5-user rule | Users per round, iteration gains | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ |
| James Bach | Exploratory testing | Charters, oracles, AI responsibility (2026) | https://www.satisfice.com/blog/archives/488082 |
| Michael Bolton | FEW HICCUPPS, checking vs testing | Names the oracle; 2026 AI posts | https://www.developsense.com/blog/ |
| Elisabeth Hendrickson | Explore It! | Right-sized charters | https://pragprog.com/titles/ehxta/explore-it/ |
| Maaret Pyhäjärvi | Contemporary exploratory testing | 2026 humans-versus-agents benchmark | https://dev.to/maaretp |
| Angie Jones | Automation, AI enablement at Block | Tests non-deterministic agents | https://engineering.block.xyz/blog/testing-pyramid-for-ai-agents |
| Lisa Crispin and Janet Gregory | Agile testing quadrants | Exploratory beside automated checks | https://lisacrispin.com/2024/10/11/the-agile-testing-quadrants/ |
| Kent C. Dodds | Testing trophy | Confidence per cost | https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications |
| Ham Vocke and Martin Fowler | Test pyramid | Push failures to cheaper tests | https://martinfowler.com/articles/practical-test-pyramid.html |
| Deque axe team | axe-core, audits | Data on what automation misses | https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues/ |

## Where they disagree
- Can AI test? Bach says testing is human work that tools assist; tool makers promote agents that test. One 2026 benchmark has agents alone at 16% against a human at 62%. The desk sides with Bach: AI drafts and explores, the QA agent owns the verdict. [14][18][22]
- Few users or many? Nielsen says 5 per round for problems, 20 or more for numbers. The desk follows that and shows n beside any measured time. [5][6]
- Pyramid or trophy? Vocke wants few end-to-end tests; Dodds wants mostly integration. The desk walks journeys on built screens and fixes causes lower down. [32][33]
- Heal or fail? Playwright's healer rewrites failing tests; QA Wolf warns rewrites can hide bugs. The desk shows every healed diff to a human and treats a skip as a fail. [22][35]
- Model or people? Sauro says KLM compares designs and does not replace testing. The desk estimates before build, then swaps in a measured time. [3]

## Sources
[1] Using the Keystroke-Level Model to Estimate Execution Times, David Kieras, 1993, https://www.cs.umd.edu/~golbeck/INST631/KSM.pdf, primary
[2] Keystroke-level model, Wikipedia, https://en.wikipedia.org/wiki/Keystroke-level_model, secondhand
[3] Predicting task times without users, Jeff Sauro, https://measuringu.com/predicted-times/, primary
[4] Best way to average task times, Jeff Sauro, https://measuringu.com/average-times/, primary
[5] Why you only need to test with 5 users, Jakob Nielsen, 2000, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/, primary
[6] How many test users in a usability study, NN/g, https://www.nngroup.com/articles/how-many-test-users/, primary
[7] Parallel and iterative design, NN/g, https://www.nngroup.com/articles/parallel-and-iterative-design/, primary
[8] Response times: the 3 important limits, Jakob Nielsen, https://www.nngroup.com/articles/response-times-3-important-limits/, primary
[9] 10 usability heuristics, Jakob Nielsen, https://www.nngroup.com/articles/ten-usability-heuristics/, primary
[10] Charter Your Explorations, Explore It! excerpt, Elisabeth Hendrickson, 2013, https://media.pragprog.com/titles/ehxta/charters.pdf, primary
[11] FEW HICCUPPS, Michael Bolton, 2012, https://www.developsense.com/blog/2012/07/few-hiccupps, primary
[12] Testing vs. Checking, Michael Bolton, 2009, https://www.developsense.com/blog/2009/08/testing-vs-checking, primary
[13] Session-based testing, Wikipedia, https://en.wikipedia.org/wiki/Session-based_testing, secondhand
[14] Responsibility is the Human Moat, James Bach, 20 May 2026, https://www.satisfice.com/blog/archives/488082, primary
[15] Seriously Testing LLMs, James Bach, 6 Oct 2025, https://www.satisfice.com/blog/archives/487957, primary
[16] Testing and AI workshop notes, TJ Maher, Jun 2026, https://www.tjmaher.com/2026/06/testing-and-ai-workshop-by-james-bach.html, secondhand
[17] Just the Facts, Please, Michael Bolton, 21 Jul 2026, https://www.developsense.com/blog/2026/07/just-the-facts-please/, primary
[18] Exploratory Testing Reimagined, Maaret Pyhäjärvi, 2026, https://dev.to/maaretp/exploratory-testing-reimagined-2e43, primary
[19] Property-based testing a web UI with Bombadil and Playwright, Maaret Pyhäjärvi, https://dev.to/maaretp/property-based-testing-a-web-ui-with-bombadil-and-playwright-3f8o, primary
[20] Exploratory Testing with GenAI, Maaret Pyhäjärvi, 9 Sep 2025, https://www.qt.io/software-insights/exploratory-testing-with-genai-how-ai-becomes-an-external-imagination-in-software-qa, primary
[21] Testing Pyramid for AI Agents, Angie Jones, 12 Jan 2026, https://engineering.block.xyz/blog/testing-pyramid-for-ai-agents, primary
[22] Playwright docs, Test agents, https://playwright.dev/docs/test-agents, primary
[23] Playwright docs, Best practices, https://playwright.dev/docs/best-practices, primary
[24] Playwright docs, Visual comparisons, https://playwright.dev/docs/test-snapshots, primary
[25] Playwright docs, Page assertions, https://playwright.dev/docs/api/class-pageassertions, primary
[26] Playwright docs, Accessibility testing, https://playwright.dev/docs/accessibility-testing, primary
[27] Playwright docs, Emulation, https://playwright.dev/docs/emulation, primary
[28] Automated testing and 57 percent of accessibility issues, Deque, https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues/, primary
[29] Contrast and color accessibility, WebAIM, https://webaim.org/articles/contrast/, secondhand
[30] Understanding WCAG: Operable, MDN, https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Operable, secondhand
[31] Keyboard accessibility, WebAIM, https://webaim.org/techniques/keyboard/, primary
[32] The Testing Trophy and Testing Classifications, Kent C. Dodds, https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications, primary
[33] The Practical Test Pyramid, Ham Vocke, martinfowler.com, https://martinfowler.com/articles/practical-test-pyramid.html, primary
[34] Synthetic users, NN/g, 21 Jun 2024, https://www.nngroup.com/articles/synthetic-users/, primary
[35] Three questions to ask about AI testing tools, QA Wolf (vendor), 6 Feb 2026, https://www.qawolf.com/blog/three-questions-to-ask-about-ai-powered-testing-tools, primary
[36] What does AI testing done right look like, Patrick McBride, Antithesis (vendor), 23 Jul 2025, https://antithesis.com/blog/2025/ai_testing/, primary
[37] Visual AI, Applitools (vendor), May 2022, https://applitools.com/blog/visual-ai/, primary
[38] Toyota Production System and jidoka, Toyota, https://global.toyota/en/company/vision-and-philosophy/production-system/, primary

## Unverified
- No leader prescribes the estimated and measured tags or the 25% tie cutoff. Both are desk conventions.
- The original Card, Moran and Newell paper was not opened. M is 1.2 s in Kieras and 1.35 s in Wikipedia.
- Hendrickson's template wording sits in an image I could not read. Only the target, resources, information idea is confirmed.
- The 73-bug ceiling in Pyhäjärvi's benchmark is the highest count found, not a proven total.
- The healer's use of test.fixme appears only in blogs. The docs say it may skip.
- W3C pages were blocked, so WCAG reflow and text-expansion rates are not used.
- Not confirmed: quadrant placements, Crispin and Gregory on AI, Alan Page, the three-click study. The search budget ran out.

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
