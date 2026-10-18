# UX designer: knowledge
Sketches three directions for a new task, walks every click, covers every path, gives every step a way back and out, prevents errors, and says what each button gives the user.

## Card
- Sketch three or more directions that differ in structure, then choose; parallel work beat serial work on quality and variety. [3][16]
- Start from the user's goal, then list every click from first to last before drawing screens. [37]
- Design five states per screen: ideal, blank, partial, loading, error. Keep the user's input on error. [13]
- Give every step a visible exit and a way back. Name Back and Next after the step. [1][14]
- Prefer undo to a confirmation dialog. Confirm only costly actions that cannot be reversed. [2][12]
- Prevent slips with constraints, defaults and early validation; prevent mistakes with previews and familiar patterns. [12]
- Validate a field after the user leaves it, never on focus. [4]
- Cut fields: checkout averages 11.3, most need 8. [15]
- Allow two disclosure levels at most; label each trigger with what it opens. [5]
- Judge a path by dead ends and wrong turns, not click count. [10]
- Offer fewer choices per step; doubling options adds one fixed step of time, not double. [9]
- Make targets at least 24 by 24 CSS px, 44 where possible; keep related controls close. [7][17]
- Name buttons for the step or result they lead to, not a bare Next. [14]
- For agents, show the plan first, gate spend, send and delete, log actions with undo, and ask when a request is vague. [20][21][31]
- For AI features, state what it can do and how often it errs; make correcting it one step. [18][32]

## Practices
### Diverge and plan
- Vary structure, not styling: three directions that differ in navigation, grouping or order. In a 33-person test, parallel prototypes scored higher and varied more than serial ones. [3]
- Sketch fast and cheap; early prototypes avoid the cost of ones that are hard to abandon. Buxton separates the right design from the design done right. [16]
- Split primary from secondary content by task analysis, field studies and tests. Analytics alone mislead, since some visits are accidental. [5]
- Test about 5 users per round, three rounds. One user finds about 31% of problems, five about 85%. Use 3 to 4 per distinct group. [11]

### Paths and states
- Design the ideal state first; the others match its tone. Blank state: say what to do next. Empty search: offer close matches. [13]
- Show a loader, never a no-records message, while data loads. Empty states should teach and link into the task. [39]
- Error state: keep everything the user entered; say what happened and what to do. [13]
- Close both gulfs: before an action show what can be done, after it show what changed. [38]
- Response limits: 0.1 s needs no feedback; past 1 s show work is happening; past 10 s show percent done and a way to stop. [6]

### Back, exit, undo
- Mark an exit, with undo and redo, on every state a user can enter by mistake. [1]
- Use wizards for rare, dependent steps. State the step count, fix the order, allow exit and resume, default to earlier answers. [14]
- Habit turns OK into a reflex, so louder warnings and typed confirmations still lose work. "Never use a warning when you mean undo." Confirm rarely. [2][12]
- Slips (autopilot) need constraints and validation. Mistakes (wrong mental model) need conventions, signifiers and previews. [12]

### Forms, choices and disclosure
- Validate inline only on hard fields, after the user leaves, with messages beside the field. A 22-user study found about 22% higher success and 42% faster completion; small sample, indicative. [4]
- Trim fields: checkout averaged 11.3 in 2024 and 12.7 in 2019; most need 8. [15]
- Hick's law: time is about b times log2(n+1). Four to eight options adds about 0.85 b, eight to sixteen about 0.92 b (computed). It holds when users can sort options by category. [9]
- Fitts's law: time grows with log2(distance/width + 1). Put submit near the last field, make icon plus label clickable, space neighbors apart. [7][8]
- WCAG 2.2 sets 24 by 24 CSS px as the AA minimum and 44 by 44 as AAA. [17]
- A third disclosure level loses users. Disclosure fails when you hide frequent features, label triggers vaguely, or stage interdependent steps. [5]
- Porter's study (44 users, 620 tasks): users quit after 3 clicks no more than after 12; complaints were about not finding things. [10]

### Agent and AI features
- Microsoft's 18 guidelines: say what the system can do (G1) and how well (G2); make invoking, dismissing and correcting easy (G7 to G9); explain why (G11). [18]
- Reuse Shape of AI's oversight pattern names: action plan, controls, verification, cost estimates, variations. [19]
- Agent flow: preview the plan, set autonomy per task type, log actions with undo and a stated deadline, give an escalation path. [20]
- Nielsen: level one shows the outcome and approvals needed; the step log sits one click away; show a diff before consequential actions. [21]
- In a six-person study, users abandoned a shopping and travel agent when fees or baggage details came late. Show full price first; say why data is needed. [30]
- Narrow AI features beat broad ones in a qualitative study. Add suggestions or a wizard; return structured, editable output. [32]

## How leaders use AI for this
- NN/g (Wang, Brown), Oct 2025: tested design tools, vibe-coding tools and chatbots on a real redesign. Detailed prompts plus a Figma frame came close to human work; vague ones did not. Humans keep tradeoffs and validation: "good from afar, but far from good." [22]
- NN/g (Wang), Dec 2025: prompt with named styles, a light reference and realistic JSON data. Requirements and tradeoffs stay human. [23]
- NN/g (Chan), Sep 2026: teams built testable prototypes in Cursor, v0, Bolt and Figma Make for filters, AI editing and edge cases. Designers decide layout and edge cases first. Risk: a polished draft read as final. [24]
- Luke Wroblewski, Dec 2025: designers use coding agents on production code to prototype and fix small usability bugs, and escalate to engineers when changes grow broad. [34]
- Jenny Wen (Anthropic), Sep 2025 keynote as reported Jan 2026: prefers prototypes to upfront process; the key skill is choosing and curating. Secondhand. [35]
- Duan et al., CHI 2024: a GPT-4 Figma plugin for heuristic evaluation caught subtle errors and text problems across 51 UIs; value dropped over repeated rounds. [33]
- NN/g (Budiu), Aug 2026: judge AI critique over many inputs and repeated runs, with acceptable output defined first. One output is an example. [27]
- NN/g (Alicea), Jul 2026: keep UX context, such as when to confirm or allow undo, in a text file beside the code. A proposal, not measured. [26]
- NN/g (Kaley, Budiu), Aug 2026: AI output outpaces evaluation and builds UX debt. Real users and human researchers keep the conclusions. Practitioner view, no data. [25]
- NN/g (Rosala, Moran), 2024 and 2026: synthetic users flatter, so use them for hypotheses only. Humans keep moderating, observing, debriefing and interpreting. [28][29]
- UX Tools survey, Mar to Apr 2026 (1,478, self-selected): 50.8% use Claude weekly, 34.8% Figma Make; 1.4% trust output without oversight, 34.2% edit it heavily. [36]
- NN/g (Sunwall), Aug 2025: one ChatGPT agent test took 11 minutes on a form a person finished in about 2; a 10-minute reservation hold expired. One anecdote. [31]

## People
| Name | Known for | Why this agent should learn from them | Best primary link |
|---|---|---|---|
| Jakob Nielsen | Ten heuristics, 5-user tests, agent disclosure (2026) | Exits, error prevention, feedback timing, agent oversight | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| Don Norman | Gulfs of execution and evaluation | Makes next action and result visible | https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things |
| Bill Buxton | Sketching many alternatives | Diverge before converging | https://shop.elsevier.com/books/sketching-user-experiences-getting-the-design-right-and-the-right-design/buxton/978-0-12-374037-3 |
| Alan Cooper | Goal-directed design, About Face | Start each flow from a goal | https://www.wiley.com/en-us/About+Face%3A+The+Essentials+of+Interaction+Design%2C+4th+Edition-p-9781118766576 |
| Luke Wroblewski | Forms, inline validation; coding agents for designers (2025) | Field rules with numbers | https://alistapart.com/article/inline-validation-in-web-forms/ |
| Steven Dow | Parallel prototyping experiment | Evidence for three directions | https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf |
| Aza Raskin | Undo over warnings | Replaces confirm dialogs | https://alistapart.com/article/neveruseawarning |
| Scott Hurff | The UI stack of five states | State checklist per screen | https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/ |
| Saleema Amershi and team | Microsoft's 18 human-AI guidelines | Checklist for AI features | https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf |
| Emily Campbell | Shape of AI pattern library (2025) | Names for oversight patterns | https://www.shapeof.ai/ |
| Victor Yocco | Six agent patterns, Feb 2026 | Plan preview, autonomy, undo, escalation | https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/ |
| Kate Moran and Maria Rosala | NN/g studies of AI scope, agents, synthetic users (2024 to 2026) | Tested findings on AI features | https://www.nngroup.com/articles/scope-ai-features/ |
| Jenny Wen | Design lead at Anthropic; prototypes over process | Shows how AI changes the cycle | https://simonwillison.net/tags/prototyping/ |

## Where they disagree
- Confirm or undo. Raskin says undo; NN/g says confirm costly actions, sparingly [2][12]. The desk undoes first and confirms only what cannot be reversed. Owner's rule: a pick applies at once with a toast and Undo.
- Hide or show. NN/g caps disclosure at two levels [5]. The owner ruled that a settings panel hides nothing, so settings stay fully visible. Use disclosure for logs, history and activity detail.
- Process or prototype. Wen favors prototypes over upfront process [35]; NN/g warns of UX debt [24][25]; Dow backs parallel sketching [3]. The desk sketches three directions, prototypes at low fidelity if useful, labels drafts, and tests before building.
- Few clicks or clear clicks. The three-click rule lives on in stakeholder talk; Porter's data rejects it [10]. The desk counts dead ends.

## Sources
[1] Ten usability heuristics, Nielsen, NN/g, 2024 review, https://www.nngroup.com/articles/ten-usability-heuristics/, primary
[2] Never use a warning when you mean undo, Raskin, 2007, https://alistapart.com/article/neveruseawarning, primary
[3] Parallel prototyping, Dow et al., 2010, https://hci.stanford.edu/publications/2010/parallel-prototyping/ParallelPrototyping2010-submitted.pdf, primary
[4] Inline validation in web forms, Wroblewski, 2009, https://alistapart.com/article/inline-validation-in-web-forms/, primary
[5] Progressive disclosure, NN/g, https://www.nngroup.com/articles/progressive-disclosure/, primary
[6] Response times, Nielsen, NN/g, https://www.nngroup.com/articles/response-times-3-important-limits/, primary
[7] Fitts's law in UX, NN/g, https://www.nngroup.com/articles/fitts-law/, primary
[8] Fitts' law in HCI, MacKenzie, 1992, https://www.yorku.ca/mack/hci1992.html, primary
[9] Hick's law, Wikipedia, https://en.wikipedia.org/wiki/Hick%27s_law, secondhand
[10] Testing the three-click rule, Porter, UIE, https://articles.centercentre.com/three_click_rule/, primary
[11] Test with 5 users, Nielsen, NN/g, https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/, primary
[12] User mistakes, NN/g, https://www.nngroup.com/articles/user-mistakes/, primary
[13] The UI stack, Hurff, https://www.scotthurff.com/posts/why-your-user-interface-is-awkward-youre-ignoring-the-ui-stack/, primary
[14] Wizards, NN/g, https://www.nngroup.com/articles/wizards/, primary
[15] Checkout form fields, Baymard, 2024, https://baymard.com/blog/checkout-flow-average-form-fields, primary
[16] Sketching User Experiences, Buxton, Elsevier, 2007, https://shop.elsevier.com/books/sketching-user-experiences-getting-the-design-right-and-the-right-design/buxton/978-0-12-374037-3, primary
[17] WCAG 2.5.8 target size, TabNav, https://tabnav.com/academy/wcag/success-criterion-2.5.8, secondhand
[18] Guidelines for human-AI interaction, Amershi et al., 2019, https://www.microsoft.com/en-us/research/wp-content/uploads/2019/01/Guidelines-for-Human-AI-Interaction-camera-ready.pdf, primary
[19] The Shape of AI, Campbell, 2025, https://www.shapeof.ai/, primary
[20] Designing for agentic AI, Yocco, Smashing, 2026, https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/, primary
[21] Progressive disclosure for AI agents, Nielsen, 2026, https://jakobnielsenphd.substack.com/p/progressive-disclosure, primary
[22] AI prototyping, Wang and Brown, NN/g, 2025, https://www.nngroup.com/articles/ai-prototyping/, primary
[23] Prompting AI to design, Wang, NN/g, 2025, https://www.nngroup.com/articles/vague-prototyping/, primary
[24] Test earlier with AI prototypes, Chan, NN/g, 2026, https://www.nngroup.com/articles/test-earlier-with-ai/, primary
[25] The custodial era of UX, Kaley and Budiu, NN/g, 2026, https://www.nngroup.com/articles/ai-ux-debt/, primary
[26] UX-context design, Alicea, NN/g, 2026, https://www.nngroup.com/articles/ux-context-design/, primary
[27] One AI output is an example, Budiu, NN/g, 2026, https://www.nngroup.com/articles/eval-ai-output/, primary
[28] Synthetic users, Rosala and Moran, NN/g, 2024, https://www.nngroup.com/articles/synthetic-users/, primary
[29] Don't outsource the learning, Rosala, NN/g, 2026, https://www.nngroup.com/articles/human-led-research-still-matters/, primary
[30] Designing AI agents, Liu and Rosala, NN/g, 2026, https://www.nngroup.com/articles/designing-ai-agents/, primary
[31] Impressions of ChatGPT's agent, Sunwall, NN/g, 2025, https://www.nngroup.com/articles/impressions-chatgpt-agent/, primary
[32] Scope in generative AI features, Moran, NN/g, 2025, https://www.nngroup.com/articles/scope-ai-features/, primary
[33] Feedback on UI mockups with LLMs, Duan et al., 2024, https://arxiv.org/abs/2403.13139, primary
[34] AI coding agents for designers, Wroblewski, 2025, https://www.lukew.com/ff/entry.asp?2137=, primary
[35] Jenny Wen keynote summary, Willison, 2026, https://simonwillison.net/tags/prototyping/, secondhand
[36] State of Prototyping: Spring 2026, UX Tools, https://survey.uxtools.co/spring-2026, primary
[37] About Face, 4th edition, Cooper et al., Wiley, 2014, https://www.wiley.com/en-us/About+Face%3A+The+Essentials+of+Interaction+Design%2C+4th+Edition-p-9781118766576, primary
[38] The Design of Everyday Things, Wikipedia, https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things, secondhand
[39] Empty state interface design, NN/g, https://www.nngroup.com/articles/empty-state-interface-design/, primary

## Unverified
- Saffer's four microinteraction parts: the book site redirected elsewhere. Not used.
- Apple and Material touch sizes, and the W3C text for 24 px (403): secondhand only.
- Top-aligned labels being fastest (Penzo, 2006): secondhand only, with small conflicting studies. Not used.
- Yocco's 85%, 10% and 5% thresholds: the author calls them representative, not validated.
- Wen's podcast is paywalled; only Willison's summary was read.
- Reported jumps in designers' weekly AI use (54% to 91%) and a claimed 45% cut in iterations had no traceable source. Not used.
- Norman and Wen links are secondhand; no primary page loaded. Hick's constant b has no verified value. Dow tested novices on banner ads, not product flows.
