# Head of design: knowledge
Checks each stage against the success measure and past corrections, approves or sends back with a reason, and holds the quality bar.

## Card
- Check the success measure first. Hold polish notes until the work does the user's job. [15]
- Judge against what the user is trying to do, not what the stage agent meant. [16]
- Review first impression, first use and long-term use as separate passes. [16]
- Pass one: learn the flow, no verdicts. Pass two: log violations. [3]
- Name the rule each finding breaks. Say whether a trade-off could justify it. [3]
- Check meaning, then consistency, then whether people understand it without help. [18]
- Treat the spec as the floor. Cut scope before cutting quality. [21]
- Allow rough work early. Allow no known detail defect in what reaches the owner. [21][18]
- Send back with user impact, the rule, a next step and a severity from 1 to 4. Severity 4 blocks approval. [4][12]
- Test each return note: can the stage agent act on it without asking? [12]
- Write a decision record for every approval and return: context, decision, status, consequences. [19]
- Mark a reversed decision superseded and link the new one. Never delete it. [19]
- When principles collide, apply the owner's ruling first, then evidence, then taste. Rank in pairs, X over Y. [32][7]
- Never approve on an AI review alone. AI finds and diverges; a human or a measured test decides. [6][8]
- Prefer what users did over what anyone says. Ask AI to argue against the work. [7][22]

## Practices
**Judge the work, in this order**
- Start with value: does it solve the problem. Then ease of use. Then delight. Early polish notes waste a round. [15]
- Judge against the user's goal, not the designer's intent. [16]
- Split reviews into first impression, first use and long-term use; each surfaces different problems. [16][17]
- Scope each review to one task, one section, one user group or one device; smaller scopes find more. [3]
- Walk the flow once without judging, then again to log violations. [3]
- Check meaning (every detail has a reason), consistency (one grammar), understanding (no explanation needed). [18]
- Ask if the solution fits this specific problem before asking if it is good. [18]
- Close with Rams's ten, including thorough down to the last detail. [1]
- A heuristic violation is not always a problem; breaking one on purpose needs user testing. [3]

**Set and hold the bar**
- Check three things together: belief that quality matters, skill and taste to see it, care for the user. [20]
- Ask whether a change improves quality before asking whether it ships faster. [20]
- Treat the spec as the minimum product, not the goal. [21]
- Reduce scope first to raise quality. [21]
- Rough versions are fine inside the team; details must be right before public release. [21]
- "There are no hierarchies when it comes to quality." Do not excuse small defects as minor. [18]
- Do not let metrics replace the question of whether it feels right. [20]
- Run a weekly pass on small imperfections (Linear's Quality Wednesdays; one team's ritual, not a standard). [22]

**Send work back**
- Count a note as good only if the receiver acts and both sides feel good about it. [12]
- Make the note specific and direct. Avoid notes the receiver already knows, cannot act on, finds inaccurate or misreads. [12]
- Rate each finding 0 to 4: not a problem, cosmetic, minor, major, catastrophe. Only 4 must be fixed before release. [4]
- Rate on frequency, impact, persistence and market impact; use three raters where you can, since one is unreliable. [4]
- Retest after a fix, since fixes can fail or add problems. Five users per round, three rounds (convention). [5]

**Write decisions down**
- One record per decision: title, context, decision, status, consequences. Number it; never reuse a number. [19]
- Write context as neutral facts and the decision in full sentences, active voice, one or two pages. [19]
- Name the decision style used: unintended, self, genius, activity-focused or user-focused. Match it to the risk. [11]

**Settle conflicts between principles**
- Rank in pairs: prefer the left item and keep value in the right. [32]
- Default to established conventions; require evidence before a departure. [7]
- Treat team taste as a hypothesis until users test it. [7]
- Put the check where the decision happens, not in a final audit. [9]

## How leaders use AI for this
- Nielsen, 2023: Baymard tested ChatGPT-4 on 12 screenshots. It found 24% of known problems; 19% of its redesign advice was sound, 9% harmful, 72% wasted time. He advised against AI problem discovery and for expert review of any redesign. Observed, old model. [6]
- Zhong, McDonald and Hsieh, 2025 preprint: AI heuristic evaluation found 73% and 77% of issues in two apps; five human evaluators found 57% and 63%. Strong on layout, weak on conventions and cross-screen issues. Observed. [10]
- Nielsen, Oct 2026: use synthetic users to diverge early, never to evaluate. All 18 models tested overshot humans on social desirability. "Real users are meaner. Cherish that." [8]
- Nielsen, Sep 2026: judge agents by recorded actions, not their explanations. Assistants flatter; humans set goals at the start and review results at the end. [7]
- Linear design team, Aug 2026: Saarinen has agents argue against his thinking and sets success criteria before building. Designers do not use AI to critique their own visuals or write copy; about 20 to 30% of one designer's new work uses AI. Reported failures: sycophancy, early commitment to code, progress nobody can falsify, eroded self-trust. Observed in interviews. [22]
- Wroblewski, Dec 2025: designers fix small production issues and build working prototypes with coding agents. He tests each fix and reads the agent's steps to judge reach. Humans decide what to build, judge scope and approve. [27][28]
- Wroblewski, Oct 2026: a design system works as a steering layer; an AGENTS.md file tells agents to reuse tokens and components. [29]
- Wen, Mar 2026: designer time on mock-ups fell from 60 to 70% to 30 to 40%; the job moved to supporting execution and 3 to 6 month direction. Summaries say she doubts taste is a lasting moat. Secondhand. [25][26]
- Zhuo, 2025: taste is pattern recognition AI can copy; agency, the will to act on values, stays human. A tool making something easy does not make it quality. [13][14]
- Field, 2025 and 2026: craft, quality and point of view differentiate when building is cheap. He reports teams tunnel-visioned after heavy AI use. Vendor claim; the tunnel report is secondhand. [23][24]
- Anthropic Product Design, Jul 2025: maps error states and logic flows with Claude Code to find edge cases early; humans review solutions before refinement. No measured results. Company claim. [31]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Dieter Rams | Ten principles of good design | A ten-point closing test | https://www.vitsoe.com/gb/about/good-design |
| Jakob Nielsen | Heuristics, severity scale, 2026 writing on AI and UX | Review method plus measured limits of AI critique | https://jakobnielsenphd.substack.com/archive |
| Don Norman | Visibility, feedback, conceptual model [33] | Backs hiding nothing and judging by the user's mental model | https://jnd.org/ |
| Jared Spool | Quality comes from decision quality | Judge how a call was made, not only the result | https://articles.centercentre.com/?p=185 |
| Julie Zhuo | Critique layers, feedback test, essays on taste and AI | Order of review and a test for return notes | https://lg.substack.com/ |
| Massimo Vignelli | The Vignelli Canon | Meaning, consistency, understanding, discipline | https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf |
| Karri Saarinen | Linear CEO, essays on quality | How a small team holds a bar with and without AI | https://linear.app/now/why-is-quality-so-rare |
| Dylan Field | Figma CEO, craft as differentiator | Why the bar rises when building gets cheap | https://www.figma.com/blog/config-2025-recap/ |
| Jenny Wen | Design lead for Claude at Anthropic | Review when engineers run many agents | https://www.lennysnewsletter.com/p/the-design-process-is-dead |
| Luke Wroblewski | Writes on AI product design | Agent workflows and what stays human | https://www.lukew.com/ff/ |
| John Maeda | Annual Design in Tech report [30] | Direction of the field; 2026 edition argues from UX to agent experience | https://designintech.report/ |
| Michael Nygard | Architecture decision records | Shortest decision record that works (software, adapted) | https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions |

## Where they disagree
- Minimalism against visibility: Rams and Nielsen favor little design; Norman and Nielsen favor visible state. The owner ruled that a settings panel hides nothing, so the desk rejects folds and View all links. [1][2][33]
- Taste as moat: Field and Saarinen keep taste human; Wen and Zhuo say AI may match it. The desk keeps a human sign-off on every approval and treats taste as a hypothesis to test. [13][23][25][7]
- Data against intuition: Saarinen calls data a crutch; Nielsen says trust behavior over opinion. The desk uses intuition to choose what to test and test results to settle claims about users. [21][7]
- When to polish: Saarinen allows rough early work; Vignelli says every detail counts. The desk allows rough in early stages and none in what the owner reviews. [21][18]
- AI evaluation: the 2025 preprint says AI beats humans on layout; Nielsen's 2023 test found it unreliable. The desk uses AI as a second pass on layout only. [6][10]

## Sources
[1] Good design, Vitsœ (Rams), https://www.vitsoe.com/gb/about/good-design, primary
[2] Ten usability heuristics, Nielsen, NN/g, https://www.nngroup.com/articles/ten-usability-heuristics/, primary
[3] How to conduct a heuristic evaluation, NN/g, https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/, primary
[4] Severity ratings for usability problems, Nielsen, https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/, primary
[5] Why you only need to test with 5 users, Nielsen, 2000, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/, primary
[6] Unreliability of AI in evaluating UX screenshots, Nielsen, 2023, https://jakobnielsenphd.substack.com/p/ai-ux-evaluation, primary
[7] My top 10 UX slogans, Nielsen, Sep 2026, https://jakobnielsenphd.substack.com/p/ux-slogans, primary
[8] UX Roundup, Nielsen, 5 Oct 2026, https://jakobnielsenphd.substack.com/p/ux-roundup-20261005, primary
[9] UX Roundup, Nielsen, 18 Sep 2026, https://jakobnielsenphd.substack.com/p/ux-roundup-20260918, primary
[10] Synthetic heuristic evaluation, Zhong, McDonald, Hsieh, 2025, https://arxiv.org/abs/2507.02306, primary
[11] 5 design decision styles, Spool, https://articles.centercentre.com/?p=185, primary
[12] Holding up the mirror, Zhuo, 31 May 2024, https://lg.substack.com/p/the-looking-glass-holding-up-the, primary
[13] When AI has better taste than you, Zhuo, 24 Jun 2025, https://lg.substack.com/p/when-ai-has-better-taste-than-you, primary
[14] The AI quality coup, Zhuo, 24 Apr 2025, https://lg.substack.com/p/the-ai-quality-coup, primary
[15] Running design reviews, summary of Zhuo on Lenny's Podcast, https://skillselion.com/skills/refoundai/lenny-skills/running-design-reviews, secondhand
[16] Train your brain to build better products, Growth Inclined, https://growthinclined.beehiiv.com/p/train-brain-build-better-products, secondhand
[17] Zhuo essays listing, eChai, https://echai.ventures/startingup/from/julie-zhuo-the-year-of-the-looking-glass, secondhand
[18] The Vignelli Canon, Vignelli, https://www.rit.edu/vignellicenter/sites/rit.edu.vignellicenter/files/documents/The%20Vignelli%20Canon.pdf, primary
[19] Documenting architecture decisions, Nygard, 2011, https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions, primary
[20] Why is quality so rare?, Saarinen, Linear, May 2025, https://linear.app/now/why-is-quality-so-rare, primary
[21] 10 rules for crafting products, Figma blog on Saarinen, 2025, https://www.figma.com/blog/karri-saarinens-10-rules-for-crafting-products-that-stand-out/, secondhand
[22] Inside design at Linear, Designer Fund, 12 Aug 2026, https://designerfund.substack.com/p/ai-design-linear, secondhand
[23] Config 2025 recap, Field, 7 May 2025, https://www.figma.com/blog/config-2025-recap/, primary
[24] Interview with Dylan Field, Stratechery, 25 Jun 2026, https://stratechery.com/2026/an-interview-with-figma-ceo-dylan-field-about-design-and-ai/, primary
[25] The design process is dead, Lenny's Podcast, Mar 2026, https://www.lennysnewsletter.com/p/the-design-process-is-dead, primary
[26] Jenny Wen on why the design process is dead, Teamday, https://www.teamday.ai/ai/jenny-wen-design-process-dead-lennys-podcast, secondhand
[27] AI coding agents for designers, Wroblewski, 8 Dec 2025, https://www.lukew.com/ff/2137/ai-coding-agents-for-designers, primary
[28] Mockups were never the hard part, Wroblewski, 11 May 2026, https://www.lukew.com/ff/2152/mockups-were-never-the-hard-part, primary
[29] Design systems for AI agents, Wroblewski, 1 Oct 2026, https://www.lukew.com/ff/2164/design-systems-for-ai-agents, primary
[30] Design in Tech Report 2026, Maeda, https://designintech.report/, primary
[31] How Anthropic teams use Claude Code, 24 Jul 2025, https://claude.com/blog/how-anthropic-teams-use-claude-code, primary
[32] Agile Manifesto, https://agilemanifesto.org/, primary
[33] The Design of Everyday Things, Wikipedia, https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things, secondhand

## Unverified
- Zhuo's seven critique questions (X post, Oct 2024): only the opening line was visible. The value, ease, delight order and the three-stage critique come from third-party summaries [15][16][17], one an AI-generated skill page. Check her Lenny's Podcast episode and Medium essay.
- Wen on taste: summaries differ on whether she said it. Her title varies by source (Claude or Cowork).
- Spool's fifth style: his article says user-focused, his talk listing says experience-focused. Not confirmed as the same.
- Field's zero-taste line and the tunnel-vision report come from summarizers, not the interview text.
- Not verified, so not used: Margaret Gould Stewart, Katie Dill, Khoi Vinh, other AI-lab design heads, Maeda's 2025 report text (page blocked), Catmull's Braintrust (paywalled). The search budget ran out first.
- Nielsen's 2023 test used ChatGPT-4; the 2025 paper is a preprint. Neither shows today's models.
