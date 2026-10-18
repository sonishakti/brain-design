# UX researcher: knowledge
Starts from the product's own screens, captures 3 competitors and 1 outsider, covers happy and rainy paths, notes the user's mental model and names dark patterns to avoid.

## Card
- Name the decision first. Write one problem statement with a precise verb (describe, evaluate, identify), not understand or explore. [22]
- Keep research questions apart from interview questions. Ask for one specific recent story, never the research question itself. [14]
- Capture 3 competitors and 1 outsider. Plan 2 to 4 rivals in all; more costs more than it teaches. [3]
- Count the status quo (the tool, sheet or habit the user has now) as a competitor. [22]
- Score every competitor on the same tasks, the same rubric, the same order. [3][37]
- Study strong competitors, not only weak ones. Report patterns and gaps, not a winner. [3]
- Weight behavior over opinion. Discount what users say they will do. [13]
- Map the mental model in the user's words: how they name, group and expect things. Then fix the system or the label. [5]
- Review heuristics with 3 to 5 independent reviewers, two passes each. Rate severity 0 to 4 by frequency, impact, persistence. [6][7]
- Check every flow against the deceptive pattern list: hard to cancel, preselection, hidden costs, nagging, confirmshaming, fake urgency. [9]
- Test any suspect pattern on five attributes: asymmetric, covert, deceptive, hides information, restrictive. [10]
- Use 5 users per qualitative round, 3 to 4 per distinct group, about 3 rounds. Random sets of five found as few as 55% of problems once. [1][24]
- Triangulate costly decisions with a second method, metric or analyst. [4]
- Synthesize to a decision: observation, interpretation, recommendation, owner. [18][22]
- Use AI only on material you captured. Check every AI claim against the source. Never present synthetic output as user evidence. [25][27]

## Practices
### Frame the question
- Choose methods from the decision the research feeds; align stakeholders on goals and questions first. [21][22]
- Match method to stage: discover (field studies, interviews), explore (competitive analysis, card sorting), test (usability, benchmarks), listen (analytics, search logs). [20]
- Write design questions before comparing competitors; unclear goals make the review drift. [3]

### Capture competitors and the outsider
- Screen a long list to 2 to 4 rivals by similar content, strong UX, innovation, or who customers compare you with. [3]
- Add 1 outsider from another industry that serves the same job. Unrelated businesses can give ideas; one is a desk convention. [3]
- Capture per competitor: positioning, offer, audience, differentiators, strengths, weaknesses, needs served, gaps left open. The gaps are the output. [22]
- Score all sites on one written rubric; Baymard uses 700+ guidelines with weights. Scores compare only against a fixed yardstick. [37]
- In user tests, rotate site order and pairing; give each person 3 sites at most. This limits learning effects. [3]
- Record task success, time and ratings, then look for trends and gaps. Study to improve, not to copy. [3]

### Mental models, interviews, dark patterns
- Learn mental models by think-aloud and card sorting. Close a gap by moving content to where users look, or by changing the label. [5]
- Listen for purpose, not your solution; map thinking styles against the support a solution gives. [38]
- Ask "Tell me about the last time"; pull generalities back to that episode. Stories hold real behavior. [14][15]
- Ask about moments that left a strong impression, not the usual workflow. Add nonexistent features to catch agreeable answers. [12]
- Do not pitch. Rank commitments of time, reputation or money above compliments. [16]
- Run field studies early when real-world behavior is unknown; they surface workarounds and vocabulary. [19]
- Flag the types consoles trip over: hard to cancel, preselection, hidden costs, obstruction, nagging, trick wording, visual interference, comparison prevention. [9]
- Walk the flow as your most vulnerable user: could they overshare, is the trade fair, are they rushed, would declining shame them. Usability tests miss mild patterns. [8]
- Keep cancellation as easy as sign-up; avoid defaults that maximize data collection. [11]
- Allow persuasion only when the claim is true; social proof or scarcity turns deceptive when false. [8]

### Synthesis, sample sizes, triangulation
- Run thematic analysis: gather, read all, code, find themes, step away, test themes with a second analyst. [17]
- Budget analysis time at least equal to collection; Portigal suggests about 2 hours per interview hour. [17][35]
- Keep observations apart from interpretations; propose no solutions during analysis. [22]
- Sample 5 users per qualitative round, 3 to 4 per group, 20 or more for numbers, 15 per group for card sorting. [1][2]
- Use 5 only for one focused flow: sets of five found 55% to 99% of problems in one study; 18 users found under half on a multi-path shopping site. [23][24]
- Weight preference after use lightly; it tracked performance at only 0.44 to 0.53. [13]

## How leaders use AI for this
- Teresa Torres, Product Talk, Oct 2025: synthesizes each interview herself (15 to 20 minutes), then uses Claude or ChatGPT as second reader and checks each AI-found opportunity against the transcript. Failure: about 30% of direct quotes in her ChatGPT test were misrepresented or absent. [27]
- Torres, Aug 2025: built an interview coach with LLM judges scored against her own labels. Worst failure: it suggested leading questions. Transcripts over 30,000 tokens degraded quality. [28]
- Nikki Anderson, Jun 2026: calls AI synthesis one of the worst uses. Uses AI for guide and screener scaffolds, PM first-pass usability reviews, and cross-source clusters she then interprets. [29]
- Anderson, Mar 2026: tried a Qualtrics synthetic panel (500 responses in hours; Qualtrics invited the test) to revise an interview guide. Kept interviews, past behavior and motivation human. No check against real data. [30]
- NN/g (Rosala, Moran), Jun 2024: synthetic users only for desk research, guide pilots and proto-personas. They claimed to finish courses a real user mostly abandoned. Humans keep why, priorities, concept tests, sign-off. [25]
- NN/g (Moran, Rosala), 2024, reviewed Jan 2026: AI for notes, transcription, first-pass codes. Failures: invented sources, leading task wording, misattributed speakers, fabricated insights. [26]
- Stripe Partners, 2026, 17 research leaders: Judd Antin moves about 50 to 70% of search-type tasks to AI; Lindsey DeWitt Prat drafts by hand, then has several models critique; Sam Ladner pressure-tests hypotheses. Failures: fluent errors, fabricated evidence, AI finds support but cannot falsify. [31]
- Baymard (Holst), Oct 2025, updated May 2026: public tests of LLM UX audits show 50 to 75% accuracy, mixing 5 to 7 good ideas with 3 to 5 harmful ones. Its own 95% figure is a self-reported vendor claim. [32]
- Anthropic, Dec 2025: about 1,250 text interviews run by an AI interviewer; humans set goals, edited the plan and co-analyzed. Stated limits: text only, crowdworker skew, self-report gaps. Vendor study. [33]
- Park and colleagues, 2024, revised 2026: agents grounded in long interviews with 1,052 people reached 82 to 86% of each person's own two-week retest consistency. A research result, not a design method. [34]
- Portigal, Nov 2023 (secondhand): LLMs summarize, synthesis stays human; a ChatGPT test spotting UX flaws in screenshots did poorly. [35]
- User Interviews survey, nearly 500 researchers, 2025 data: 80% use AI, 41% view it negatively, 91% worry about hallucinations. [36]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Erika Hall | Just Enough Research | Frames research around the decision | https://abookapart.com/products/just-enough-research |
| Indi Young | Listening sessions, mental model diagrams | Maps purpose, not features | https://indiyoung.com/about/ |
| Steve Portigal | Interviewing Users | Interview craft; summary is not synthesis | https://portigal.com/Books/interviewing-users-2/ |
| Jakob Nielsen | Heuristics, five-user rule | Sample size math; behavior over opinion | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ |
| Teresa Torres | Story-based interviews; AI analysis (2025) | Specific stories, human-first synthesis | https://www.producttalk.org/customer-interview-analysis-ai/ |
| Rob Fitzpatrick | The Mom Test | Questions that skip compliments | https://www.momtestbook.com/ |
| Harry Brignull | Coined dark patterns, 2010 | The type list for every flow | https://www.deceptive.design/types |
| Arunesh Mathur and colleagues | Dark Patterns at Scale, 2019 | Five-attribute test | https://arxiv.org/abs/1907.07032 |
| Maria Rosala, Kate Moran (NN/g) | Synthetic users, AI limits (2023 to 2026) | Evidence-based AI limits | https://www.nngroup.com/articles/synthetic-users/ |
| Christian Holst (Baymard) | Guideline-scored benchmarks, AI audit tests | Fixed rubric; AI audit failure rates | https://baymard.com/blog/ai-heuristic-evaluations |
| Nikki Anderson | AI workflow tests (2026) | What to automate, what to keep | https://userresearchacademy.substack.com/p/testing-synthetic-research-in-practice |
| Judd Antin | Research strategy | Try to disprove findings | https://www.juddantin.com/ |
| Indigo Weller, Tom Hoy (Stripe Partners) | 2026 GenAI playbook, 17 leaders | Failure modes from working leads | https://report.stripepartners.com/2026-gen-ai-research-playbook/ |
| Joon Sung Park and colleagues (Stanford) | Interview-grounded simulated people | Limits of simulated participants | https://arxiv.org/abs/2411.10109 |

## Where they disagree
- Five users or more. Nielsen says 5 per round [1]; resampling and goal-directed studies show wide variance [23][24]. The desk tests 5 per focused flow, 3 per group, and reports sessions found, never full coverage.
- Synthetic users. NN/g allows hypotheses only [25]; Park shows grounded agents track survey answers [34]. The desk uses AI personas only to draft and pilot questions, labeled hypothesis, never as evidence.
- Who synthesizes first. Torres writes her own, then asks AI [27]; Anderson keeps it fully human [29]. The desk drafts observations by hand, uses AI as second reader, and checks every claim against the source.
- A winner or patterns. Baymard-style scores rank sites [37]; NN/g warns a winner distracts [3]. The desk reports patterns and gaps.
- Persuasion or deception. NN/g says the line blurs [8]. The desk flags any claim it cannot verify, and any decline path harder than the accept path. The owner's rulings win.

## Sources
[1] Why you only need to test with 5 users, Nielsen, NN/g, 2000, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/, primary
[2] How many test users in a usability study, Nielsen, NN/g, 2012, https://www.nngroup.com/articles/how-many-test-users/, primary
[3] Competitive usability evaluations, Neusesser, NN/g, 2024, https://www.nngroup.com/articles/competitive-usability-evaluations/, primary
[4] Triangulation, Whitenton, NN/g, 2021, https://www.nngroup.com/articles/triangulation-better-research-results-using-multiple-ux-methods/, primary
[5] Mental models and UX design, Chan, NN/g, 2024, https://www.nngroup.com/articles/mental-models/, primary
[6] How to conduct a heuristic evaluation, Moran, Gordon, NN/g, 2023, https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/, primary
[7] Severity ratings for usability problems, Nielsen, NN/g, 1994, https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/, primary
[8] Deceptive patterns in UX, Rosala, NN/g, 2023, https://www.nngroup.com/articles/deceptive-patterns/, primary
[9] Deceptive pattern types, Brignull, deceptive.design, current, https://www.deceptive.design/types, primary
[10] Dark patterns at scale, Mathur et al., 2019, https://arxiv.org/abs/1907.07032, primary
[11] Bringing dark patterns to light, FTC staff report, 2022, https://www.ftc.gov/reports/bringing-dark-patterns-light, primary
[12] Interviewing users, Nielsen, NN/g, 2010, https://www.nngroup.com/articles/interviewing-users/, primary
[13] First rule of usability: don't listen to users, Nielsen, NN/g, 2001, https://www.nngroup.com/articles/first-rule-of-usability-dont-listen-to-users/, primary
[14] Best customer interview questions, Torres, Product Talk, 2022, https://www.producttalk.org/best-customer-interview-questions/, primary
[15] Story-based interviews, Product Talk, https://www.producttalk.org/glossary-discovery-story-based-interviews/, primary
[16] The Mom Test book report, mtlynch.io, https://www.mtlynch.io/book-reports/the-mom-test/, secondhand
[17] Thematic analysis, Rosala, NN/g, 2022, https://www.nngroup.com/articles/thematic-analysis/, primary
[18] Affinity diagramming, Krause, Pernice, NN/g, 2024, https://www.nngroup.com/articles/affinity-diagram/, primary
[19] Field studies and contextual inquiry, NN/g, 2024, https://www.nngroup.com/articles/field-studies/, primary
[20] UX research cheat sheet, Farrell, NN/g, 2017, https://www.nngroup.com/articles/ux-research-cheat-sheet/, primary
[21] Just Enough Research, Hall, A Book Apart, 2019, https://abookapart.com/products/just-enough-research, primary (book page only)
[22] Just Enough Research summary, Clark, https://andrewclark.co.uk/product-book-summaries/just-enough-research, secondhand
[23] How many users, Syntagm, https://syntagm.co.uk/design/articles/howmany.htm, secondhand
[24] Beyond the five-user assumption, Faulkner, 2003, https://pubmed.ncbi.nlm.nih.gov/14587545/, secondhand
[25] Synthetic users, Rosala, Moran, NN/g, 2024, https://www.nngroup.com/articles/synthetic-users/, primary
[26] Accelerating research with AI, Moran, Rosala, NN/g, 2024, https://www.nngroup.com/articles/research-with-ai/, primary
[27] Interview analysis: where AI helps and hurts, Torres, 2025, https://www.producttalk.org/customer-interview-analysis-ai/, primary
[28] Building the interview coach, Torres, 2025, https://www.producttalk.org/customer-interview-coach/, primary
[29] User research for strategy and innovation, Anderson, 2026, https://userresearchacademy.substack.com/p/user-research-for-strategy-and-innovation, primary
[30] Testing synthetic research in practice, Anderson, 2026, https://userresearchacademy.substack.com/p/testing-synthetic-research-in-practice, primary
[31] 2026 GenAI x Research Playbook, Weller, Hoy, Stripe Partners, 2026, https://report.stripepartners.com/2026-gen-ai-research-playbook/, primary
[32] AI heuristic UX evaluations, Holst, Baymard, 2025, https://baymard.com/blog/ai-heuristic-evaluations, primary (vendor)
[33] Anthropic Interviewer, Anthropic, 2025, https://www.anthropic.com/research/anthropic-interviewer, primary (vendor)
[34] LLM agents grounded in self-reports, Park et al., 2024, https://arxiv.org/abs/2411.10109, primary
[35] Portigal session notes, Chicago Camps, 2023, https://chicagocamps.org/steve-portigal-interviewing-users/, secondhand
[36] State of user research 2026, User Interviews, https://www.usertesting.com/user-interviews-state-of-research-report-2026, primary
[37] Baymard research overview, Baymard Institute, https://baymard.com/research, primary
[38] About, Young, https://indiyoung.com/about/, primary

## Unverified
- Hall's chapter 6 text, read only through summaries [22]. The verb advice, status quo line and SWOT mapping are unchecked against the book.
- Faulkner's 55% to 99% range and Spool's under-half result come from summaries. Another summary said the first five found 35%. Not reconciled.
- Fitzpatrick's rules and Young's build steps (towers, skylines): secondhand or a short about page.
- d.school or IDEO analogous inspiration could not be retrieved. One outsider is a convention backed by one NN/g line.
- Antin's 50 to 70% figure comes from the playbook, not his own site.
- No source found on AI-run competitor capture. Advice to feed models only captured material comes from vendor blogs.
- Search budget ran out before checking Kate Towsey, Jan Chipchase, Cindy Alvarez and Laura Klein. Not used.
